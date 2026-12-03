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
  name: "Arjun Mehra",
  role: "Product engineer · cataloguer by temperament",
  base: "Bengaluru, IN",
  since: "Vol. 01 — revised Feb 2026",
};

export const TICKER = [
  "currently",
  "reading — The Left Hand of Darkness, Le Guin",
  "playing — Outer Wilds: Echoes of the Eye",
  "learning — Rust, slowly and with feeling",
  "listening — Nujabes, Modal Soul",
  "rewatching — Cowboy Bebop",
  "building — a print-grade layout engine",
  "14 tabs open, 3 of them important",
  "chai, second cup",
];

export const HERO: Record<LensId, Voice> = {
  self: {
    kicker: "A catalogue of one person",
    title: "I contain multitudes, and most of them are open tabs.",
    lede: "I'm Arjun — engineer by trade, cataloguer by temperament. This document is my attempt to put an entire person on one page: the work, the taste, the trips, and the opinions I would still defend at 2 a.m.",
    note: "Started this as a notebook exercise in 2023. It stays unfinished on purpose — a person is not a finished product.",
    verdict: "Ongoing",
  },
  friend: {
    kicker: "A catalogue of one person",
    title: "He contains multitudes, and most of them are open tabs.",
    lede: "Arjun is the guy who will fix your deploy at 1 a.m. and then make you watch a Satoshi Kon film so you 'understand editing'. He owns 34 notebooks and finishes roughly four of them a year.",
    note: "Ask him about the Kyoto train incident. He will insist it was a feature, not a bug.",
    verdict: "Keep him",
  },
  recruiter: {
    kicker: "A catalogue of one person",
    title: "Product engineer. Seven years. Ships it, then refactors it.",
    lede: "Backend-leaning full-stack engineer with seven years across developer tooling and consumer products. Owns systems end to end — schema, service, interface, on-call rotation. Equally comfortable at the whiteboard and in the flame graph.",
    note: "Open to senior / staff IC roles. Remote or Bengaluru. Typical reply time: under 24 hours.",
    verdict: "Available",
  },
};

export const ENGINEER: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 01 — The Engineer",
    title: "What I actually do with a keyboard",
    lede: "I like the moment an abstraction breaks, because that's where the real system starts. Most of my best work has been deleting things: a queue nobody read, a service nobody owned, four hundred lines of clever code that were really just a cache.",
    note: "The comfort numbers are honest. Anything above 80 means I have been paged for it at 3 a.m. and lived.",
    verdict: "Good enough, mostly",
  },
  friend: {
    kicker: "Specimen 01 — The Engineer",
    title: "The one that pays rent",
    lede: "He reads stack traces for fun, which is either discipline or a cry for help. Give him a gnarly data model and he'll disappear for a day and come back with a diagram, three options, and strong opinions about indexes.",
    note: "He has strong feelings about database migrations. Do not bring it up before lunch.",
    verdict: "Annoyingly solid",
  },
  recruiter: {
    kicker: "Specimen 01 — The Engineer",
    title: "Experience & technical range",
    lede: "Seven years building and operating production systems: high-throughput event pipelines, offline-first clients, and internal tooling used by thousands of engineers. Leads design reviews, mentors mid-level engineers, carries the pager.",
    note: "Impact figures below are measured over trailing 12 months, verified with the teams listed in references.",
    verdict: "Strong hire",
  },
};

export const VIEWER: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 02 — The Viewer",
    title: "Films and anime I have formed a parasocial relationship with",
    lede: "I watch for craft more than plot. Give me a corridor, a held shot, and a soundtrack that knows when to stop. Animation gets the same seriousness as live action — arguably more, since every frame is a decision someone made on purpose.",
    note: "Ratings are not quality. They are how badly I want to sit you down and make you watch this.",
    verdict: "Rewatch annually",
  },
  friend: {
    kicker: "Specimen 02 — The Viewer",
    title: "He will make you watch things",
    lede: "Movie night with Arjun comes with a ten-minute preamble about editing. To be fair, he is usually right, and he always picks something you'd never have chosen yourself. Cry count per film is tracked. Unofficially.",
    note: "If he says 'just trust me' and puts on something with subtitles, cancel your plans for the evening.",
    verdict: "Curates ruthlessly",
  },
  recruiter: {
    kicker: "Specimen 02 — The Viewer",
    title: "Taste as a working instrument",
    lede: "A deliberate media practice that feeds the work: narrative structure, pacing, and interface rhythm all get studied here. This is where most of the product instincts come from — knowing when to cut, when to hold, and when a screen has said enough.",
    note: "Also runs an internal 'watch & dissect' session at work, monthly, roughly 30 attendees.",
    verdict: "Cultivates taste",
  },
};

