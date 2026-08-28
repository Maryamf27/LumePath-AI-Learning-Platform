# LumePath — AI Learning Platform (Frontend)

Frontend-only UI for an AI learning platform (Duolingo + Notion + AI tutor), built with
**React + Vite + Tailwind CSS v4**. All data is mocked in `src/data/mockData.js` — no
backend yet.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To produce a production build:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/     Sidebar, Topbar, Card (shared UI)
  pages/
    Dashboard.jsx       Learning dashboard: XP ring, weekly progress chart,
                         streak tracker, weak-topic detection, badges
    SkillTree.jsx        Duolingo-style winding skill path with locked/active/
                         done/boss nodes, grouped into units, node detail modal
    AiTutor.jsx          Chat-style AI tutor with suggested prompts and a
                         "why this plan" panel explaining path changes
    QuizGenerator.jsx   Topic + question-count picker → generated quiz flow →
                         scored results with mastery feedback
    Leaderboard.jsx     Weekly podium (top 3) + ranked list, current user highlighted
  data/mockData.js      All mock content: user, skill tree, quiz bank, leaderboard,
                         weak topics, chat seed, badges
  index.css              Design tokens (Tailwind v4 @theme): colors, fonts, shadows
```

## Design system

- **Palette**: soft lavender background (`#F6F5FB`), indigo/violet primary (`#6C5CE7`),
  mint for progress/success, amber for streaks/XP, coral for weak-topic alerts.
- **Type**: Space Grotesk (display/headings), Inter (body), JetBrains Mono (stats, XP,
  scores).
- **Signature element**: the Skill Tree — an SVG-driven winding path (like Duolingo)
  that groups lessons into color-coded units, shows an animated pulse on the
  AI-recommended "next" node, and fills in as mastery is completed.

## Wiring to a real backend

Everything is driven by `src/data/mockData.js` and local component state. To connect a
real API:

- Replace the static imports from `mockData.js` with data fetched on mount (e.g. via
  `fetch`/React Query) inside each page.
- `AiTutor.jsx`'s `send()` function currently picks a random canned reply — swap that
  timeout for a real call to your AI tutor endpoint.
- `QuizGenerator.jsx`'s `generate()` builds questions from the local `quizBank` — swap
  for a call to your quiz-generation endpoint, keyed by topic + weak-topic signals.
- The skill tree's `status` field (`done` / `active` / `locked`) is meant to be driven
  by your adaptive-path logic on the backend.

## Notes

- No backend, auth, or persistence — UI/state only, as requested.
- Fully responsive: collapses to a mobile drawer nav below `lg` breakpoint.
- Built to respect `prefers-reduced-motion` for the pulsing node / floating animations.
