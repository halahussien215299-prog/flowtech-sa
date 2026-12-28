import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 30;
import { buildSystemInstruction, needsWhatsAppHandoff, stripMarkdown } from '../../../model-src/src/data/assistantFacts';
import { isValidLang, normalizeLang } from '../../../model-src/src/i18n/config';

const buckets = new Map<string, number[]>();
const clean = (v: unknown, n: number) => typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '';

export async function POST(req: Request) { const body: any = await req.json().catch(() => ({})); const res = { status: (code: number) => ({ json: (data: any) => NextResponse.json(data, { status: code }) }) };
  const assistant = body?.assistant;
  if (assistant !== 'tech' && assistant !== 'design') return res.status(400).json({ ok: false, code: 'INVALID_ASSISTANT' });
  let lang: any = 'ar';
  const rawLang = body?.lang;
  if (rawLang) {
    if (typeof rawLang !== 'string' || !isValidLang(rawLang.trim().toLowerCase())) return res.status(400).json({ ok: false, code: 'INVALID_LANG' });
    lang = normalizeLang(rawLang) ?? 'ar';
  }
  const message = clean(body?.message, 500);
  if (!message) return res.status(400).json({ ok: false, code: 'EMPTY_MESSAGE' });
  const ip = clean((req.headers.get('x-forwarded-for') || 'unknown').split(',')[0], 64);
  const key = `${ip}:${assistant}`; const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter(t => now - t < 600000);
  if (recent.length >= 20) return res.status(429).json({ ok: false, code: 'RATE_LIMITED', error: 'Temporary question limit reached. Please continue on WhatsApp 0568514702.' });
  recent.push(now); buckets.set(key, recent);
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return res.status(503).json({ ok: false, code: 'MISSING_KEY', error: 'Live assistant unavailable; showing verified FAQ guidance.' });
  const history = (Array.isArray(body?.history) ? body.history.slice(-6) : [])
    .filter((e: any) => e && (e.role === 'user' || e.role === 'assistant') && clean(e.text, 500))
    .map((e: any) => ({ type: e.role === 'user' ? 'user_input' : 'model_output', content: [{ type: 'text', text: clean(e.text, 500) }] }));
  try {
    const ai = new GoogleGenAI({ apiKey });
    const interaction: any = await ai.interactions.create({
      model: 'gemini-helium', system_instruction: buildSystemInstruction(assistant, lang),
      input: [...history, { type: 'user_input', content: [{ type: 'text', text: message }] }],
      generation_config: { thinking_level: 'low' }, store: false,
    } as any);
    const reply = stripMarkdown(interaction.output_text ?? '');
    if (!reply) return res.status(502).json({ ok: false, code: 'EMPTY_RESPONSE' });
    return res.status(200).json({ ok: true, source: 'gemini', lang, reply, suggestWhatsApp: needsWhatsAppHandoff(message) });
  } catch {
    return res.status(502).json({ ok: false, code: 'UPSTREAM_ERROR', error: 'Unable to reach live assistant; showing verified FAQ guidance.' });
  }
}