export const PLAYER: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 03 — The Player",
    title: "The play log, unabridged",
    lede: "Games are the only medium where I get to be wrong repeatedly in public. I love anything that respects my intelligence enough to let me fail quietly — and anything I can play on a train with headphones on.",
    note: "Hours are from the platform counters, which means they are underreported by about twenty per cent. I leave them as they are.",
    verdict: "1,700+ hours logged",
  },
  friend: {
    kicker: "Specimen 03 — The Player",
    title: "The reason his sleep schedule looks like that",
    lede: "One more run has cost this man more than one bad haircut. He's the friend who explains the lore unprompted but will also hand you the controller and actually let you play, which is rarer than it should be.",
    note: "1,240 hours in one shooter is not a hobby, it's a long-distance relationship.",
    verdict: "Needs an intervention",
  },
  recruiter: {
    kicker: "Specimen 03 — The Player",
    title: "Systems thinking, unofficially credentialed",
    lede: "Games are how complex systems get studied voluntarily: feedback loops, economy balance, difficulty curves, and the exact moment a user decides to quit. Directly transferable to product sense and to designing on-call runbooks, oddly enough.",
    note: "Also the reason the team's internal tooling has keyboard shortcuts for everything.",
    verdict: "Systems native",
  },
};

export const TRAVELLER: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 04 — The Traveller",
    title: "Places that rearranged the furniture upstairs",
    lede: "I travel to be bad at things again — bad at the language, bad at the bus system, bad at ordering food. Disorientation is the actual souvenir. The photos are just evidence that I was paying attention.",
    note: "Rule I've kept since 2021: at least one full day per trip with no plan written down anywhere.",
    verdict: "Six countries, still lost",
  },
  friend: {
    kicker: "Specimen 04 — The Traveller",
    title: "Comes back with stories, not souvenirs",
    lede: "He once walked 14 kilometres in the wrong direction and called it 'the best afternoon of the trip'. Every group trip with him involves one sunrise that nobody wanted to wake up for and everybody talks about afterwards.",
    note: "Pack lighter. He has said this to himself six times and never once listened.",
    verdict: "Good travel companion",
  },
  recruiter: {
    kicker: "Specimen 04 — The Traveller",
    title: "Adaptability, documented",
    lede: "Sustained comfort operating outside familiar context: unfamiliar languages, unreliable infrastructure, and plans that change on the day. Six countries across four years, self-organised, on a budget, with a laptop in the bag half the time.",
    note: "Has run remote work from three time zones without a missed stand-up. Ask about the Hampi wifi setup.",
    verdict: "Self-reliant",
  },
};

export const COUNSELLOR: Record<LensId, Voice> = {
  self: {
    kicker: "Specimen 05 — The Counsellor",
    title: "Things I'd tell a younger me, filed by subject",
    lede: "Not wisdom — receipts. Each of these cost me something to learn, so I keep them where I can see them. Take whichever one you need today and leave the rest for another year.",
    note: "If any of these read as obvious to you, congratulations. Go outside.",
    verdict: "Filed, not finished",
  },
  friend: {
    kicker: "Specimen 05 — The Counsellor",
    title: "Unsolicited advice he gives anyway",
    lede: "He keeps these on index cards by the desk and hands them out like a very earnest uncle. The annoying part is that they work. The one about calling your parents on the walk has genuinely changed a few of us.",
    note: "He takes his own advice about forty per cent of the time. We are working on him.",
    verdict: "Annoyingly right",
  },
  recruiter: {
    kicker: "Specimen 05 — The Counsellor",
    title: "Working principles",
    lede: "Operating principles refined across teams and shipped projects — the kind of thing usually described as 'judgement'. They explain how decisions get made when the requirements are ambiguous and the clock is running.",
    note: "These are also how I run code review: fast, specific, and never about the person.",
    verdict: "Clear judgement",
  },
};

/* ---------- shared content ---------- */

export const RADAR = [
  { axis: "Systems design", value: 88 },
  { axis: "Interface craft", value: 92 },
  { axis: "Data & pipelines", value: 78 },
  { axis: "Infra / on-call", value: 66 },
  { axis: "Writing", value: 84 },
  { axis: "Working with people", value: 80 },
];

