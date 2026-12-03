// ─────────────────────────────────────────────────────────────
//  ALL PLACEHOLDER CONTENT LIVES HERE — swap in your own later.
// ─────────────────────────────────────────────────────────────

export const ME = {
  name: "Alex Doe",
  first: "Alex",
  location: "Somewhere on Earth",
  timezone: "Asia/Kolkata",
  email: "hello@example.com",
  links: [
    { label: "GitHub", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Letterboxd", href: "#" },
    { label: "MyAnimeList", href: "#" },
    { label: "Steam", href: "#" },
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
    caption: "What I can do when the deadline is real.",
    axes: ["Frontend", "Backend", "Design Eye", "Problem Solving", "Communication", "Learning Speed"],
    values: [88, 70, 66, 82, 76, 92],
  },
  {
    id: "vibes",
    label: "Vibes",
    caption: "What it's like to be around me.",
    axes: ["Curiosity", "Humor", "Calm", "Chaos", "Empathy", "Ambition"],
    values: [95, 82, 68, 54, 78, 72],
  },
  {
    id: "taste",
    label: "Taste",
    caption: "Where my free time actually goes.",
    axes: ["Anime", "Movies", "Games", "Music", "Travel", "Books"],
    values: [92, 80, 76, 70, 66, 48],
  },
];

export const STATS = [
  { label: "Projects shipped", value: 24, suffix: "" },
  { label: "Anime finished", value: 214, suffix: "" },
  { label: "Places visited", value: 18, suffix: "" },
  { label: "Games completed", value: 61, suffix: "" },
  { label: "Cups of chai / coffee", value: 3000, suffix: "+" },
  { label: "Hours of sleep (negotiable)", value: 6, suffix: "h" },
];

export const ON_REPEAT = [
  "🎧 Lo-fi beats to refactor to",
  "🎵 Ghibli piano covers",
  "🎶 90s Bollywood on road trips",
  "🎸 Indie rock for long walks",
  "🎹 Game OSTs for deep focus",
  "🎤 Anime openings, full volume",
  "🎷 Jazz when it rains",
];

/* ── Builder ─────────────────────────────────────────────── */
export type StackCat = "Frontend" | "Backend" | "Tools" | "Learning";
export interface StackItem {
  name: string;
  cat: StackCat;
  level: 1 | 2 | 3; // 1 = learning, 2 = comfortable, 3 = love it
  note: string;
}

export const STACK: StackItem[] = [
  { name: "React", cat: "Frontend", level: 3, note: "My home base. Hooks changed my life." },
  { name: "TypeScript", cat: "Frontend", level: 3, note: "Because future-me deserves guardrails." },
  { name: "Tailwind", cat: "Frontend", level: 3, note: "Design at the speed of thought." },
  { name: "Next.js", cat: "Frontend", level: 2, note: "When a site needs to be fast and found." },
  { name: "Framer Motion", cat: "Frontend", level: 2, note: "Motion is half of how software feels." },
  { name: "Node.js", cat: "Backend", level: 2, note: "APIs, scripts, glue." },
  { name: "PostgreSQL", cat: "Backend", level: 2, note: "Boring tech, great results." },
  { name: "Python", cat: "Backend", level: 2, note: "For automation and quick experiments." },
  { name: "Git", cat: "Tools", level: 3, note: "Commit early, apologise rarely." },
  { name: "Figma", cat: "Tools", level: 2, note: "Pixels before code." },
  { name: "Docker", cat: "Tools", level: 2, note: "Works on my machine → works on every machine." },
  { name: "Rust", cat: "Learning", level: 1, note: "Fighting the borrow checker, slowly winning." },
  { name: "Three.js", cat: "Learning", level: 1, note: "3D on the web is pure magic." },
  { name: "ML basics", cat: "Learning", level: 1, note: "Curious, cautious, learning in public." },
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
    name: "Project Aurora",
    emoji: "🌌",
    tagline: "A weather app that tells you what to wear, not what the pressure is.",
    tags: ["React", "API design", "UX"],
    story:
      "I got tired of checking five numbers to answer one question. So I built something that answers the question directly.",
    broke: "Time zones. Always time zones. A forecast that was 'tomorrow' for me was 'yesterday' for someone else.",
    learned: "Good products hide complexity. Great ones hide it without lying.",
  },
  {
    name: "Watchlist Wizard",
    emoji: "🧙",
    tagline: "Pick what to watch based on mood, time left, and who's on the couch.",
    tags: ["TypeScript", "Postgres", "Recommendation"],
    story:
      "Friend groups lose 40 minutes choosing a movie. This cuts it to 40 seconds with a fair-vote algorithm.",
    broke: "My first scoring formula recommended the same sad film to everyone. Feelings aren't linear.",
    learned: "Ship the ugly version, let real friends break it, then iterate.",
  },
  {
    name: "Pixel Quest Tracker",
    emoji: "🕹️",
    tagline: "Track backlog, achievements and 'just one more run' hours.",
    tags: ["Node", "Charts", "Steam API"],
    story: "A dashboard for my own gaming backlog that accidentally became a motivational tool.",
    broke: "Rate limits. I DDoS'd myself on launch day.",
    learned: "Cache like you mean it, and read the API docs first.",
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
  { id: "m1", title: "Spirited Away", kind: "Movie", year: 2001, rating: 10, moods: ["Cozy", "Cry", "Think"], take: "The first film that made me feel homesick for a place that doesn't exist.", hue: 190 },
  { id: "m2", title: "Interstellar", kind: "Movie", year: 2014, rating: 9.5, moods: ["Mind-bending", "Cry", "Think"], take: "Watch it loud. The organ scene is a religious experience.", hue: 25 },
  { id: "m3", title: "Everything Everywhere…", kind: "Movie", year: 2022, rating: 9.5, moods: ["Mind-bending", "Laugh", "Cry"], take: "Chaos with a huge heart. Hot dog fingers and all.", hue: 300 },
  { id: "m4", title: "Mad Max: Fury Road", kind: "Movie", year: 2015, rating: 9, moods: ["Hype"], take: "A two-hour chase scene that somehow has character arcs.", hue: 12 },
  { id: "m5", title: "The Grand Budapest Hotel", kind: "Movie", year: 2014, rating: 8.5, moods: ["Cozy", "Laugh"], take: "Every frame is a postcard. Comfort-food cinema.", hue: 340 },
  { id: "a1", title: "Frieren", kind: "Anime", year: 2023, rating: 10, moods: ["Cozy", "Cry", "Think"], take: "About what we do with time after the adventure ends. Quietly devastating.", hue: 160 },
  { id: "a2", title: "Steins;Gate", kind: "Anime", year: 2011, rating: 9.5, moods: ["Mind-bending", "Cry", "Hype"], take: "Slow first half, then it grabs your heart and never lets go.", hue: 45 },
  { id: "a3", title: "Hunter × Hunter", kind: "Anime", year: 2011, rating: 9.5, moods: ["Hype", "Think"], take: "The best-written shonen ever. Chimera Ant arc changed me.", hue: 130 },
  { id: "a4", title: "Gintama", kind: "Anime", year: 2006, rating: 9, moods: ["Laugh", "Cry"], take: "Will make you laugh until you can't breathe, then wreck you in one episode.", hue: 215 },
  { id: "a5", title: "Mushishi", kind: "Anime", year: 2005, rating: 9, moods: ["Cozy", "Think"], take: "A rainy-day anime. Zero stakes, infinite atmosphere.", hue: 100 },
  { id: "s1", title: "Severance", kind: "Series", year: 2022, rating: 9.5, moods: ["Mind-bending", "Think"], take: "Corporate dystopia with the most unsettling hallway ever filmed.", hue: 175 },
  { id: "s2", title: "Brooklyn Nine-Nine", kind: "Series", year: 2013, rating: 9, moods: ["Laugh", "Cozy"], take: "My comfort rewatch. Cool cool cool.", hue: 235 },
  { id: "s3", title: "Arcane", kind: "Series", year: 2021, rating: 10, moods: ["Hype", "Cry", "Think"], take: "Proof that animation and game adaptations can be pure art.", hue: 280 },
  { id: "s4", title: "Chernobyl", kind: "Series", year: 2019, rating: 9, moods: ["Think", "Cry"], take: "Five episodes you'll never forget and never want to rewatch.", hue: 70 },
];

export const NOW_WATCHING = { title: "Dungeon Meshi", kind: "Anime", progress: 14, total: 24 };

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
  { id: "g1", title: "Hollow Knight", genre: "Metroidvania", hours: 92, tier: "S" },
  { id: "g2", title: "Elden Ring", genre: "Action RPG", hours: 180, tier: "S" },
  { id: "g3", title: "Hades", genre: "Roguelike", hours: 120, tier: "S" },
  { id: "g4", title: "Disco Elysium", genre: "Narrative RPG", hours: 48, tier: "A" },
  { id: "g5", title: "Stardew Valley", genre: "Farming sim", hours: 210, tier: "A" },
  { id: "g6", title: "Celeste", genre: "Platformer", hours: 22, tier: "A" },
  { id: "g7", title: "Valorant", genre: "Tactical FPS", hours: 400, tier: "B" },
  { id: "g8", title: "Cyberpunk 2077", genre: "Open world", hours: 85, tier: "B" },
  { id: "g9", title: "Minecraft", genre: "Sandbox", hours: 300, tier: "B" },
  { id: "g10", title: "Mobile gacha (RIP wallet)", genre: "Regret", hours: 150, tier: "C" },
];

