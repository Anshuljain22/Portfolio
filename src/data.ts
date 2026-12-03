// ─────────────────────────────────────────────────────────────
//  Anshul Jain — Personalized Portfolio Data (Main Branch)
// ─────────────────────────────────────────────────────────────

export const ME = {
  name: "Anshul Jain",
  first: "Anshul",
  location: "Raipur, CG, India",
  timezone: "Asia/Kolkata",
  email: "jainanshul222004@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/Anshuljain22" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/anshul-jain-7b780a270/" },
    { label: "Email", href: "mailto:jainanshul222004@gmail.com" },
    { label: "Phone", href: "tel:+918770118797" },
  ],
};

/* ── Character sheet ─────────────────────────────────────── */
export interface RadarSet {
  id: string;
  label: string;
  caption: string;
  axes: string[];
  values: number[];
}

export const RADAR: RadarSet[] = [
  {
    id: "skills",
    label: "Skills",
    caption: "What I bring when the pipeline or model is on the line.",
    axes: ["GenAI & LLMs", "Data Eng", "Deep Learning", "Python & SQL", "MLOps / APIs", "Research"],
    values: [94, 88, 90, 95, 82, 86],
  },
  {
    id: "vibes",
    label: "Vibes",
    caption: "What it's like to be around me.",
    axes: ["Curiosity", "Adrenaline", "Gym Discipline", "Humor", "Loyalty", "Ambition"],
    values: [95, 88, 86, 82, 92, 90],
  },
  {
    id: "taste",
    label: "Taste",
    caption: "Where my free time actually goes.",
    axes: ["Anime", "Movies", "Series", "Games", "Music", "Travel"],
    values: [94, 88, 86, 88, 92, 85],
  },
];

export const STATS = [
  { label: "CGPA @ VIT", value: 8.61, suffix: "" },
  { label: "IEEE Publication", value: 1, suffix: "" },
  { label: "LangGraph Tools", value: 14, suffix: "" },
  { label: "Climate Data (yrs)", value: 41, suffix: "" },
  { label: "Hobbies (non-negotiable)", value: 6, suffix: "" },
  { label: "Adrenaline level", value: 100, suffix: "%" },
];

export const ON_REPEAT = [
  "🌙 The Weeknd — late-night coding & highway drives",
  "🎛️ Fred again.. — high-energy focus & gym sets",
  "🎤 KR$NA — sharp bars for debugging",
  "🎧 Chaar Diwari — experimental & raw",
  "🥀 Lana Del Rey — rain & late evenings",
  "🎹 Kanye West — production that hits",
];

/* ── Builder ─────────────────────────────────────────────── */
export type StackCat = "AI / ML" | "Data Eng" | "Backend" | "Tools";
export interface StackItem {
  name: string;
  cat: StackCat;
  level: 1 | 2 | 3; // 1 = learning, 2 = comfortable, 3 = love it
  note: string;
}

export const STACK: StackItem[] = [
  { name: "Python", cat: "AI / ML", level: 3, note: "My primary weapon for ML, data pipelines, and agents." },
  { name: "LangChain & LangGraph", cat: "AI / ML", level: 3, note: "Built a 14-tool Gemini agent and domain RAG systems." },
  { name: "TensorFlow & PyTorch", cat: "AI / ML", level: 3, note: "Stacked LSTMs (R² = 0.9655) to deep learning pipelines." },
  { name: "Hugging Face & Gemini", cat: "AI / ML", level: 3, note: "Fine-tuned Gemma 2-9b and orchestrated Gemini workflows." },
  { name: "ChromaDB & RAG", cat: "AI / ML", level: 3, note: "Vector retrieval with all-MiniLM-L6-v2 embeddings." },
  { name: "Apache Kafka", cat: "Data Eng", level: 3, note: "Streaming real-time playback events without dropping a beat." },
  { name: "PySpark & Spark Streaming", cat: "Data Eng", level: 3, note: "Incremental batch + streaming lakehouse transformations." },
  { name: "Apache Iceberg", cat: "Data Eng", level: 2, note: "ACID analytics tables for listening trends and CDC." },
  { name: "PostgreSQL & SQL", cat: "Data Eng", level: 3, note: "Clean schemas, Debezium CDC, and fast analytical queries." },
  { name: "FastAPI & Flask", cat: "Backend", level: 2, note: "Serving ML models and agent APIs cleanly." },
  { name: "Java, C++, R", cat: "Backend", level: 2, note: "Core CS foundations, algorithms, and statistical computing." },
  { name: "Docker & Git", cat: "Tools", level: 3, note: "Reproducible environments from laptop to production." },
  { name: "Power BI", cat: "Tools", level: 2, note: "Interactive analytics dashboards for CredAIS survey data." },
  { name: "xarray & Pandas", cat: "Tools", level: 3, note: "41 years of NCMRWF climate reanalysis data, sliced cleanly." },
];