export const STACK = [
  { domain: "Languages", items: "TypeScript, Go, Python, SQL", years: 7, comfort: 94 },
  { domain: "Datastores", items: "Postgres, Redis, ClickHouse, SQLite", years: 6, comfort: 88 },
  { domain: "Frontend", items: "React, Vite, Tailwind, Framer Motion", years: 5, comfort: 90 },
  { domain: "Streaming", items: "Kafka, NATS, dbt, Airflow", years: 4, comfort: 74 },
  { domain: "Infrastructure", items: "Docker, Terraform, AWS, Grafana", years: 5, comfort: 71 },
  { domain: "Currently learning", items: "Rust, WebGL shaders, letterpress", years: 1, comfort: 32 },
];

export const PROJECTS = [
  {
    no: "01",
    name: "Monsoon",
    year: "2024 — now",
    role: "Design lead · 4 engineers",
    blurb:
      "An incident timeline that reconstructs what actually happened from chat, deploys and metrics. Built after one too many post-mortems written from memory.",
    stack: "Go · ClickHouse · React",
    metric: "41% lower mean time to recovery",
  },
  {
    no: "02",
    name: "Ledgerbook",
    year: "2022 — 2024",
    role: "Founding engineer",
    blurb:
      "Offline-first expense ledger for field teams with terrible connectivity. Conflict resolution you never have to think about, which took a year to make boring.",
    stack: "TypeScript · SQLite · CRDTs",
    metric: "11,400 monthly active users",
  },
  {
    no: "03",
    name: "Typeset",
    year: "2023 — now",
    role: "Solo · open source",
    blurb:
      "A layout engine for the web that behaves like a print compositor: optical margins, real hyphenation, baseline grids. Petty, obsessive, and my favourite thing I've made.",
    stack: "TypeScript · Rust (WASM)",
    metric: "4,100 stars · used in 3 magazines",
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
    title: "In the Mood for Love",
    year: "2000",
    maker: "Wong Kar-wai",
    medium: "Film",
    verdict: "The sound of a hallway, and every thing nobody said out loud.",
    stamp: "Essential",
    rewatch: "Yearly",
  },
  {
    title: "Perfect Blue",
    year: "1997",
    maker: "Satoshi Kon",
    medium: "Anime",
    verdict: "Editing as paranoia. Cuts that lie to you on purpose.",
    stamp: "Essential",
    rewatch: "Yearly",
  },
  {
    title: "Heat",
    year: "1995",
    maker: "Michael Mann",
    medium: "Film",
    verdict: "Men who are extremely good at their jobs and nothing else.",
    stamp: "Reference",
    rewatch: "Every winter",
  },
  {
    title: "Vinland Saga",
    year: "2019",
    maker: "WIT Studio",
    medium: "Anime",
    verdict: "A battle shonen that grows a conscience mid-season. Rare.",
    stamp: "Recommended",
    rewatch: "Once so far",
  },
  {
    title: "Arrival",
    year: "2016",
    maker: "Denis Villeneuve",
    medium: "Film",
    verdict: "Grammar as grief. The only sci-fi that made me call my mother.",
    stamp: "Essential",
    rewatch: "Every two years",
  },
  {
    title: "Cowboy Bebop",
    year: "1998",
    maker: "Sunrise",
    medium: "Anime",
    verdict: "A jazz record with guns. Twenty-six episodes, zero fat.",
    stamp: "Essential",
    rewatch: "Whenever it's raining",
  },
  {
    title: "Stalker",
    year: "1979",
    maker: "Andrei Tarkovsky",
    medium: "Film",
    verdict: "Patience, rewarded. Watch it when you have nowhere to be.",
    stamp: "For the brave",
    rewatch: "Twice, honestly enough",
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
    title: "Outer Wilds",
    platform: "PC",
    hours: 42,
    status: "Completed",
    note: "The only game I'd wipe my memory to play again.",
    essential: true,
  },
  {
    title: "Disco Elysium",
    platform: "PC",
    hours: 71,
    status: "Completed",
    note: "A novel that argues with you about your own build.",
    essential: true,
  },
  {
    title: "Counter-Strike 2",
    platform: "PC",
    hours: 1240,
    status: "Ongoing",
    note: "Not a game. A friendship maintenance protocol.",
    essential: false,
  },
  {
    title: "Elden Ring",
    platform: "PS5",
    hours: 128,
    status: "NG+3",
    note: "Learning by bruise. Best map in the medium.",
    essential: true,
  },
  {
    title: "Baldur's Gate 3",
    platform: "PC",
    hours: 96,
    status: "Act III",
    note: "Consequences at scale. Still not finished. Nobody is.",
    essential: false,
  },
  {
    title: "Hollow Knight",
    platform: "Switch",
    hours: 55,
    status: "112%",
    note: "Cartography as mood. Every shortcut is a small mercy.",
    essential: true,
  },
  {
    title: "Zelda: Tears of the Kingdom",
    platform: "Switch",
    hours: 88,
    status: "Completed",
    note: "A physics toy wearing a story as a disguise.",
    essential: false,
  },
  {
    title: "Hades",
    platform: "Steam Deck",
    hours: 34,
    status: "Completed",
    note: "The perfect commute-length loop. Runs as punctuation.",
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
    place: "Hampi",
    region: "Karnataka, IN",
    year: "2021",
    x: 30,
    y: 62,
    note: "Boulders the size of buildings and a river you could hear from the roof. Worked from a guesthouse with one socket and no complaints.",
  },
  {
    place: "Spiti Valley",
    region: "Himachal, IN",
    year: "2022",
    x: 22,
    y: 22,
    note: "Three days of altitude headache for about eleven minutes of absolutely perfect silence. Worth it twice over.",
  },
  {
    place: "Gokarna",
    region: "Karnataka, IN",
    year: "2023",
    x: 27,
    y: 71,
    note: "The beach you have to walk forty minutes to reach is the only one worth sitting on. Learned that at 6 a.m.",
    plate: "images/street-dusk.jpg",
  },
  {
    place: "Kyoto",
    region: "Japan",
    year: "2024",
    x: 74,
    y: 34,
    note: "Missed the last train on purpose-ish. Walked eleven kilometres and understood, briefly, what a city is supposed to feel like.",
  },
  {
    place: "Meghalaya",
    region: "North-East, IN",
    year: "2025",
    x: 62,
    y: 44,
    note: "Living root bridges, rain that arrives like a decision, and the best tea of the entire trip at a place with no sign.",
    plate: "images/travel-hills.jpg",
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
    tag: "Craft",
    title: "Write the ugly version first.",
    body: "A working ugly thing teaches you the problem. A beautiful plan teaches you nothing but how much you like planning. Mine the ugly version for the real requirements, then throw it away guilt-free.",
    cost: "Learned 2019, one rewrite too many",
  },
  {
    id: "A-02",
    tag: "Nerve",
    title: "Nobody is thinking about you as much as you fear.",
    body: "Everyone else is busy being the main character of their own disaster. The mistake you are lying awake about has already been deleted from their memory. Send the message, apply for the thing.",
    cost: "Learned 2020, slowly",
  },
  {
    id: "A-03",
    tag: "Living",
    title: "Spend on the things between you and the ground.",
    body: "Shoes, mattress, chair, tyres. Everything else in a room is decoration. These four quietly decide how your body feels on a Tuesday four years from now.",
    cost: "Learned 2022, lower back",
  },
  {
    id: "A-04",
    tag: "People",
    title: "Call them on the walk, not from the couch.",
    body: "Calls that happen while you are moving somehow last three times longer and you remember what was said. The couch call is a chore. The walk call is company.",
    cost: "Learned 2021, one phone bill",
  },
  {
    id: "A-05",
    tag: "Travel",
    title: "Get deliberately lost once per trip.",
    body: "One afternoon with no map, no list, no reviews. The day you didn't plan is the one you'll describe to people for the next decade. Everything else blends into a single photograph.",
    cost: "Learned 2021, Hampi",
  },
  {
    id: "A-06",
    tag: "Craft",
    title: "Read the source before the documentation.",
    body: "Docs describe the world the author wished they lived in. The source describes the one you actually live in. Twenty minutes in the repo saves an afternoon of assuming.",
    cost: "Learned 2018, still paying off",
  },
  {
    id: "A-07",
    tag: "Nerve",
    title: "You are allowed to outgrow a version of yourself.",
    body: "The person who chose this job, this city, this hobby had less information than you do now. Changing your mind is not betrayal, it is just updating the model.",
    cost: "Learned 2024, uncomfortably",
  },
  {
    id: "A-08",
    tag: "Living",
    title: "Learn four meals you can cook without a recipe.",
    body: "Not for impressing anyone. So that a bad day ends with something warm and deliberate instead of a delivery app and its little judgemental interface.",
    cost: "Learned 2023, kitchen",
  },
];
