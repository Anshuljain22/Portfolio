export const LENSES = [
  { id: "self", tab: "Self", sub: "how I read me" },
  { id: "friend", tab: "Friend", sub: "how a friend reads me" },
  { id: "recruiter", tab: "Recruiter", sub: "how the work reads me" },
] as const;

export type LensId = (typeof LENSES)[number]["id"];

export type Voice = {
  kicker: string;
  title: string;
  lede: string;
  note: string;
  verdict: string;
};

export const PERSON = {
  name: "Anshul Jain",
  role: "AI/ML & Data Engineer · builder by temperament",
  base: "Raipur, CG, IN",
  since: "Vol. 01 — 2026",
};

export const TICKER = [
  "currently",
  "interning — Exascale AI (HSL ERP & CredAIS)",
  "reading — The Almanack of Naval Ravikant",
  "playing — Clair Obscur: Expedition 33 & RDR2",
  "listening — The Weeknd, Fred again.., KR$NA, Chaar Diwari",
  "rewatching — Frieren & Dark",
  "building — Kafka + Iceberg Lakehouse & LangGraph agents",
  "gym, good food, mountain treks, fast cars",
];

export const HERO: Record<LensId, Voice> = {
  self: {
    kicker: "A catalogue of one person",
    title: "I build intelligent systems, and I never skip a good story.",
    lede: "I'm Anshul — Data Science & AI/ML engineer from Raipur, CG (VIT CSE '26, 8.61 CGPA). This page puts the whole person in one place: streaming lakehouses and LLMs, gym discipline, mountain treks, and the anime, films, and games I'd defend at 2 a.m.",
    note: "Started at VIT, sharpened at C-DAC and Exascale AI. Still shipping, still lifting, still looking for the next trek.",
    verdict: "Ongoing",
  },
  friend: {
    kicker: "A catalogue of one person",
    title: "Gym, good food, long drives, and 100% commitment to the bit.",
    lede: "Anshul is the guy who will debug your LangGraph agent, hit a heavy gym session, queue up Fred again.. or KR$NA in the car, and convince the whole group to go trekking in Manali on zero sleep.",
    note: "Ask him about Goa, Pondicherry, or why Dark is the greatest sci-fi show ever written.",
    verdict: "Keep him",
  },
  recruiter: {
    kicker: "A catalogue of one person",
    title: "Data Science & AI/ML Engineer. End-to-end pipelines to GenAI.",
    lede: "B.Tech CSE (VIT, CGPA 8.61) with Data Science internships at Exascale AI and C-DAC, plus an IEEE publication on securing LLM-generated code. Experienced across Kafka/PySpark/Iceberg lakehouses, LangChain/LangGraph agents, and TensorFlow/PyTorch.",
    note: "Open to Data Science, ML Engineering, and GenAI roles. Based in Raipur, CG — open to remote & relocation.",
    verdict: "Available",
  },
};

export const ENGINEER: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 01 — The Engineer",
    title: "What I actually build with data and models",
    lede: "I like the full stack of intelligence: ingesting messy real-world streams with Kafka and Iceberg, cleaning 41 years of climate arrays with xarray, and putting a 14-tool Gemini LangGraph agent on top so anyone can ask questions in plain English.",
    note: "Every metric below is from real runs: R² = 0.9655 on C-DAC climate data, 14 analytical tools on Spotify Lakehouse, and production ERP categorization at Exascale AI.",
    verdict: "Ships end-to-end",
  },
  friend: {
    kicker: "Specimen 01 — The Engineer",
    title: "The part that turns caffeine into pipelines",
    lede: "He builds Spotify analytics agents just because he wanted to understand his own listening habits, and turns raw industrial ERP descriptions into clean categories for fun. Also published an IEEE paper while still in college.",
    note: "Do not ask him about data leakage unless you have twenty minutes.",
    verdict: "Scary consistent",
  },
  recruiter: {
    kicker: "Specimen 01 — The Engineer",
    title: "Experience & technical range",
    lede: "Hands-on across Data Engineering (Kafka, PySpark, Apache Iceberg, PostgreSQL, Debezium), GenAI/LLMs (LangChain, LangGraph, RAG, ChromaDB, Gemini, Gemma 2-9b), and Deep Learning (TensorFlow, PyTorch, stacked LSTMs).",
    note: "IEEE Conference Publication: Securing LLM-Generated Code with Iterative Static Analysis and LLM Review.",
    verdict: "Strong hire",
  },
};

