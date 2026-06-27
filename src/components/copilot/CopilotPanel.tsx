import { useState, useEffect, useRef } from 'react';
import { Sparkles, X, ArrowUp, Wand2 } from 'lucide-react';
import type { CopilotMessage } from '../../types';

const DEMO_PROMPT = 'Create a differentiated quiz for students struggling with fractions.';

const ASSISTANT_RESPONSE = `Done — I built a 3-tier quiz on equivalent fractions, scaled to where each student is right now.`;

const suggestedActions = [
  { id: 'sa1', label: 'Preview the quiz' },
  { id: 'sa2', label: 'Assign to Period 3' },
  { id: 'sa3', label: 'Adjust difficulty' },
];

type PanelState = 'closed' | 'open';
type DemoStage = 'idle' | 'typing' | 'thinking' | 'responded';

export default function CopilotPanel() {
  const [panelState, setPanelState] = useState<PanelState>('closed');
  const [demoStage, setDemoStage] = useState<DemoStage>('idle');
  const [typedText, setTypedText] = useState('');
  const [messages, setMessages] = useState<CopilotMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const hasAutoPlayed = useRef(false);

  // Auto-play the demo once, shortly after first mount, so the panel shows off the wow factor
  useEffect(() => {
    if (hasAutoPlayed.current) return;
    const openTimer = setTimeout(() => {
      setPanelState('open');
    }, 1400);
    return () => clearTimeout(openTimer);
  }, []);

  useEffect(() => {
    if (panelState !== 'open' || hasAutoPlayed.current) return;
    hasAutoPlayed.current = true;
    setDemoStage('typing');

    let i = 0;
    const typeInterval = setInterval(() => {
      i++;
      setTypedText(DEMO_PROMPT.slice(0, i));
      if (i >= DEMO_PROMPT.length) {
        clearInterval(typeInterval);
        setTimeout(() => {
          setMessages([{ id: 'm1', role: 'user', content: DEMO_PROMPT }]);
          setTypedText('');
          setDemoStage('thinking');
          setTimeout(() => {
            setMessages((prev) => [
              ...prev,
              { id: 'm2', role: 'assistant', content: ASSISTANT_RESPONSE, actions: suggestedActions },
            ]);
            setDemoStage('responded');
          }, 1300);
        }, 500);
      }
    }, 28);

    return () => clearInterval(typeInterval);
  }, [panelState]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', content: inputValue }]);
    setInputValue('');
    setDemoStage('thinking');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: "Got it — I'll put together suggestions based on that. (This is a UI prototype, so responses here are simulated.)",
        },
      ]);
      setDemoStage('responded');
    }, 1100);
  };

  return (
    <>
      {/* Floating trigger button */}
      {panelState === 'closed' && (
        <button
          onClick={() => setPanelState('open')}
          className="fixed bottom-7 right-7 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-azure-500 shadow-teal-glow transition-all duration-300 ease-out hover:scale-105 hover:shadow-soft-hover animate-pop-in"
          aria-label="Open AI Copilot"
        >
          <span className="absolute inset-0 rounded-full bg-teal-400/40 animate-pulse-soft" />
          <Sparkles className="relative z-10 h-6 w-6 text-white" strokeWidth={2.25} />
        </button>
      )}

      {/* Panel */}
      {panelState === 'open' && (
        <div className="fixed bottom-7 right-7 z-50 flex h-[560px] w-[380px] flex-col overflow-hidden rounded-card border border-ink-100 bg-white shadow-soft-hover animate-slide-up-in">
          {/* Header */}
          <div className="relative flex items-center justify-between overflow-hidden bg-gradient-to-br from-navy-900 to-navy-800 px-5 py-4">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-teal-500/25 blur-2xl" />
            <div className="relative z-10 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-teal-600">
                <Sparkles className="h-4 w-4 text-white" strokeWidth={2.25} />
              </div>
              <div>
                <p className="font-display text-[13.5px] font-semibold text-white">AI Copilot</p>
                <p className="text-[10.5px] text-navy-500">
                  {demoStage === 'thinking' ? 'Thinking…' : 'Ready to help'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setPanelState('closed')}
              className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full text-navy-500 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            {messages.length === 0 && demoStage !== 'typing' && (
              <div className="flex h-full flex-col items-center justify-center px-4 text-center">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-teal-50">
                  <Wand2 className="h-5 w-5 text-teal-500" />
                </div>
                <p className="text-[13px] font-medium text-ink-700">Ask for anything</p>
                <p className="mt-1 text-[12px] leading-relaxed text-ink-500">
                  Differentiated quizzes, lesson plans, parent messages, grading help — just ask.
                </p>
              </div>
            )}

            <div className="flex flex-col gap-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex animate-fade-up ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-card-sm px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-azure-500 text-white'
                        : 'border border-ink-100 bg-ink-100/50 text-ink-800'
                    }`}
                  >
                    {msg.content}
                    {msg.actions && (
                      <div className="mt-3 flex flex-col gap-1.5">
                        {msg.actions.map((action) => (
                          <button
                            key={action.id}
                            className="rounded-pill border border-teal-200 bg-teal-50 px-3 py-1.5 text-left text-[11.5px] font-semibold text-teal-700 transition-all duration-200 hover:border-teal-300 hover:bg-teal-100"
                          >
                            {action.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {demoStage === 'thinking' && (
                <div className="flex justify-start animate-fade-up">
                  <div className="flex items-center gap-1.5 rounded-card-sm border border-ink-100 bg-ink-100/50 px-4 py-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-typing-dot [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-typing-dot [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-typing-dot [animation-delay:300ms]" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-ink-100 p-3">
            <div className="flex items-center gap-2 rounded-pill border border-ink-200 bg-ink-100/40 pl-4 pr-1.5 py-1.5 transition-all focus-within:border-azure-300 focus-within:ring-2 focus-within:ring-azure-100">
              <input
                type="text"
                value={demoStage === 'typing' ? typedText : inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                readOnly={demoStage === 'typing'}
                placeholder="Message your AI Copilot…"
                className="flex-1 bg-transparent text-[12.5px] text-ink-800 placeholder:text-ink-400 focus:outline-none"
              />
              <button
                onClick={handleSend}
                disabled={demoStage === 'typing' || !inputValue.trim()}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-azure-500 text-white transition-all duration-200 hover:bg-azure-600 disabled:opacity-30"
                aria-label="Send message"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
