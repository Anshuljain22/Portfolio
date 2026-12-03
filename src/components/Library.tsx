import { useState } from "react";
import {
  profile,
  shelf,
  shelfCategories,
  shelfQueue,
  type ShelfCategory,
  type ShelfItem,
} from "../data/profile";
import type { SavedItem } from "./Overlays";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { Reveal, SectionHead, Stars, toneClass } from "./ui";

const categoryIcons: Record<ShelfCategory, string> = {
  Anime: "tv",
  Movies: "film",
  Games: "gamepad",
  Music: "music",
  Books: "book",
};

function ShelfCard({
  item,
  picked,
  saved,
  onToggleSave,
  index,
}: {
  item: ShelfItem;
  picked: boolean;
  saved: boolean;
  onToggleSave: (item: SavedItem) => void;
  index: number;
}) {
  const tilt = index % 2 === 0 ? "-1.1deg" : "1deg";
  return (
    <article className={cn("group relative", index % 2 === 1 && "lg:mt-7")}>
      <div
        className={cn(
          "cover relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[10px] p-4",
          toneClass(item.tone),
          picked && "ring-2 ring-[var(--accent)] ring-offset-4 ring-offset-[var(--paper-2)]",
        )}
        style={{ ["--tilt" as string]: tilt, transform: `rotate(${tilt})` }}
      >
        <div className="flex items-start justify-between">
          <span className="mono text-[8px] uppercase tracking-[0.16em] opacity-60">{String(index + 1).padStart(2, "0")} · {item.year}</span>
          <button
            type="button"
            onClick={() =>
              onToggleSave({ id: `shelf-${item.id}`, title: item.title, kind: "Shelf", section: "shelf" })
            }
            aria-pressed={saved}
            aria-label={saved ? `Remove ${item.title} from field notes` : `Save ${item.title} to field notes`}
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-full border transition-all",
              saved ? "border-current bg-current/15 opacity-100" : "border-current/25 opacity-55 hover:opacity-100",
            )}
          >
            <Icon name="bookmark" size={12} className={saved ? "fill-current" : ""} />
          </button>
        </div>

        <span className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center serif text-[76px] leading-none opacity-70 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6">
          {item.glyph}
        </span>

        <div className="relative">
          {(picked || item.start) && (
            <span className="mono mb-2 inline-block rounded-full border border-current/30 px-2 py-1 text-[7px] uppercase tracking-[0.1em]">
              {picked ? "picked for you" : "start here"}
            </span>
          )}
          <p className="mono text-[8px] uppercase tracking-[0.16em] opacity-55">{item.category}</p>
          <h3 className="serif mt-0.5 text-[23px] leading-[0.98]">{item.title}</h3>
        </div>
      </div>

      <div className="px-1 pt-3">
        <div className="flex items-center justify-between gap-2">
          <Stars value={item.rating} />
          <Icon name="arrow-up-right" size={12} className="text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
        </div>
        <p className="mono mt-1.5 text-[7.5px] uppercase leading-relaxed tracking-[0.05em] text-[var(--muted)]">{item.creator}</p>
        <p className="mt-1.5 text-[11px] leading-[1.55] text-[var(--ink-soft)]">{item.note}</p>
      </div>
    </article>
  );
}

