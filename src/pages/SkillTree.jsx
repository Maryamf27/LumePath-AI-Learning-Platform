import { useMemo, useState } from "react";
import { Check, Lock, Star, Crown, BookOpen, X, Sparkles } from "lucide-react";
import Card from "../components/Card.jsx";
import { skillTree } from "../data/mockData.js";

const UNIT_COLORS = {
  mint: { ring: "#17C3A2", ringSoft: "#D8F7EE", text: "text-mint-600", chip: "bg-mint-100 text-mint-600" },
  primary: { ring: "#6C5CE7", ringSoft: "#E1DCFD", text: "text-primary-600", chip: "bg-primary-100 text-primary-700" },
  sky: { ring: "#3B9CFF", ringSoft: "#DCEFFF", text: "text-sky-500", chip: "bg-sky-100 text-sky-500" },
  amber: { ring: "#FF9114", ringSoft: "#FFEBD1", text: "text-amber-500", chip: "bg-amber-100 text-amber-500" },
};

const OFFSETS = [0, 78, 0, -78];
const NODE_GAP = 118;
const NODE_SIZE = 68;

function NodeIcon({ type, status }) {
  if (status === "locked") return <Lock size={20} strokeWidth={2.4} />;
  if (status === "done") return <Check size={24} strokeWidth={3} />;
  if (type === "boss") return <Crown size={24} strokeWidth={2.2} />;
  if (type === "checkpoint") return <Star size={22} strokeWidth={2.2} />;
  return <BookOpen size={20} strokeWidth={2.2} />;
}

export default function SkillTree() {
  const [selected, setSelected] = useState(null);

  const allNodes = useMemo(() => {
    const list = [];
    let i = 0;
    skillTree.forEach((unit) => {
      unit.nodes.forEach((node) => {
        list.push({ ...node, unitId: unit.id, unitColor: unit.color, unitTitle: unit.title, index: i });
        i++;
      });
    });
    return list;
  }, []);

  const total = allNodes.length;
  const width = 380;
  const height = (total - 1) * NODE_GAP + NODE_SIZE + 40;
  const coords = allNodes.map((n) => ({
    x: width / 2 + OFFSETS[n.index % OFFSETS.length],
    y: 30 + n.index * NODE_GAP,
  }));

  const pathD = coords
    .map((c, i) => (i === 0 ? `M ${c.x} ${c.y}` : `Q ${coords[i - 1].x} ${(coords[i - 1].y + c.y) / 2} ${c.x} ${c.y}`))
    .join(" ");

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
      <Card className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="font-display font-bold text-xl">Python for Data Science</h2>
            <p className="text-ink-faint text-sm mt-0.5">
              Your path adapts as you go — units unlock based on mastery, not just completion.
            </p>
          </div>
        </div>

        <div className="relative mx-auto mt-8" style={{ width, height }}>
          <svg width={width} height={height} className="absolute inset-0" style={{ overflow: "visible" }}>
            <path d={pathD} fill="none" stroke="var(--color-border)" strokeWidth="10" strokeLinecap="round" />
            <path
              d={coords
                .slice(0, allNodes.filter((n) => n.status === "done").length)
                .map((c, i) => (i === 0 ? `M ${c.x} ${c.y}` : `Q ${coords[i - 1].x} ${(coords[i - 1].y + c.y) / 2} ${c.x} ${c.y}`))
                .join(" ")}
              fill="none"
              stroke="var(--color-mint-500)"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>

          {/* unit labels */}
          {skillTree.map((unit) => {
            const firstNode = allNodes.find((n) => n.unitId === unit.id);
            const c = coords[firstNode.index];
            const tone = UNIT_COLORS[unit.color];
            return (
              <div
                key={unit.id}
                className={`absolute -translate-x-1/2 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full ${tone.chip}`}
                style={{ left: width / 2, top: c.y - 56 }}
              >
                {unit.title}
              </div>
            );
          })}

          {allNodes.map((node, i) => {
            const c = coords[i];
            const tone = UNIT_COLORS[node.unitColor];
            const isLocked = node.status === "locked";
            const isActive = node.status === "active";
            const isDone = node.status === "done";
            return (
              <button
                key={node.id}
                onClick={() => !isLocked && setSelected(node)}
                disabled={isLocked}
                style={{
                  left: c.x - NODE_SIZE / 2,
                  top: c.y - NODE_SIZE / 2,
                  width: NODE_SIZE,
                  height: NODE_SIZE,
                  background: isLocked ? "var(--color-surface-alt)" : isDone ? "var(--color-mint-500)" : tone.ring,
                  color: isLocked ? "var(--color-ink-faint)" : "white",
                  boxShadow: isLocked ? "none" : "0 8px 18px -6px rgba(30,27,46,0.3)",
                }}
                className={`absolute rounded-full flex items-center justify-center border-4 border-surface transition-transform hover:scale-105 disabled:hover:scale-100 disabled:cursor-not-allowed ${
                  isActive ? "pulse-node" : ""
                }`}
              >
                <NodeIcon type={node.type} status={node.status} />
              </button>
            );
          })}
        </div>
      </Card>

      <div className="space-y-6">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-primary-500" />
            <h3 className="font-display font-bold text-base">AI path notes</h3>
          </div>
          <p className="text-sm text-ink-soft leading-relaxed">
            Because your accuracy on <span className="font-semibold text-ink">List Comprehensions</span> dipped
            below 65%, the AI tutor slotted an extra practice node before unlocking Data Structures — Dictionaries
            in particular, since it builds directly on it.
          </p>
        </Card>

        <Card className="p-6">
          <h3 className="font-display font-bold text-base mb-3">Legend</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-mint-500 text-white flex items-center justify-center"><Check size={15} strokeWidth={3} /></div>
              <span className="text-ink-soft">Completed</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center pulse-node"><BookOpen size={14} /></div>
              <span className="text-ink-soft">Up next (AI-recommended)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-surface-alt text-ink-faint flex items-center justify-center"><Lock size={14} /></div>
              <span className="text-ink-soft">Locked</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center"><Crown size={14} /></div>
              <span className="text-ink-soft">Boss quiz</span>
            </div>
          </div>
        </Card>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-ink/40 flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-surface rounded-t-3xl sm:rounded-3xl w-full sm:max-w-sm p-6 shadow-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
                style={{ background: UNIT_COLORS[selected.unitColor].ring }}
              >
                <NodeIcon type={selected.type} status={selected.status} />
              </div>
              <button onClick={() => setSelected(null)} className="text-ink-faint hover:text-ink">
                <X size={20} />
              </button>
            </div>
            <p className={`text-xs font-bold uppercase tracking-wide mb-1 ${UNIT_COLORS[selected.unitColor].text}`}>
              {selected.unitTitle}
            </p>
            <h3 className="font-display font-bold text-xl mb-2">{selected.label}</h3>
            <p className="text-sm text-ink-soft mb-6">
              {selected.status === "done"
                ? "You've completed this lesson. Revisit it anytime for extra practice."
                : "Estimated 8 minutes · AI-adapted difficulty based on your recent quizzes."}
            </p>
            <button className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 rounded-xl transition-colors">
              {selected.status === "done" ? "Practice again" : "Start lesson"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
