export const user = {
  name: "Aiman Raza",
  handle: "@aiman",
  level: 12,
  xp: 3420,
  xpToNext: 4000,
  streak: 14,
  gems: 860,
  avatarColor: "#6C5CE7",
  track: "Python for Data Science",
};

export const weeklyActivity = [
  { day: "Mon", xp: 120 },
  { day: "Tue", xp: 90 },
  { day: "Wed", xp: 160 },
  { day: "Thu", xp: 60 },
  { day: "Fri", xp: 200 },
  { day: "Sat", xp: 40 },
  { day: "Sun", xp: 150 },
];

export const weakTopics = [
  { topic: "Recursion", mastery: 38, reason: "3 missed questions on base cases", color: "coral" },
  { topic: "Dictionaries", mastery: 52, reason: "Slower response time on nested lookups", color: "amber" },
  { topic: "List Comprehensions", mastery: 61, reason: "Mixed accuracy on conditional filters", color: "amber" },
];

export const skillTree = [
  {
    id: "unit1",
    title: "Python Basics",
    color: "mint",
    nodes: [
      { id: "n1", label: "Variables", status: "done", type: "lesson" },
      { id: "n2", label: "Data Types", status: "done", type: "lesson" },
      { id: "n3", label: "Operators", status: "done", type: "quiz" },
      { id: "n4", label: "Checkpoint", status: "done", type: "checkpoint" },
    ],
  },
  {
    id: "unit2",
    title: "Control Flow",
    color: "primary",
    nodes: [
      { id: "n5", label: "Conditionals", status: "done", type: "lesson" },
      { id: "n6", label: "Loops", status: "done", type: "lesson" },
      { id: "n7", label: "List Comprehensions", status: "active", type: "lesson" },
      { id: "n8", label: "Checkpoint", status: "locked", type: "checkpoint" },
    ],
  },
  {
    id: "unit3",
    title: "Data Structures",
    color: "sky",
    nodes: [
      { id: "n9", label: "Lists & Tuples", status: "locked", type: "lesson" },
      { id: "n10", label: "Dictionaries", status: "locked", type: "lesson" },
      { id: "n11", label: "Sets", status: "locked", type: "lesson" },
      { id: "n12", label: "Checkpoint", status: "locked", type: "checkpoint" },
    ],
  },
  {
    id: "unit4",
    title: "Functions & Recursion",
    color: "amber",
    nodes: [
      { id: "n13", label: "Functions", status: "locked", type: "lesson" },
      { id: "n14", label: "Recursion", status: "locked", type: "lesson" },
      { id: "n15", label: "Boss Quiz", status: "locked", type: "boss" },
    ],
  },
];

export const leaderboard = [
  { rank: 1, name: "Zara Khan", xp: 5120, streak: 41, you: false },
  { rank: 2, name: "Hamza Iqbal", xp: 4890, streak: 22, you: false },
  { rank: 3, name: "Wania Sheikh", xp: 4460, streak: 30, you: false },
  { rank: 4, name: "Aiman Raza", xp: 3420, streak: 14, you: true },
  { rank: 5, name: "Bilal Ahmed", xp: 3210, streak: 9, you: false },
  { rank: 6, name: "Noor Fatima", xp: 2990, streak: 12, you: false },
  { rank: 7, name: "Usman Tariq", xp: 2740, streak: 5, you: false },
];

export const chatSeed = [
  {
    role: "ai",
    text: "Hey Aiman! I noticed recursion has been tricky this week — want to break down base cases with a quick example before your next lesson?",
  },
  {
    role: "user",
    text: "Yeah, I keep forgetting when to stop the recursive calls.",
  },
  {
    role: "ai",
    text: "Totally normal. Think of the base case as the 'exit door' — every recursive function needs one, or it calls itself forever. Want me to generate 3 practice questions on this?",
  },
];

export const quizBank = {
  Recursion: [
    {
      q: "What happens if a recursive function has no base case?",
      options: ["It runs once", "It causes infinite recursion", "It returns None", "It becomes a loop"],
      answer: 1,
    },
    {
      q: "What is the base case in a factorial function?",
      options: ["factorial(0) = 1", "factorial(n) = n", "factorial(1) = 0", "There is none"],
      answer: 0,
    },
    {
      q: "Which keyword lets a Python function call itself?",
      options: ["self", "return", "the function's own name", "recurse"],
      answer: 2,
    },
  ],
  Dictionaries: [
    {
      q: "How do you safely get a value with a default if the key is missing?",
      options: ["dict.get(key, default)", "dict[key] or default", "dict.fetch(key)", "dict.default(key)"],
      answer: 0,
    },
    {
      q: "What does dict.items() return?",
      options: ["Keys only", "Values only", "Key-value pairs", "A list of dicts"],
      answer: 2,
    },
  ],
};

export const badges = [
  { label: "7-Day Streak", icon: "flame", earned: true },
  { label: "Quiz Master", icon: "award", earned: true },
  { label: "Early Bird", icon: "sunrise", earned: true },
  { label: "Perfect Week", icon: "star", earned: false },
  { label: "Night Owl", icon: "moon", earned: false },
];
