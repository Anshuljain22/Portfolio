export type LensId = "recruiter" | "friend" | "nerd" | "curious";

export interface Lens {
  id: LensId;
  label: string;
  icon: string;
  hint: string;
  intro: string;
  focus: string[];
  facts: { label: string; value: string }[];
  note: string;
}

export const profile = {
  name: "Anshul Jain",
  firstName: "Anshul",
  mark: "aj",
  role: "AI/ML & Data Engineer",
  location: "Raipur, CG, India",
  email: "jainanshul222004@gmail.com",
  handle: "@Anshuljain22",
  version: "v1.0",
  updated: "2026",
  portrait:
    "https://images.pexels.com/photos/16791412/pexels-photo-16791412.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  intro:
    "AI/ML & Data Engineer from Raipur, CG (VIT CSE '26). I build streaming lakehouses, RAG assistants, and deep learning systems — and outside the terminal I'm lifting, trekking mountains, or deep into a story.",
};

export const lenses: Lens[] = [
  {
    id: "recruiter",
    label: "A recruiter",
    icon: "briefcase",
    hint: "The efficient path",
    intro:
      "Data Science & AI/ML Engineer (B.Tech CSE, VIT, CGPA 8.61) with internships at Exascale AI and C-DAC plus an IEEE publication on securing LLM-generated code. Experienced across Kafka/PySpark/Iceberg lakehouses, LangChain/LangGraph agents, and TensorFlow/PyTorch.",
    focus: ["GenAI & LangGraph", "Data Lakehouses", "Deep Learning (LSTM)", "Production NLP/ML"],
    facts: [
      { label: "Currently", value: "Data Science Intern @ Exascale AI" },
      { label: "Toolkit", value: "Python, Kafka, PySpark, Iceberg, LangGraph, TensorFlow" },
      { label: "Open to", value: "Data Science, ML Engineering & GenAI roles" },
    ],
    note: "Start with the Talent Map and Journey below — including Exascale AI, C-DAC, Spotify Lakehouse, and the IEEE paper.",
  },
  {
    id: "friend",
    label: "A new friend",
    icon: "sparkles",
    hint: "The long way round",
    intro:
      "Based in Raipur, always down for a gym session, good food, a long car drive, or a spontaneous mountain trek. My playlists bounce between The Weeknd, Fred again.., KR$NA, Chaar Diwari, Lana Del Rey, and Kanye.",
    focus: ["Gym & fitness", "Mountain treks", "Good food & cars", "Friends & gaming"],
    facts: [
      { label: "Based in", value: "Raipur, CG — gym, drives, and great food" },
      { label: "Usually doing", value: "Training, building AI pipelines, or gaming with the boys" },
      { label: "Weekend plan", value: "Treks in Manali/Shimla or coastal drives in Goa/Pondi" },
    ],
    note: "Skip straight to The Shelf, Travel Log, and the Wall if you want the non-résumé side.",
  },
  {
    id: "nerd",
    label: "A fellow nerd",
    icon: "gamepad",
    hint: "The fun detour",
    intro:
      "Big on Attack on Titan, Frieren, Cyberpunk: Edgerunners, Dark, Arcane, Interstellar, and Inception. On the gaming side: Red Dead Redemption 2, God of War (2018 & Ragnarök), Clair Obscur: Expedition 33, Minecraft, and Fortnite.",
    focus: ["Anime & sci-fi", "Story-heavy RPGs", "Agentic AI", "Kafka & Iceberg"],
    facts: [
      { label: "Current obsession", value: "Clair Obscur: Expedition 33 & LangGraph agents" },
      { label: "Peak fiction", value: "Attack on Titan, Dark, Frieren, RDR2" },
      { label: "Comfort rewatch", value: "The Office & Haikyuu!!" },
    ],
    note: "Check The Shelf — if you've watched Dark or played RDR2/GoW, we already have plenty to talk about.",
  },
  {
    id: "curious",
    label: "Just curious",
    icon: "compass",
    hint: "The odd corners",
    intro:
      "Somewhere between building a 14-tool Gemini Spotify agent, reading The Almanack of Naval Ravikant, and chasing adrenaline in the Himalayas. This page is the full picture beyond a one-page PDF.",
    focus: ["Adrenaline activities", "Naval Ravikant & GoT", "End-to-end systems", "Unfiltered takes"],
    facts: [
      { label: "Known for", value: "Never skipping a trek or a gym session" },
      { label: "Music rotation", value: "The Weeknd, Fred again.., KR$NA, Chaar Diwari" },
      { label: "Currently", value: "Shipping AI systems at Exascale AI" },
    ],
    note: "Try the dice button, read the field notes, or leave a note on the wall.",
  },
];

