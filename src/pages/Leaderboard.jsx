import { Trophy, Flame, Medal } from "lucide-react";
import Card from "../components/Card.jsx";
import { leaderboard } from "../data/mockData.js";

const podiumStyle = {
  1: { medal: "#FFD166", ring: "ring-amber-400", height: "h-28" },
  2: { medal: "#C4C7D0", ring: "ring-ink-faint", height: "h-20" },
  3: { medal: "#E0A672", ring: "ring-amber-500", height: "h-16" },
};

export default function Leaderboard() {
  const podium = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);
  const order = [podium[1], podium[0], podium[2]]; // 2nd, 1st, 3rd for center layout

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-1">
          <Trophy size={18} className="text-amber-500" />
          <h2 className="font-display font-bold text-xl">Weekly Leaderboard</h2>
        </div>
        <p className="text-ink-faint text-sm mb-8">Python for Data Science · League: Emerald</p>

        <div className="flex items-end justify-center gap-4 sm:gap-8">
          {order.map((p) => {
            const style = podiumStyle[p.rank];
            return (
              <div key={p.rank} className="flex flex-col items-center">
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-linear-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-display font-bold text-lg ring-4 ${style.ring} mb-2 relative`}
                >
                  {p.name.split(" ").map((n) => n[0]).join("")}
                  <div
                    className="absolute -top-3 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-soft"
                    style={{ background: style.medal }}
                  >
                    {p.rank}
                  </div>
                </div>
                <p className="text-sm font-semibold text-center leading-tight">{p.name.split(" ")[0]}</p>
                <p className="text-xs font-mono text-ink-faint mb-2">{p.xp} XP</p>
                <div className={`w-16 sm:w-20 ${style.height} rounded-t-xl bg-primary-50`} />
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-2 sm:p-3">
        <div className="divide-y divide-border">
          {rest.map((p) => (
            <div
              key={p.rank}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl ${
                p.you ? "bg-primary-50" : ""
              }`}
            >
              <span className="w-6 text-sm font-mono font-bold text-ink-faint text-center">{p.rank}</span>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm shrink-0 ${
                  p.you ? "bg-primary-500 text-white" : "bg-surface-alt text-ink-soft"
                }`}
              >
                {p.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${p.you ? "text-primary-700" : ""}`}>
                  {p.name} {p.you && <span className="text-xs font-medium">(you)</span>}
                </p>
              </div>
              <div className="flex items-center gap-1 text-amber-500 text-xs font-mono font-semibold shrink-0">
                <Flame size={13} fill="currentColor" /> {p.streak}
              </div>
              <span className="text-sm font-mono font-bold w-16 text-right shrink-0">{p.xp} XP</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5 flex items-center gap-4">
        <div className="w-11 h-11 rounded-xl bg-mint-100 text-mint-600 flex items-center justify-center shrink-0">
          <Medal size={20} />
        </div>
        <p className="text-sm text-ink-soft">
          Finish in the <span className="font-semibold text-ink">top 5</span> this week to move up to the
          <span className="font-semibold text-ink"> Sapphire League</span>.
        </p>
      </Card>
    </div>
  );
}
