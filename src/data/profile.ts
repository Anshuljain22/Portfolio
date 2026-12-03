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
  name: "Aarav Mehta",
  firstName: "Aarav",
  mark: "am",
  role: "Product engineer & designer",
  location: "Bengaluru, India",
  email: "hello@aaravmakes.example",
  handle: "@aaravmakes",
  version: "v0.3",
  updated: "a Sunday afternoon",
  portrait:
    "https://images.pexels.com/photos/16791412/pexels-photo-16791412.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  intro:
    "Engineer by training, designer by accident, storyteller by habit. I build small, useful things and collect the people, places and stories around them.",
};

export const lenses: Lens[] = [
  {
    id: "recruiter",
    label: "A recruiter",
    icon: "briefcase",
    hint: "The efficient path",
    intro:
      "Product-minded engineer with a designer's eye and four years of turning fuzzy ideas into shipped software. Strongest where front-end craft, product thinking and design systems meet — and where five opinions need to become one decision.",
    focus: ["Front-end craft", "Product thinking", "Design systems", "End-to-end shipping"],
    facts: [
      { label: "Best fit", value: "Product teams that care about craft" },
      { label: "Toolkit", value: "TypeScript, React, Figma, a good notebook" },
      { label: "Open to", value: "Full-time roles & selected freelance" },
    ],
    note: "You're here to evaluate. Start with the journey, then the talent map. The human footnotes are the part I'd actually ask me about.",
  },
  {
    id: "friend",
    label: "A new friend",
    icon: "sparkles",
    hint: "The long way round",
    intro:
      "Based in Bengaluru, terminally curious, always up for a walk with no destination. I make chai like it's a personality trait, ask too many follow-up questions, and will absolutely order for the table if you let me.",
    focus: ["Slow conversations", "Long walks", "Feeding people", "Unsolicited playlists"],
    facts: [
      { label: "Based in", value: "Bengaluru — coffee, traffic, good people" },
      { label: "Usually doing", value: "Making chai or finding an excuse to travel" },
      { label: "You should know", value: "I ask a lot of questions. It's affection." },
    ],
    note: "Skip the résumé cards if you like. The library, the travel log and the wall are where the real conversation lives.",
  },
  {
    id: "nerd",
    label: "A fellow nerd",
    icon: "gamepad",
    hint: "The fun detour",
    intro:
      "Currently rewatching Frieren, slowly losing a war of attrition in Hollow Knight, and convinced Outer Wilds should be available on prescription. My taste runs emotionally devastating with a side of hope, served with a very specific playlist.",
    focus: ["Emotionally damaging media", "Video game essays", "Typography", "Space, actually"],
    facts: [
      { label: "Current obsession", value: "Frieren & the quiet bits of games" },
      { label: "Comfort rewatch", value: "Cowboy Bebop, any rainy evening" },
      { label: "Hot take", value: "The best games are about grief" },
    ],
    note: "Go straight to The Shelf. If you've played Outer Wilds, we can skip the small talk entirely.",
  },
  {
    id: "curious",
    label: "Just curious",
    icon: "compass",
    hint: "The odd corners",
    intro:
      "I collect questions the way other people collect fridge magnets: half-used notebooks, overheard sentences, niche Wikipedia spirals at 1am. Most of this page is an attempt to answer one question — who is someone, beyond their job title?",
    focus: ["Overheard sentences", "Travel notebooks", "Unfinished projects", "Advice I should take"],
    facts: [
      { label: "Known for", value: "Knowing a strangely specific thing" },
      { label: "Weak spot", value: "Bookshops and airport bookshops" },
      { label: "Mild superpower", value: "Remembering people's coffee orders" },
    ],
    note: "There is no correct order here. Try the dice button, read a random fact, or start at the notes I left for other people.",
  },
];

export const describedAs = [
  "The friend who explains the thing you were too shy to ask about",
  "Makes the group chat a nicer place",
  "Ships the small thing, then tells you about it quietly",
  "Order for the table. Trust him.",
  "Ambient menace in a group project, in a good way",
  "Would rather finish something modest than pitch something enormous",
];