export const describedAs = [
  "Always down for a mountain trek, a good meal, or a late-night drive",
  "Turns messy raw datasets into working AI systems without drama",
  "Never misses a gym session and drags the crew along too",
  "Puts on Fred again.. or KR$NA and locks in for hours",
  "Will genuinely convince you to watch Dark and Frieren",
  "Ships end-to-end — from Kafka streams to LangGraph agents",
];

export const marqueeWords = [
  "ai/ml engineer",
  "data scientist",
  "gym regular",
  "mountain trekker",
  "adrenaline seeker",
  "car enthusiast",
  "foodie",
  "story-first gamer",
  "anime watcher",
  "raipur, cg",
];

export const quickRead = {
  title: "The very short version",
  body: [
    "I'm Anshul Jain — an AI/ML and Data Science engineer from Raipur, Chhattisgarh (B.Tech CSE, VIT, CGPA 8.61). I've interned at Exascale AI and C-DAC, published an IEEE paper on securing LLM-generated code, and built end-to-end systems like a Kafka + PySpark + Iceberg Spotify Lakehouse with a 14-tool Gemini LangGraph agent.",
    "Outside engineering: gym, travel, friends, good food, cars, mountain trekking, adrenaline-rush activities, and a heavy rotation of anime, sci-fi series, and RPGs.",
  ],
  openTo: "Open to Data Science, ML Engineering, and GenAI roles — remote or relocation.",
  askMeAbout: [
    "Spotify Kafka + Iceberg + LangGraph agent",
    "Indian Food RAG with Gemma 2-9b",
    "41-year climate LSTM at C-DAC",
    "Attack on Titan, Frieren & Dark",
    "RDR2, God of War & Expedition 33",
    "Mountain treks in Manali & Shimla",
    "The Almanack of Naval Ravikant",
  ],
};

export const humanStats = [
  { label: "CGPA @ VIT", value: "8.61", note: "B.Tech CSE (2022–2026)" },
  { label: "LangGraph Tools", value: "14", note: "Spotify Lakehouse agent" },
  { label: "Climate R²", value: "0.9655", note: "C-DAC stacked LSTM" },
  { label: "IEEE Papers", value: "01", note: "LLM code security" },
];

export const rightNow = [
  { label: "interning", value: "Data Science Intern at Exascale AI (HSL ERP & CredAIS)." },
  { label: "building", value: "Streaming Lakehouse + Agentic Analytics & RAG systems." },
  { label: "reading", value: "The Almanack of Naval Ravikant & A Song of Ice and Fire." },
  { label: "playing", value: "Clair Obscur: Expedition 33, RDR2 & Fortnite with friends." },
];

export interface Talent {
  id: string;
  label: string;
  icon: string;
  kicker: string;
  blurb: string;
  skills: { name: string; level: number; note: string }[];
  proof: string;
  kryptonite: string;
  quote: { text: string; source: string };
}

