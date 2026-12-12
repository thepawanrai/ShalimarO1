import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Bot,
  Calendar,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { BRAND_INFO } from '../shared/projectsData.ts';
import { useComparison } from './ComparisonContext.tsx';
import {
  buildWhatsAppUrl,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/contactLinks.ts';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface FloatingActionDockProps {
  hidden: boolean;
  onOpenEnquiryModal: (projectName?: string, mode?: 'enquiry' | 'site-visit') => void;
}

const QUICK_PROMPTS = [
  'Which 3 & 4 BHK flats are available?',
  'Tell me about Valencia County Villas',
  'What amenities are inside Club One?',
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    content:
      'Welcome to Shalimar OneWorld. Ask me about our 14 residential developments, villas, Business District, Club One amenities, or RERA details.',
  },
];

export function FloatingActionDock({
  hidden,
  onOpenEnquiryModal,
}: FloatingActionDockProps) {
  const { selectedProjects } = useComparison();
  const location = useLocation();
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, chatOpen]);

  if (hidden || location.pathname.startsWith('/admin')) return null;

  const trayVisible =
    selectedProjects.length > 0 && location.pathname !== '/compare';
  const bottomOffsetClass = trayVisible ? 'bottom-16 sm:bottom-16' : 'bottom-5';

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.reply) {
        setError(
          data.error ||
            'Unable to reach the assistant right now. Please call +91 92356 21921.'
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: data.reply,
        },
      ]);
    } catch {
      setError('Connection issue while reaching the assistant. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const resetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setError(null);
  };

  return (
    <>
      {/* Interactive Chatbot Drawer */}
      {chatOpen && (
        <section
          role="dialog"
          aria-label="Shalimar OneWorld Property Assistant"
          className={`fixed right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-[375px] h-[470px] max-h-[72vh] bg-white border border-black/15 rounded-[24px] shadow-2xl flex flex-col overflow-hidden ${
            trayVisible ? 'bottom-56 sm:bottom-56' : 'bottom-44'
          }`}
        >
          {/* Header */}
          <div className="bg-[#010101] text-white px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-full bg-[#BB9632] text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold truncate">
                  OneWorld Assistant
                </h2>
                <p className="text-[11px] text-[#E5DEC9] truncate">
                  Shalimar OneWorld · Lucknow
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF8F3]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#BB9632] text-white rounded-br-sm'
                      : 'bg-white text-[#2C2E35] border border-[#E5DEC9] rounded-bl-sm'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left text-[11px] font-medium px-3 py-1.5 rounded-full bg-white border border-[#E5DEC9] text-[#2C2E35] hover:border-[#BB9632] hover:text-[#766842] transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E5DEC9] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs text-[#555960]">
                  Checking Shalimar OneWorld details...
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700"
              >
                {error}
              </div>
            )}
          </div>

          {/* Quick Site Visit Link + Composer */}
          <div className="bg-white border-t border-[#E5DEC9] p-3 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] px-1">
              <span className="text-[#555960]">Need floor plans or pricing?</span>
              <button
                type="button"
                onClick={() => {
                  setChatOpen(false);
                  onOpenEnquiryModal('Shalimar OneWorld Township (General)', 'site-visit');
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#766842] hover:text-[#9E7D24]"
              >
                <Calendar className="w-3 h-3" aria-hidden="true" />
                <span>Book Site Visit</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <label htmlFor="oneworld-chat-input" className="sr-only">
                Ask about Shalimar OneWorld
              </label>
              <input
                id="oneworld-chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about apartments, villas, Club One..."
                disabled={loading}
                className="flex-1 rounded-full border border-[#E5DEC9] bg-[#FAF8F3] px-4 py-2 text-xs text-[#2C2E35] placeholder:text-[#555960]/70 focus:border-[#BB9632] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#BB9632] hover:bg-[#9E7D24] disabled:opacity-45 text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Top-Right Vertical Sticky Edge CTA: ENQUIRE NOW */}
      <button
        type="button"
        onClick={() =>
          onOpenEnquiryModal('Shalimar OneWorld Township (General)', 'enquiry')
        }
        aria-label="Enquire Now"
        className="fixed right-0 top-28 sm:top-32 z-30 rounded-l-2xl bg-[#0B5563] hover:bg-[#BB9632] text-white px-2.5 sm:px-3 py-5 shadow-lg border border-r-0 border-white/25 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BB9632]"
      >
        <span className="writing-vertical-rl rotate-180 block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] whitespace-nowrap select-none">
          ENQUIRE NOW
        </span>
      </button>

      {/* Bottom-Right Circular CTAs: Chatbot, Call, WhatsApp */}
      <div
        className={`fixed right-4 sm:right-6 z-30 flex flex-col items-center gap-3 transition-all ${bottomOffsetClass}`}
      >
        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          aria-expanded={chatOpen}
          aria-label={chatOpen ? 'Close property chatbot' : 'Open property chatbot'}
          title="Property Assistant"
          className="w-12 h-12 rounded-full bg-[#BB9632] hover:bg-[#9E7D24] text-white ring-2 ring-white/85 shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          {chatOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Bot className="w-5 h-5" aria-hidden="true" />
          )}
        </button>

        <a
          href={BRAND_INFO.phoneHref}
          onClick={() => trackPhoneClick('floating_circle')}
          aria-label={`Call ${BRAND_INFO.phoneDisplay}`}
          title={`Call ${BRAND_INFO.phoneDisplay}`}
          className="w-12 h-12 rounded-full bg-[#766842] hover:bg-[#62573A] text-white ring-2 ring-white/85 shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
        </a>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('floating_circle')}
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white ring-2 ring-white/85 shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6 fill-current"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.76 14.12c-.24.68-1.39 1.3-1.92 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.9-4.27-5.05-4.47-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.78-.37.2 0 .39 0 .57.01.18.01.43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.07.13.07.73-.17 1.41Z" />
          </svg>
        </a>
      </div>
    </>
  );
}