export const marqueeWords = [
  "engineer",
  "designer",
  "ramen hunter",
  "amateur photographer",
  "weekend trekker",
  "professional overthinker",
  "good at directions",
  "bad at goodbyes",
  "chai loyalist",
  "lapsed guitarist",
];

export const quickRead = {
  title: "The very short version",
  body: [
    "I'm Aarav — a product engineer and designer based in Bengaluru. I like turning complicated ideas into calm, useful interfaces, and I'm happiest when the work is small enough to finish and important enough to matter.",
    "Outside the job title: a slow traveller, an enthusiastic cook, a person with too many notebooks and opinions about anime. This page is a template for a more three-dimensional kind of portfolio — the kind that doesn't start and end with a CV.",
  ],
  openTo: "Open to good conversations, product teams that care about craft, and people who know good ramen.",
  askMeAbout: [
    "Late-night ramen rankings",
    "Anime with emotional damage",
    "Shipping a side project",
    "Design systems for small teams",
    "24 hours in Kyoto",
    "Beginner-friendly cameras",
    "The best writing advice I ignored",
  ],
};

export const humanStats = [
  { label: "Chai per day", value: "3.4", note: "self-reported, optimistic" },
  { label: "Side projects pending", value: "07", note: "all of them 'almost done'" },
  { label: "Cities wandered", value: "24", note: "not the same as lived in" },
  { label: "Mood playlists", value: "41", note: "one is just rain sounds" },
];

export const rightNow = [
  { label: "building", value: "A tiny tool for collecting good sentences." },
  { label: "learning", value: "How to let a first draft be a first draft." },
  { label: "reading", value: "The Creative Act, slowly, with a pencil." },
  { label: "looking for", value: "A reason to take the 6am train somewhere." },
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
    label: "Build",
    icon: "code",
    kicker: "The craft",
    blurb:
      "I build front-of-house software: the kind of interface where a decision feels obvious, a form feels friendly, and the thing simply works on a phone.",
    skills: [
      { name: "Front-end systems", level: 92, note: "TypeScript, React, sensible components" },
      { name: "Product thinking", level: 86, note: "From fuzzy brief to a testable slice" },
      { name: "Design engineering", level: 82, note: "The bridge between Figma and production" },
      { name: "Backend pragmatism", level: 68, note: "Enough Node and Postgres to be dangerous" },
    ],
    proof:
      "Shipped 14 small products with real users — three of them are still used by people I don't know, which remains the weirdest and best feeling.",
    kryptonite: "Infrastructure rabbit holes. I have opinions about load balancers and no business having them.",
    quote: {
      text: "Aarav makes the complicated version feel unnecessary, not difficult.",
      source: "Sana, product lead",
    },
  },
  {
    id: "make",
    label: "Make",
    icon: "pen",
    kicker: "The eye",
    blurb:
      "Half my brain is always arranging something: a page, a photo, a sentence, a room. I care about taste, but I care more about finishing.",
    skills: [
      { name: "Visual design", level: 87, note: "Type, layout, less-is-fine" },
      { name: "Writing & editing", level: 81, note: "Making the plain thing the good thing" },
      { name: "Photography", level: 74, note: "35mm, streetlight, no flash" },
      { name: "Motion & rhythm", level: 63, note: "Loading a little personality" },
    ],
    proof:
      "Two years of a tiny photo letter with 40 readers, a shelf of half-filled notebooks, and a wedding speech that got exactly one requested standing ovation.",
    kryptonite: "Starting a second draft before the first one has a spine. I'm working on it. Slowly. Beautifully.",
    quote: {
      text: "He has the rare designer skill of removing his own preferences from the room.",
      source: "Dev, founder at Studio Paperplane",
    },
  },
  {
    id: "connect",
    label: "Connect",
    icon: "people",
    kicker: "The glue",
    blurb:
      "I like being the person who remembers, introduces, explains, and makes the first awkward five minutes a little less awkward for everyone else.",
    skills: [
      { name: "Listening properly", level: 94, note: "Not waiting for my turn to talk" },
      { name: "Explaining clearly", level: 88, note: "Engineer ↔ human ↔ designer" },
      { name: "Hosting & gathering", level: 85, note: "22 dinners, zero seating charts" },
      { name: "Teaching & mentoring", level: 79, note: "Design club, 300 people, still learning" },
    ],
    proof:
      "Ran a 300-person design club, mentored nine first-time speakers, and once hosted dinner for eleven in a kitchen built for four.",
    kryptonite: "Saying no before I'm already committed. My calendar would like a word.",
    quote: {
      text: "He's the person I call when I need to think out loud and not be judged halfway through.",
      source: "Meera, old teammate",
    },
  },
];