export const VIEWER: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 02 — The Viewer",
    title: "Anime, films, and series that set the bar",
    lede: "I love stories with scale, tension, and payoff — whether it's Attack on Titan's foreshadowing, Dark's time-travel architecture, Interstellar's score, or The Office on a quiet night.",
    note: "From Naruto and Haikyuu!! hype to Frieren's quiet melancholy and Dune: Part Two in IMAX.",
    verdict: "Rewatch certified",
  },
  friend: {
    kicker: "Specimen 02 — The Viewer",
    title: "The watchlist curator",
    lede: "He will pitch you Dark with a whiteboard diagram, cry at Frieren, quote The Office, and put on Spider-Man: Into the Spider-Verse just for the animation frames. Zero skips on Arcane.",
    note: "If he says 'watch Cyberpunk: Edgerunners, it's only 10 episodes', prepare for emotional damage.",
    verdict: "Elite taste",
  },
  recruiter: {
    kicker: "Specimen 02 — The Viewer",
    title: "Pattern recognition off the clock",
    lede: "Drawn to tight systems and narrative craft — from non-linear storytelling in Inception and Dark to the visual craft of Arcane and Spider-Verse.",
    note: "Appreciates pacing, structure, and details that hold up on a second pass.",
    verdict: "Detail-oriented",
  },
};

export const PLAYER: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 03 — The Player",
    title: "The play log, unabridged",
    lede: "I gravitate toward massive, unforgettable worlds and combat that feels earned — Red Dead Redemption 2, God of War (2018 & Ragnarök), Clair Obscur: Expedition 33 — balanced with Minecraft and Fortnite squads with friends.",
    note: "Story-first when solo, competitive and loud when the squad is online.",
    verdict: "950+ hours logged",
  },
  friend: {
    kicker: "Specimen 03 — The Player",
    title: "One more drop, one more boss",
    lede: "He'll spend 180 hours roaming in RDR2 admiring the scenery, lock in for Valkyrie fights in God of War, and still hop into Fortnite or Minecraft with the boys at midnight.",
    note: "Currently obsessed with Expedition 33.",
    verdict: "Always squad-ready",
  },
  recruiter: {
    kicker: "Specimen 03 — The Player",
    title: "Strategy, persistence, and co-op",
    lede: "Drawn to high-craft narrative RPGs and fast-paced team coordination. Patience for complex mechanics and boss patterns translates well to debugging distributed pipelines.",
    note: "Team player in co-op, methodical solo.",
    verdict: "Persistent",
  },
};

export const TRAVELLER: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 04 — The Traveller",
    title: "Mountains, coastal drives, and adrenaline",
    lede: "Give me a mountain trek in Manali or Shimla, an adrenaline-rush activity, or a spontaneous drive to Goa or Pondicherry with friends and good food. That's where I reset.",
    note: "Best trips always involve a car, great music (The Weeknd / Fred again.. / Chaar Diwari), and zero strict itinerary.",
    verdict: "Always packed",
  },
  friend: {
    kicker: "Specimen 04 — The Traveller",
    title: "Finds the trek and the best food spot",
    lede: "If there's a steep trail in Himachal or a coastal road in Goa/Pondi, Anshul is already driving. Never says no to an adrenaline activity or a late-night food detour.",
    note: "Playlist duty is permanently his.",
    verdict: "Top trip planner",
  },
  recruiter: {
    kicker: "Specimen 04 — The Traveller",
    title: "Adaptability & energy",
    lede: "Comfortable navigating new cities (from Raipur to Vellore for VIT, and trips across India). Balances high-intensity work sprints with outdoor trekking and fitness.",
    note: "Open to relocation and travel for the right team.",
    verdict: "Mobile & adaptable",
  },
};

