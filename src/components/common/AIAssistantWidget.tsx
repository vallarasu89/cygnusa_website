import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  X,
  Send,
  ArrowRight,
  Bot,
  Mail,
  PhoneCall,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { SERVICES } from '@/data/services';
import { submitInquiry, SubmissionResult } from '@/lib/formSubmission';
import { cn } from '@/lib/utils';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  links?: { label: string; to: string }[];
}

const QUICK_PROMPTS = [
  'What services does CYGNUSA offer?',
  'Tell me about Virtual CTO',
  'How do I estimate a project?',
  'Book a consultation',
];

function generateGuidedReply(query: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = query.toLowerCase();

  if (q.includes('virtual cto') || q.includes('cto') || q.includes('advisory')) {
    return {
      text: 'Our Virtual CTO practice provides fractional executive technology leadership, architecture blueprints, vendor rationalization, and ISO 27001/SOC 2 governance without full-time C-suite overhead.',
      links: [
        { label: 'Virtual CTO Service', to: '/services/virtual-cto' },
        { label: 'Book Consultation', to: '/contact' },
      ],
    };
  }

  if (q.includes('cloud') || q.includes('managed') || q.includes('aws') || q.includes('azure')) {
    return {
      text: 'CYGNUSA Managed IT & Cloud delivers 24/7/365 NOC monitoring, 99.9% uptime SLAs, FinOps cloud cost optimization across AWS, Azure, and GCP, and automated disaster recovery.',
      links: [
        { label: 'Managed IT & Cloud', to: '/services/managed-it-cloud' },
        { label: 'Scope Cloud Project', to: '/estimate' },
      ],
    };
  }

  if (q.includes('security') || q.includes('iso') || q.includes('cyber') || q.includes('compliance')) {
    return {
      text: 'Our Cybersecurity & Compliance division implements Zero-Trust access controls, VAPT assessments, managed EDR, and ISO 27001 / SOC 2 readiness.',
      links: [{ label: 'Security & Compliance', to: '/services/security-compliance' }],
    };
  }

  if (q.includes('cost') || q.includes('estimate') || q.includes('price') || q.includes('quote')) {
    return {
      text: 'You can configure your project type (Web, Mobile, ERP, or PWA), required features, complexity, and timeline in our interactive Project Scope & Quotation Builder.',
      links: [{ label: 'Open Project Estimator', to: '/estimate' }],
    };
  }

  if (q.includes('contact') || q.includes('book') || q.includes('consult') || q.includes('call')) {
    return {
      text: 'You can reach our senior partners at sales@cygnusa.in, +91-98840 81174, or switch to the "Leave Enquiry" tab above to send your requirements.',
      links: [{ label: 'Go to Contact Page', to: '/contact' }],
    };
  }

  if (q.includes('service') || q.includes('what') || q.includes('do')) {
    return {
      text: `CYGNUSA offers ${SERVICES.length} core enterprise practices including Virtual CTO, Managed IT & Cloud, Cybersecurity & Compliance, Custom Software Engineering, and Private AI & Automation.`,
      links: [
        { label: 'View All Services', to: '/services' },
        { label: 'Case Studies', to: '/case-studies' },
      ],
    };
  }

  return {
    text: 'Thank you for your question. In this guided demo assistant, I can help you navigate CYGNUSA services, case studies, or our project scope builder—or switch to "Leave Enquiry" to send a message to our team.',
    links: [
      { label: 'Explore Services', to: '/services' },
      { label: 'Project Estimator', to: '/estimate' },
    ],
  };
}