export const talents: Talent[] = [
  {
    id: "build",
    label: "GenAI & ML",
    icon: "code",
    kicker: "The intelligence",
    blurb:
      "I build practical AI systems — from RAG chatbots with Gemma 2-9b and ChromaDB to 14-tool LangGraph agents and stacked LSTMs.",
    skills: [
      { name: "GenAI & Agents", level: 94, note: "LangChain, LangGraph, RAG, ChromaDB, Gemini" },
      { name: "Deep Learning & ML", level: 90, note: "TensorFlow, PyTorch, Keras, Scikit-learn, Hugging Face" },
      { name: "Python & SQL", level: 95, note: "Core languages, plus Java, C++, and R" },
      { name: "APIs & Deployment", level: 82, note: "FastAPI, Flask, Docker, Git/GitLab" },
    ],
    proof:
      "Deployed AI item auto-categorization for HSL ERP at Exascale AI, built a Gemma 2-9b Indian Food RAG assistant, and published an IEEE paper on securing LLM-generated code.",
    kryptonite: "Benchmarking one more model variant before calling it done.",
    quote: {
      text: "Combines strong ML fundamentals with the engineering discipline to ship it.",
      source: "Exascale AI & C-DAC experience",
    },
  },
  {
    id: "make",
    label: "Data Eng",
    icon: "pen",
    kicker: "The backbone",
    blurb:
      "Great AI needs clean, reliable data pipelines. I work across streaming ingestion, lakehouse tables, and analytical dashboards.",
    skills: [
      { name: "Streaming & Lakehouse", level: 88, note: "Apache Kafka, PySpark, Apache Iceberg, CDC" },
      { name: "Databases & ETL", level: 90, note: "PostgreSQL, Debezium, Parquet, data validation" },
      { name: "Scientific Data", level: 86, note: "xarray, NumPy, Pandas on 41-year climate arrays" },
      { name: "BI & Visualization", level: 82, note: "Power BI, Matplotlib, Seaborn" },
    ],
    proof:
      "Built an end-to-end Spotify Lakehouse with Kafka, Spark Structured Streaming, Iceberg, and PostgreSQL, plus Power BI analytics for CredAIS.",
    kryptonite: "Silent schema drift in upstream JSON payloads.",
    quote: {
      text: "Clean preprocessing and honest baselines beat hype every time.",
      source: "C-DAC climate forecasting work",
    },
  },
  {
    id: "connect",
    label: "Off Clock",
    icon: "people",
    kicker: "The energy",
    blurb:
      "Consistent in the gym, always up for good food, fast cars, mountain treks, and adrenaline-rush adventures with close friends.",
    skills: [
      { name: "Gym & Discipline", level: 90, note: "Showing up daily, tracking progress" },
      { name: "Travel & Trekking", level: 88, note: "Manali, Shimla, Goa, Pondicherry" },
      { name: "Music & Curating", level: 92, note: "The Weeknd, Fred again.., KR$NA, Chaar Diwari" },
      { name: "Gaming & Squads", level: 86, note: "RDR2, GoW 4/5, Expedition 33, Minecraft, Fortnite" },
    ],
    proof:
      "Balanced B.Tech CSE at VIT (8.61 CGPA), two internships, and an IEEE paper while never missing trips, workouts, or squad nights.",
    kryptonite: "Saying no to a spontaneous road trip or late-night food run.",
    quote: {
      text: "Always brings high energy to the room — whether it's a trek or a sprint.",
      source: "Friends & teammates",
    },
  },
];