export const NOW_PLAYING = { title: "Hollow Knight: Silksong", note: "Dying a lot. Loving it.", progress: 38 };

export const PLAYER_TYPES = [
  { label: "Storyteller", value: 90, emoji: "📖" },
  { label: "Explorer", value: 74, emoji: "🗺️" },
  { label: "Completionist", value: 58, emoji: "🏆" },
  { label: "Competitor", value: 42, emoji: "⚔️" },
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
  { id: "t1", city: "Ladakh", country: "India", lat: 34.15, lon: 77.58, year: 2019, emoji: "🏔️", highlight: "A bike ride over the highest pass I'll probably ever cross.", tip: "Acclimatise for two days. Seriously. Don't be a hero.", food: "Butter tea & thukpa", again: 5 },
  { id: "t2", city: "Bali", country: "Indonesia", lat: -8.4, lon: 115.19, year: 2020, emoji: "🌴", highlight: "Sunrise over a volcano, then breakfast in the clouds.", tip: "Rent a scooter, get lost on purpose.", food: "Nasi campur at a roadside warung", again: 4 },
  { id: "t3", city: "Kyoto", country: "Japan", lat: 35.01, lon: 135.77, year: 2022, emoji: "⛩️", highlight: "Empty bamboo grove at 6am — the quiet was unreal.", tip: "Walk everywhere. The best temples aren't on the map.", food: "Konbini egg sandwich (yes, really)", again: 5 },
  { id: "t4", city: "Istanbul", country: "Türkiye", lat: 41.01, lon: 28.98, year: 2023, emoji: "🕌", highlight: "Ferry rides across two continents for the price of a coffee.", tip: "Take the ferry at sunset, bring a simit.", food: "Fresh simit + çay", again: 5 },
  { id: "t5", city: "Lisbon", country: "Portugal", lat: 38.72, lon: -9.14, year: 2023, emoji: "🚋", highlight: "Tram 28, wrong stop, found the best pastry of my life.", tip: "Wear comfy shoes. Every street is a hill.", food: "Pastel de nata, warm, at 8am", again: 4 },
  { id: "t6", city: "Reykjavík", country: "Iceland", lat: 64.15, lon: -21.94, year: 2024, emoji: "🌌", highlight: "Northern lights on the last night — after giving up on them.", tip: "Chase clear skies, not forecasts.", food: "Hot dog at Bæjarins Beztu", again: 4 },
];