export interface Project {
  name: string;
  emoji: string;
  tagline: string;
  tags: string[];
  story: string;
  broke: string;
  learned: string;
}

export const PROJECTS: Project[] = [
  {
    name: "Spotify Data Lakehouse & Agentic Analytics",
    emoji: "🎵",
    tagline: "End-to-end streaming lakehouse + a 14-tool Gemini LangGraph agent for natural-language music insights.",
    tags: ["Kafka", "PySpark", "Apache Iceberg", "LangGraph", "Gemini"],
    story:
      "Engineered a full pipeline using Python, Spotify Web API, Kafka, Spark Structured Streaming, Iceberg, and PostgreSQL — then put a Gemini-powered LangGraph agent on top with MusicBrainz metadata enrichment.",
    broke: "Keeping batch snapshots and near-real-time playback events consistent without duplicate rows or schema drift.",
    learned: "Great agentic AI is 80% clean data engineering underneath — Iceberg + incremental validation made the 14 tools reliable.",
  },
  {
    name: "Indian Food Knowledge Assistant",
    emoji: "🍛",
    tagline: "Specialized Indian food & nutrition RAG chatbot powered by Gemma 2-9b, ChromaDB, and voice-to-text.",
    tags: ["LangChain", "Gemma 2-9b", "ChromaDB", "RAG"],
    story:
      "Scraped and curated Indian food datasets, fine-tuned Gemma 2-9b, and added all-MiniLM-L6-v2 embeddings, voice-to-text, calorie tracking, and persistent dietary profiles.",
    broke: "Generic LLM responses hallucinated regional Indian ingredients and portion calories before domain curation.",
    learned: "Domain-specific chunking, embeddings, and persistent user memory turn a generic chatbot into an actual assistant.",
  },
  {
    name: "Exascale AI — HSL ERP & CredAIS (Internship)",
    emoji: "⚙️",
    tagline: "AI item auto-categorization (NLP/ML/LLMs) and Power BI analytics for industrial ERP & survey platforms.",
    tags: ["NLP", "LLMs", "Power BI", "ETL"],
    story:
      "Cleaned and validated industrial datasets for HSL ERP, deployed an AI auto-categorization system (Category, Subcategory, Item Type), and built CredAIS Power BI dashboards.",
    broke: "Messy, inconsistent user-entered item descriptions that tripped up naive keyword rules.",
    learned: "Benchmarking classic ML against LLMs in production shows exactly where speed, cost, and accuracy meet.",
  },
  {
    name: "C-DAC Climate Forecasting & IEEE Security Paper",
    emoji: "🌦️",
    tagline: "Stacked LSTM on 41 years of climate data (R² = 0.9655) + IEEE paper on securing LLM-generated code.",
    tags: ["TensorFlow", "LSTM", "xarray", "IEEE", "LLM Security"],
    story:
      "At C-DAC, trained a stacked LSTM on NCMRWF IMDAA reanalysis data for 3-hour-ahead temperature prediction (MAE = 1.06 K). Separately published an IEEE paper on hybrid static analysis + LLM review for code security.",
    broke: "Temporal leakage and scaling across 41 years of gridded NetCDF climate arrays.",
    learned: "Sequence models shine when preprocessing is airtight — and LLMs need deterministic static analysis guardrails.",
  },
];