export const journey = [
  {
    year: "Oct 2026 — Present",
    type: "Work",
    role: "Data Science Intern",
    org: "Exascale AI",
    place: "HSL ERP & CredAIS",
    summary:
      "Cleaned and validated industrial datasets for HSL ERP, deployed an AI-powered item auto-categorization system (NLP, ML, LLMs), and built interactive Power BI dashboards for CredAIS.",
    footnote:
      "Compared classic ML and LLM approaches head-to-head to optimize categorization accuracy and latency in production.",
    highlight: "Production AI auto-categorization",
  },
  {
    year: "May 2025 — Jun 2025",
    type: "Internship",
    role: "Data Science Intern",
    org: "C-DAC (Centre for Development of Advanced Computing)",
    place: "Climate Forecasting",
    summary:
      "Developed a spatiotemporal temperature forecasting system using stacked LSTM networks on 41 years of NCMRWF IMDAA climate reanalysis data (R² = 0.9655, MAE = 1.06 K).",
    footnote:
      "Built the xarray/NumPy/Pandas/scikit-learn pipeline and benchmarked the stacked LSTM against Random Forest.",
    highlight: "R² = 0.9655 on 41-yr climate data",
  },
  {
    year: "2025 — 2026",
    type: "Research & Projects",
    role: "IEEE Author & Builder",
    org: "Spotify Lakehouse · Indian Food RAG · IEEE Paper",
    place: "VIT / Independent",
    summary:
      "Built a Kafka + PySpark + Iceberg Spotify Lakehouse with a 14-tool Gemini LangGraph agent, a Gemma 2-9b RAG assistant, and published an IEEE paper on securing LLM-generated code.",
    footnote:
      "Hybrid static analysis + iterative LLM review catches vulnerabilities that single-pass prompting misses.",
    highlight: "IEEE Conference Publication",
  },
  {
    year: "Sep 2022 — Jul 2026",
    type: "Education",
    role: "B.Tech, Computer Science & Engineering",
    org: "Vellore Institute of Technology (VIT)",
    place: "Vellore, IN · CGPA: 8.61",
    summary:
      "Core CS & AI/ML foundation, backed by CBSE Class XII (87.8%) from Ryan International School, Raipur.",
    footnote:
      "Four years of building ML systems, late-night gaming, and weekend escapes to Pondicherry.",
    highlight: "CGPA 8.61",
  },
];

export const realCurriculum = [
  "Clean data beats a clever model",
  "Pair LLMs with static analysis guardrails",
  "Benchmark against real baselines",
  "Never skip a workout twice in a row",
  "Say yes to mountain treks and good food",
];

export type ShelfCategory = "Anime" | "Movies" | "Games" | "Music" | "Books";

export interface ShelfItem {
  id: string;
  category: ShelfCategory;
  title: string;
  creator: string;
  year: string;
  rating: number;
  note: string;
  glyph: string;
  tone: "moss" | "lilac" | "peach" | "sky" | "butter";
  start?: boolean;
}

export const shelfCategories: ShelfCategory[] = ["Anime", "Movies", "Games", "Music", "Books"];

