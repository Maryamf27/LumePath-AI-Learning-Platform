import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SkillTree from "./pages/SkillTree.jsx";
import AiTutor from "./pages/AiTutor.jsx";
import QuizGenerator from "./pages/QuizGenerator.jsx";
import Leaderboard from "./pages/Leaderboard.jsx";

const PAGES = {
  dashboard: { label: "Dashboard", component: Dashboard },
  skilltree: { label: "Skill Tree", component: SkillTree },
  tutor: { label: "AI Tutor", component: AiTutor },
  quiz: { label: "Quiz Generator", component: QuizGenerator },
  leaderboard: { label: "Leaderboard", component: Leaderboard },
};

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const ActivePage = PAGES[active].component;

  return (
    <div className="min-h-screen bg-bg font-body text-ink flex">
      <Sidebar
        active={active}
        setActive={(id) => {
          setActive(id);
          setMobileNavOpen(false);
        }}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
      />

      <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
        <Topbar title={PAGES[active].label} onMenuClick={() => setMobileNavOpen(true)} />
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 lg:py-8 max-w-350 w-full mx-auto">
          <ActivePage setActive={setActive} />
        </main>
      </div>
    </div>
  );
}
