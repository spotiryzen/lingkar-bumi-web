import { FormEvent, Fragment, ReactNode, useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import {
  DEFAULT_N8N_WEBHOOK_URL,
  getOfflineFaqReply,
  QUICK_REPLY_CHIPS,
} from '../data/faqFallback';
import { ChatMessage, WebhookStatus } from '../types';
import { formatTimeNow } from '../utils/format';

const WEBHOOK_STORAGE_KEY = 'lingkar_bumi_n8n_webhook_url';
const SESSION_STORAGE_KEY = 'lingkar_bumi_chat_session_id';

function getOrCreateSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `lb-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `lb-${Date.now()}`;
  }
}

function getWebhookUrl(): string {
  try {
    const saved = window.localStorage.getItem(WEBHOOK_STORAGE_KEY);
    if (saved && /^https?:\/\//i.test(saved.trim())) {
      return saved.trim();
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_N8N_WEBHOOK_URL;
}

function extractReplyFromPayload(data: unknown): string | null {
  if (!data) return null;
  if (typeof data === 'string') return data.trim() || null;

  if (Array.isArray(data) && data.length > 0) {
    return extractReplyFromPayload(data[0]);
  }

  if (typeof data === 'object') {
    const record = data as Record<string, unknown>;
    const candidate =
      record.reply ?? record.output ?? record.text ?? record.message ?? record.response;
    if (typeof candidate === 'string' && candidate.trim()) {
      return candidate.trim();
    }
  }

  return null;
}

/** Safe markdown subset renderer (bold **text**, line breaks, bullet lines) without raw HTML injection. */
function renderFormattedMessage(text: string): ReactNode {
  const lines = text.split('\n');

  const renderInlineBold = (line: string, lineIdx: number) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={`${lineIdx}-${idx}`} className="font-semibold text-[#1A1A18]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <Fragment key={`${lineIdx}-${idx}`}>{part}</Fragment>;
    });
  };

  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1" />;
        }
        if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#2D4F3E]" aria-hidden="true" />
              <span>{renderInlineBold(trimmed.slice(2), idx)}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInlineBold(line, idx)}</p>;
      })}
    </div>
  );
}

interface ChatbotWidgetProps {
  isOpen: boolean;
  onToggleOpen: (next: boolean) => void;
  webhookStatus: WebhookStatus;
  onWebhookStatusChange: (status: WebhookStatus) => void;
}

export function ChatbotWidget({
  isOpen,
  onToggleOpen,
  webhookStatus,
  onWebhookStatusChange,
}: ChatbotWidgetProps) {
  const [webhookUrl] = useState<string>(() => getWebhookUrl());
  const [sessionId] = useState<string>(() => getOrCreateSessionId());
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-msg',
      role: 'assistant',
      content:
        'Halo, saya **Tanya Lingkar**. Silakan tanyakan seputar gaya hidup minim sampah, perlengkapan wajib kampanye Lingkar Bumi, cara upcycle barang bekas, atau komposter Bokashi.',
      timestamp: formatTimeNow(),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: formatTimeNow(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chatInput: trimmed,
          sessionId,
          source: 'lingkar-bumi-landing-page',
        }),
        signal: controller.signal,
      });

      window.clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const contentType = response.headers.get('content-type') || '';
      let replyText: string | null = null;

      if (contentType.includes('application/json')) {
        const data: unknown = await response.json();
        replyText = extractReplyFromPayload(data);
      } else {
        const textBody = await response.text();
        try {
          const parsed: unknown = JSON.parse(textBody);
          replyText = extractReplyFromPayload(parsed) ?? textBody.trim();
        } catch {
          replyText = textBody.trim();
        }
      }

      if (!replyText) {
        throw new Error('Empty webhook response');
      }

      onWebhookStatusChange('online');
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          content: replyText,
          timestamp: formatTimeNow(),
          isOfflineFallback: false,
        },
      ]);
    } catch {
      window.clearTimeout(timeoutId);
      onWebhookStatusChange('offline');
      const fallbackReply = getOfflineFaqReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-offline-${Date.now()}`,
          role: 'assistant',
          content: fallbackReply,
          timestamp: formatTimeNow(),
          isOfflineFallback: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-6 sm:bottom-6">
      {/* Expandable Clean Chat Panel */}
      {isOpen && (
        <section
          aria-label="Tanya Lingkar — Asisten Minim Sampah"
          className="mb-3 flex h-[540px] max-h-[calc(100vh-6.5rem)] w-[380px] max-w-[calc(100vw-2rem)] flex-col border border-[#1A1A18] bg-[#F6F4EF]"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[#D5CFC3] bg-[#ECE8DF] px-4 py-3">
            <div className="min-w-0">
              <h2 className="truncate font-serif text-base font-medium text-[#1A1A18]">
                Tanya Lingkar — Asisten Minim Sampah
              </h2>
              <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-[#5A5D52]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    webhookStatus === 'online'
                      ? 'bg-[#2D4F3E]'
                      : webhookStatus === 'offline'
                        ? 'bg-[#B85D3B]'
                        : 'bg-[#5A5D52]'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">
                  {webhookStatus === 'online'
                    ? 'Terhubung'
                    : webhookStatus === 'offline'
                      ? 'Mode Offline (Webhook belum aktif)'
                      : 'Siap menjawab pertanyaan Anda'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleOpen(false)}
              aria-label="Tutup jendela obrolan"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#D5CFC3] bg-[#F6F4EF] text-[#1A1A18] transition-colors hover:border-[#1A1A18] cursor-pointer"
            >
              <X className="h-3.5 w-3.5 stroke-[1.5]" />
            </button>
          </div>

          {/* Offline Mode Subtle Banner when triggered */}
          {webhookStatus === 'offline' && (
            <div className="border-b border-[#D5CFC3] bg-[#ECE8DF]/60 px-4 py-1.5 font-mono text-[10px] text-[#B85D3B]">
              Mode Offline (Webhook belum aktif)
            </div>
          )}

          {/* Messages Area */}
          <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] border px-3.5 py-2.5 text-[13px] leading-[1.6] ${
                    msg.role === 'user'
                      ? 'border-[#2D4F3E] bg-[#2D4F3E] text-[#F6F4EF]'
                      : 'border-[#D5CFC3] bg-[#ECE8DF] text-[#1A1A18]'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <p>{msg.content}</p>
                  ) : (
                    renderFormattedMessage(msg.content)
                  )}
                </div>
                <span className="mt-1 font-mono text-[10px] text-[#5A5D52]">
                  {msg.role === 'user' ? 'Anda' : 'Tanya Lingkar'} · {msg.timestamp}
                  {msg.isOfflineFallback ? ' · Basis Lokal' : ''}
                </span>
              </div>
            ))}

            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="border border-[#D5CFC3] bg-[#ECE8DF] px-3.5 py-2.5 font-mono text-xs text-[#5A5D52]">
                  Menyusun jawaban...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick-Reply FAQ Chips */}
          <div className="border-t border-[#D5CFC3] bg-[#ECE8DF]/55 px-3 py-2.5">
            <p className="mb-1.5 font-mono text-[10px] text-[#5A5D52]">
              Pertanyaan Populer:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_REPLY_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(chip)}
                  className="border border-[#D5CFC3] bg-[#F6F4EF] px-2.5 py-1 text-left text-[11px] text-[#1A1A18] transition-colors hover:border-[#2D4F3E] hover:bg-[#2D4F3E] hover:text-[#F6F4EF] disabled:opacity-50 cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#D5CFC3] bg-[#F6F4EF] p-3"
          >
            <label htmlFor="chat-input" className="sr-only">
              Tulis pertanyaan seputar minim sampah
            </label>
            <input
              ref={inputRef}
              id="chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              placeholder="Tulis pertanyaan Anda..."
              className="h-10 flex-1 border border-[#D5CFC3] bg-[#ECE8DF]/40 px-3 text-xs text-[#1A1A18] placeholder:text-[#5A5D52] focus:border-[#2D4F3E] focus:bg-[#F6F4EF] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Kirim pesan"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#2D4F3E] bg-[#2D4F3E] text-[#F6F4EF] transition-colors hover:bg-[#1A1A18] hover:border-[#1A1A18] disabled:opacity-40 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5 stroke-[1.5]" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Tactile Toggle Button */}
      <button
        type="button"
        onClick={() => onToggleOpen(!isOpen)}
        aria-expanded={isOpen}
        className="inline-flex h-12 items-center gap-2.5 border border-[#1A1A18] bg-[#2D4F3E] px-4 text-xs font-medium text-[#F6F4EF] transition-colors duration-150 hover:bg-[#1A1A18] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            <span>Tutup Asisten</span>
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            <span>Tanya FAQ Minim Sampah</span>
          </>
        )}
      </button>
    </div>
  );
}
