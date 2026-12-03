import { useEffect, useMemo, useState } from "react";
import { LENSES, useLens } from "../lens";
import { ME, ON_REPEAT } from "../data";
import { Chip, scrollToId, useTypewriter } from "./ui";

function useClock(tz: string) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return useMemo(() => {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).formatToParts(now);
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
      return { text: `${get("hour")}:${get("minute")}:${get("second")}`, hour: Number(get("hour")) % 24 };
    } catch {
      return { text: now.toLocaleTimeString(), hour: now.getHours() };
    }
  }, [now, tz]);
}

function statusFor(h: number): [string, string] {
  if (h < 5) return ["🌙", "Deep in a debugging spiral (or asleep)"];
  if (h < 8) return ["😴", "Asleep. Or pretending to be."];
  if (h < 10) return ["☕", "Chai first, opinions later"];
  if (h < 13) return ["💻", "Building something. Do not disturb."];
  if (h < 15) return ["🍜", "Lunch. Possibly with an anime."];
  if (h < 18) return ["🛠️", "Deep work mode"];
  if (h < 20) return ["🚶", "Out for a walk, ideas incoming"];
  if (h < 23) return ["🎮", "Game o'clock — or one more episode"];
  return ["🦉", "Night owl hours. Most creative time."];
}

export function Nav() {
  const { lens, setLens } = useLens();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0f]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex shrink-0 items-center gap-2 font-bold tracking-tight"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-sm font-black text-black">
            {ME.first[0]}
          </span>
          <span className="hidden sm:inline">{ME.name}</span>
        </button>
        <nav className="no-scrollbar -mx-1 flex flex-1 items-center gap-1.5 overflow-x-auto px-1">
          {LENSES.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                setLens(l.id);
                scrollToId("lens-sections");
              }}
              className={
                "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all " +
                (lens.id === l.id ? "bg-accent text-black" : "text-white/60 hover:bg-white/10 hover:text-white")
              }
            >
              <span>{l.emoji}</span>
              <span className={lens.id === l.id ? "" : "hidden md:inline"}>{l.label}</span>
            </button>
          ))}
        </nav>
        <button
          onClick={() => window.dispatchEvent(new Event("open-palette"))}
          className="hidden shrink-0 items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-white/60 transition hover:border-white/40 hover:text-white sm:flex"
        >
          Search <kbd className="rounded bg-white/10 px-1.5 py-0.5">⌘K</kbd>
        </button>
      </div>
    </header>
  );
}

export function Hero() {
  const { lens, setLens } = useLens();
  const typed = useTypewriter(lens.phrases);
  const clock = useClock(ME.timezone);
  const [emoji, status] = statusFor(clock.hour);

  const surprise = () => {
    const others = LENSES.filter((l) => l.id !== lens.id && l.id !== "me");
    setLens(others[Math.floor(Math.random() * others.length)].id);
  };

  return (
    <section className="relative pb-6 pt-14 sm:pt-24">
      <div className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs text-white/60">
        <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {ME.location} · {clock.text}
        </span>
        <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5">
          {emoji} {status}
        </span>
      </div>

      <h1 className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
        Hi, I'm {ME.first}.
        <br />
        <span className="text-white/40">I'm not one thing.</span>
      </h1>

      <p className="mt-8 min-h-[3.5rem] max-w-2xl text-xl text-white/80 sm:text-2xl">
        <span className="text-white/40">Through the {lens.label} lens, I'm </span>
        <span className="text-accent">{typed}</span>
        <span className="animate-blink ml-0.5 inline-block h-6 w-[3px] translate-y-1 bg-accent" />
      </p>

      <p className="mt-2 max-w-xl text-white/50">{lens.blurb}</p>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <span className="mr-2 font-mono text-xs uppercase tracking-widest text-white/40">Pick a lens →</span>
        {LENSES.map((l) => (
          <Chip key={l.id} active={lens.id === l.id} onClick={() => setLens(l.id)}>
            {l.emoji} {l.label}
          </Chip>
        ))}
        <button
          onClick={surprise}
          className="rounded-full border border-dashed border-white/30 px-3.5 py-1.5 text-sm font-medium text-white/70 transition hover:border-accent hover:text-accent"
        >
          🎲 Surprise me
        </button>
      </div>

      <div className="mt-12 overflow-hidden border-y border-white/10 py-3 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <div className="animate-marquee flex w-max gap-10 font-mono text-sm text-white/60">
          {[...ON_REPEAT, ...ON_REPEAT].map((s, i) => (
            <span key={i} className="whitespace-nowrap">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