export const journey = [
  {
    year: "2024 — now",
    type: "Work",
    role: "Product Engineer",
    org: "Loom & Ledger",
    place: "Bengaluru",
    summary:
      "Building small, thoughtful tools for creative teams. Leading the front-end, co-owning product decisions, and trying to leave the codebase friendlier than I found it.",
    footnote:
      "My first pull request here deleted 400 lines of my own code. Humbling. Correct. The CTO still brings it up at standups, affectionately.",
    highlight: "Onboarding redesign",
  },
  {
    year: "2022 — 2024",
    type: "Work",
    role: "Front-end Engineer",
    org: "Studio Paperplane",
    place: "Pune / remote",
    summary:
      "Design systems and product interfaces across three early-stage products. Worked between Figma and production until the gap between the two stopped being interesting.",
    footnote:
      "I learned Figma so I could argue better. It worked. I now lose arguments more slowly and with better spacing.",
    highlight: "Built the design system",
  },
  {
    year: "2021",
    type: "Internship",
    role: "Product Design Intern",
    org: "Tiny Atlas",
    place: "Remote",
    summary:
      "Research, wireframes, and prototypes for a travel-planning tool. Learned that the strongest deliverable is often a good question written down clearly.",
    footnote:
      "I spent two weeks designing a logo nobody shipped. The coffee was excellent. The lesson was better: nobody asked for a logo.",
    highlight: "First real product",
  },
  {
    year: "2017 — 2021",
    type: "Education",
    role: "B.E. Computer Science",
    org: "Pune Institute of Engineering",
    place: "Pune",
    summary:
      "Computer science, mostly. Learned to build, break, and fix software with other people — the part of the degree that never had an exam.",
    footnote:
      "GPA: fine. Real syllabus: a 3am coding club, a band that broke up three times, a campus fest I still think about, and a friend who taught me to ask better questions.",
    highlight: "First code that people used",
  },
];