export const shelf: ShelfItem[] = [
  {
    id: "aot",
    category: "Anime",
    title: "Attack on Titan",
    creator: "WIT / MAPPA · Hajime Isayama",
    year: "2013",
    rating: 5,
    note: "Unmatched foreshadowing, twists, and sheer narrative scale.",
    glyph: "⚔",
    tone: "peach",
    start: true,
  },
  {
    id: "frieren",
    category: "Anime",
    title: "Frieren: Beyond Journey's End",
    creator: "Madhouse · Kanehito Yamada",
    year: "2023",
    rating: 5,
    note: "The quiet parts are the point. Beautiful meditation on time and memory.",
    glyph: "✳",
    tone: "moss",
  },
  {
    id: "edgerunners",
    category: "Anime",
    title: "Cyberpunk: Edgerunners",
    creator: "Studio Trigger",
    year: "2022",
    rating: 5,
    note: "Ten episodes of neon adrenaline and unforgettable heartbreak.",
    glyph: "⚡",
    tone: "lilac",
  },
  {
    id: "shonen",
    category: "Anime",
    title: "Naruto, JJK & Haikyuu!!",
    creator: "Shonen Essentials",
    year: "2002–2020",
    rating: 4.5,
    note: "Grew up on Naruto; JJK & Haikyuu!! bring pure hype and peak animation.",
    glyph: "✦",
    tone: "sky",
  },
  {
    id: "interstellar",
    category: "Movies",
    title: "Interstellar & Inception",
    creator: "Christopher Nolan",
    year: "2010–2014",
    rating: 5,
    note: "Mind-bending sci-fi, Hans Zimmer scores, and ideas that linger.",
    glyph: "◉",
    tone: "sky",
    start: true,
  },
  {
    id: "spiderverse",
    category: "Movies",
    title: "Spider-Man: Into the Spider-Verse",
    creator: "Sony Pictures Animation",
    year: "2018",
    rating: 5,
    note: "Every frame is art. The leap of faith never loses its punch.",
    glyph: "✦",
    tone: "peach",
  },
  {
    id: "truman",
    category: "Movies",
    title: "The Truman Show & Dune: Part Two",
    creator: "Peter Weir / Denis Villeneuve",
    year: "1998 / 2024",
    rating: 5,
    note: "Existential brilliance meets massive theatrical sci-fi scale.",
    glyph: "◈",
    tone: "butter",
  },
  {
    id: "scarymovie",
    category: "Movies",
    title: "Scary Movie + Series (Dark, Arcane, GoT)",
    creator: "Comedy & Prestige TV",
    year: "2000–2024",
    rating: 4.5,
    note: "Scary Movie & The Office for laughs; Dark, Arcane, The Expanse, Stranger Things & GoT for peak tension.",
    glyph: "◑",
    tone: "lilac",
  },
  {
    id: "rdr2",
    category: "Games",
    title: "Red Dead Redemption 2",
    creator: "Rockstar Games",
    year: "2018",
    rating: 5,
    note: "The gold standard for open-world immersion and storytelling.",
    glyph: "◎",
    tone: "peach",
    start: true,
  },
  {
    id: "gow",
    category: "Games",
    title: "God of War (2018 & Ragnarök)",
    creator: "Santa Monica Studio",
    year: "2018–2022",
    rating: 5,
    note: "Heavy combat, mythic scale, and an unforgettable father-son journey.",
    glyph: "⚔",
    tone: "moss",
  },
  {
    id: "exp33",
    category: "Games",
    title: "Clair Obscur: Expedition 33",
    creator: "Sandfall Interactive",
    year: "2025",
    rating: 5,
    note: "Turn-based RPG with real-time parries, gorgeous art, and an unreal score.",
    glyph: "✧",
    tone: "lilac",
  },
  {
    id: "squadgames",
    category: "Games",
    title: "Minecraft & Fortnite",
    creator: "Mojang / Epic",
    year: "Ongoing",
    rating: 4.5,
    note: "Endless sandbox builds and chaotic squad nights with friends.",
    glyph: "◈",
    tone: "sky",
  },
  {
    id: "weeknd",
    category: "Music",
    title: "The Weeknd & Lana Del Rey",
    creator: "Late-night & Highway Drives",
    year: "On Repeat",
    rating: 5,
    note: "Atmospheric synth, moody vocals, and undefeated night-drive energy.",
    glyph: "♫",
    tone: "lilac",
    start: true,
  },
  {
    id: "fredagain",
    category: "Music",
    title: "Fred again.. & Kanye West",
    creator: "Production & Energy",
    year: "On Repeat",
    rating: 5,
    note: "Euphoric live-set energy for the gym and deep-focus coding.",
    glyph: "✺",
    tone: "sky",
  },
  {
    id: "dhh",
    category: "Music",
    title: "KR$NA & Chaar Diwari",
    creator: "Desi Hip-Hop & Experimental",
    year: "On Repeat",
    rating: 5,
    note: "Razor-sharp lyricism from KR$NA and raw experimental sound from Chaar Diwari.",
    glyph: "≈",
    tone: "butter",
  },
  {
    id: "almanack",
    category: "Books",
    title: "The Almanack of Naval Ravikant",
    creator: "Eric Jorgenson",
    year: "2020",
    rating: 5,
    note: "Clear thinking on leverage, wealth, happiness, and playing long-term games.",
    glyph: "▤",
    tone: "moss",
    start: true,
  },
  {
    id: "gotbook",
    category: "Books",
    title: "A Game of Thrones (ASOIAF)",
    creator: "George R. R. Martin",
    year: "1996",
    rating: 5,
    note: "Masterclass in world-building, perspective, and ruthless consequences.",
    glyph: "✴",
    tone: "peach",
  },
];

