import { useEffect, useRef } from "react";
import { LensProvider, SECTION_IDS, useLens, type SectionId } from "./lens";
import { Hero, Nav } from "./components/Hero";
import { Sheet } from "./components/Sheet";
import { Builder } from "./components/Builder";
import { Watcher } from "./components/Watcher";
import { Player } from "./components/Player";
import { Wanderer } from "./components/Wanderer";
import { Thinker } from "./components/Thinker";
import { Connect } from "./components/Connect";
import { CommandPalette } from "./components/CommandPalette";
import { ME } from "./data";

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (ref.current) ref.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[600px] w-[600px] rounded-full bg-accent/[0.09] blur-[120px] transition-transform duration-300 ease-out"
    />
  );
}

function Page() {
  const { lens } = useLens();
  // The chosen lens floats to the top of the page.
  const base = SECTION_IDS as readonly SectionId[];
  const order: SectionId[] = base.includes(lens.id as SectionId)
    ? [lens.id as SectionId, ...base.filter((s) => s !== lens.id)]
    : [...base];

  const render = (id: SectionId, i: number) => {
    const n = i + 1;
    switch (id) {
      case "sheet":
        return <Sheet key={id} index={n} />;
      case "builder":
        return <Builder key={id} index={n} />;
      case "watcher":
        return <Watcher key={id} index={n} />;
      case "player":
        return <Player key={id} index={n} />;
      case "wanderer":
        return <Wanderer key={id} index={n} />;
      case "thinker":
        return <Thinker key={id} index={n} />;
    }
  };

  return (
    <div className="relative min-h-screen">
      <CursorGlow />
      <div className="backdrop pointer-events-none absolute inset-x-0 top-0 h-[900px]" />
      <Nav />
      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <Hero />
        <div id="lens-sections" className="scroll-mt-20">
          {order.map(render)}
        </div>
        <Connect index={order.length + 1} />
      </main>
      <footer className="relative z-10 border-t border-white/10 py-8 text-center font-mono text-xs text-white/40">
        © {new Date().getFullYear()} {ME.name} · built with too much chai · try pressing{" "}
        <kbd className="rounded bg-white/10 px-1.5 py-0.5">⌘/Ctrl K</kbd>
      </footer>
      <CommandPalette />
    </div>
  );
}

export default function App() {
  return (
    <LensProvider>
      <Page />
    </LensProvider>
  );
}