export const realCurriculum = [
  "How to lose an argument with a compiler",
  "Editing, and editing, and editing",
  "Asking for help before hour six",
  "Making a room comfortable",
  "The difference between done and shipped",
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
    id: "frieren",
    category: "Anime",
    title: "Frieren",
    creator: "Madhouse · story by Kanehito Yamada",
    year: "2023",
    rating: 5,
    note: "The quiet parts are the point. Made me text people I hadn't spoken to in years.",
    glyph: "✳",
    tone: "moss",
    start: true,
  },
  {
    id: "bebop",
    category: "Anime",
    title: "Cowboy Bebop",
    creator: "Sunrise · dir. Shinichirō Watanabe",
    year: "1998",
    rating: 5,
    note: "Comfort watch, but the ending still feels like a door closing.",
    glyph: "◐",
    tone: "peach",
  },
  {
    id: "vinland",
    category: "Anime",
    title: "Vinland Saga",
    creator: "Wit & MAPPA · Makoto Yukimura",
    year: "2019",
    rating: 4.5,
    note: "A revenge story that slowly, bravely chooses to be about something else.",
    glyph: "⛵",
    tone: "sky",
  },
  {
    id: "mob",
    category: "Anime",
    title: "Mob Psycho 100",
    creator: "Bones · ONE",
    year: "2016",
    rating: 4.5,
    note: "The most emotionally literate show about a boy who explodes things.",
    glyph: "✦",
    tone: "lilac",
  },
  {
    id: "perfectdays",
    category: "Movies",
    title: "Perfect Days",
    creator: "Wim Wenders",
    year: "2023",
    rating: 5,
    note: "A reminder that attention is a way of loving a life. Also: plants.",
    glyph: "❋",
    tone: "moss",
    start: true,
  },
  {
    id: "eeaao",
    category: "Movies",
    title: "Everything Everywhere",
    creator: "Daniels",
    year: "2022",
    rating: 4.5,
    note: "Chaos as a love language. I cried, then I called my mum.",
    glyph: "◉",
    tone: "lilac",
  },
  {
    id: "chungking",
    category: "Movies",
    title: "Chungking Express",
    creator: "Wong Kar-wai",
    year: "1994",
    rating: 4.5,
    note: "Beautiful people being briefly, perfectly weird to each other.",
    glyph: "☁",
    tone: "peach",
  },
  {
    id: "pastlives",
    category: "Movies",
    title: "Past Lives",
    creator: "Celine Song",
    year: "2023",
    rating: 4.5,
    note: "The most devastating film ever made about walking home.",
    glyph: "◑",
    tone: "sky",
  },
  {
    id: "outerwilds",
    category: "Games",
    title: "Outer Wilds",
    creator: "Mobius Digital",
    year: "2019",
    rating: 5,
    note: "The only game I wish I could forget so I could play it again. Not a skill tree in sight.",
    glyph: "◎",
    tone: "sky",
    start: true,
  },
  {
    id: "hollowknight",
    category: "Games",
    title: "Hollow Knight",
    creator: "Team Cherry",
    year: "2017",
    rating: 4.5,
    note: "I am not good at it. I keep coming back. That's the review.",
    glyph: "◈",
    tone: "moss",
  },
  {
    id: "deathstranding",
    category: "Games",
    title: "Death Stranding",
    creator: "Kojima Productions",
    year: "2019",
    rating: 4,
    note: "A delivery game about loneliness that somehow cured some of mine.",
    glyph: "⌁",
    tone: "peach",
  },
  {
    id: "stardew",
    category: "Games",
    title: "Stardew Valley",
    creator: "ConcernedApe",
    year: "2016",
    rating: 4,
    note: "Emotional support farming. My farm is a disaster. It's home.",
    glyph: "✿",
    tone: "butter",
  },
  {
    id: "modal",
    category: "Music",
    title: "Modal Soul",
    creator: "Nujabes",
    year: "2005",
    rating: 5,
    note: "The soundtrack to rainy commutes and any work that needs a little air.",
    glyph: "♫",
    tone: "moss",
    start: true,
  },
  {
    id: "jubilee",
    category: "Music",
    title: "Jubilee",
    creator: "Japanese Breakfast",
    year: "2021",
    rating: 4.5,
    note: "Colour and grief in the same paragraph. Perfect driving album.",
    glyph: "✺",
    tone: "peach",
  },
  {
    id: "ontheline",
    category: "Music",
    title: "On the Line",
    creator: "Men I Trust",
    year: "2018",
    rating: 4.5,
    note: "The softest possible way to end a long day.",
    glyph: "≈",
    tone: "lilac",
  },
  {
    id: "mordechai",
    category: "Music",
    title: "Mordechai",
    creator: "Khruangbin",
    year: "2020",
    rating: 4,
    note: "If a Sunday afternoon had a bass line.",
    glyph: "◊",
    tone: "butter",
  },
  {
    id: "creativeact",
    category: "Books",
    title: "The Creative Act",
    creator: "Rick Rubin",
    year: "2023",
    rating: 4,
    note: "Read slowly, argued with often. Borrowed the good bits.",
    glyph: "▤",
    tone: "lilac",
    start: true,
  },
  {
    id: "hailmary",
    category: "Books",
    title: "Project Hail Mary",
    creator: "Andy Weir",
    year: "2021",
    rating: 4.5,
    note: "Read it in two sittings, then described the plot to anyone who made eye contact.",
    glyph: "✧",
    tone: "sky",
  },
  {
    id: "staytrue",
    category: "Books",
    title: "Stay True",
    creator: "Hua Hsu",
    year: "2022",
    rating: 5,
    note: "Friendship, music, and the specific grief of a younger version of yourself.",
    glyph: "❍",
    tone: "moss",
  },
  {
    id: "anthropocene",
    category: "Books",
    title: "The Anthropocene",
    creator: "John Green",
    year: "2021",
    rating: 4,
    note: "A book of small reviews that quietly becomes a book about being alive.",
    glyph: "✴",
    tone: "butter",
  },
];