export const TERMINAL_HELP = [
  "whoami", "stack", "projects", "watch", "play", "travel", "advice", "coffee", "theme <lens>", "sudo hire-me", "clear",
];

/* ── Watcher ─────────────────────────────────────────────── */
export type WatchKind = "Movie" | "Anime" | "Series";
export interface WatchItem {
  id: string;
  title: string;
  kind: WatchKind;
  year: number;
  rating: number;
  moods: string[];
  take: string;
  hue: number;
}

export const MOODS = ["Cozy", "Mind-bending", "Hype", "Cry", "Laugh", "Think"];

export const WATCH: WatchItem[] = [
  // Anime
  { id: "a1", title: "Naruto", kind: "Anime", year: 2002, rating: 9.5, moods: ["Hype", "Cry"], take: "The blueprint. Grew up on it and the emotional peaks still hit.", hue: 30 },
  { id: "a2", title: "Attack on Titan", kind: "Anime", year: 2013, rating: 10, moods: ["Hype", "Mind-bending", "Think"], take: "Peak storytelling, insane twists, and zero wasted foreshadowing.", hue: 10 },
  { id: "a3", title: "Jujutsu Kaisen", kind: "Anime", year: 2020, rating: 9.5, moods: ["Hype"], take: "Top-tier choreography and pure adrenaline every time a domain expands.", hue: 265 },
  { id: "a4", title: "Haikyuu!!", kind: "Anime", year: 2014, rating: 9.5, moods: ["Hype", "Cozy"], take: "Makes a volleyball rally feel like a life-or-death boss fight.", hue: 25 },
  { id: "a5", title: "Cyberpunk: Edgerunners", kind: "Anime", year: 2022, rating: 9.5, moods: ["Hype", "Cry"], take: "Neon chaos that breaks your heart in ten episodes flat.", hue: 320 },
  { id: "a6", title: "Frieren", kind: "Anime", year: 2023, rating: 10, moods: ["Cozy", "Cry", "Think"], take: "About what we do with time after the adventure ends. Quietly devastating.", hue: 160 },
  // Movies
  { id: "m1", title: "The Truman Show", kind: "Movie", year: 1998, rating: 9.5, moods: ["Think", "Cry"], take: "Starts funny, ends haunting. One of the smartest scripts ever.", hue: 195 },
  { id: "m2", title: "Spider-Man: Into the Spider-Verse", kind: "Movie", year: 2018, rating: 10, moods: ["Hype", "Cozy"], take: "Every frame is art and the leap-of-faith scene is untouchable.", hue: 350 },
  { id: "m3", title: "Scary Movie", kind: "Movie", year: 2000, rating: 8.5, moods: ["Laugh"], take: "Zero-filter parody comedy that never gets old with friends.", hue: 45 },
  { id: "m4", title: "Interstellar", kind: "Movie", year: 2014, rating: 10, moods: ["Mind-bending", "Cry", "Think"], take: "Watch it loud. Hans Zimmer + relativity is unmatched.", hue: 215 },
  { id: "m5", title: "Inception", kind: "Movie", year: 2010, rating: 9.5, moods: ["Mind-bending", "Hype", "Think"], take: "Heist movie inside dreams — still finding details on rewatches.", hue: 205 },
  { id: "m6", title: "Dune: Part Two", kind: "Movie", year: 2024, rating: 9.5, moods: ["Hype", "Think"], take: "Pure theatrical scale. You feel every thumper in your chest.", hue: 35 },
  // Series
  { id: "s1", title: "Arcane", kind: "Series", year: 2021, rating: 10, moods: ["Hype", "Cry", "Think"], take: "Proof that animation can outclass almost everything in live action.", hue: 280 },
  { id: "s2", title: "Game of Thrones", kind: "Series", year: 2011, rating: 9.5, moods: ["Hype", "Think"], take: "Unrivaled world-building and political tension at its peak.", hue: 15 },
  { id: "s3", title: "Dark", kind: "Series", year: 2017, rating: 10, moods: ["Mind-bending", "Think"], take: "The most tightly plotted time-travel puzzle ever put on screen.", hue: 175 },
  { id: "s4", title: "The Expanse", kind: "Series", year: 2015, rating: 9, moods: ["Think", "Hype"], take: "Hard sci-fi that respects physics and politics equally.", hue: 225 },
  { id: "s5", title: "Stranger Things", kind: "Series", year: 2016, rating: 9, moods: ["Hype", "Cozy"], take: "80s synth nostalgia mixed with real stakes.", hue: 355 },
  { id: "s6", title: "The Office", kind: "Series", year: 2005, rating: 9.5, moods: ["Laugh", "Cozy"], take: "Ultimate comfort rewatch. Always on in the background.", hue: 200 },
];