export function Library({
  category,
  onCategoryChange,
  saves,
  onToggleSave,
}: {
  category: ShelfCategory;
  onCategoryChange: (cat: ShelfCategory) => void;
  saves: SavedItem[];
  onToggleSave: (item: SavedItem) => void;
}) {
  const [picked, setPicked] = useState<ShelfItem | null>(null);
  const [notice, setNotice] = useState(false);

  const items = shelf.filter((item) => item.category === category);

  function recommend() {
    const pool = items.length > 1 ? items.filter((item) => item.id !== picked?.id) : items;
    const next = pool[Math.floor(Math.random() * pool.length)] ?? items[0];
    setPicked(next);
    setNotice(true);
  }

  return (
    <section id="shelf" className="section relative overflow-hidden border-y border-[var(--line)] bg-[var(--paper-2)]">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="relative">
          <span className="big-index absolute -right-3 -top-7 hidden md:block" aria-hidden="true">03</span>
          <Reveal>
            <SectionHead
              kicker="the shelf"
              title={
                <>
                  What I love when I’m <span className="accent-italic">not making</span> things.
                </>
              }
              description="A fast way to understand someone: ask what they return to. No scores to optimise here — just the stories, sounds and worlds that stuck around."
              right={
                <button type="button" onClick={recommend} className="btn btn-primary">
                  <Icon name="shuffle" size={14} />
                  Pick one for me
                </button>
              }
            />
          </Reveal>
        </div>

        <Reveal delay={40}>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)]">
            <div className="no-scrollbar flex items-center gap-5 overflow-x-auto pb-0">
              {shelfCategories.map((cat) => {
                const count = shelf.filter((i) => i.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      onCategoryChange(cat);
                      setPicked(null);
                      setNotice(false);
                    }}
                    aria-pressed={category === cat}
                    className={cn(
                      "group relative flex shrink-0 items-center gap-2 pb-3 pt-1 text-[12.5px] transition-colors",
                      category === cat ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]",
                    )}
                  >
                    <Icon name={categoryIcons[cat]} size={13} className={category === cat ? "text-[var(--accent)]" : ""} />
                    {cat}
                    <span className="mono text-[8px] opacity-55">{String(count).padStart(2, "0")}</span>
                    <span
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent)] transition-transform duration-300",
                        category === cat ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50",
                      )}
                    />
                  </button>
                );
              })}
            </div>
            <span className="hidden pb-3 mono text-[8.5px] uppercase tracking-[0.12em] text-[var(--muted)] md:block">
              the shelf · as of {new Date().getFullYear()}
            </span>
          </div>
        </Reveal>

        {notice && picked && (
          <div
            key={`${picked.id}-notice`}
            className="lens-swap mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-l-2 border-[var(--accent)] pl-4"
          >
            <span className="hand text-[22px] text-[var(--accent)]">start with {picked.title}</span>
            <span className="hidden text-[11px] text-[var(--muted)] sm:inline">— {picked.note}</span>
            <button
              type="button"
              onClick={() => setNotice(false)}
              className="ml-auto text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              aria-label="Dismiss recommendation"
            >
              <Icon name="close" size={14} />
            </button>
          </div>
        )}

        <div key={category} className="mt-8">
          <div className="shelf-rail grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
            {items.map((item, i) => (
              <div key={item.id} className="rise" style={{ animationDelay: `${i * 60}ms` }}>
                <ShelfCard
                  item={item}
                  index={i}
                  picked={picked?.id === item.id}
                  saved={saves.some((save) => save.id === `shelf-${item.id}`)}
                  onToggleSave={onToggleSave}
                />
              </div>
            ))}
          </div>
        </div>

        <Reveal delay={60}>
          <div className="mt-14 grid gap-8 border-t border-[var(--line)] pt-7 md:grid-cols-[1.2fr_0.8fr] md:gap-14">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon name="clock" size={13} className="text-[var(--accent)]" />
                  <span className="eyebrow">The gap between the queue and free time</span>
                </div>
                <span className="mono text-[8.5px] text-[var(--muted)]">{shelfQueue.length} waiting</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {shelfQueue.map((item, i) => (
                  <span
                    key={item}
                    className={cn(
                      "flex items-center gap-1.5 text-[11.5px]",
                      i === 0 ? "text-[var(--accent)]" : "text-[var(--ink-soft)]",
                    )}
                  >
                    <span className="mono text-[8px] text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
                    {item}
                  </span>
                ))}
                <span className="text-[11.5px] text-[var(--muted)]">+ the rest of the internet</span>
              </div>
            </div>
            <div className="relative pl-6">
              <span className="tape -top-2 left-2 rotate-[-4deg]" aria-hidden="true" />
              <p className="hand text-[24px] leading-[1.02] text-[var(--accent)]">
                if we overlap on two of these, we’ll probably get along.
              </p>
              <p className="mono mt-2 text-[8px] uppercase tracking-[0.1em] text-[var(--muted)]">
                {profile.handle} · shelf v.03
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
