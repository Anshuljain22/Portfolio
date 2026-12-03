import { useEffect, useRef, useState, type FormEvent } from "react";
import { ADVICE, GAMES, PROJECTS, STACK, TERMINAL_HELP, TRIPS, ME, WATCH, type StackCat } from "../data";
import { LENSES, useLens, type LensId } from "../lens";
import { Card, Chip, Section } from "./ui";
import { cn } from "../utils/cn";

const CATS: ("All" | StackCat)[] = ["All", "Frontend", "Backend", "Tools", "Learning"];
const LEVEL = ["", "Learning", "Comfortable", "Love it"];

function StackExplorer() {
  const [cat, setCat] = useState<"All" | StackCat>("All");
  const [hover, setHover] = useState<string | null>(null);
  const items = STACK.filter((s) => cat === "All" || s.cat === cat);
  const current = STACK.find((s) => s.name === hover);
  return (
    <Card>
      <div className="mb-4 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
            {c}
          </Chip>
        ))}
      </div>
      <div className="flex min-h-[7rem] flex-wrap content-start gap-2.5">
        {items.map((s) => (
          <button
            key={s.name}
            onMouseEnter={() => setHover(s.name)}
            onFocus={() => setHover(s.name)}
            onClick={() => setHover(s.name)}
            className={cn(
              "animate-pop group flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition",
              hover === s.name ? "border-accent bg-accent/10 text-white" : "border-white/10 bg-white/[0.04] text-white/80 hover:border-white/30"
            )}
          >
            {s.name}
            <span className="flex gap-0.5">
              {[1, 2, 3].map((d) => (
                <span key={d} className={cn("h-1.5 w-1.5 rounded-full", d <= s.level ? "bg-accent" : "bg-white/15")} />
              ))}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-dashed border-white/15 bg-black/20 p-4 font-mono text-sm">
        {current ? (
          <>
            <span className="text-accent">{current.name}</span>
            <span className="text-white/40"> · {LEVEL[current.level]} · </span>
            <span className="text-white/70">{current.note}</span>
          </>
        ) : (
          <span className="text-white/40">Hover a tag to read my honest take. ● ● ● = I love it.</span>
        )}
      </div>
    </Card>
  );
}

type Line = { kind: "in" | "out"; text: string };

function Terminal() {
  const { setLens } = useLens();
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: `Welcome to ${ME.first}OS v1.0 — type "help" or tap a command below.` },
  ]);
  const [value, setValue] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const [name, ...args] = cmd.toLowerCase().split(/\s+/);
    const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
    let out = "";
    switch (name) {
      case "help":
        out = "Available commands:\n" + TERMINAL_HELP.map((h) => "  " + h).join("\n");
        break;
      case "whoami":
        out = `${ME.name} — engineer, anime enthusiast, occasional traveller.\nCurrently debugging life with chai.`;
        break;
      case "stack":
        out = STACK.filter((s) => s.level === 3).map((s) => "★ " + s.name).join("\n") + "\n(+ many more, see above)";
        break;
      case "projects":
        out = PROJECTS.map((p) => `${p.emoji} ${p.name} — ${p.tagline}`).join("\n");
        break;
      case "watch": {
        const w = pick(WATCH);
        out = `Tonight's pick: ${w.title} (${w.year}) — ${w.rating}/10\n"${w.take}"`;
        break;
      }
      case "play": {
        const g = pick(GAMES);
        out = `Loading ${g.title}… ${g.hours}h logged. Tier ${g.tier}.`;
        break;
      }
      case "travel": {
        const t = pick(TRIPS);
        out = `${t.emoji} ${t.city}, ${t.country} (${t.year})\nTip: ${t.tip}`;
        break;
      }
      case "advice":
        out = `"${pick(ADVICE).text}"`;
        break;
      case "coffee":
        out = "☕ Brewing… done. Productivity +12%, anxiety +4%.";
        break;
      case "theme": {
        const target = LENSES.find((l) => l.id === args[0] || l.label.toLowerCase() === args[0]);
        if (target) {
          setLens(target.id as LensId);
          out = `Lens switched to ${target.label} ${target.emoji}`;
        } else {
          out = "Usage: theme <" + LENSES.map((l) => l.id).join(" | ") + ">";
        }
        break;
      }
      case "sudo":
        out = args[0] === "hire-me" ? `Permission granted ✔\nSay hi → ${ME.email}` : "Nice try. Permission denied.";
        break;
      case "ls":
        out = "builder/  watcher/  player/  wanderer/  thinker/  secrets.txt";
        break;
      case "cat":
        out = args[0] === "secrets.txt" ? "I still sing in the shower. Loudly. In Japanese." : "cat: nothing there";
        break;
      default:
        out = `command not found: ${name}. Try "help".`;
    }
    setLines((l) => [...l, { kind: "in", text: cmd }, { kind: "out", text: out }]);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === "clear") setLines([]);
    else run(value);
    setValue("");
  };

  return (
    <Card className="flex flex-col !p-0 overflow-hidden">
      <div className="flex items-center gap-2 border-b border-white/10 bg-black/30 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-white/40">{ME.first.toLowerCase()}@portfolio ~ </span>
      </div>
      <div ref={box} className="h-64 overflow-y-auto bg-black/30 p-4 font-mono text-[13px] leading-relaxed">
        {lines.map((l, i) => (
          <div key={i} className={cn("whitespace-pre-wrap", l.kind === "in" ? "mt-2 text-white" : "text-white/60")}>
            {l.kind === "in" && <span className="mr-2 text-accent">❯</span>}
            {l.text}
          </div>
        ))}
        <form onSubmit={submit} className="mt-2 flex items-center">
          <span className="mr-2 text-accent">❯</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
            className="flex-1 bg-transparent text-white caret-accent outline-none placeholder:text-white/25"
            placeholder="type a command…"
          />
        </form>
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-white/10 bg-black/20 px-4 py-3">
        {["help", "whoami", "stack", "watch", "play", "travel", "advice", "coffee", "sudo hire-me"].map((c) => (
          <button
            key={c}
            onClick={() => run(c)}
            className="shrink-0 rounded-md border border-white/10 px-2.5 py-1 font-mono text-xs text-white/60 transition hover:border-accent hover:text-accent"
          >
            {c}
          </button>
        ))}
      </div>
    </Card>
  );
}