export const shelfQueue = [
  "Dune Messiah",
  "More Himalayan treks",
  "Next LangGraph + Kafka side build",
  "Rewatching Dark with a notebook",
];

export const travels = [
  {
    id: "manali",
    place: "Manali",
    country: "Himachal, IN",
    year: "2023",
    length: "Mountain Trek",
    image:
      "https://images.pexels.com/photos/25245176/pexels-photo-25245176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Wide Himalayan valley with winding river and layered mountains",
    opener: "Crisp air, steep trails, and pure adrenaline.",
    story:
      "Mountain trekking in Manali is undefeated — waking up to freezing air, pushing up steep ridges, and chasing adrenaline-rush activities in the valley with friends.",
    lesson: "The best views always sit behind a climb.",
    revisit: "Anytime — mountains never get old.",
    soundtrack: "Fred again.. — Delilah",
    tags: ["Trekking", "Adrenaline", "Mountains"],
    tone: "sky" as const,
  },
  {
    id: "shimla",
    place: "Shimla",
    country: "Himachal, IN",
    year: "2023",
    length: "Hill Escape",
    image:
      "https://images.pexels.com/photos/7526808/pexels-photo-7526808.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Evening lights along a quiet hillside lane",
    opener: "Winding mountain roads and pine-forest trails.",
    story:
      "Good drives through the hills, chilly evenings, hot food, and exploring quiet forest trails away from the main crowd.",
    lesson: "Half the fun of the mountains is the drive up.",
    revisit: "Yes, in winter.",
    soundtrack: "The Weeknd — After Hours",
    tags: ["Road trip", "Pine trails", "Chai"],
    tone: "peach" as const,
  },
  {
    id: "goa",
    place: "Goa",
    country: "India",
    year: "2024",
    length: "Coastal Crew Trip",
    image:
      "https://images.pexels.com/photos/8037061/pexels-photo-8037061.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Palm trees silhouetted against a warm beach sunset in Goa",
    opener: "Coastal drives, good food, and zero strict plans.",
    story:
      "Cruising with friends, beach shacks, great food, and water sports — the exact reset needed between college semesters.",
    lesson: "Good company makes the itinerary.",
    revisit: "Every year if possible.",
    soundtrack: "KR$NA & Chaar Diwari",
    tags: ["Friends", "Drives", "Food"],
    tone: "moss" as const,
  },
  {
    id: "pondi",
    place: "Pondicherry",
    country: "Tamil Nadu, IN",
    year: "2024",
    length: "Weekend Getaway",
    image:
      "https://images.pexels.com/photos/34339188/pexels-photo-34339188.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Vibrant street corner with warm evening light",
    opener: "The classic VIT weekend escape.",
    story:
      "Quick drive from Vellore to White Town — ocean breeze at Rock Beach, cafe hopping, and late-night conversations.",
    lesson: "Short trips are underrated.",
    revisit: "Always down for a Pondi run.",
    soundtrack: "Lana Del Rey — West Coast",
    tags: ["Ocean", "Cafes", "Weekend"],
    tone: "butter" as const,
  },
];

export const roadLessons = [
  {
    title: "Chase the adrenaline",
    body: "Whether it's a steep Himalayan trek or a water sport in Goa, say yes to the thing that gets your heart rate up.",
  },
  {
    title: "Never skip the food detour",
    body: "Half of traveling is eating well with friends after a long drive or hike.",
  },
  {
    title: "Keep the playlist ready",
    body: "The right track at sunset on a mountain or coastal road turns a good drive into a core memory.",
  },
];

