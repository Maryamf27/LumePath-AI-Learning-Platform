import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid } from "recharts";
import { Flame, Target, TrendingUp, ArrowUpRight, Award, Sunrise, Star, Moon, Zap } from "lucide-react";
import Card from "../components/Card.jsx";
import { user, weeklyActivity, weakTopics, badges } from "../data/mockData.js";

const badgeIcons = { flame: Flame, award: Award, sunrise: Sunrise, star: Star, moon: Moon };
const topicTone = {
  coral: { bg: "bg-coral-100", text: "text-coral-600", bar: "bg-coral-500" },
  amber: { bg: "bg-amber-100", text: "text-amber-500", bar: "bg-amber-400" },
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink text-white text-xs font-medium rounded-lg px-3 py-2 shadow-pop">
      {label} · {payload[0].value} XP
    </div>
  );
}

export default function Dashboard({ setActive }) {
  const xpPct = Math.round((user.xp / user.xpToNext) * 100);
  const circumference = 2 * Math.PI * 54;
  const dashOffset = circumference * (1 - xpPct / 100);

  return (
    <div className="space-y-6">
      {/* Greeting + XP ring */}
      <Card className="p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-primary-50 blur-2xl" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <p className="text-sm font-semibold text-primary-600 mb-1">Welcome back</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-2">
              Good to see you, {user.name.split(" ")[0]} 👋
            </h2>
            <p className="text-ink-soft text-sm max-w-md">
              Your AI tutor adjusted today's path — recursion practice moved earlier since your
              accuracy dipped this week.
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              <button
                onClick={() => setActive("skilltree")}
                className="inline-flex items-center gap-1.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-pop transition-colors"
              >
                Continue learning
                <ArrowUpRight size={15} />
              </button>
              <button
                onClick={() => setActive("tutor")}
                className="inline-flex items-center gap-1.5 bg-primary-50 hover:bg-primary-100 text-primary-700 text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
              >
                Ask AI tutor
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6 shrink-0 mx-auto lg:mx-0">
            <div className="relative w-32 h-32 shrink-0">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="54" fill="none" stroke="var(--color-primary-100)" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="54" fill="none"
                  stroke="var(--color-primary-500)" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: "stroke-dashoffset 1s ease" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-bold text-2xl">{user.level}</span>
                <span className="text-[11px] text-ink-faint font-medium">Level</span>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-ink-faint font-medium">XP progress</p>
                <p className="font-mono font-bold text-lg">
                  {user.xp}
                  <span className="text-ink-faint font-medium text-sm"> / {user.xpToNext}</span>
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-amber-500">
                <Flame size={16} fill="currentColor" />
                <span className="font-mono font-bold text-sm">{user.streak} day streak</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly activity chart */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-display font-bold text-lg">Weekly progress</h3>
            <span className="inline-flex items-center gap-1 text-mint-600 text-xs font-semibold bg-mint-100 rounded-full px-2.5 py-1">
              <TrendingUp size={13} /> +18% vs last week
            </span>
          </div>
          <p className="text-ink-faint text-sm mb-4">XP earned per day</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity} barCategoryGap="28%">
                <CartesianGrid vertical={false} stroke="var(--color-border)" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--color-ink-faint)", fontSize: 12, fontFamily: "Inter" }}
                />
                <Tooltip cursor={{ fill: "var(--color-primary-50)" }} content={<CustomTooltip />} />
                <Bar dataKey="xp" radius={[8, 8, 8, 8]} fill="var(--color-primary-500)" maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Streak calendar-ish */}
        <Card className="p-6">
          <h3 className="font-display font-bold text-lg mb-1">Streak</h3>
          <p className="text-ink-faint text-sm mb-4">Last 7 days</p>
          <div className="flex items-center justify-between mb-5">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    i < 6 ? "bg-amber-400 text-white" : "bg-primary-50 text-primary-400"
                  }`}
                >
                  {i < 6 ? <Flame size={14} fill="currentColor" /> : <span className="text-[10px] font-bold">?</span>}
                </div>
                <span className="text-[10px] text-ink-faint font-medium">{d}</span>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-amber-100 p-3.5 flex items-center gap-3">
            <Zap size={18} className="text-amber-500 shrink-0" fill="currentColor" />
            <p className="text-xs text-amber-600 font-medium leading-snug">
              1 lesson today keeps your {user.streak}-day streak alive.
            </p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weak topic detection */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center gap-2 mb-1">
            <Target size={17} className="text-coral-500" />
            <h3 className="font-display font-bold text-lg">Weak topics detected</h3>
          </div>
          <p className="text-ink-faint text-sm mb-5">
            Your AI tutor is watching accuracy and speed to flag where you need review.
          </p>
          <div className="space-y-4">
            {weakTopics.map((t) => {
              const tone = topicTone[t.color];
              return (
                <div key={t.topic} className="flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl ${tone.bg} ${tone.text} flex items-center justify-center font-mono font-bold text-sm shrink-0`}>
                    {t.mastery}%
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-semibold truncate">{t.topic}</p>
                      <span className={`text-[11px] font-semibold ${tone.text}`}>{t.mastery}% mastery</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-surface-alt overflow-hidden mb-1">
                      <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${t.mastery}%` }} />
                    </div>
                    <p className="text-xs text-ink-faint">{t.reason}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <button
            onClick={() => setActive("quiz")}
            className="mt-5 w-full text-center text-sm font-semibold text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-xl py-2.5 transition-colors"
          >
            Generate a focused quiz on these topics
          </button>
        </Card>

        {/* Badges */}
        <Card className="p-6">
          <h3 className="font-display font-bold text-lg mb-1">Badges</h3>
          <p className="text-ink-faint text-sm mb-5">3 of {badges.length} earned</p>
          <div className="grid grid-cols-3 gap-3">
            {badges.map((b) => {
              const Icon = badgeIcons[b.icon];
              return (
                <div key={b.label} className="flex flex-col items-center gap-2 text-center">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                      b.earned ? "bg-linear-to-br from-primary-500 to-primary-700 text-white shadow-pop" : "bg-surface-alt text-ink-faint"
                    }`}
                  >
                    <Icon size={20} strokeWidth={2.2} />
                  </div>
                  <span className="text-[11px] font-medium text-ink-soft leading-tight">{b.label}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
