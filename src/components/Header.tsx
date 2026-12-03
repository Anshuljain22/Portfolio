import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { Icon } from "./icons";

const navItems = [
  { id: "story", label: "Story" },
  { id: "talents", label: "Talents" },
  { id: "journey", label: "Journey" },
  { id: "shelf", label: "Shelf" },
  { id: "travels", label: "Travels" },
  { id: "notes", label: "Notes" },
  { id: "wall", label: "Wall" },
];

export function Header({
  theme,
  onToggleTheme,
  onOpenSearch,
  saveCount,
  onOpenSaves,
}: {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  saveCount: number;
  onOpenSaves: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("story");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(1, window.scrollY / total) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className="h-[2px] origin-left bg-[var(--accent)] transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--paper)_82%,transparent)] backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-5 lg:px-8">
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Anshul Jain — back to top">
            <span className="serif flex h-[38px] w-[38px] items-center justify-center rounded-[11px] bg-[var(--ink)] pb-1 text-[22px] italic leading-none text-[var(--paper)] transition-transform duration-300 group-hover:-rotate-6">
              a<span className="text-[var(--accent)]">.</span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="serif text-[18px] tracking-[-0.01em] text-[var(--ink)]">anshul jain</span>
              <span className="mono mt-1 text-[8px] uppercase tracking-[0.16em] text-[var(--muted)]">
                not just a résumé
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className={cn(
                  "rounded-full px-3 py-2 text-[12.5px] transition-colors",
                  active === item.id
                    ? "bg-[var(--paper-2)] text-[var(--ink)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="hidden h-9 items-center gap-2 rounded-full border border-[var(--line)] px-3 text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] sm:flex"
              aria-label="Search this profile"
            >
              <Icon name="search" size={14} />
              <span className="text-[11.5px]">Explore</span>
              <span className="mono rounded border border-[var(--line)] bg-[var(--paper-2)] px-1 py-0.5 text-[9px]">
                ⌘K
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenSaves}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-soft)] transition-colors hover:bg-[var(--paper-2)]"
              aria-label={`Open your field notes (${saveCount} saved)`}
              title="Your field notes"
            >
              <Icon name="bookmark" size={16} className={saveCount > 0 ? "fill-current text-[var(--accent)]" : ""} />
              {saveCount > 0 && (
                <span className="mono absolute -right-0.5 -top-0.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[8px] font-medium text-[var(--accent-ink)]">
                  {saveCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-soft)] transition-colors hover:bg-[var(--paper-2)]"
              aria-label={`Switch to ${theme === "light" ? "night" : "day"} mode`}
              title={`Switch to ${theme === "light" ? "night" : "day"} mode`}
            >
              <Icon name={theme === "light" ? "moon" : "sun"} size={16} />
            </button>
            <a href="#wall" className="btn btn-primary hidden h-9 px-4 text-[12px] md:inline-flex">
              Say hello
              <Icon name="arrow-up-right" size={13} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--paper-2)] xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <Icon name={open ? "close" : "menu"} size={19} />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-b border-[var(--line)] bg-[var(--paper)] px-5 pb-6 pt-4 shadow-[var(--shadow)] xl:hidden">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {navItems.map((item, i) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-[var(--line)] py-3 text-[var(--ink)]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="mono text-[9px] text-[var(--muted)]">0{i + 1}</span>
                    <span className="text-[14px]">{item.label}</span>
                  </span>
                  <Icon name="arrow-up-right" size={13} className="text-[var(--muted)]" />
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenSearch();
                }}
                className="btn btn-ghost h-9 px-4 text-[12px]"
              >
                <Icon name="search" size={14} />
                Search everything
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenSaves();
                }}
                className="btn btn-ghost h-9 px-4 text-[12px]"
              >
                <Icon name="bookmark" size={14} />
                Field notes {saveCount > 0 ? `(${saveCount})` : ""}
              </button>
              <a href="#wall" onClick={() => setOpen(false)} className="btn btn-primary h-9 px-4 text-[12px]">
                Say hello
                <Icon name="arrow-up-right" size={13} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