export const NOW_WATCHING = { title: "Frieren: Beyond Journey's End", kind: "Anime", progress: 20, total: 28 };

/* ── Player ──────────────────────────────────────────────── */
export type Tier = "S" | "A" | "B" | "C";
export interface Game {
  id: string;
  title: string;
  genre: string;
  hours: number;
  tier: Tier;
}

export const GAMES: Game[] = [
  { id: "g1", title: "Red Dead Redemption 2", genre: "Open-world Narrative", hours: 180, tier: "S" },
  { id: "g2", title: "God of War (2018)", genre: "Action Adventure", hours: 75, tier: "S" },
  { id: "g3", title: "God of War Ragnarök", genre: "Action Adventure", hours: 85, tier: "S" },
  { id: "g4", title: "Clair Obscur: Expedition 33", genre: "Turn-based RPG", hours: 55, tier: "S" },
  { id: "g5", title: "Minecraft", genre: "Sandbox", hours: 320, tier: "A" },
  { id: "g6", title: "Fortnite", genre: "Battle Royale", hours: 240, tier: "A" },
];

export const NOW_PLAYING = { title: "Clair Obscur: Expedition 33", note: "Parrying everything and soaking in the soundtrack.", progress: 65 };

export const PLAYER_TYPES = [
  { label: "Storyteller", value: 92, emoji: "📖" },
  { label: "Explorer", value: 84, emoji: "🗺️" },
  { label: "Competitor", value: 76, emoji: "⚔️" },
  { label: "Completionist", value: 68, emoji: "🏆" },
];

/* ── Wanderer ────────────────────────────────────────────── */
export interface Trip {
  id: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
  year: number;
  emoji: string;
  highlight: string;
  tip: string;
  food: string;
  again: number; // 1-5 "would go back"
}

export const TRIPS: Trip[] = [
  { id: "t1", city: "Goa", country: "India", lat: 15.30, lon: 74.12, year: 2024, emoji: "🏖️", highlight: "Late-night coastal drives, good food, and zero schedule with friends.", tip: "Rent a car/bike and explore South Goa beaches early morning.", food: "Seafood & beach-shack grills", again: 5 },
  { id: "t2", city: "Pondicherry", country: "India", lat: 11.94, lon: 79.81, year: 2024, emoji: "🌊", highlight: "Quick getaway from VIT — French Quarter walks and sunrise by Rock Beach.", tip: "Cycle around White Town before noon.", food: "Wood-fired pizza & cold coffee", again: 5 },
  { id: "t3", city: "Manali", country: "India", lat: 32.24, lon: 77.19, year: 2023, emoji: "🏔️", highlight: "Mountain treks, crisp cold air, and adrenaline-rush activities in the valley.", tip: "Start treks early and layer up — mountain weather flips fast.", food: "Hot maggi & momos at a ridge", again: 5 },
  { id: "t4", city: "Shimla", country: "India", lat: 31.10, lon: 77.17, year: 2023, emoji: "🌲", highlight: "Winding mountain roads, pine trails, and views over the ridge.", tip: "Skip the crowded main strip and hike the quieter forest trails.", food: "Steaming chai & local siddu", again: 4 },
  { id: "t5", city: "Raipur", country: "India", lat: 21.25, lon: 81.63, year: 2025, emoji: "🏠", highlight: "Home base — gym sessions, car drives, and late-night food runs with the crew.", tip: "Never underestimate a good home-city food spot.", food: "Good local street food & home chai", again: 5 },
];