export const shelfQueue = [
  "Dungeon Meshi",
  "The Bear, season 3",
  "1000xRESIST",
  "A Psalm for the Wild-Built",
  "Every Wong Kar-wai film, in order",
];

export const travels = [
  {
    id: "kyoto",
    place: "Kyoto",
    country: "Japan",
    year: "2025",
    length: "9 days",
    image:
      "https://images.pexels.com/photos/7526808/pexels-photo-7526808.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "A quiet Kyoto lane lit by red paper lanterns at dusk",
    opener: "Went for the neon, stayed for the quiet.",
    story:
      "I planned every temple and then spent most of the trip walking between them without a map. A bookshop owner drew me a route to a tiny kissaten in the rain. I went the next morning, sat there for two hours, and wrote nothing because it felt rude to look away.",
    lesson: "A slower itinerary is still an itinerary.",
    revisit: "In a heartbeat — preferably in November.",
    soundtrack: "Nujabes — Aruarian Dance",
    tags: ["Temples", "Third-wave coffee", "Long walks"],
    tone: "peach" as const,
  },
  {
    id: "spiti",
    place: "Spiti Valley",
    country: "India",
    year: "2024",
    length: "7 days",
    image:
      "https://images.pexels.com/photos/25245176/pexels-photo-25245176.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Wide Himalayan valley with a winding river and layered mountains",
    opener: "No signal. Better reception, somehow.",
    story:
      "The altitude humbled me on day one. By day three I was drinking butter tea with a family who laughed at my pronunciation and refilled my cup anyway. The home screen of my phone looked louder than the mountains.",
    lesson: "Nothing recalibrates you like being small in a big landscape.",
    revisit: "Yes — after my lungs and I have a conversation.",
    soundtrack: "Men I Trust — Show Me How",
    tags: ["Trek", "Monasteries", "Butter tea"],
    tone: "sky" as const,
  },
  {
    id: "hanoi",
    place: "Hanoi",
    country: "Vietnam",
    year: "2023",
    length: "5 days",
    image:
      "https://images.pexels.com/photos/34339188/pexels-photo-34339188.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Bustling Hanoi street food stall with colourful produce and smoke",
    opener: "A city that crosses the road with you.",
    story:
      "I ate at the same tiny stall three nights in a row until the auntie running it recognised me and started deciding my order. The last night she refused my money, pointed at my notebook, and said something I'll always pretend I understood.",
    lesson: "The best meals cost less than the airport coffee.",
    revisit: "Yes, and I'd bring more people.",
    soundtrack: "Khruangbin — August 10",
    tags: ["Street food", "Markets", "Motorcycle traffic"],
    tone: "butter" as const,
  },
  {
    id: "goa",
    place: "North Goa",
    country: "India",
    year: "2022",
    length: "4 days",
    image:
      "https://images.pexels.com/photos/8037061/pexels-photo-8037061.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Palm trees silhouetted against a warm beach sunset in Goa",
    opener: "A trip with no agenda and no notes.",
    story:
      "A last-minute plan with three friends, a borrowed scooter, and a rule that nobody could suggest an activity for more than two seconds before someone said yes. It rained the entire last day. We played cards in a café and it was perfect.",
    lesson: "Not every trip needs a lesson.",
    revisit: "Yes, but I'm bringing better sunscreen.",
    soundtrack: "Japanese Breakfast — Be Sweet",
    tags: ["Friends", "Rain", "No plans"],
    tone: "moss" as const,
  },
];

export const roadLessons = [
  {
    title: "Eat where the locals are queueing",
    body: "The best food is usually behind a plastic stool and a handwritten menu. Ask what the person next to you is having.",
  },
  {
    title: "Leave one afternoon empty",
    body: "The good stories never happen on a schedule. They happen when you miss the bus and someone offers you lemon tea.",
  },
  {
    title: "Buy the notebook",
    body: "You'll remember the place. You'll forget the one sentence a stranger said to you. Write it down that evening.",
  },
];

export const futureTrips = [
  "Hokkaido in winter",
  "A slow train through Sri Lanka",
  "Ibiza, but for the record shops",
  "Patagonia, with a better backpack",
];

