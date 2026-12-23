import React, { useEffect, useRef, useState } from 'react';
import {
  Copy,
  Check,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-react';
import { CaRobotIcon, RobotMood } from './CaRobotIcon';
import './ChatbotWidget.css';

interface ChatSource {
  title: string;
  url: string;
  snippet: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mood?: RobotMood;
  sources?: ChatSource[];
  feedback?: 'helpful' | 'not_helpful';
}

const API_BASE_URL =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL || '';

const DEFAULT_SUGGESTED_PROMPTS = [
  'What services do you offer?',
  'Tell me about your products.',
  'How does your solution work?',
  'How can I contact support?',
];

const DEFAULT_WELCOME_MESSAGE = 'Hello! How can I help you today?';
const DEFAULT_BOT_NAME = 'AI Assistant';
const DEFAULT_BRAND_NAME = 'Knowledge Assistant';
const SLEEP_TIMEOUT_MS = 15000;
const MAX_INPUT_CHARS = 500;

function detectUserIntentMood(text: string): 'happy' | 'wave' | null {
  const clean = text.trim().toLowerCase();
  if (/^(hi+|hii+|hello+|hey+|helo+|good\s+(morning|afternoon|evening)|greetings)\b/.test(clean)) {
    return 'happy';
  }
  if (/\b(bye+|byee+|goodbye|see\s+ya|see\s+you|take\s+care|cya|tata)\b/.test(clean)) {
    return 'wave';
  }
  return null;
}

function isFallbackOrEmptyAnswer(answer: string | undefined, sources: ChatSource[]): boolean {
  if (!answer || !answer.trim()) return true;
  const lower = answer.toLowerCase();
  return (
    sources.length === 0 &&
    (lower.includes("couldn't find") ||
      lower.includes('could not find') ||
      lower.includes('does not mention') ||
      lower.includes('not available') ||
      lower.includes('no information'))
  );
}

export const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFabGreeting, setIsFabGreeting] = useState(false);
  const [input, setInput] = useState('');
  const [isUserTyping, setIsUserTyping] = useState(false);
  const [isSleeping, setIsSleeping] = useState(false);
  const [responseMood, setResponseMood] = useState<RobotMood | null>(null);

  const [loading, setLoading] = useState(false);
  const [typingMessageId, setTypingMessageId] = useState<string | null>(null);
  const [typedLength, setTypedLength] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [sessionId] = useState<string>(() => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return `sess-${Date.now()}`;
  });
  const [botName, setBotName] = useState(DEFAULT_BOT_NAME);
  const [brandName, setBrandName] = useState(DEFAULT_BRAND_NAME);
  const [welcomeMessage, setWelcomeMessage] = useState(DEFAULT_WELCOME_MESSAGE);
  const [suggestedPrompts, setSuggestedPrompts] = useState<string[]>(DEFAULT_SUGGESTED_PROMPTS);
  const [widgetVisible, setWidgetVisible] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: DEFAULT_WELCOME_MESSAGE,
      mood: 'idle',
    },
  ]);

  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const typingTimerRef = useRef<number | undefined>(undefined);
  const sleepTimerRef = useRef<number | undefined>(undefined);
  const moodResetTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    const loadConfig = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/chatbot/health`);
        const raw = await res.text();
        if (!res.ok || !raw) return;
        const payload = JSON.parse(raw);
        const data = payload?.data;
        if (!data || cancelled) return;

        if (data.chatbotEnabled === false || data.widgetPublic === false) {
          setWidgetVisible(false);
          return;
        }
        setWidgetVisible(true);
        if (data.botName) setBotName(String(data.botName));
        if (data.brandName) setBrandName(String(data.brandName));
        if (Array.isArray(data.suggestedPrompts) && data.suggestedPrompts.length > 0) {
          setSuggestedPrompts(data.suggestedPrompts.map(String));
        }
        if (data.welcomeMessage) {
          const nextWelcome = String(data.welcomeMessage);
          setWelcomeMessage(nextWelcome);
          setMessages((prev) =>
            prev.map((m) => (m.id === 'welcome' ? { ...m, content: nextWelcome } : m)),
          );
        }
      } catch {
        // Keep defaults if config fetch fails
      }
    };
    void loadConfig();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen, typedLength]);

  // Letter-by-letter typing effect for newly arrived assistant responses
  useEffect(() => {
    if (!typingMessageId) return;
    const targetMsg = messages.find((m) => m.id === typingMessageId);
    if (!targetMsg) {
      setTypingMessageId(null);
      return;
    }

    const fullText = targetMsg.content;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || fullText.length === 0) {
      setTypedLength(fullText.length);
      setTypingMessageId(null);
      return;
    }

    const charsPerTick = fullText.length > 320 ? 3 : fullText.length > 140 ? 2 : 1;
    const intervalId = window.setInterval(() => {
      setTypedLength((prev) => {
        const next = prev + charsPerTick;
        if (next >= fullText.length) {
          window.clearInterval(intervalId);
          setTypingMessageId(null);
          return fullText.length;
        }
        return next;
      });
    }, 18);

    return () => window.clearInterval(intervalId);
  }, [typingMessageId, messages]);

  // 15-second idle sleep timer when chat panel is open
  const resetSleepTimer = () => {
    setIsSleeping(false);
    if (sleepTimerRef.current !== undefined) {
      window.clearTimeout(sleepTimerRef.current);
    }
    if (!isOpen || loading) return;
    sleepTimerRef.current = window.setTimeout(() => {
      setIsSleeping(true);
    }, SLEEP_TIMEOUT_MS);
  };

  useEffect(() => {
    if (isOpen && !loading) {
      resetSleepTimer();
    } else {
      if (sleepTimerRef.current !== undefined) {
        window.clearTimeout(sleepTimerRef.current);
      }
      if (!isOpen) setIsSleeping(false);
    }
    return () => {
      if (sleepTimerRef.current !== undefined) {
        window.clearTimeout(sleepTimerRef.current);
      }
    };
  }, [isOpen, loading]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== undefined) window.clearTimeout(typingTimerRef.current);
      if (sleepTimerRef.current !== undefined) window.clearTimeout(sleepTimerRef.current);
      if (moodResetTimerRef.current !== undefined) window.clearTimeout(moodResetTimerRef.current);
    };
  }, []);

  // Periodic friendly wave & tooltip peek when chat widget is minimized
  useEffect(() => {
    if (isOpen) {
      setIsFabGreeting(false);
      return;
    }
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let greetEndTimer: number | undefined;
    const triggerGreet = () => {
      setIsFabGreeting(true);
      greetEndTimer = window.setTimeout(() => {
        setIsFabGreeting(false);
      }, 2200);
    };

    const initialTimer = window.setTimeout(triggerGreet, 1200);
    const repeatTimer = window.setInterval(triggerGreet, 18000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(repeatTimer);
      if (greetEndTimer !== undefined) window.clearTimeout(greetEndTimer);
    };
  }, [isOpen]);

  const handleInputChange = (value: string) => {
    setInput(value);
    setResponseMood(null);
    resetSleepTimer();

    if (typingTimerRef.current !== undefined) {
      window.clearTimeout(typingTimerRef.current);
    }
    if (value.trim().length > 0) {
      setIsUserTyping(true);
      typingTimerRef.current = window.setTimeout(() => {
        setIsUserTyping(false);
      }, 1500);
    } else {
      setIsUserTyping(false);
    }
  };

  const applyTemporaryResponseMood = (mood: RobotMood, durationMs = 5000) => {
    setResponseMood(mood);
    if (moodResetTimerRef.current !== undefined) {
      window.clearTimeout(moodResetTimerRef.current);
    }
    moodResetTimerRef.current = window.setTimeout(() => {
      setResponseMood((current) => (current === mood ? null : current));
    }, durationMs);
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const intentMood = detectUserIntentMood(trimmed);

    setError(null);
    setIsUserTyping(false);
    setIsSleeping(false);
    setResponseMood(null);
    if (typingTimerRef.current !== undefined) window.clearTimeout(typingTimerRef.current);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/chatbot/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          conversationId,
          sessionId,
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });

      const rawText = await res.text();
      let payload: any = null;
      if (rawText) {
        try {
          payload = JSON.parse(rawText);
        } catch {
          payload = null;
        }
      }
      if (!res.ok || !payload?.success) {
        throw new Error(payload?.message || `Unable to get a response right now (${res.status}).`);
      }

      const data = payload.data;
      if (data.conversationId) {
        setConversationId(data.conversationId);
      }

      const sources: ChatSource[] = Array.isArray(data.sources) ? data.sources : [];
      const noOutput = isFallbackOrEmptyAnswer(data.answer, sources);

      const resolvedMood: RobotMood =
        intentMood ?? (noOutput ? 'sad' : 'success');

      applyTemporaryResponseMood(resolvedMood, 6000);

      const msgId = data.messageId || `assistant-${Date.now()}`;
      setTypedLength(0);
      setTypingMessageId(msgId);
      setMessages((prev) => [
        ...prev,
        {
          id: msgId,
          role: 'assistant',
          content: data.answer,
          mood: resolvedMood,
          sources,
        },
      ]);
    } catch (err) {
      applyTemporaryResponseMood('sad', 6000);
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFeedback = async (messageId: string, rating: 'helpful' | 'not_helpful') => {
    if (!conversationId || messageId === 'welcome') return;
    const feedbackMood: RobotMood = rating === 'helpful' ? 'happy' : 'sad';
    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId ? { ...m, feedback: rating, mood: feedbackMood } : m,
      ),
    );
    applyTemporaryResponseMood(feedbackMood, 3500);
    try {
      await fetch(`${API_BASE_URL}/chatbot/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId,
          messageId,
          rating,
        }),
      });
    } catch {
      // Non-blocking feedback submission
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleClear = () => {
    setConversationId(null);
    setTypingMessageId(null);
    setTypedLength(0);
    setError(null);
    setResponseMood(null);
    setIsSleeping(false);
    resetSleepTimer();
    setMessages([{ id: 'welcome', role: 'assistant', content: welcomeMessage, mood: 'idle' }]);
  };

  if (!widgetVisible) return null;

  // Priority order for active header mood:
  // loading -> thinking | typing input -> typing | error -> sad | explicit response mood (happy/wave/sad/success) | idle > 15s -> sleep | default -> idle
  const headerMood: RobotMood = loading
    ? 'thinking'
    : isUserTyping
      ? 'typing'
      : error
        ? 'sad'
        : responseMood
          ? responseMood
          : isSleeping
            ? 'sleep'
            : 'idle';

  const statusText = loading
    ? 'Thinking...'
    : isUserTyping
      ? 'Listening...'
      : isSleeping
        ? 'Resting (type to wake)'
        : 'Verified Knowledge Base';

  return (
    <div id="cygnusa-chatbot-root">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Open ${botName}`}
        aria-expanded={isOpen}
        className={`cg-fab ${isOpen ? 'cg-fab--hidden' : ''}`}
      >
        <CaRobotIcon
          mood="idle"
          animateBlink={!isOpen}
        />
        <span className="cg-fab__status" aria-hidden="true" />
      </button>
      {!isOpen && (
        <div className={`cg-tooltip ${isFabGreeting ? 'cg-tooltip--greet' : ''}`}>
          Ask {botName}
        </div>
      )}

      <div
        className={`cg-panel ${isExpanded ? 'cg-panel--full' : ''} ${!isOpen ? 'cg-panel--closed' : ''}`}
        aria-hidden={!isOpen}
      >
        <div className="cg-panel__header">
          <div className="cg-panel__brand">
            <div className={`cg-panel__brand-icon cg-panel__brand-icon--${headerMood}`}>
              <CaRobotIcon
                mood={headerMood}
                animateBlink={
                  isOpen &&
                  (headerMood === 'idle' || headerMood === 'thinking' || headerMood === 'typing')
                }
              />
              {headerMood === 'sleep' && (
                <span className="cg-sleep-zzz" aria-hidden="true">
                  <span>z</span>
                  <span>z</span>
                  <span>Z</span>
                </span>
              )}
              {headerMood === 'success' && (
                <span className="cg-success-stars" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
                  </svg>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
                  </svg>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
                  </svg>
                </span>
              )}
            </div>
            <div>
              <div className="cg-panel__title">{botName}</div>
              <div className="cg-panel__subtitle">{statusText}</div>
            </div>
          </div>

          <div className="cg-panel__header-actions">
            <button
              type="button"
              onClick={() => setIsExpanded((v) => !v)}
              title={isExpanded ? 'Shrink window' : 'Expand window'}
              className="cg-panel__header-btn cg-expand-btn"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleClear}
              title="New chat"
              className="cg-panel__header-btn cg-reset-btn"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <span className="cg-panel__header-sep" />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              title="Close chat"
              className="cg-panel__header-btn cg-close-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div ref={listRef} className="cg-panel__messages" onClick={resetSleepTimer}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`cg-msg-row ${msg.role === 'user' ? 'cg-msg-row--user' : 'cg-msg-row--bot'}`}
            >
              {msg.role === 'assistant' && (
                <div className="cg-msg-avatar--bot">
                  <CaRobotIcon mood={msg.mood ?? 'idle'} animateBlink={false} />
                  {msg.mood === 'success' && (
                    <span className="cg-success-stars cg-success-stars--sm" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
                      </svg>
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
                      </svg>
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
                      </svg>
                    </span>
                  )}
                </div>
              )}

              <div className="cg-bubble-group">
                <div
                  className={`cg-bubble ${msg.role === 'user' ? 'cg-bubble--user' : 'cg-bubble--bot'}`}
                >
                  {msg.id === typingMessageId ? (
                    <>
                      {msg.content.slice(0, typedLength)}
                      <span className="cg-type-cursor" aria-hidden="true" />
                    </>
                  ) : (
                    msg.content
                  )}
                </div>

                {msg.role === 'assistant' && msg.id !== 'welcome' && msg.id !== typingMessageId && (
                  <div className="cg-actions">
                    <button
                      type="button"
                      onClick={() => void handleFeedback(msg.id, 'helpful')}
                      className={`cg-actions__btn ${msg.feedback === 'helpful' ? 'cg-actions__btn--helpful' : ''}`}
                      aria-label="Helpful"
                      title="Helpful"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleFeedback(msg.id, 'not_helpful')}
                      className={`cg-actions__btn ${msg.feedback === 'not_helpful' ? 'cg-actions__btn--unhelpful' : ''}`}
                      aria-label="Not helpful"
                      title="Not helpful"
                    >
                      <ThumbsDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleCopy(msg.id, msg.content)}
                      className="cg-actions__btn"
                      aria-label="Copy response"
                      title="Copy"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <div className="cg-msg-avatar--user" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                    <path d="M12 12a4.25 4.25 0 1 0 0-8.5 4.25 4.25 0 0 0 0 8.5Zm0 2c-3.87 0-7 2.13-7 4.75 0 .69.56 1.25 1.25 1.25h11.5c.69 0 1.25-.56 1.25-1.25C19 16.13 15.87 14 12 14Z" />
                  </svg>
                </div>
              )}
            </div>
          ))}

          {messages.length === 1 && !loading && (
            <div className="cg-suggestions">
              <div className="cg-suggestions__label">Quick questions</div>
              <div className="cg-suggestions__chips">
                {suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    style={{ animationDelay: `${idx * 65}ms` }}
                    className="cg-chip"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="cg-msg-row cg-msg-row--bot">
              <div className="cg-msg-avatar--bot cg-msg-avatar--thinking">
                <CaRobotIcon mood="thinking" animateBlink={true} />
              </div>
              <div className="cg-dots" aria-label="Cygbot AI is thinking">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}

          {error && <div className="cg-error">{error}</div>}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="cg-panel__footer"
        >
          <div className="cg-input-wrap">
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onFocus={resetSleepTimer}
              onChange={(e) => {
                handleInputChange(e.target.value);
                e.target.style.height = 'auto';
                e.target.style.height = `${Math.min(e.target.scrollHeight, 110)}px`;
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void sendMessage(input);
                }
              }}
              placeholder={`Ask ${brandName}...`}
              maxLength={MAX_INPUT_CHARS}
              className="cg-input"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className={`cg-send ${!loading && input.trim() ? 'cg-send--ready' : ''}`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="cg-panel__brand-footer">
            <span>
              Powered by <strong>{brandName}</strong>
            </span>
            {input.length > 0 && (
              <span className="ml-2 opacity-75">
                {input.length}/{MAX_INPUT_CHARS}
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