/* ── Thinker ─────────────────────────────────────────────── */
export const ADVICE_CATS = ["Life", "Career", "Code", "People", "Money"] as const;
export type AdviceCat = (typeof ADVICE_CATS)[number];

export const ADVICE: { cat: AdviceCat; text: string }[] = [
  { cat: "Life", text: "You don't need to feel ready. You need to start while a little scared." },
  { cat: "Life", text: "Take the long way home sometimes. Most good ideas live there." },
  { cat: "Life", text: "Rest is not a reward for finishing. It's part of the work." },
  { cat: "Life", text: "Be the person who says 'let's go' first." },
  { cat: "Career", text: "Your first job title is a lot less important than who you learn from." },
  { cat: "Career", text: "Say 'I don't know yet' in meetings. It's a superpower." },
  { cat: "Career", text: "Build in public. Even small. Especially small." },
  { cat: "Code", text: "Make it work, make it right, make it fast — in that order." },
  { cat: "Code", text: "Delete code with joy. The best line is the one you didn't write." },
  { cat: "Code", text: "Read other people's code like you'd read their diary: with curiosity, not judgement." },
  { cat: "Code", text: "If you can't explain the bug to a rubber duck, you don't understand it yet." },
  { cat: "People", text: "Reply to the message you've been avoiding. It's never as heavy as you think." },
  { cat: "People", text: "Be kind to the version of you from last year. They did their best." },
  { cat: "People", text: "Compliment people out loud. Everyone's thinking it, no one's saying it." },
  { cat: "Money", text: "Spend on experiences and tools. Be boring about everything else." },
  { cat: "Money", text: "Pay yourself first, even if it's tiny. The habit matters more than the number." },
];

