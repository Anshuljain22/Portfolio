import { useEffect, useRef, useState, type FormEvent } from "react";
import { AMA, GUESTBOOK_SEED, ME, VIBES } from "../data";
import { Card, Section } from "./ui";
import { cn } from "../utils/cn";

function Compatibility() {
  const [vals, setVals] = useState<Record<string, number>>(() => Object.fromEntries(VIBES.map((v) => [v.id, 50])));
  const [touched, setTouched] = useState<Set<string>>(new Set());

  const t = VIBES.filter((v) => touched.has(v.id));
  const score = t.length ? Math.round(100 - t.reduce((s, v) => s + Math.abs(vals[v.id] - v.me), 0) / t.length) : null;
  const verdict =
    score === null
      ? "Drag a slider to begin."
      : score > 85
        ? "Basically twins. Let's get food."
        : score > 70
          ? "Great overlap — we'd have fun on a road trip."
          : score > 50
            ? "Different, in a complementary way. Interesting."
            : "Opposites attract, right? We'd have great debates.";

  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-white/40">Vibe check</div>
          <h3 className="mt-1 text-xl font-bold">How alike are we?</h3>
          <p className="mt-1 text-sm text-white/50">Set your side. My answer appears as a marker once you move a slider.</p>
        </div>
        <div className="text-right">
          <div className="text-5xl font-bold text-accent tabular-nums">{score === null ? "--" : score}</div>
          <div className="font-mono text-xs text-white/40">% match</div>
        </div>
      </div>
      <div className="mt-6 space-y-5">
        {VIBES.map((v) => {
          const on = touched.has(v.id);
          return (
            <div key={v.id}>
              <div className="mb-0.5 flex justify-between text-sm text-white/70">
                <span>{v.left}</span>
                <span>{v.right}</span>
              </div>
              <div className="relative">
                <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/10" />
                {on && (
                  <div
                    className="animate-pop absolute top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `calc(11px + (100% - 22px) * ${v.me / 100})` }}
                    title="Me"
                  >
                    <div className="grid h-5 w-5 place-items-center rounded-md bg-white text-[10px] font-black text-black">
                      {ME.first[0]}
                    </div>
                  </div>
                )}
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={vals[v.id]}
                  aria-label={`${v.left} to ${v.right}`}
                  className="vibe"
                  onChange={(e) => {
                    setVals((s) => ({ ...s, [v.id]: Number(e.target.value) }));
                    setTouched((s) => new Set(s).add(v.id));
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 rounded-xl bg-accent/10 p-4 text-center text-sm font-medium text-accent">{verdict}</div>
    </Card>
  );
}

function AskMe() {
  type Msg = { from: "you" | "me"; text: string };
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "me", text: "Hey! 👋 Ask me anything — tap a question below." }]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<Set<string>>(new Set());
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [msgs, typing]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = (q: string, a: string) => {
    if (typing) return;
    setAsked((s) => new Set(s).add(q));
    setMsgs((m) => [...m, { from: "you", text: q }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setMsgs((m) => [...m, { from: "me", text: a }]);
      setTyping(false);
    }, 900);
  };

  const left = AMA.filter((x) => !asked.has(x.q));

  return (
    <Card className="flex flex-col !p-0 overflow-hidden">
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-accent font-bold text-black">{ME.first[0]}</div>
        <div>
          <div className="text-sm font-bold">{ME.name}</div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-white/50">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> usually replies in a few seconds
          </div>
        </div>
      </div>
      <div ref={box} className="h-80 space-y-3 overflow-y-auto p-5">
        {msgs.map((m, i) => (
          <div key={i} className={cn("animate-pop flex", m.from === "you" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                m.from === "you" ? "rounded-br-sm bg-accent text-black" : "rounded-bl-sm bg-white/10 text-white/90"
              )}
            >
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex">
            <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3">
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60" style={{ animationDelay: `${d * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-white/10 p-3">
        {left.length ? (
          left.map((x) => (
            <button
              key={x.q}
              onClick={() => ask(x.q, x.a)}
              className="shrink-0 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/70 transition hover:border-accent hover:text-accent"
            >
              {x.q}
            </button>
          ))
        ) : (
          <span className="px-2 py-1.5 text-sm text-white/40">That's all my answers 🙂 — leave a note below for more!</span>
        )}
      </div>
    </Card>
  );
}

interface Note {
  name: string;
  msg: string;
  at: string;
}

function Guestbook() {
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const s = localStorage.getItem("guestbook");
      return s ? JSON.parse(s) : GUESTBOOK_SEED;
    } catch {
      return GUESTBOOK_SEED;
    }
  });
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("guestbook", JSON.stringify(notes));
    } catch {
      /* ignore */
    }
  }, [notes]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!msg.trim()) return;
    setNotes((n) => [{ name: name.trim() || "Anonymous", msg: msg.trim(), at: "just now" }, ...n]);
    setMsg("");
  };

  return (
    <Card>
      <div className="font-mono text-xs uppercase tracking-widest text-white/40">Guestbook</div>
      <h3 className="mt-1 text-xl font-bold">Leave a mark.</h3>
      <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-[180px_1fr_auto]">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="rounded-xl border border-white/15 bg-black/20 px-4 py-2.5 text-sm outline-none transition focus:border-accent"
        />
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Say hi, share a recommendation, roast my taste…"
          className="rounded-xl border border-white/15 bg-black/20 px-4 py-2.5 text-sm outline-none transition focus:border-accent"
        />
        <button className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:scale-[1.03] active:scale-95">
          Sign
        </button>
      </form>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {notes.slice(0, 6).map((n, i) => (
          <div
            key={i + n.msg}
            className="animate-pop rounded-xl border border-white/10 bg-yellow-200/[0.04] p-4"
            style={{ transform: `rotate(${i % 2 ? 0.6 : -0.6}deg)` }}
          >
            <p className="text-sm text-white/80">“{n.msg}”</p>
            <div className="mt-2 font-mono text-[11px] text-white/40">
              — {n.name} · {n.at}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-[11px] text-white/30">(Notes are saved only in your browser in this draft.)</p>
    </Card>
  );
}

export function Connect({ index }: { index: number }) {
  return (
    <Section
      id="connect"
      index={index}
      eyebrow="Connect"
      title="Okay, now talk to me."
      blurb="Check if we'd get along, ask me things, or leave a note. Real conversations beat cold emails."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Compatibility />
        <AskMe />
      </div>
      <div className="mt-6">
        <Guestbook />
      </div>
      <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-accent/30 bg-accent/[0.06] p-8 text-center sm:p-12">
        <div className="text-3xl font-bold sm:text-5xl">Let's make something (or watch something).</div>
        <a
          href={`mailto:${ME.email}`}
          className="rounded-full bg-accent px-7 py-3 text-lg font-bold text-black transition hover:scale-105"
        >
          {ME.email}
        </a>
        <div className="flex flex-wrap justify-center gap-4 font-mono text-sm text-white/60">
          {ME.links.map((l) => (
            <a key={l.label} href={l.href} className="underline-offset-4 transition hover:text-accent hover:underline">
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
