import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, Target, BookOpen, Lightbulb, Bot } from "lucide-react";
import Card from "../components/Card.jsx";
import { chatSeed, user, weakTopics } from "../data/mockData.js";

const SUGGESTIONS = [
  { icon: Target, label: "Explain recursion base cases" },
  { icon: BookOpen, label: "Give me a personalized lesson plan" },
  { icon: Lightbulb, label: "Why did my path change today?" },
];

const AI_REPLIES = [
  "Good question. Let's slow down: a base case is the condition where a recursive function stops calling itself and returns a direct answer instead of recursing further. Want a walkthrough with factorial(4)?",
  "Here's a focused plan for today: 10 min recursion drills, a 5-question quiz on base cases, then a review of dictionaries since it's trending weaker. I'll re-check your accuracy after each step and adjust.",
  "Your path shifted because your last 3 quiz attempts on List Comprehensions dropped below 65% accuracy. I moved a short refresher ahead of Dictionaries since the two topics build on each other.",
];

export default function AiTutor() {
  const [messages, setMessages] = useState(chatSeed);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function send(text) {
    const content = text ?? input;
    if (!content.trim()) return;
    setMessages((m) => [...m, { role: "user", text: content }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = AI_REPLIES[Math.floor(Math.random() * AI_REPLIES.length)];
      setMessages((m) => [...m, { role: "ai", text: reply }]);
      setTyping(false);
    }, 1100);
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6 h-[calc(100vh-160px)] xl:h-[calc(100vh-140px)]">
      <Card className="flex flex-col overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
          <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white shrink-0">
            <Bot size={19} />
          </div>
          <div>
            <p className="font-display font-bold text-sm">AI Tutor</p>
            <p className="text-xs text-mint-600 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-mint-500 inline-block" /> Online · adapts to {user.name.split(" ")[0]}'s pace
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-primary-500 text-white rounded-br-md"
                    : "bg-surface-alt text-ink rounded-bl-md"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-surface-alt rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-ink-faint animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-ink-faint animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-ink-faint animate-bounce" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="px-6 pb-3 flex gap-2 overflow-x-auto">
          {SUGGESTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.label}
                onClick={() => send(s.label)}
                className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 rounded-full px-3.5 py-2 transition-colors"
              >
                <Icon size={13} /> {s.label}
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-2 bg-surface-alt rounded-full pl-4 pr-1.5 py-1.5">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask your AI tutor anything..."
              className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-ink-faint"
            />
            <button
              onClick={() => send()}
              className="w-9 h-9 rounded-full bg-primary-500 hover:bg-primary-600 text-white flex items-center justify-center shrink-0 transition-colors"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      </Card>

      <div className="space-y-6 overflow-y-auto">
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={15} className="text-primary-500" />
            <h3 className="font-display font-bold text-sm">Today's personalized plan</h3>
          </div>
          <ol className="space-y-3 text-sm">
            {["Recursion warm-up (5 min)", "Quiz: base cases (5 Qs)", "Dictionaries refresher (8 min)"].map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-700 text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-ink-soft">{step}</span>
              </li>
            ))}
          </ol>
        </Card>

        <Card className="p-5">
          <h3 className="font-display font-bold text-sm mb-3">Why this plan?</h3>
          <div className="space-y-3">
            {weakTopics.slice(0, 2).map((t) => (
              <div key={t.topic} className="text-xs">
                <p className="font-semibold text-ink mb-0.5">{t.topic} · {t.mastery}%</p>
                <p className="text-ink-faint leading-snug">{t.reason}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