export const COUNSELLOR: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 05 — The Counsellor",
    title: "Notes from the gym, books, and pipelines",
    lede: "Principles shaped by The Almanack of Naval Ravikant, Game of Thrones, training consistently, and shipping real ML & data systems.",
    note: "Short, practical, and tested.",
    verdict: "Work in progress",
  },
  friend: {
    kicker: "Specimen 05 — The Counsellor",
    title: "Real talk between sets",
    lede: "Half of these come from Naval's Almanack, the other half come from debugging at 2 a.m. or talking life over good food after a workout.",
    note: "Actually follows through on the gym rule.",
    verdict: "Grounded",
  },
  recruiter: {
    kicker: "Specimen 05 — The Counsellor",
    title: "Working principles",
    lede: "How I approach engineering: clean data first, deterministic guardrails around LLMs, honest benchmarks, and consistent daily execution.",
    note: "Applied across Exascale AI, C-DAC, and independent research.",
    verdict: "Clear judgement",
  },
};

/* ---------- shared content ---------- */

export const RADAR = [
  { axis: "GenAI & LLMs", value: 94 },
  { axis: "Data Engineering", value: 88 },
  { axis: "Deep Learning", value: 90 },
  { axis: "Python & SQL", value: 95 },
  { axis: "MLOps & APIs", value: 82 },
  { axis: "Research", value: 86 },
];

export const STACK = [
  { domain: "Languages", items: "Python, Java, SQL, C++, R", years: 4, comfort: 95 },
  { domain: "GenAI & LLMs", items: "LangChain, LangGraph, RAG, ChromaDB, Gemini, Gemma 2-9b", years: 2, comfort: 94 },
  { domain: "AI / ML", items: "TensorFlow, PyTorch, Keras, Scikit-learn, Hugging Face", years: 3, comfort: 90 },
  { domain: "Data Engineering", items: "Apache Spark, PySpark, Kafka, Iceberg, Debezium, PostgreSQL", years: 2, comfort: 88 },
  { domain: "Tools & Viz", items: "Docker, Git, FastAPI, Flask, Power BI, xarray", years: 3, comfort: 85 },
  { domain: "Reading & Craft", items: "The Almanack of Naval Ravikant, ASOIAF (GoT)", years: 4, comfort: 82 },
];

export const PROJECTS = [
  {
    no: "01",
    name: "Spotify Data Lakehouse & Agentic Analytics",
    year: "2025 — 2026",
    role: "Data Eng & GenAI · End-to-End",
    blurb:
      "Streaming lakehouse using Python, Spotify Web API, Kafka, Spark Structured Streaming, Apache Iceberg, and PostgreSQL — topped with a Gemini-powered LangGraph agent with 14 analytical tools & MusicBrainz enrichment.",
    stack: "Kafka · PySpark · Iceberg · LangGraph · Gemini",
    metric: "14 analytical agent tools",
  },
  {
    no: "02",
    name: "Indian Food Knowledge Assistant",
    year: "2025",
    role: "GenAI & RAG · Solo",
    blurb:
      "Specialized Indian food & nutrition chatbot built with LangChain, fine-tuned Gemma 2-9b, ChromaDB, and all-MiniLM-L6-v2 embeddings — featuring voice-to-text, dietary profiles, and calorie tracking.",
    stack: "LangChain · Gemma 2-9b · ChromaDB · RAG",
    metric: "Domain-tuned RAG + Voice",
  },
  {
    no: "03",
    name: "Exascale AI — HSL ERP & CredAIS",
    year: "Oct 2026 — Present",
    role: "Data Science Intern",
    blurb:
      "Cleaned industrial datasets for HSL ERP, deployed an AI-powered item auto-categorization system (NLP, ML, LLMs), and built interactive Power BI dashboards for the CredAIS Data Analytics Platform.",
    stack: "NLP · ML · LLMs · Power BI",
    metric: "Production ERP deployment",
  },
  {
    no: "04",
    name: "C-DAC Climate Forecasting & IEEE Paper",
    year: "2025",
    role: "Data Science Intern & Author",
    blurb:
      "Trained a stacked LSTM on 41 years of NCMRWF IMDAA climate data for 3h-ahead temperature forecasting (R² = 0.9655, MAE = 1.06 K). Published an IEEE paper on securing LLM-generated code with static analysis.",
    stack: "TensorFlow · LSTM · xarray · IEEE",
    metric: "R² = 0.9655 · 1 IEEE Paper",
  },
];

