import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, RotateCcw, Send } from 'lucide-react';
import {
  AssistantId,
  AssistantMessage,
  buildFallbackAnswer,
  stripMarkdown,
} from '../data/assistantFacts';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/flowData';
import { useI18n } from '../i18n/LanguageContext';

interface AssistantChatBoxProps {
  assistantId: AssistantId;
  sectionId?: string;
}

const MAX_MESSAGE_LEN = 500;
const MAX_USER_TURNS = 10;

interface DisplayMessage extends AssistantMessage {
  id: string;
  source?: 'gemini' | 'faq';
  suggestWhatsApp?: boolean;
  questionContext?: string;
}

/**
 * صندوق مساعد ذكاء اصطناعي متعدد اللغات لكل من:
 * - «اسأل مهندس أحمد» (/flow-tech)
 * - «اسأل مستشار فلو ديزاين» (/flow-design)
 * يرسل اللغة النشطة إلى /api/assistant، وينظّف أي رموز Markdown خام (مثل **)،
 * ويعود بشفافية لإجابة الأسئلة الشائعة المعتمدة بنفس اللغة عند تعذّر الاتصال.
 */
export function AssistantChatBox({
  assistantId,
  sectionId = 'assistant',
}: AssistantChatBoxProps) {
  const { lang, dict } = useI18n();
  const isTech = assistantId === 'tech';
  const common = dict?.assistant.common;
  const config = dict?.assistant.configs[assistantId];

  const [messages, setMessages] = useState<DisplayMessage[]>(() =>
    config
      ? [{ id: 'welcome', role: 'assistant', text: config.greeting }]
      : []
  );
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusNote, setStatusNote] = useState('');
  const [userTurnCount, setUserTurnCount] = useState(0);
  const [lastUserQuestion, setLastUserQuestion] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  /* تحديث رسالة الترحيب تلقائياً عند تغيير اللغة دون فقدان المحادثة الحالية */
  useEffect(() => {
    if (!config) return;
    setMessages((prev) => {
      if (prev.length === 0) {
        return [{ id: 'welcome', role: 'assistant', text: config.greeting }];
      }
      return prev.map((m) => (m.id === 'welcome' ? { ...m, text: config.greeting } : m));
    });
    setStatusNote('');
  }, [lang, config]);

  if (!dict || !common || !config) return null;

  const scrollToBottom = () => {
    window.setTimeout(() => {
      if (listRef.current) {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }
    }, 30);
  };

  const buildSummaryWhatsAppUrl = (questionText?: string) => {
    const context = (questionText || lastUserQuestion || '').trim();
    const message = context
      ? `${config.whatsappIntro}\n«${context}»`
      : config.whatsappDefaultMsg;
    return buildWhatsAppUrl(message);
  };

  const submitQuestion = async (rawText: string) => {
    const clean = rawText.replace(/\s+/g, ' ').trim().slice(0, MAX_MESSAGE_LEN);
    if (!clean || loading) return;

    if (userTurnCount >= MAX_USER_TURNS) {
      setStatusNote(common.turnLimitNote);
      return;
    }

    const userMsg: DisplayMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
    };

    const historyForServer: AssistantMessage[] = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLastUserQuestion(clean);
    setUserTurnCount((c) => c + 1);
    setLoading(true);
    setStatusNote('');
    scrollToBottom();

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assistant: assistantId,
          lang,
          message: clean,
          history: historyForServer,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        reply?: string;
        source?: 'gemini';
        suggestWhatsApp?: boolean;
      } | null;

      if (res.ok && data?.ok && data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: stripMarkdown(data.reply!),
            source: 'gemini',
            suggestWhatsApp: Boolean(data.suggestWhatsApp),
            questionContext: clean,
          },
        ]);
      } else {
        const fallback = buildFallbackAnswer(assistantId, clean, lang);
        setStatusNote(common.fallbackErrorNote);
        setMessages((prev) => [
          ...prev,
          {
            id: `f-${Date.now()}`,
            role: 'assistant',
            text: stripMarkdown(fallback.reply),
            source: 'faq',
            suggestWhatsApp: fallback.suggestWhatsApp,
            questionContext: clean,
          },
        ]);
      }
    } catch {
      const fallback = buildFallbackAnswer(assistantId, clean, lang);
      setStatusNote(common.offlineNote);
      setMessages((prev) => [
        ...prev,
        {
          id: `f-${Date.now()}`,
          role: 'assistant',
          text: stripMarkdown(fallback.reply),
          source: 'faq',
          suggestWhatsApp: fallback.suggestWhatsApp,
          questionContext: clean,
        },
      ]);
    } finally {
      setLoading(false);
      scrollToBottom();
      inputRef.current?.focus({ preventScroll: true });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  const handleReset = () => {
    setMessages([{ id: 'welcome', role: 'assistant', text: config.greeting }]);
    setUserTurnCount(0);
    setLastUserQuestion('');
    setStatusNote('');
    setInput('');
    inputRef.current?.focus();
  };

  const accentText = isTech ? 'text-[#0A6160]' : 'text-[#A23D20]';
  const accentBtnBg = isTech
    ? 'bg-[#0E7C7B] hover:bg-[#0B6A69]'
    : 'bg-[#B64324] hover:bg-[#9A371B]';
  const userBubbleBg = isTech ? 'bg-[#0E7C7B] text-[#FFF1DC]' : 'bg-[#22102B] text-[#FFF1DC]';

  return (
    <section
      id={sectionId}
      aria-labelledby={`${assistantId}-assistant-heading`}
      className={`border-b border-[#E3CCB5] py-20 lg:py-24 ${
        isTech ? 'bg-[#E9F2F1]' : 'bg-[#FBE7D3]'
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className={`font-display text-sm font-bold ${accentText}`}>
              {common.badgePrefix} · {config.companyName}
            </p>
            <h2
              id={`${assistantId}-assistant-heading`}
              className="mt-2 font-display text-3xl font-black tracking-tight text-[#22102B] sm:text-4xl"
            >
              {config.title}
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm leading-[1.85] text-[#4A374C]">
              {config.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl border border-[#E3CCB5] bg-[#FFF3E2] px-4 py-2 font-display text-xs font-bold text-[#22102B] transition-colors hover:border-[#22102B]/40 sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{common.newChat}</span>
          </button>
        </div>

        {/* بطاقة المحادثة */}
        <div className="mt-8 overflow-hidden rounded-[2rem] border border-[#E3CCB5] bg-[#FFF3E2] shadow-[0_14px_32px_-20px_rgba(34,16,43,0.14)]">
          {/* الأسئلة المقترحة السريعة */}
          <div className="border-b border-[#E3CCB5] bg-[#FFF1DC] px-5 py-4 sm:px-6">
            <p className="mb-2.5 text-xs font-medium text-[#634E65]">{common.suggestedLabel}</p>
            <div className="flex flex-wrap gap-2">
              {config.suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => void submitQuestion(q)}
                  className={`min-h-[40px] rounded-xl border border-[#E3CCB5] bg-[#FFF3E2] px-3.5 py-2 text-start font-display text-xs font-bold text-[#22102B] transition-colors disabled:opacity-50 ${
                    isTech
                      ? 'hover:border-[#0E7C7B] hover:text-[#0A6160]'
                      : 'hover:border-[#B64324] hover:text-[#A23D20]'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* سجل الرسائل */}
          <div
            ref={listRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label={`${common.logAriaPrefix} ${config.title}`}
            className="max-h-[420px] space-y-4 overflow-y-auto px-5 py-6 sm:px-6"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-[1.85] sm:max-w-[82%] ${
                      isUser
                        ? userBubbleBg
                        : 'border border-[#E3CCB5] bg-[#FFF1DC] text-[#2B1B2E]'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {!isUser && msg.source && (
                      <p className="mt-2 border-t border-[#E3CCB5]/80 pt-1.5 text-[11px] text-[#634E65]">
                        {msg.source === 'gemini' ? common.sourceGemini : common.sourceFaq}
                      </p>
                    )}

                    {!isUser && msg.suggestWhatsApp && (
                      <div className="mt-3">
                        <a
                          href={buildSummaryWhatsAppUrl(msg.questionContext)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#1B7051] px-4 py-2 font-display text-xs font-extrabold text-[#FFF1DC] transition-colors hover:bg-[#14573F]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{config.whatsappCtaLabel}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-end">
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-[#E3CCB5] bg-[#FFF1DC] px-4 py-3 text-xs font-medium text-[#634E65]"
                >
                  {common.loading}
                </div>
              </div>
            )}
          </div>

          {statusNote && (
            <p
              role="status"
              aria-live="polite"
              className="border-t border-[#E3CCB5] bg-[#FBECE0] px-5 py-2.5 text-xs text-[#634E65] sm:px-6"
            >
              {statusNote}
            </p>
          )}

          {/* نموذج الإدخال */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 border-t border-[#E3CCB5] bg-[#FFF1DC] p-4 sm:flex-row sm:items-center sm:p-5"
          >
            <label htmlFor={`${assistantId}-chat-input`} className="sr-only">
              {config.placeholder}
            </label>
            <input
              ref={inputRef}
              id={`${assistantId}-chat-input`}
              type="text"
              value={input}
              maxLength={MAX_MESSAGE_LEN}
              onChange={(e) => setInput(e.target.value)}
              placeholder={config.placeholder}
              disabled={loading || userTurnCount >= MAX_USER_TURNS}
              className="min-h-[46px] flex-1 rounded-xl border border-[#E3CCB5] bg-[#FFF3E2] px-4 py-2.5 text-sm text-[#2B1B2E] placeholder:text-[#634E65] focus:border-[#22102B] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim() || userTurnCount >= MAX_USER_TURNS}
              className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-2.5 font-display text-sm font-extrabold text-[#FFF1DC] transition-colors disabled:opacity-50 ${accentBtnBg}`}
            >
              <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              <span>{common.send}</span>
            </button>
          </form>

          {/* شريط الإرشاد والخصوصية وتحويل واتساب */}
          <div className="flex flex-col justify-between gap-3 border-t border-[#E3CCB5] bg-[#FFF3E2] px-5 py-3.5 sm:flex-row sm:items-center sm:px-6">
            <p className="text-[11.5px] leading-5 text-[#634E65]">{config.disclaimer}</p>
            <a
              href={buildSummaryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap font-display text-xs font-extrabold text-[#0A6160] underline-offset-4 hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {config.whatsappCtaLabel} (<span dir="ltr">{CONTACT_INFO.phoneDisplay}</span>)
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
