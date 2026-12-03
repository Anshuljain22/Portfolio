import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { Kbd, Modal } from "./ui";

export interface SearchItem {
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  section: string;
  tab?: string;
  keywords?: string;
}

export interface SavedItem {
  id: string;
  title: string;
  kind: string;
  section: string;
}

const kindStyles: Record<string, string> = {
  Section: "bg-[var(--ink)] text-[var(--paper)]",
  Talent: "bg-[var(--moss)] text-[var(--moss-ink)]",
  Shelf: "bg-[var(--lilac)] text-[var(--lilac-ink)]",
  Travel: "bg-[var(--sky)] text-[var(--sky-ink)]",
  Note: "bg-[var(--butter)] text-[var(--butter-ink)]",
  Game: "bg-[var(--accent-soft)] text-[var(--accent)]",
  Fact: "bg-[var(--accent-soft)] text-[var(--accent)]",
};

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "i"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark key={i} className="rounded-sm bg-[var(--accent-soft)] px-0.5 text-[var(--accent)]">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function CommandPalette({
  open,
  onClose,
  items,
  onSelect,
  onSurprise,
}: {
  open: boolean;
  onClose: () => void;
  items: SearchItem[];
  onSelect: (item: SearchItem) => void;
  onSurprise: () => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      [item.title, item.subtitle, item.kind, item.section, item.keywords ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    const node = document.querySelector<HTMLElement>(`[data-search-row="${active}"]`);
    node?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  return (
    <Modal onClose={onClose} variant="top" className="max-w-[600px]" labelledBy="palette-title">
      <h2 id="palette-title" className="sr-only">
        Search this profile
      </h2>
      <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
        <Icon name="search" size={17} className="shrink-0 text-[var(--muted)]" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((v) => Math.min(results.length - 1, v + 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((v) => Math.max(0, v - 1));
            }
            if (e.key === "Enter" && results[active]) {
              e.preventDefault();
              onSelect(results[active]);
            }
          }}
          placeholder="Search the whole person — ramen, Kyoto, advice, TypeScript…"
          aria-label="Search this profile"
          className="w-full bg-transparent text-[13.5px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
        />
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--line)] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          aria-label="Close search"
        >
          <Icon name="close" size={13} />
        </button>
      </div>

      <div className="max-h-[46vh] overflow-y-auto p-1.5">
        {results.length === 0 && (
          <div className="px-4 py-10 text-center">
            <p className="serif text-[24px] text-[var(--ink)]">No facet found.</p>
            <p className="mt-1 text-[12px] text-[var(--muted)]">
              Try “ramen”, “Kyoto”, “anime”, or “advice”. Or let chance decide.
            </p>
            <button type="button" onClick={onSurprise} className="btn btn-ghost mt-4 h-9 text-[11.5px]">
              <Icon name="dice" size={13} /> Random facet
            </button>
          </div>
        )}
        {results.map((item, i) => (
          <button
            key={`${item.kind}-${item.id}`}
            type="button"
            data-search-row={i}
            onClick={() => onSelect(item)}
            onMouseEnter={() => setActive(i)}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors",
              active === i ? "bg-[var(--paper-2)]" : "hover:bg-[var(--paper-2)]/60",
            )}
          >
            <span
              className={cn(
                "mono w-[52px] shrink-0 rounded-md px-1.5 py-1 text-center text-[7.5px] uppercase tracking-[0.08em]",
                kindStyles[item.kind] ?? "bg-[var(--paper-2)] text-[var(--muted)]",
              )}
            >
              {item.kind}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12.5px] font-medium text-[var(--ink)]">
                <Highlight text={item.title} query={query} />
              </span>
              <span className="block truncate text-[10.5px] text-[var(--muted)]">
                <Highlight text={item.subtitle} query={query} />
              </span>
            </span>
            <span className="mono ml-auto hidden shrink-0 text-[8px] uppercase tracking-[0.08em] text-[var(--muted)] sm:block">
              {item.section}
            </span>
            <Icon name="arrow-up-right" size={12} className="shrink-0 text-[var(--muted)]" />
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] px-4 py-2.5">
        <div className="flex items-center gap-2 text-[9px] text-[var(--muted)]">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
          <span>navigate</span>
          <Kbd>↵</Kbd>
          <span>open</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSurprise}
            className="mono flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.1em] text-[var(--accent)] transition-opacity hover:opacity-70"
          >
            <Icon name="dice" size={11} /> surprise me
          </button>
          <span className="h-2.5 w-px bg-[var(--line)]" />
          <span className="mono flex items-center gap-1 text-[8.5px] text-[var(--muted)]">
            <Kbd>esc</Kbd> close
          </span>
        </div>
      </div>
    </Modal>
  );
}

const savedKindStyles: Record<string, string> = {
  Shelf: "bg-[var(--moss)] text-[var(--moss-ink)]",
  Note: "bg-[var(--butter)] text-[var(--butter-ink)]",
  Travel: "bg-[var(--sky)] text-[var(--sky-ink)]",
  Talent: "bg-[var(--lilac)] text-[var(--lilac-ink)]",
};

