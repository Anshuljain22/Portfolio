import { useEffect, useMemo, useRef, useState } from "react";
import { LENSES, useLens } from "../lens";
import { ME } from "../data";
import { scrollToId } from "./ui";
import { cn } from "../utils/cn";

interface Cmd {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

export function CommandPalette() {
  const { setLens } = useLens();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => input.current?.focus(), 20);
    }
  }, [open]);

  const cmds: Cmd[] = useMemo(
    () => [
      ...LENSES.map((l) => ({
        id: "lens-" + l.id,
        label: `${l.emoji} Switch to ${l.label} lens`,
        hint: "Lens",
        run: () => {
          setLens(l.id);
          setTimeout(() => scrollToId("lens-sections"), 50);
        },
      })),
      { id: "go-sheet", label: "📊 Jump to Character sheet", hint: "Go", run: () => scrollToId("sheet") },
      { id: "go-builder", label: "🛠️ Jump to Builder", hint: "Go", run: () => scrollToId("builder") },
      { id: "go-watcher", label: "🎬 Jump to Watcher", hint: "Go", run: () => scrollToId("watcher") },
      { id: "go-player", label: "🎮 Jump to Player", hint: "Go", run: () => scrollToId("player") },
      { id: "go-wanderer", label: "🧭 Jump to Wanderer", hint: "Go", run: () => scrollToId("wanderer") },
      { id: "go-thinker", label: "💭 Jump to Thinker", hint: "Go", run: () => scrollToId("thinker") },
      { id: "go-connect", label: "👋 Jump to Connect", hint: "Go", run: () => scrollToId("connect") },
      { id: "mail", label: `✉️ Email ${ME.first}`, hint: "Action", run: () => (window.location.href = `mailto:${ME.email}`) },
    ],
    [setLens]
  );

  const results = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  const exec = (c?: Cmd) => {
    if (!c) return;
    setOpen(false);
    setTimeout(c.run, 60);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-[15vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div
        className="animate-pop w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#12121a] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setSel((s) => Math.min(s + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setSel((s) => Math.max(s - 1, 0));
            } else if (e.key === "Enter") exec(results[sel]);
          }}
          placeholder="Jump anywhere or switch lens…"
          className="w-full border-b border-white/10 bg-transparent px-5 py-4 text-lg outline-none placeholder:text-white/30"
        />
        <div className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && <div className="p-4 text-sm text-white/40">Nothing matches. Try “watcher”.</div>}
          {results.map((c, i) => (
            <button
              key={c.id}
              onMouseEnter={() => setSel(i)}
              onClick={() => exec(c)}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition",
                i === sel ? "bg-accent text-black" : "text-white/80"
              )}
            >
              <span>{c.label}</span>
              <span className={cn("font-mono text-[11px]", i === sel ? "text-black/60" : "text-white/30")}>{c.hint}</span>
            </button>
          ))}
        </div>
        <div className="flex justify-between border-t border-white/10 px-4 py-2 font-mono text-[11px] text-white/30">
          <span>↑↓ navigate · ↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
