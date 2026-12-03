import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type LensId = "me" | "builder" | "watcher" | "player" | "wanderer" | "thinker";

export interface Lens {
  id: LensId;
  label: string;
  emoji: string;
  color: string;
  blurb: string;
  phrases: string[];
}

export const LENSES: Lens[] = [
  {
    id: "me",
    label: "The Whole Me",
    emoji: "✨",
    color: "#c6f432",
    blurb: "Everything at once. Messy, honest, and a little bit loud.",
    phrases: [
      "a human with way too many browser tabs open",
      "part engineer, part otaku, part wanderer",
      "someone you'd happily get stuck in a train delay with",
    ],
  },
  {
    id: "builder",
    label: "Builder",
    emoji: "🛠️",
    color: "#22d3ee",
    blurb: "Code, systems, side projects, and the bugs that taught me things.",
    phrases: [
      "turning 2am ideas into things that actually ship",
      "obsessed with small details that make software feel alive",
      "still learning something new every single week",
    ],
  },
  {
    id: "watcher",
    label: "Watcher",
    emoji: "🎬",
    color: "#f472b6",
    blurb: "Films, anime, series — and the feelings they leave behind.",
    phrases: [
      "someone who cries at opening credits",
      "always has 'one more episode' loaded",
      "will recommend you the perfect thing for your mood",
    ],
  },
  {
    id: "player",
    label: "Player",
    emoji: "🎮",
    color: "#a78bfa",
    blurb: "Worlds I got lost in, bosses I rage-quit, stories I never forgot.",
    phrases: [
      "a story-first gamer with a completionist problem",
      "believes every game deserves a second playthrough",
      "yes, I will 100% the side quests",
    ],
  },
  {
    id: "wanderer",
    label: "Wanderer",
    emoji: "🧭",
    color: "#fbbf24",
    blurb: "Places, passport stamps, wrong turns, and the food that fixed everything.",
    phrases: [
      "collecting places, people, and street food",
      "a one-way ticket and a loose plan",
      "the best parts of every trip were unplanned",
    ],
  },
  {
    id: "thinker",
    label: "Thinker",
    emoji: "💭",
    color: "#34d399",
    blurb: "Advice, hot takes, and rules of thumb I wish someone had handed me.",
    phrases: [
      "has opinions, and also receipts",
      "writing down lessons so you can skip the painful part",
      "a firm believer in changing your mind",
    ],
  },
];

export const SECTION_IDS = ["sheet", "builder", "watcher", "player", "wanderer", "thinker"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

interface LensCtx {
  lens: Lens;
  setLens: (id: LensId) => void;
}

const Ctx = createContext<LensCtx | null>(null);

export function LensProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<LensId>("me");
  const lens = useMemo(() => LENSES.find((l) => l.id === id) ?? LENSES[0], [id]);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", lens.color);
  }, [lens]);

  const setLens = useCallback((next: LensId) => setId(next), []);
  const value = useMemo(() => ({ lens, setLens }), [lens, setLens]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLens() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLens must be used within LensProvider");
  return ctx;
}