function ProjectDeck() {
  const [open, setOpen] = useState(0);
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {PROJECTS.map((p, i) => {
        const isOpen = open === i;
        return (
          <button
            key={p.name}
            onClick={() => setOpen(isOpen ? -1 : i)}
            className={cn(
              "group rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6",
              isOpen ? "border-accent/60 bg-accent/[0.06]" : "border-white/10 bg-white/[0.03] hover:border-white/30"
            )}
          >
            <div className="flex items-start justify-between">
              <span className="text-4xl">{p.emoji}</span>
              <span className="font-mono text-xs text-white/40">{isOpen ? "− close" : "+ the story"}</span>
            </div>
            <h3 className="mt-4 text-xl font-bold">{p.name}</h3>
            <p className="mt-1 text-sm text-white/60">{p.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/60">
                  {t}
                </span>
              ))}
            </div>
            <div className={cn("grid transition-all duration-300", isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <div className="overflow-hidden">
                <div className="space-y-3 border-t border-white/10 pt-4 text-sm">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-accent">Why I built it</div>
                    <p className="text-white/70">{p.story}</p>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-accent">What broke</div>
                    <p className="text-white/70">{p.broke}</p>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-accent">What I learned</div>
                    <p className="text-white/70">{p.learned}</p>
                  </div>
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function Builder({ index }: { index: number }) {
  return (
    <Section
      id="builder"
      index={index}
      lensId="builder"
      eyebrow="Builder"
      title="Tech, with the receipts."
      blurb="My stack, my projects — plus the parts nobody puts on a résumé: what broke, and what it taught me."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <StackExplorer />
        <Terminal />
      </div>
      <div className="mt-6">
        <ProjectDeck />
      </div>
    </Section>
  );
}