export const AIAssistantWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'chat' | 'enquiry'>('chat');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Welcome to CYGNUSA Technologies. Ask about our services, architecture approach, or project scoping—or leave an enquiry for a partner.',
      links: [
        { label: 'Explore Services', to: '/services' },
        { label: 'Scope a Project', to: '/estimate' },
      ],
    },
  ]);

  // Enquiry capture state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const handleSend = (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const reply = generateGuidedReply(trimmed);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!textToSend) setInput('');
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) return;
    setSubmitting(true);
    const res = await submitInquiry('CYGNUSA Assistant Enquiry', {
      Name: name,
      Email: email,
      Enquiry: details,
    });
    setResult(res);
    setSubmitting(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open CYGNUSA Assistant"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-cygnusa-cosmic hover:bg-cygnusa-void text-white shadow-mega-menu border border-white/15 transition-all duration-200"
        >
          <MessageSquare className="w-4 h-4 text-cygnusa-sky" />
          <span className="text-xs font-semibold font-heading tracking-wide">
            CYGNUSA Assistant
          </span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="CYGNUSA Assistant"
          className="w-[340px] sm:w-[380px] bg-white rounded-xl border border-cygnusa-border shadow-mega-menu overflow-hidden flex flex-col max-h-[540px]"
        >
          {/* Header */}
          <div className="bg-cygnusa-void text-white px-4 py-3.5 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cygnusa-cosmic flex items-center justify-center">
                <Bot className="w-4 h-4 text-cygnusa-sky" />
              </div>
              <div>
                <div className="text-xs font-bold font-heading">
                  CYGNUSA Assistant
                </div>
                <div className="text-[10px] text-slate-300">
                  Guided Demo · No live LLM connected
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 border-b border-cygnusa-border bg-cygnusa-ether-slate text-xs font-semibold font-heading">
            <button
              type="button"
              onClick={() => setMode('chat')}
              className={cn(
                'py-2.5 transition-colors',
                mode === 'chat'
                  ? 'bg-white text-cygnusa-cosmic border-b-2 border-cygnusa-sky'
                  : 'text-cygnusa-mist hover:text-cygnusa-void'
              )}
            >
              Guided Q&amp;A
            </button>
            <button
              type="button"
              onClick={() => setMode('enquiry')}
              className={cn(
                'py-2.5 transition-colors',
                mode === 'enquiry'
                  ? 'bg-white text-cygnusa-cosmic border-b-2 border-cygnusa-sky'
                  : 'text-cygnusa-mist hover:text-cygnusa-void'
              )}
            >
              Leave Enquiry
            </button>
          </div>

          {mode === 'chat' ? (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      'flex flex-col max-w-[88%] space-y-1.5',
                      msg.sender === 'user' ? 'ml-auto items-end' : 'items-start'
                    )}
                  >
                    <div
                      className={cn(
                        'px-3.5 py-2.5 rounded-xl text-xs leading-relaxed',
                        msg.sender === 'user'
                          ? 'bg-cygnusa-cosmic text-white'
                          : 'bg-white border border-cygnusa-border text-cygnusa-void shadow-subtle'
                      )}
                    >
                      {msg.text}
                    </div>
                    {msg.links && msg.links.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.links.map((lnk) => (
                          <Link
                            key={lnk.to}
                            to={lnk.to}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] bg-cygnusa-ether border border-cygnusa-border text-[11px] font-semibold text-cygnusa-cosmic hover:border-cygnusa-sky transition-colors"
                          >
                            {lnk.label}
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Quick Prompts */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      onClick={() => handleSend(qp)}
                      className="px-2.5 py-1 rounded-full bg-white border border-cygnusa-border hover:border-cygnusa-sky text-[11px] text-cygnusa-mist hover:text-cygnusa-cosmic transition-colors"
                    >
                      {qp}
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="p-3 bg-white border-t border-cygnusa-border flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services, cloud, or scoping..."
                  className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-cygnusa-border rounded-[5px] focus:bg-white focus:outline-none focus:border-cygnusa-sky"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="p-2 rounded-[5px] bg-cygnusa-sky hover:bg-cygnusa-sky-hover text-white transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </>
          ) : (
            <form
              onSubmit={handleEnquirySubmit}
              className="p-4 space-y-3 overflow-y-auto bg-white"
            >
              {result ? (
                <div className="space-y-3">
                  <div
                    className={cn(
                      'p-3 rounded-lg border text-xs leading-relaxed flex items-start gap-2',
                      result.status === 'submitted'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    )}
                  >
                    {result.status === 'submitted' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <span>{result.message}</span>
                  </div>
                  {result.mailtoUrl && (
                    <div className="flex flex-col gap-2">
                      <a
                        href={result.mailtoUrl}
                        className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-[5px] bg-cygnusa-cosmic text-white text-xs font-semibold"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send via Email Client
                      </a>
                      {result.whatsappUrl && (
                        <a
                          href={result.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-[5px] bg-emerald-600 text-white text-xs font-semibold"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          Send via WhatsApp
                        </a>
                      )}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="text-xs font-semibold text-cygnusa-cosmic hover:underline"
                  >
                    Edit Enquiry
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-xs text-cygnusa-mist">
                    Share your project details and our advisory team will follow up.
                  </p>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name *"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-cygnusa-border rounded-[5px]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Business Email *"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-cygnusa-border rounded-[5px]"
                  />
                  <textarea
                    rows={3}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Project requirements or question *"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-cygnusa-border rounded-[5px] resize-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 rounded-[5px] bg-cygnusa-cosmic hover:bg-cygnusa-void text-white text-xs font-semibold font-heading transition-colors disabled:opacity-60"
                  >
                    {submitting ? 'Preparing...' : 'Submit Enquiry'}
                  </button>
                </>
              )}
            </form>
          )}
        </div>
      )}
    </div>
  );
};