export type MediaItem = {
  title: string;
  year: string;
  maker: string;
  medium: "Film" | "Anime" | "Series";
  verdict: string;
  stamp: string;
  rewatch: string;
};

export const WATCHLIST: MediaItem[] = [
  {
    title: "Attack on Titan",
    year: "2013",
    maker: "WIT / MAPPA",
    medium: "Anime",
    verdict: "Unmatched foreshadowing and scale. Peak storytelling from start to finish.",
    stamp: "Essential",
    rewatch: "Yearly",
  },
  {
    title: "Frieren: Beyond Journey's End",
    year: "2023",
    maker: "Madhouse",
    medium: "Anime",
    verdict: "Quietly devastating meditation on time, memory, and what comes after the quest.",
    stamp: "Essential",
    rewatch: "Comfort watch",
  },
  {
    title: "Cyberpunk: Edgerunners",
    year: "2022",
    maker: "Studio Trigger",
    medium: "Anime",
    verdict: "Neon adrenaline that wrecks you in ten episodes flat.",
    stamp: "Essential",
    rewatch: "When it hurts",
  },
  {
    title: "Haikyuu!! & Jujutsu Kaisen & Naruto",
    year: "2002–",
    maker: "Shonen Hall of Fame",
    medium: "Anime",
    verdict: "Pure hype, iconic rivalries, and the blueprint for never backing down.",
    stamp: "Hall of Fame",
    rewatch: "Favourite arcs",
  },
  {
    title: "Interstellar & Inception",
    year: "2010–2014",
    maker: "Christopher Nolan",
    medium: "Film",
    verdict: "Mind-bending scale, Hans Zimmer scores, and ideas that stick for years.",
    stamp: "Essential",
    rewatch: "Every year",
  },
  {
    title: "Spider-Man: Into the Spider-Verse",
    year: "2018",
    maker: "Sony Animation",
    medium: "Film",
    verdict: "Every frame is art. The leap-of-faith scene is untouchable.",
    stamp: "Essential",
    rewatch: "Whenever",
  },
  {
    title: "The Truman Show & Dune: Part Two",
    year: "1998 / 2024",
    maker: "Weir / Villeneuve",
    medium: "Film",
    verdict: "Sharpest existential satire alongside sheer theatrical sci-fi scale.",
    stamp: "Essential",
    rewatch: "Often",
  },
  {
    title: "Dark & Arcane & Game of Thrones",
    year: "2011–2021",
    maker: "Prestige TV",
    medium: "Series",
    verdict: "Tightest time-travel puzzle (Dark), peak animation (Arcane), and ruthless politics (GoT).",
    stamp: "Essential",
    rewatch: "Favourite episodes",
  },
  {
    title: "The Expanse, Stranger Things & The Office",
    year: "2005–",
    maker: "Sci-Fi & Comfort",
    medium: "Series",
    verdict: "Hard sci-fi physics, 80s synth nostalgia, and the ultimate comedy comfort rewatch.",
    stamp: "Recommended",
    rewatch: "Always on",
  },
];

export type GameRow = {
  title: string;
  platform: string;
  hours: number;
  status: string;
  note: string;
  essential: boolean;
};

