import { Menu, Flame, Gem, Bell, Search } from "lucide-react";
import { user } from "../data/mockData.js";

export default function Topbar({ title, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-md border-b border-border">
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            className="lg:hidden text-ink-soft hover:text-ink shrink-0"
            onClick={onMenuClick}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-xl sm:text-2xl tracking-tight truncate">
              {title}
            </h1>
            <p className="text-xs text-ink-faint hidden sm:block">{user.track}</p>
          </div>
        </div>

        <div className="hidden md:flex items-center flex-1 max-w-sm">
          <div className="relative w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              type="text"
              placeholder="Search lessons, topics..."
              className="w-full bg-surface border border-border rounded-full pl-10 pr-4 py-2.5 text-sm placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-primary-300"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 bg-amber-100 text-amber-500 rounded-full px-3 py-1.5">
            <Flame size={15} fill="currentColor" />
            <span className="text-sm font-bold font-mono">{user.streak}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 bg-sky-100 text-sky-500 rounded-full px-3 py-1.5">
            <Gem size={15} />
            <span className="text-sm font-bold font-mono">{user.gems}</span>
          </div>
          <button className="relative w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-ink-soft hover:text-primary-600 hover:border-primary-300 transition-colors">
            <Bell size={17} />
            <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-coral-500" />
          </button>
        </div>
      </div>
    </header>
  );
}
