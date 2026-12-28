import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  AssistantId,
  buildSystemInstruction,
  needsWhatsAppHandoff,
  stripMarkdown,
} from './src/data/assistantFacts.ts';
import { LangCode, isValidLang, normalizeLang } from './src/i18n/config.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// عميل Gemini المشترك من جهة الخادم فقط (لا يُرسل المفتاح أبداً إلى المتصفح ولا يُطبع في السجلات)
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

// محدّد معدل طلبات خفيف بالذاكرة (20 طلباً لكل 10 دقائق لكل IP) دون تخزين أي محادثات
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(key) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(key, recent);

  // تنظيف خفيف لتجنب تضخم الخريطة بالذاكرة
  if (rateBuckets.size > 2000) {
    for (const [bucketKey, timestamps] of rateBuckets.entries()) {
      const alive = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (alive.length === 0) rateBuckets.delete(bucketKey);
      else rateBuckets.set(bucketKey, alive);
    }
  }
  return false;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '16kb' }));

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

app.post('/api/assistant', async (req: Request, res: Response) => {
  const rawAssistant = req.body?.assistant;
  if (rawAssistant !== 'tech' && rawAssistant !== 'design') {
    res.status(400).json({ ok: false, code: 'INVALID_ASSISTANT', error: 'Invalid assistant id.' });
    return;
  }
  const assistant: AssistantId = rawAssistant;

  // التحقق من اللغة: إن أُرسلت قيمة غير صالحة تُرفض بـ 400؛ وإن غابت تُعتمد العربية.
  const rawLang = req.body?.lang;
  let lang: LangCode = 'ar';
  if (rawLang !== undefined && rawLang !== null && rawLang !== '') {
    if (typeof rawLang !== 'string' || !isValidLang(rawLang.trim().toLowerCase())) {
      res.status(400).json({ ok: false, code: 'INVALID_LANG', error: 'Unsupported language code.' });
      return;
    }
    lang = normalizeLang(rawLang) ?? 'ar';
  }

  const message = sanitizeText(req.body?.message, 500);
  if (!message) {
    res.status(400).json({ ok: false, code: 'EMPTY_MESSAGE', error: 'Message is required.' });
    return;
  }

  const clientIp = sanitizeText(req.ip || 'unknown', 64);
  if (isRateLimited(`${clientIp}:${assistant}`)) {
    res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Temporary question limit reached. Please continue on WhatsApp 0568514702.',
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      ok: false,
      code: 'MISSING_KEY',
      error: 'Live assistant unavailable; showing verified FAQ guidance.',
    });
    return;
  }

  // قراءة آخر 6 رسائل بحد أقصى (دون تخزينها على الخادم)
  type HistoryItem = { role: 'user' | 'assistant'; text: string };
  const rawHistory: unknown[] = Array.isArray(req.body?.history) ? req.body.history.slice(-6) : [];
  const safeHistory: HistoryItem[] = rawHistory
    .map((entry: unknown): HistoryItem | null => {
      if (!entry || typeof entry !== 'object') return null;
      const role = (entry as { role?: unknown }).role;
      const text = sanitizeText((entry as { text?: unknown }).text, 500);
      if ((role !== 'user' && role !== 'assistant') || !text) return null;
      return { role, text };
    })
    .filter((entry: HistoryItem | null): entry is HistoryItem => entry !== null);

  const historyInput = safeHistory.map((item: HistoryItem) => ({
    type: item.role === 'user' ? ('user_input' as const) : ('model_output' as const),
    content: [{ type: 'text' as const, text: item.text }],
  }));

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: buildSystemInstruction(assistant, lang),
      input: [
        ...historyInput,
        { type: 'user_input', content: [{ type: 'text', text: message }] },
      ],
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    const cleanedReply = stripMarkdown(interaction.output_text ?? '');
    if (!cleanedReply) {
      res.status(502).json({
        ok: false,
        code: 'EMPTY_RESPONSE',
        error: 'Incomplete assistant reply; continue via WhatsApp 0568514702.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      source: 'gemini',
      lang,
      reply: cleanedReply,
      suggestWhatsApp: needsWhatsAppHandoff(message),
    });
  } catch (err: unknown) {
    const status =
      typeof err === 'object' && err !== null && 'status' in err
        ? Number((err as { status?: unknown }).status)
        : 500;
    const isQuota = status === 429;
    res.status(isQuota ? 429 : 502).json({
      ok: false,
      code: isQuota ? 'QUOTA_EXCEEDED' : 'UPSTREAM_ERROR',
      error: isQuota
        ? 'Temporary quota limit reached; showing verified FAQ guidance.'
        : 'Unable to reach live assistant; showing verified FAQ guidance.',
    });
  }
});

// أي مسار /api غير معرف يعود بـ 404 JSON بدلاً من صفحة HTML
app.all('/api/*', (_req, res) => {
  res.status(404).json({ ok: false, error: 'المسار غير موجود.' });
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (req.method !== 'GET') {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let html = await fs.promises.readFile(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (e) {
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));

    // SPA Fallback لجميع المسارات: / و /flow-tech و /flow-design و /privacy و /disclaimer
    app.get('*', (_req, res) => {
      res.status(200).sendFile(indexHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Flow server listening on http://0.0.0.0:${PORT} (${IS_PROD ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Flow server:', err instanceof Error ? err.message : 'unknown error');
  process.exit(1);
});
