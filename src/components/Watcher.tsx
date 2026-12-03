import { useState } from "react";
import { MOODS, NOW_WATCHING, WATCH, type WatchItem, type WatchKind } from "../data";
import { Card, Chip, Section } from "./ui";
import { cn } from "../utils/cn";

const KINDS: ("All" | WatchKind)[] = ["All", "Movie", "Anime", "Series"];

function Poster({ item, dim, open, onClick }: { item: WatchItem; dim: boolean; open: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "animate-pop group relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/10 text-left transition-all duration-300",
        dim ? "scale-95 opacity-25 grayscale" : "hover:-translate-y-1 hover:border-white/40"
      )}
      style={{
        background: `linear-gradient(160deg, hsl(${item.hue} 75% 52%) 0%, hsl(${(item.hue + 60) % 360} 70% 22%) 70%, #0a0a0f 120%)`,
      }}
    >
      <div className="absolute inset-0 opacity-30 mix-blend-overlay [background-image:radial-gradient(circle_at_30%_20%,#fff_0,transparent_45%)]" />
      <span className="absolute left-3 top-3 rounded-md bg-black/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur">
        {item.kind}
      </span>
      <span className="absolute right-3 top-3 rounded-md bg-white px-2 py-0.5 font-mono text-xs font-bold text-black">
        ★ {item.rating}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="text-lg font-bold leading-tight drop-shadow sm:text-xl">{item.title}</div>
        <div className="mt-0.5 font-mono text-xs text-white/70">{item.year}</div>
      </div>
      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-end bg-black/80 p-4 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        )}
      >
        <div className="font-mono text-[10px] uppercase tracking-widest text-accent">My take</div>
        <p className="mt-1 text-sm leading-snug text-white/90">{item.take}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {item.moods.map((m) => (
            <span key={m} className="rounded bg-white/15 px-1.5 py-0.5 text-[10px]">
              {m}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

export function Watcher({ index }: { index: number }) {
  const [kind, setKind] = useState<"All" | WatchKind>("All");
  const [mood, setMood] = useState<string | null>(null);
  const [pick, setPick] = useState<WatchItem | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  const visible = WATCH.filter((w) => kind === "All" || w.kind === kind);
  const matches = (w: WatchItem) => !mood || w.moods.includes(mood);

  const choose = () => {
    const pool = visible.filter(matches).filter((w) => w.id !== pick?.id);
    const list = pool.length ? pool : visible.filter(matches);
    if (list.length) setPick(list[Math.floor(Math.random() * list.length)]);
  };

  const pct = Math.round((NOW_WATCHING.progress / NOW_WATCHING.total) * 100);

  return (
    <Section
      id="watcher"
      index={index}
      lensId="watcher"
      eyebrow="Watcher"
      title="Movies, anime & the feelings they left."
      blurb="Ratings are boring. Tell me your mood and I'll tell you what to watch — hover or tap any poster for my honest take."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <div className="mb-1 font-mono text-xs uppercase tracking-widest text-white/40">I'm in the mood for…</div>
          <div className="mb-4 flex flex-wrap gap-2">
            {MOODS.map((m) => (
              <Chip
                key={m}
                active={mood === m}
                onClick={() => {
                  setMood(mood === m ? null : m);
                  setPick(null);
                }}
              >
                {m}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={choose}
              className="rounded-xl bg-accent px-5 py-2.5 font-semibold text-black transition hover:scale-[1.03] active:scale-95"
            >
              🎲 Pick for me
            </button>
            {pick ? (
              <div key={pick.id} className="animate-pop min-w-0 flex-1 text-sm">
                <span className="font-bold text-accent">{pick.title}</span>
                <span className="text-white/60"> — {pick.take}</span>
              </div>
            ) : (
              <span className="text-sm text-white/40">Choose a mood (or don't), then roll.</span>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/40">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> Watching right now
          </div>
          <div className="mt-2 text-xl font-bold">{NOW_WATCHING.title}</div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-2 flex justify-between font-mono text-xs text-white/50">
            <span>
              Ep {NOW_WATCHING.progress} / {NOW_WATCHING.total}
            </span>
            <span>{pct}%</span>
          </div>
        </Card>
      </div>

      <div className="mb-5 mt-8 flex flex-wrap gap-2">
        {KINDS.map((k) => (
          <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
            {k === "All" ? "Everything" : k + "s"}
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {visible.map((w) => (
          <Poster
            key={w.id}
            item={w}
            dim={!matches(w)}
            open={open === w.id || pick?.id === w.id}
            onClick={() => setOpen(open === w.id ? null : w.id)}
          />
        ))}
      </div>
    </Section>
  );
}
