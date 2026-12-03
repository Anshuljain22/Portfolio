import { useEffect, useRef, useState } from "react";
import { RADAR, STATS } from "../data";
import { Card, Chip, Counter, Section } from "./ui";

function useTween(target: number[], ms = 650) {
  const [v, setV] = useState(target);
  const ref = useRef(target);
  useEffect(() => {
    const from = ref.current;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      const cur = target.map((x, i) => (from[i] ?? 0) + (x - (from[i] ?? 0)) * e);
      ref.current = cur;
      setV(cur);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function Radar({ axes, values }: { axes: string[]; values: number[] }) {
  const size = 340;
  const c = size / 2;
  const r = 110;
  const n = axes.length;
  const vals = useTween(values);
  const pt = (i: number, k: number) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [c + Math.cos(a) * r * k, c + Math.sin(a) * r * k] as const;
  };
  const poly = vals.map((v, i) => pt(i, v / 100).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto w-full max-w-[420px]">
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon
          key={k}
          points={axes.map((_, i) => pt(i, k).join(",")).join(" ")}
          fill="none"
          stroke="white"
          strokeOpacity={0.1}
        />
      ))}
      {axes.map((_, i) => {
        const [x, y] = pt(i, 1);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="white" strokeOpacity={0.1} />;
      })}
      <polygon points={poly} fill="var(--accent)" fillOpacity={0.22} stroke="var(--accent)" strokeWidth={2} strokeLinejoin="round" />
      {vals.map((v, i) => {
        const [x, y] = pt(i, v / 100);
        return <circle key={i} cx={x} cy={y} r={4} fill="var(--accent)" />;
      })}
      {axes.map((label, i) => {
        const [x, y] = pt(i, 1.2);
        const anchor = x < c - 5 ? "end" : x > c + 5 ? "start" : "middle";
        return (
          <text key={label} x={x} y={y} textAnchor={anchor} dominantBaseline="middle" fontSize={11} fill="white" fillOpacity={0.7} fontFamily="Space Grotesk">
            {label}
          </text>
        );
      })}
    </svg>
  );
}

export function Sheet({ index }: { index: number }) {
  const [active, setActive] = useState(RADAR[0].id);
  const set = RADAR.find((s) => s.id === active) ?? RADAR[0];
  return (
    <Section
      id="sheet"
      index={index}
      eyebrow="Character sheet"
      title="Stats, but make it personal."
      blurb="A résumé tells you what I've done. This tells you what I'm like. Flip between tabs — the chart is the same person, measured three ways."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card className="flex flex-col items-center">
          <div className="mb-2 flex flex-wrap justify-center gap-2">
            {RADAR.map((s) => (
              <Chip key={s.id} active={s.id === active} onClick={() => setActive(s.id)}>
                {s.label}
              </Chip>
            ))}
          </div>
          <p className="mb-2 text-sm text-white/50">{set.caption}</p>
          <Radar axes={set.axes} values={set.values} />
        </Card>

        <div className="flex flex-col gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-white/40">Class</div>
                <div className="text-2xl font-bold">Full-stack Dreamer</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-xs uppercase tracking-widest text-white/40">Level</div>
                <div className="text-4xl font-bold text-accent">23</div>
              </div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[68%] rounded-full bg-accent" />
            </div>
            <div className="mt-2 flex justify-between font-mono text-xs text-white/40">
              <span>XP 6,800 / 10,000</span>
              <span>Next: Senior Daydreamer</span>
            </div>
          </Card>

          <Card>
            <div className="space-y-3">
              {set.axes.map((a, i) => (
                <div key={a}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-white/80">{a}</span>
                    <span className="font-mono text-white/50">{set.values[i]}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-700"
                      style={{ width: `${set.values[i]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {STATS.map((s) => (
          <Card key={s.label} className="!p-4">
            <div className="text-3xl font-bold tracking-tight">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-1 text-xs leading-snug text-white/50">{s.label}</div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