/* ── Thinker ─────────────────────────────────────────────── */
export const ADVICE_CATS = ["Life", "Career", "Code", "People", "Money"] as const;
export type AdviceCat = (typeof ADVICE_CATS)[number];

export const ADVICE: { cat: AdviceCat; text: string }[] = [
  { cat: "Life", text: "Hit the gym even on days you don't feel like it — momentum beats motivation." },
  { cat: "Life", text: "Chase experiences that give you an adrenaline rush; stories age better than things." },
  { cat: "Life", text: "Good food, good friends, and a solid road trip fix 90% of bad weeks." },
  { cat: "Career", text: "Build end-to-end systems, not just notebook demos — shipping teaches what tutorials skip." },
  { cat: "Career", text: "Benchmark your models honestly. An R² number means nothing without a real baseline." },
  { cat: "Code", text: "Clean data beats a clever model every single time." },
  { cat: "Code", text: "Never trust LLM output without deterministic validation or static analysis." },
  { cat: "People", text: "Show up for your friends when it's inconvenient. That's the whole secret." },
  { cat: "Money", text: "Read The Almanack of Naval Ravikant: build leverage with code and media, not just hours." },
  { cat: "Money", text: "Spend on health, travel, and skills; stay ruthless about everything else." },
];

export const HOT_TAKES = [
  { id: "h1", text: "Dark is the best-written sci-fi series ever made.", agree: 78, disagree: 22 },
  { id: "h2", text: "Data engineering is 80% of real-world AI.", agree: 86, disagree: 14 },
  { id: "h3", text: "God of War (2018) + Ragnarök is peak modern gaming.", agree: 84, disagree: 16 },
  { id: "h4", text: "Mountains > beaches, especially when trekking is involved.", agree: 71, disagree: 29 },
  { id: "h5", text: "Fred again.. + late-night driving is undefeated.", agree: 81, disagree: 19 },
];

export const RULES = [
  "Never skip a workout twice in a row.",
  "Ship the pipeline, then optimize the model.",
  "Say yes to mountain treks and spontaneous drives.",
  "Read deeply — Naval Ravikant for clarity, ASOIAF for scale.",
  "Keep the circle tight, loyal, and hungry to grow.",
];

/* ── Connect ─────────────────────────────────────────────── */
export const VIBES = [
  { id: "v1", left: "Early bird 🌅", right: "Night owl 🦉", me: 76 },
  { id: "v2", left: "Beach 🏖️", right: "Mountains 🏔️", me: 84 },
  { id: "v3", left: "Chill drive 🚗", right: "Adrenaline rush ⚡", me: 82 },
  { id: "v4", left: "Notebooks 📓", right: "Prod pipelines ⚙️", me: 88 },
  { id: "v5", left: "Quiet night in 🛋️", right: "Out with friends 🎉", me: 68 },
  { id: "v6", left: "Chai ☕", right: "Pre-workout ⚡", me: 55 },
];

export const AMA = [
  { q: "What are you building right now?", a: "Data Science Intern at Exascale AI — working on NLP/LLM item auto-categorization and analytics, plus streaming Lakehouse + LangGraph agents." },
  { q: "Favorite book?", a: "The Almanack of Naval Ravikant for mindset and leverage, and Game of Thrones for sheer world-building." },
  { q: "Go-to music while coding or at the gym?", a: "The Weeknd, Fred again.., KR$NA, Chaar Diwari, Lana Del Rey, and Kanye West." },
  { q: "Best trip so far?", a: "Manali & Shimla for mountain trekking and adrenaline, and Goa & Pondicherry for coastal drives with friends." },
  { q: "Favorite games of all time?", a: "Red Dead Redemption 2, God of War (2018 & Ragnarök), Expedition 33, Minecraft, and Fortnite." },
  { q: "What's your ideal weekend?", a: "Morning gym, good food, a long drive, and either a mountain trail or gaming with friends." },
];

export const GUESTBOOK_SEED = [
  { name: "Exascale Team", msg: "HSL ERP auto-categorization is live and clean!", at: "recently" },
  { name: "VIT Crew", msg: "Pondicherry trip + late-night RDR2 sessions undefeated.", at: "last month" },
];