export function SavesDrawer({
  saves,
  onClose,
  onRemove,
  onNavigate,
  onCopy,
}: {
  saves: SavedItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onNavigate: (section: string) => void;
  onCopy: () => void;
}) {
  return (
    <Modal onClose={onClose} labelledBy="saves-title" className="max-w-[560px]">
      <div className="flex items-start justify-between gap-3 border-b border-[var(--line)] p-5 sm:p-6">
        <div>
          <span className="mono flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
            <Icon name="bookmark" size={12} className="text-[var(--accent)]" /> your field notes
          </span>
          <h3 id="saves-title" className="serif mt-1.5 text-[30px] leading-none text-[var(--ink)]">
            Things worth keeping.
          </h3>
          <p className="mt-2 max-w-sm text-[11.5px] leading-relaxed text-[var(--muted)]">
            Saved on this device only. Collect the shelf picks and advice you want to come back to — like
            dog-earing someone’s book.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          aria-label="Close field notes"
        >
          <Icon name="close" size={14} />
        </button>
      </div>

      <div className="max-h-[50vh] overflow-y-auto p-3">
        {saves.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <span className="serif mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--paper-2)] text-[20px] text-[var(--muted)]">
              <Icon name="bookmark" size={20} />
            </span>
            <p className="serif mt-3 text-[22px] text-[var(--ink)]">Nothing dog-eared yet.</p>
            <p className="mx-auto mt-1 max-w-xs text-[11.5px] leading-relaxed text-[var(--muted)]">
              Use the bookmark on a shelf pick or a note. Come back later — this little collection will still
              be here.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate("shelf");
              }}
              className="btn btn-primary mt-4 h-9 text-[11.5px]"
            >
              Browse the shelf <Icon name="arrow-right" size={13} />
            </button>
          </div>
        ) : (
          saves.map((item, i) => (
            <div
              key={item.id}
              className="animate-[fade-in_.25s_ease_both] flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-[var(--paper-2)]"
              style={{ animationDelay: `${i * 35}ms` }}
            >
              <span className="mono w-6 shrink-0 text-[9px] text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
              <button
                type="button"
                onClick={() => {
                  onNavigate(item.section);
                  onClose();
                }}
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
              >
                <span
                  className={cn(
                    "mono shrink-0 rounded-md px-1.5 py-1 text-[7.5px] uppercase tracking-[0.08em]",
                    savedKindStyles[item.kind] ?? "bg-[var(--paper-2)] text-[var(--muted)]",
                  )}
                >
                  {item.kind}
                </span>
                <span className="truncate text-[12px] text-[var(--ink)]">{item.title}</span>
                <Icon name="arrow-up-right" size={11} className="shrink-0 text-[var(--muted)]" />
              </button>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="mono shrink-0 rounded-full border border-[var(--line)] px-2 py-1 text-[8px] uppercase tracking-[0.08em] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label={`Remove ${item.title} from field notes`}
              >
                remove
              </button>
            </div>
          ))
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] px-4 py-3">
        <span className="mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
          {saves.length} {saves.length === 1 ? "thing" : "things"} kept
        </span>
        <button
          type="button"
          disabled={!saves.length}
          onClick={onCopy}
          className="mono flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.1em] text-[var(--accent)] disabled:opacity-35"
        >
          <Icon name="copy" size={11} /> copy the collection
        </button>
      </div>
    </Modal>
  );
}

export function RandomFactModal({
  fact,
  onAnother,
  onClose,
}: {
  fact: { label: string; fact: string };
  onAnother: () => void;
  onClose: () => void;
}) {
  return (
    <Modal onClose={onClose} className="max-w-[520px]" labelledBy="random-fact-title">
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="mono flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
            <Icon name="dice" size={13} className="text-[var(--accent)]" />
            {fact.label}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            aria-label="Close random fact"
          >
            <Icon name="close" size={14} />
          </button>
        </div>
        <div className="serif mt-8 text-[48px] leading-none text-[var(--accent)]">“</div>
        <p id="random-fact-title" className="serif -mt-4 text-[clamp(1.5rem,3.4vw,2rem)] leading-[1.25] text-[var(--ink)]">
          {fact.fact}
        </p>
        <div className="mt-7 flex flex-col gap-2 sm:flex-row">
          <button type="button" onClick={onAnother} className="btn btn-primary flex-1">
            <Icon name="shuffle" size={14} />
            One more, no context
          </button>
          <button type="button" onClick={onClose} className="btn btn-ghost">
            That’ll do
          </button>
        </div>
        <p className="mono mt-4 text-center text-[8px] uppercase tracking-[0.1em] text-[var(--muted)]">
          a random slice of {`the person behind the portfolio`}
        </p>
      </div>
    </Modal>
  );
}