export const HOT_TAKES = [
  { id: "h1", text: "Subs > dubs. Except for Cowboy Bebop, fight me.", agree: 64, disagree: 36 },
  { id: "h2", text: "Tabs are better than spaces, and I'm not sorry.", agree: 41, disagree: 59 },
  { id: "h3", text: "The book is NOT always better than the movie.", agree: 72, disagree: 28 },
  { id: "h4", text: "Pineapple on pizza is genuinely good.", agree: 58, disagree: 42 },
  { id: "h5", text: "Every dev should try making a game at least once.", agree: 83, disagree: 17 },
];

export const RULES = [
  "Leave every place a bit better than I found it.",
  "Learn one thing a week, even if it's useless.",
  "Finish the thing. Done beats perfect.",
  "Phone down at dinner. Always.",
  "Say thank you like you mean it.",
];

/* ── Connect ─────────────────────────────────────────────── */
export const VIBES = [
  { id: "v1", left: "Early bird 🌅", right: "Night owl 🦉", me: 78 },
  { id: "v2", left: "Planner 📅", right: "Spontaneous 🎲", me: 62 },
  { id: "v3", left: "Beach 🏖️", right: "Mountains 🏔️", me: 85 },
  { id: "v4", left: "Quiet night in 🛋️", right: "Big night out 🎉", me: 30 },
  { id: "v5", left: "Cats 🐱", right: "Dogs 🐶", me: 40 },
  { id: "v6", left: "Spicy 🌶️", right: "Mild 🥛", me: 18 },
];

export const AMA = [
  { q: "What's your comfort show?", a: "Brooklyn Nine-Nine when I'm tired, Mushishi when I'm sad, Frieren when I want to feel everything." },
  { q: "Most underrated game?", a: "Hades. Everyone knows it's good, but few realise it's one of the best-written games of the decade." },
  { q: "Best trip, and why?", a: "Ladakh. Not because of the views — because nobody had a phone signal and we actually talked." },
  { q: "What do you do when you're stuck on a bug?", a: "Walk. Water. Explain it out loud. In that order. 80% of the time, the walk solves it." },
  { q: "Advice for someone starting out?", a: "Make small, weird, finished things. A finished ugly project teaches more than ten perfect plans." },
  { q: "What's your hidden talent?", a: "I can recommend you the perfect anime within three questions. Try me." },
  { q: "Coffee or chai?", a: "Chai in the morning, coffee when I'm in 'ship it' mode. Both is the real answer." },
];

export const GUESTBOOK_SEED = [
  { name: "Sam", msg: "Your Frieren take made me start the show. Thanks (and sorry for the tears).", at: "2 days ago" },
  { name: "Priya", msg: "Lisbon pastry tip confirmed. Life-changing.", at: "last week" },
];
