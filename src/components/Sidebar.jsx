import {
  LayoutDashboard,
  GitBranch,
  Sparkles,
  ListChecks,
  Trophy,
  Flame,
  X,
  GraduationCap,
} from "lucide-react";
import { user } from "../data/mockData.js";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "skilltree", label: "Skill Tree", icon: GitBranch },
  { id: "tutor", label: "AI Tutor", icon: Sparkles },
  { id: "quiz", label: "Quiz Generator", icon: ListChecks },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
];

export default function Sidebar({ active, setActive, mobileNavOpen, setMobileNavOpen }) {
  return (
    <>
      {mobileNavOpen && (
        <div
          className="fixed inset-0 bg-ink/40 z-40 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-surface border-r border-border z-50 flex flex-col
        transition-transform duration-300 lg:translate-x-0
        ${mobileNavOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-6 h-20 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center shadow-pop">
              <GraduationCap size={19} className="text-white" strokeWidth={2.4} />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Lume<span className="text-primary-500">Path</span>
            </span>
          </div>
          <button
            className="lg:hidden text-ink-soft hover:text-ink"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <p className="px-3 text-xs font-semibold tracking-wider text-ink-faint uppercase mb-2">
            Learn
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors
                  ${
                    isActive
                      ? "bg-primary-500 text-white shadow-pop"
                      : "text-ink-soft hover:bg-primary-50 hover:text-primary-700"
                  }`}
              >
                <Icon size={18} strokeWidth={2.2} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4">
          <div className="rounded-2xl bg-linear-to-br from-primary-500 to-primary-700 p-4 text-white shadow-pop">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary-100 mb-2">
              <Flame size={14} className="text-amber-400" fill="currentColor" />
              {user.streak}-day streak
            </div>
            <p className="text-sm font-medium leading-snug text-white/90">
              Keep it going — you're on track to beat last week's XP.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6 py-4 border-t border-border">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold font-display shrink-0"
            style={{ background: user.avatarColor }}
          >
            {user.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{user.name}</p>
            <p className="text-xs text-ink-faint truncate">Level {user.level} · {user.gems} gems</p>
          </div>
        </div>
      </aside>
    </>
  );
}