export const PLAYLOG: GameRow[] = [
  {
    title: "Red Dead Redemption 2",
    platform: "PC / Console",
    hours: 180,
    status: "Completed",
    note: "Unmatched open world and storytelling. Arthur Morgan forever.",
    essential: true,
  },
  {
    title: "God of War (2018)",
    platform: "PC / PS",
    hours: 75,
    status: "Completed",
    note: "Combat weight, father-son arc, and one-shot camera perfection.",
    essential: true,
  },
  {
    title: "God of War Ragnarök",
    platform: "PC / PS",
    hours: 85,
    status: "Completed",
    note: "Bigger scale, brutal Valhalla DLC, unforgettable payoff.",
    essential: true,
  },
  {
    title: "Clair Obscur: Expedition 33",
    platform: "PC",
    hours: 55,
    status: "Playing",
    note: "Turn-based RPG with parry timing, gorgeous art, and an unreal OST.",
    essential: true,
  },
  {
    title: "Minecraft",
    platform: "PC",
    hours: 320,
    status: "Ongoing",
    note: "Late-night survival worlds with friends — never really ends.",
    essential: false,
  },
  {
    title: "Fortnite",
    platform: "PC",
    hours: 240,
    status: "Squads",
    note: "Pure squad chaos and adrenaline drops.",
    essential: false,
  },
];

export type Stop = {
  place: string;
  region: string;
  year: string;
  x: number;
  y: number;
  note: string;
  plate?: string;
};

export const STOPS: Stop[] = [
  {
    place: "Raipur",
    region: "Chhattisgarh, IN",
    year: "Home",
    x: 48,
    y: 52,
    note: "Home base — gym sessions, car drives, good food, and late-night hangs with friends.",
    plate: "images/desk.jpg",
  },
  {
    place: "Manali",
    region: "Himachal, IN",
    year: "2023",
    x: 34,
    y: 22,
    note: "Mountain treks, freezing ridges, and adrenaline-rush activities in the valley.",
    plate: "images/travel-hills.jpg",
  },
  {
    place: "Shimla",
    region: "Himachal, IN",
    year: "2023",
    x: 38,
    y: 26,
    note: "Winding mountain roads, pine forest hikes, and crisp Himalayan air.",
  },
  {
    place: "Goa",
    region: "West Coast, IN",
    year: "2024",
    x: 26,
    y: 66,
    note: "Coastal drives, beach shacks, good food, and zero schedule with the crew.",
    plate: "images/street-dusk.jpg",
  },
  {
    place: "Pondicherry",
    region: "Tamil Nadu, IN",
    year: "2024",
    x: 54,
    y: 78,
    note: "Weekend escape from VIT — White Town streets, ocean breeze, and cafe hopping.",
  },
];

export type Advice = {
  id: string;
  tag: string;
  title: string;
  body: string;
  cost: string;
};

export const ADVICE: Advice[] = [
  {
    id: "A-01",
    tag: "Mindset",
    title: "Build leverage with code and curiosity.",
    body: "Inspired by The Almanack of Naval Ravikant: learn foundations deeply, build systems that scale while you sleep, and play long-term games with good people.",
    cost: "From Naval's Almanack",
  },
  {
    id: "A-02",
    tag: "Data",
    title: "Clean data beats a clever model.",
    body: "Whether it's 41 years of climate reanalysis at C-DAC or industrial ERP records at Exascale AI, 80% of model accuracy comes from validation and preprocessing.",
    cost: "Learned across production pipelines",
  },
  {
    id: "A-03",
    tag: "Fitness",
    title: "Never skip the gym twice in a row.",
    body: "Discipline in training carries straight into debugging and shipping. Show up, lift heavy, eat well, and let consistency compound.",
    cost: "Daily habit",
  },
  {
    id: "A-04",
    tag: "Travel",
    title: "Say yes to mountain treks and adrenaline.",
    body: "Manali, Shimla, Goa, Pondi — the trips with a little chaos and physical challenge are the ones you remember five years later.",
    cost: "On the road",
  },
  {
    id: "A-05",
    tag: "Code",
    title: "Pair LLMs with deterministic guardrails.",
    body: "From our IEEE paper on securing LLM-generated code: static analysis + iterative LLM review beats blind generation every time.",
    cost: "IEEE research",
  },
  {
    id: "A-06",
    tag: "Life",
    title: "Protect your circle, food, and drives.",
    body: "Good friends, great food, a clean car, and Fred again.. or The Weeknd on the speakers — keep life simple and high-energy.",
    cost: "Raipur & VIT",
  },
];
