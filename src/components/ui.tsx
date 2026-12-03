import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { useLens, type LensId } from "../lens";

export function Section({
  id,
  index,
  eyebrow,
  title,
  blurb,
  lensId,
  children,
}: {
  id: string;
  index: number;
  eyebrow: string;
  title: string;
  blurb: string;
  lensId?: LensId;
  children: ReactNode;
}) {
  const { lens } = useLens();
  const focused = lensId && lens.id === lensId;
  return (
    <section id={id} className="scroll-mt-24 py-14 sm:py-20">
      <div className="mb-8 flex flex-col gap-3 sm:mb-10">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
          <span>{String(index).padStart(2, "0")}</span>
          <span className="h-px w-10 bg-accent/60" />
          <span>{eyebrow}</span>
          {focused && (
            <span className="animate-pop ml-2 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-black">
              IN FOCUS
            </span>
          )}
        </div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
        <p className="max-w-2xl text-base text-white/60 sm:text-lg">{blurb}</p>
      </div>
      {children}
    </section>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-6", className)}>
      {children}
    </div>
  );
}

export function Chip({
  active,
  onClick,
  children,
  className,
}: {
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-200",
        active
          ? "border-accent bg-accent text-black shadow-[0_0_24px_-6px_var(--accent)]"
          : "border-white/15 bg-white/[0.03] text-white/70 hover:border-white/40 hover:text-white",
        className
      )}
    >
      {children}
    </button>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

export function useTypewriter(phrases: string[]) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0;
    let pos = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    setText("");
    const tick = () => {
      const p = phrases[i];
      if (!deleting) {
        pos++;
        setText(p.slice(0, pos));
        if (pos === p.length) {
          deleting = true;
          timer = setTimeout(tick, 1900);
          return;
        }
      } else {
        pos--;
        setText(p.slice(0, pos));
        if (pos === 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
        }
      }
      timer = setTimeout(tick, deleting ? 22 : 48);
    };
    tick();
    return () => clearTimeout(timer);
  }, [phrases]);
  return text;
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
