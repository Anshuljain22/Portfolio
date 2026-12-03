import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Ticker, LensBar, Hero } from "./components/Hero";
import { Engineer, Viewer, Player } from "./components/Specimens";
import { Travel, Counsel, Colophon } from "./components/Field";
import type { LensId } from "./data";

const NAV = [
  { id: "s00", n: "00", name: "Title page" },
  { id: "s01", n: "01", name: "The Engineer" },
  { id: "s02", n: "02", name: "The Viewer" },
  { id: "s03", n: "03", name: "The Player" },
  { id: "s04", n: "04", name: "The Traveller" },
  { id: "s05", n: "05", name: "The Counsellor" },
  { id: "s06", n: "06", name: "Colophon" },
];

function Rail({
  active,
  progress,
}: {
  active: string;
  progress: number;
}) {
  return (
    <nav
      aria-label="Catalogue contents"
      className="hidden lg:block"
    >
      <div className="sticky top-32 pb-16">
        <div className="label text-taupe">Contents</div>
        <div className="mt-3 h-[2px] w-full bg-ink/15">
          <div
            className="h-full bg-oxide transition-[width] duration-150"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
        <ul className="mt-5 space-y-1">
          {NAV.map((item) => {
            const on = item.id === active;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`group flex items-baseline gap-2.5 border-l-2 py-1.5 pl-3 transition-colors ${
                    on
                      ? "border-oxide text-oxide"
                      : "border-transparent text-taupe hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  <span className="figure text-[0.72rem]">{item.n}</span>
                  <span
                    className={`text-[0.86rem] leading-tight ${
                      on ? "font-semibold" : ""
                    }`}
                  >
                    {item.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 border-t border-ink/20 pt-4">
          <div className="label text-taupe">Read</div>
          <div className="figure mt-1 text-[1.45rem] text-ink">
            {String(Math.round(progress * 100)).padStart(3, "0")}%
          </div>
          <p className="hand mt-3 text-[0.85rem] leading-[1.45] text-taupe">
            Tip: switch the lens in the header — or press{" "}
            <span className="figure text-ink">1</span> ·{" "}
            <span className="figure text-ink">2</span> ·{" "}
            <span className="figure text-ink">3</span> — and the whole catalogue
            rewrites itself.
          </p>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  const [lens, setLens] = useState<LensId>("self");
  const [active, setActive] = useState("s00");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const order: LensId[] = ["self", "friend", "recruiter"];
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      if (el && /^(INPUT|TEXTAREA)$/.test(el.tagName)) return;
      const i = order.indexOf(e.key as LensId);
      if (i === -1 && ["1", "2", "3"].includes(e.key)) {
        setLens(order[Number(e.key) - 1]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const max = document.body.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(
      Boolean,
    ) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-paper">
      <Ticker />
      <LensBar lens={lens} setLens={setLens} />

      <div className="mx-auto max-w-[92rem] px-5 lg:px-10">
        <div className="lg:grid lg:grid-cols-[11.5rem_minmax(0,1fr)] lg:gap-x-12">
          <Rail active={active} progress={progress} />
          <main>
            <Hero lens={lens} />
            <Engineer lens={lens} />
            <Viewer lens={lens} />
            <Player lens={lens} />
            <Travel lens={lens} />
            <Counsel lens={lens} />
            <Colophon lens={lens} />
          </main>
        </div>
      </div>
    </div>
    </MotionConfig>
  );
}
