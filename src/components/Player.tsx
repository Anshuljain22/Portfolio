import { useState } from "react";
import { GAMES, NOW_PLAYING, PLAYER_TYPES, type Tier } from "../data";
import { Card, Section } from "./ui";
import { cn } from "../utils/cn";

const TIERS: Tier[] = ["S", "A", "B", "C"];
const TIER_COLOR: Record<Tier, string> = {
  S: "bg-[#ff6b6b]",
  A: "bg-[#ffa94d]",
  B: "bg-[#ffe066]",
  C: "bg-[#8ce99a]",
};

export function Player({ index }: { index: number }) {
  const [tiers, setTiers] = useState<Record<string, Tier>>(() => Object.fromEntries(GAMES.map((g) => [g.id, g.tier])));
  const cycle = (id: string) =>
    setTiers((t) => ({ ...t, [id]: TIERS[(TIERS.indexOf(t[id]) + 1) % TIERS.length] }));
  const maxHours = Math.max(...GAMES.map((g) => g.hours));
  const total = GAMES.reduce((s, g) => s + g.hours, 0);
  const byHours = [...GAMES].sort((a, b) => b.hours - a.hours).slice(0, 6);

  return (
    <Section
      id="player"
      index={index}
      lensId="player"
      eyebrow="Player"
      title="Worlds I got lost in."
      blurb="Tier lists are fun because everyone disagrees. Click any game to move it up or down — see if you'd rank it differently."
    >
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="!p-0 overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <span className="font-mono text-xs uppercase tracking-widest text-white/40">Tier list · click to re-rank</span>
            <button
              onClick={() => setTiers(Object.fromEntries(GAMES.map((g) => [g.id, g.tier])))}
              className="font-mono text-xs text-white/50 hover:text-accent"
            >
              reset
            </button>
          </div>
          {TIERS.map((t) => (
            <div key={t} className="flex border-b border-white/10 last:border-b-0">
              <div className={cn("grid w-14 shrink-0 place-items-center text-2xl font-black text-black sm:w-16", TIER_COLOR[t])}>{t}</div>
              <div className="flex min-h-[4.5rem] flex-1 flex-wrap items-center gap-2 p-3">
                {GAMES.filter((g) => tiers[g.id] === t).map((g) => (
                  <button
                    key={g.id}
                    onClick={() => cycle(g.id)}
                    title={`${g.genre} · ${g.hours}h`}
                    className="animate-pop rounded-lg border border-white/10 bg-white/[0.06] px-3 py-1.5 text-sm font-medium transition hover:border-accent hover:bg-accent/10 active:scale-95"
                  >
                    {g.title}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </Card>

        <div className="flex flex-col gap-6">
          <Card className="relative overflow-hidden">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/40">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Now playing
              </div>
              <div className="mt-2 text-2xl font-bold">{NOW_PLAYING.title}</div>
              <div className="text-sm text-white/60">{NOW_PLAYING.note}</div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-accent" style={{ width: `${NOW_PLAYING.progress}%` }} />
              </div>
              <div className="mt-1 font-mono text-xs text-white/40">{NOW_PLAYING.progress}% complete</div>
            </div>
          </Card>

          <Card>
            <div className="mb-3 font-mono text-xs uppercase tracking-widest text-white/40">What kind of player am I?</div>
            <div className="space-y-3">
              {PLAYER_TYPES.map((p) => (
                <div key={p.label}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>
                      {p.emoji} {p.label}
                    </span>
                    <span className="font-mono text-white/50">{p.value}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${p.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card className="mt-6">
        <div className="mb-4 flex items-baseline justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-white/40">Hours sunk (top 6)</span>
          <span className="font-mono text-xs text-white/50">{total.toLocaleString()}h across {GAMES.length} games 😬</span>
        </div>
        <div className="space-y-2.5">
          {byHours.map((g) => (
            <div key={g.id} className="flex items-center gap-3 text-sm">
              <span className="w-28 shrink-0 truncate text-white/80 sm:w-44">{g.title}</span>
              <div className="h-5 flex-1 overflow-hidden rounded bg-white/[0.06]">
                <div
                  className="flex h-full items-center rounded bg-accent/80 pl-2 font-mono text-[11px] font-bold text-black transition-all duration-700"
                  style={{ width: `${(g.hours / maxHours) * 100}%` }}
                >
                  {g.hours}h
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </Section>
  );
}