export const adviceNotes = [
  {
    id: "beginner",
    title: "You're allowed to be a beginner in public.",
    tag: "on craft",
    body: "The first version of everything I've made was slightly embarrassing. Sharing it anyway is the price of getting to the good version. Nobody is keeping a record of your early drafts except you — and you'd be kinder to a friend in the same position.",
  },
  {
    id: "finish",
    title: "Taste is built by finishing bad things.",
    tag: "on making",
    body: "You don't level up by studying excellent work alone. You level up by finishing something imperfect, looking at it honestly, and making the next one a little better. Abandoned projects teach you nothing except how you like to begin.",
  },
  {
    id: "curiosity",
    title: "The best networking is being genuinely curious.",
    tag: "on people",
    body: "Most opportunities in my life arrived because I asked a follow-up question and remembered the answer. Not because I tried to be memorable. Send the message. Ask about the weird part. Let it be a conversation, not a transaction.",
  },
  {
    id: "trip",
    title: "Take the trip. The work will still be there.",
    tag: "on balance",
    body: "The work is a beautiful, hungry thing that will take every hour you offer it. Protect a few hours for a walk, a film, a friend, a train. The quality of the work improves when the person making it has something to bring to it.",
  },
];

export const unpopularOpinions = [
  "The best part of most apps is the empty state.",
  "A three-hour walk is a productivity hack.",
  "Recommendation algorithms are terrible at surprise.",
  "Some books are better abandoned.",
  "Design systems should be a little boring.",
  "The best gift is a very specific book.",
];

export const twoTruths = {
  statements: [
    "I once missed a flight because I was reading in the wrong terminal.",
    "I taught myself to cook dal from the same YouTube video for a month.",
    "I can parallel park on the first try, every single time.",
  ],
  lieIndex: 2,
  reveal: [
    "True. Worth it. The book was very good, the rebooking fee was not.",
    "True. It was a very repetitive month, but the dal is now genuinely decent.",
    "Completely false. I will circle the block, emotionally and literally.",
  ],
};

export const randomFacts = [
  {
    label: "Overheard, saved",
    fact: "\u201cEveryone is a little bit in transition.\u201d Still the best sentence I've overheard in a café.",
  },
  {
    label: "Reality check",
    fact: "I've started 12 side projects. Seven are \u201calmost done.\u201d One is a list of the other eleven.",
  },
  {
    label: "True story",
    fact: "I once walked 31,000 steps in a day and called it \u201cresearch.\u201d The research was lunch.",
  },
  {
    label: "Camera roll math",
    fact: "60% skies, 30% food, 10% screenshots of things I will never buy.",
  },
  {
    label: "Small conviction",
    fact: "I judge a café by its playlist before its coffee. I'm trying to be better about this.",
  },
  {
    label: "Useless skill",
    fact: "I'm weirdly good at remembering people's coffee orders. Not their names, usually. Priorities.",
  },
  {
    label: "Cinema note",
    fact: "A good opening credit sequence is a whole personality test. Tell me yours and I'll tell you too much about you.",
  },
  {
    label: "Confession",
    fact: "I can't eat the last piece of anything. It feels like a small, delicious lie.",
  },
  {
    label: "On the shelf",
    fact: "I've watched Frieren's first episode four times. I have cried at exactly one of those times.",
  },
  {
    label: "Ideal Friday",
    fact: "A bookshop, a coffee, no plans after 4pm, and rain I don't have to walk through.",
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
    name: "Maya",
    message:
      "Came for the résumé, stayed for \u201cunpopular opinions.\u201d This is exactly how a portfolio should feel. Saving some of these notes.",
    mood: "✦",
    date: "2 days ago",
    likes: 12,
  },
  {
    id: "seed-2",
    name: "Rohit",
    message:
      "Friend since college, can confirm at least three of these side projects exist. Also confirm the chai is genuinely that good.",
    mood: "☺",
    date: "last week",
    likes: 9,
  },
  {
    id: "seed-3",
    name: "Anonymous",
    message:
      "\u201cTaste is built by finishing bad things\u201d is going on the wall above my desk. Thank you for leaving this here.",
    mood: "♡",
    date: "last week",
    likes: 17,
  },
];

export const moods = ["✦", "♡", "☺", "☀", "☕", "✳"];