export const futureTrips = [
  "Ladakh / Spiti bike & trek circuit",
  "Kashmir Great Lakes trek",
  "Japan (Tokyo & Kyoto)",
  "Swiss Alps for peak adrenaline",
];

export const adviceNotes = [
  {
    id: "leverage",
    title: "Build leverage with code.",
    tag: "on craft",
    body: "From The Almanack of Naval Ravikant: code and media work for you while you sleep. Focus on building end-to-end systems — from ingestion to intelligent agents.",
  },
  {
    id: "data",
    title: "Clean data beats a clever model.",
    tag: "on ml",
    body: "Whether it's 41 years of climate arrays at C-DAC or industrial ERP records at Exascale AI, 80% of performance comes from validation and preprocessing.",
  },
  {
    id: "gym",
    title: "Never skip the gym twice in a row.",
    tag: "on discipline",
    body: "Training consistency carries straight into engineering. Show up on the tired days — momentum compounds faster than motivation.",
  },
  {
    id: "life",
    title: "Protect your circle, food, and trips.",
    tag: "on balance",
    body: "Work hard on hard problems, then step away for friends, good food, cars, gaming, and mountain treks.",
  },
];

export const unpopularOpinions = [
  "Data engineering is 80% of real-world AI.",
  "Dark is the tightest sci-fi series ever written.",
  "Mountains > beaches when trekking is involved.",
  "LLMs without static analysis or validation are a liability.",
  "God of War (2018) + Ragnarök is peak modern gaming.",
  "Fred again.. on a late-night drive is undefeated.",
];

export const twoTruths = {
  statements: [
    "I trained a stacked LSTM on 41 years of climate reanalysis data at C-DAC.",
    "I built a 14-tool Gemini LangGraph agent on top of a Spotify Kafka + Iceberg lakehouse.",
    "I've never rewatched The Office or played Red Dead Redemption 2.",
  ],
  lieIndex: 2,
  reveal: [
    "True — achieved R² = 0.9655 and MAE = 1.06 K for 3-hour-ahead forecasting.",
    "True — streaming playback events into Iceberg with MusicBrainz enrichment.",
    "Completely false — RDR2 is 180+ hours deep and The Office is always on.",
  ],
};

export const randomFacts = [
  {
    label: "Stack highlight",
    fact: "Built a 14-tool Gemini LangGraph agent on top of Kafka, PySpark, and Apache Iceberg.",
  },
  {
    label: "Research",
    fact: "Published an IEEE conference paper on securing LLM-generated code with iterative static analysis.",
  },
  {
    label: "Music rotation",
    fact: "The Weeknd, Fred again.., KR$NA, Chaar Diwari, Lana Del Rey, and Kanye West.",
  },
  {
    label: "Off-clock",
    fact: "Gym, mountain trekking, adrenaline-rush activities, cars, good food, and gaming.",
  },
  {
    label: "Watchlist",
    fact: "Attack on Titan, Frieren, Dark, Arcane, Interstellar, Inception, and Spider-Verse.",
  },
];

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  mood: string;
  date: string;
  likes: number;
}

export const seedGuestbook: GuestbookEntry[] = [
  {
    id: "seed-1",
    name: "Exascale Team",
    message:
      "HSL ERP auto-categorization and CredAIS analytics shipped cleanly. Great working with you!",
    mood: "✦",
    date: "recently",
    likes: 12,
  },
  {
    id: "seed-2",
    name: "VIT Crew",
    message:
      "From Pondi weekend runs to late-night RDR2 and Fortnite squads — undefeated.",
    mood: "☺",
    date: "last month",
    likes: 9,
  },
];

export const moods = ["✦", "♡", "☺", "☀", "⚡", "✳"];
