import { useEffect, useState } from "react";
import { ADVICE, ADVICE_CATS, HOT_TAKES, RULES, type AdviceCat } from "../data";
import { Card, Chip, Section } from "./ui";
import { cn } from "../utils/cn";

function AdviceDeck() {
  const [cat, setCat] = useState<"All" | AdviceCat>("All");
  const [idx, setIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const pool = ADVICE.filter((a) => cat === "All" || a.cat === cat);
  const current = pool[idx % pool.length] ?? ADVICE[0];

  const next = () => {
    if (pool.length < 2) return;
    let n = idx;
    while (n === idx) n = Math.floor(Math.random() * pool.length);
    setIdx(n);
    setCopied(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <Card className="flex flex-col">
      <div className="mb-5 flex flex-wrap gap-2">
        {(["All", ...ADVICE_CATS] as const).map((c) => (
          <Chip
            key={c}
            active={cat === c}
            onClick={() => {
              setCat(c);
              setIdx(0);
            }}
          >
            {c}
          </Chip>
        ))}
      </div>
      <div
        key={current.text}
        className="animate-pop relative flex min-h-[220px] flex-1 flex-col justify-between rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/15 to-transparent p-6 sm:p-8"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-accent">Advice · {current.cat}</span>
        <p className="my-6 text-2xl font-semibold leading-snug sm:text-3xl">“{current.text}”</p>
        <span className="font-mono text-xs text-white/40">— a lesson I learned the slow way</span>
      </div>
      <div className="mt-4 flex gap-3">
        <button
          onClick={next}
          className="flex-1 rounded-xl bg-accent px-5 py-3 font-semibold text-black transition hover:scale-[1.02] active:scale-95"
        >
          🔮 Give me advice
        </button>
        <button
          onClick={copy}
          className="rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-white/70 transition hover:border-white/40 hover:text-white"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
    </Card>
  );
}

type Votes = Record<string, "agree" | "disagree">;

function HotTakes() {
  const [votes, setVotes] = useState<Votes>(() => {
    try {
      return JSON.parse(localStorage.getItem("hot-takes") ?? "{}");
    } catch {
      return {};
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("hot-takes", JSON.stringify(votes));
    } catch {
      /* ignore */
    }
  }, [votes]);

  return (
    <Card>
      <div className="mb-4 font-mono text-xs uppercase tracking-widest text-white/40">Hot takes · vote to see what others think</div>
      <div className="space-y-4">
        {HOT_TAKES.map((h) => {
          const v = votes[h.id];
          const agree = h.agree + (v === "agree" ? 1 : 0);
          const disagree = h.disagree + (v === "disagree" ? 1 : 0);
          const pct = Math.round((agree / (agree + disagree)) * 100);
          return (
            <div key={h.id} className="rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="font-medium">{h.text}</p>
              {v ? (
                <div className="animate-fade-up mt-3">
                  <div className="flex h-7 overflow-hidden rounded-lg text-xs font-bold text-black">
                    <div className="flex items-center bg-accent pl-2 transition-all duration-700" style={{ width: `${pct}%` }}>
                      {pct}% agree
                    </div>
                    <div className="flex flex-1 items-center justify-end bg-white/70 pr-2">{100 - pct}%</div>
                  </div>
                  <button
                    onClick={() =>
                      setVotes((s) => {
                        const n = { ...s };
                        delete n[h.id];
                        return n;
                      })
                    }
                    className="mt-1.5 font-mono text-[11px] text-white/40 hover:text-accent"
                  >
                    you said {v} · change
                  </button>
                </div>
              ) : (
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => setVotes((s) => ({ ...s, [h.id]: "agree" }))}
                    className="flex-1 rounded-lg border border-white/15 py-1.5 text-sm transition hover:border-accent hover:bg-accent/10"
                  >
                    👍 Agree
                  </button>
                  <button
                    onClick={() => setVotes((s) => ({ ...s, [h.id]: "disagree" }))}
                    className="flex-1 rounded-lg border border-white/15 py-1.5 text-sm transition hover:border-white/50 hover:bg-white/10"
                  >
                    👎 Nope
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export function Thinker({ index }: { index: number }) {
  return (
    <Section
      id="thinker"
      index={index}
      lensId="thinker"
      eyebrow="Thinker"
      title="Things I'd tell a friend."
      blurb="Not a blog. Not a lecture. Just short lessons, rules I try to live by, and opinions you're welcome to fight with."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <AdviceDeck />
          <Card>
            <div className="mb-3 font-mono text-xs uppercase tracking-widest text-white/40">My rules of thumb</div>
            <ol className="space-y-3">
              {RULES.map((r, i) => (
                <li key={r} className="flex gap-4">
                  <span className={cn("font-mono text-sm font-bold text-accent")}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-white/80">{r}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
        <HotTakes />
      </div>
    </Section>
  );
}
