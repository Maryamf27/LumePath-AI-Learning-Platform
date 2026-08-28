import { useState } from "react";
import { Sparkles, Check, X, RotateCcw, Target, ArrowRight } from "lucide-react";
import Card from "../components/Card.jsx";
import { quizBank, weakTopics } from "../data/mockData.js";

const TOPICS = Object.keys(quizBank);
const COUNTS = [3, 5, 8];

export default function QuizGenerator() {
  const [stage, setStage] = useState("setup"); // setup | generating | quiz | result
  const [topic, setTopic] = useState(TOPICS[0]);
  const [count, setCount] = useState(3);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [answers, setAnswers] = useState([]);

  function generate() {
    setStage("generating");
    setTimeout(() => {
      const bank = quizBank[topic];
      const qs = Array.from({ length: count }, (_, i) => bank[i % bank.length]);
      setQuestions(qs);
      setCurrent(0);
      setAnswers([]);
      setSelectedOpt(null);
      setStage("quiz");
    }, 1200);
  }

  function pickOption(idx) {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    const correct = idx === questions[current].answer;
    setAnswers((a) => [...a, correct]);
  }

  function next() {
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
      setSelectedOpt(null);
    } else {
      setStage("result");
    }
  }

  function restart() {
    setStage("setup");
  }

  const score = answers.filter(Boolean).length;

  return (
    <div className="max-w-2xl mx-auto">
      {stage === "setup" && (
        <div className="space-y-6">
          <Card className="p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={18} className="text-primary-500" />
              <h2 className="font-display font-bold text-xl">AI Quiz Generator</h2>
            </div>
            <p className="text-ink-faint text-sm mb-6">
              Pick a topic and let the AI tutor build a quiz calibrated to your recent performance.
            </p>

            <p className="text-sm font-semibold mb-2.5">Topic</p>
            <div className="grid grid-cols-2 gap-2.5 mb-6">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTopic(t)}
                  className={`text-sm font-medium rounded-xl border px-4 py-3 text-left transition-colors ${
                    topic === t
                      ? "border-primary-500 bg-primary-50 text-primary-700"
                      : "border-border bg-surface hover:border-primary-300"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <p className="text-sm font-semibold mb-2.5">Number of questions</p>
            <div className="flex gap-2.5 mb-8">
              {COUNTS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCount(c)}
                  className={`w-14 h-11 rounded-xl border text-sm font-mono font-bold transition-colors ${
                    count === c
                      ? "border-primary-500 bg-primary-50 text-primary-700"
                      : "border-border bg-surface hover:border-primary-300"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <button
              onClick={generate}
              className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3.5 rounded-xl shadow-pop transition-colors inline-flex items-center justify-center gap-2"
            >
              <Sparkles size={16} /> Generate quiz
            </button>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Target size={15} className="text-coral-500" />
              <h3 className="font-display font-bold text-sm">Recommended focus</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {weakTopics.map((t) => (
                <button
                  key={t.topic}
                  onClick={() => TOPICS.includes(t.topic) && setTopic(t.topic)}
                  className="text-xs font-medium text-coral-600 bg-coral-100 rounded-full px-3 py-1.5"
                >
                  {t.topic} · {t.mastery}%
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}

      {stage === "generating" && (
        <Card className="p-10 flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary-500 flex items-center justify-center text-white float-slow">
            <Sparkles size={24} />
          </div>
          <div>
            <p className="font-display font-bold text-lg mb-1">Building your quiz...</p>
            <p className="text-ink-faint text-sm">Calibrating difficulty on {topic} based on your history</p>
          </div>
        </Card>
      )}

      {stage === "quiz" && questions.length > 0 && (
        <Card className="p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-semibold text-primary-600 bg-primary-50 rounded-full px-3 py-1">
              {topic}
            </span>
            <span className="text-xs font-mono font-semibold text-ink-faint">
              {current + 1} / {questions.length}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-surface-alt overflow-hidden mb-6">
            <div
              className="h-full bg-primary-500 rounded-full transition-all duration-300"
              style={{ width: `${((current + (selectedOpt !== null ? 1 : 0)) / questions.length) * 100}%` }}
            />
          </div>

          <h3 className="font-display font-bold text-lg mb-6 leading-snug">{questions[current].q}</h3>

          <div className="space-y-3 mb-6">
            {questions[current].options.map((opt, idx) => {
              const isCorrect = idx === questions[current].answer;
              const isPicked = idx === selectedOpt;
              let style = "border-border bg-surface hover:border-primary-300";
              if (selectedOpt !== null) {
                if (isCorrect) style = "border-mint-500 bg-mint-100 text-mint-600";
                else if (isPicked) style = "border-coral-500 bg-coral-100 text-coral-600";
                else style = "border-border bg-surface opacity-60";
              }
              return (
                <button
                  key={idx}
                  onClick={() => pickOption(idx)}
                  className={`w-full text-left text-sm font-medium rounded-xl border px-4 py-3.5 flex items-center justify-between transition-colors ${style}`}
                >
                  {opt}
                  {selectedOpt !== null && isCorrect && <Check size={17} />}
                  {selectedOpt !== null && isPicked && !isCorrect && <X size={17} />}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <button
              onClick={next}
              className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
            >
              {current + 1 < questions.length ? "Next question" : "See results"}
              <ArrowRight size={15} />
            </button>
          )}
        </Card>
      )}

      {stage === "result" && (
        <Card className="p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-linear-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center mx-auto mb-4 shadow-pop">
            <span className="font-display font-bold text-xl">{Math.round((score / questions.length) * 100)}%</span>
          </div>
          <h2 className="font-display font-bold text-xl mb-1">
            {score}/{questions.length} correct
          </h2>
          <p className="text-ink-faint text-sm mb-6 max-w-sm mx-auto">
            {score / questions.length >= 0.7
              ? `Nice work — ${topic} mastery has been updated. The AI tutor will space out review over the next few days.`
              : `${topic} still needs reinforcement. The AI tutor added a review lesson before your next quiz attempt.`}
          </p>
          <button
            onClick={restart}
            className="inline-flex items-center gap-2 bg-primary-50 hover:bg-primary-100 text-primary-700 font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            <RotateCcw size={15} /> Try another quiz
          </button>
        </Card>
      )}
    </div>
  );
}
