import { useCallback, useEffect, useMemo, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero, Story } from "./components/Hero";
import { Library } from "./components/Library";
import { Notes } from "./components/Notes";
import {
  CommandPalette,
  RandomFactModal,
  SavesDrawer,
  type SavedItem,
  type SearchItem,
} from "./components/Overlays";
import { Talents, Journey } from "./components/WorkSections";
import { Contact, Wall } from "./components/Wall";
import { Travels } from "./components/Travels";
import { InkCursor } from "./components/Motion";
import {
  adviceNotes,
  lenses,
  randomFacts,
  shelf,
  shelfCategories,
  talents,
  travels,
  type LensId,
  type ShelfCategory,
} from "./data/profile";

const LENS_KEY = "am-lens";
const THEME_KEY = "am-theme";
const SHELF_KEY = "am-shelf";
const SAVES_KEY = "am-field-notes";

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    if (value && allowed.includes(value as T)) return value as T;
  } catch {
    /* noop */
  }
  return fallback;
}

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [lensId, setLensId] = useState<LensId>("recruiter");
  const [category, setCategory] = useState<ShelfCategory>("Anime");
  const [searchOpen, setSearchOpen] = useState(false);
  const [savesOpen, setSavesOpen] = useState(false);
  const [saves, setSaves] = useState<SavedItem[]>([]);
  const [factIndex, setFactIndex] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const prefersDark =
      typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";
    setTheme(readStored<"light" | "dark">(THEME_KEY, ["light", "dark"], prefersDark ? "dark" : "light"));
    setLensId(readStored<LensId>(LENS_KEY, lenses.map((l) => l.id), "recruiter"));
    setCategory(readStored<ShelfCategory>(SHELF_KEY, shelfCategories, "Anime"));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#131310" : "#f2eee4");
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* noop */
    }
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(LENS_KEY, lensId);
      window.localStorage.setItem(SHELF_KEY, category);
      window.localStorage.setItem(SAVES_KEY, JSON.stringify(saves));
    } catch {
      /* noop */
    }
  }, [lensId, category, saves, hydrated]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(SAVES_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSaves(
            parsed
              .filter((entry): entry is SavedItem => Boolean(entry && typeof entry.id === "string"))
              .map(({ id, title, kind, section }) => ({ id, title, kind, section })),
          );
        }
      }
    } catch {
      /* noop */
    }
  }, []);

  const toggleSave = useCallback((item: SavedItem) => {
    setSaves((current) =>
      current.some((save) => save.id === item.id)
        ? current.filter((save) => save.id !== item.id)
        : [...current, item],
    );
  }, []);

  const copyCollection = useCallback(() => {
    const text = saves.map((save, i) => `${i + 1}. ${save.title} (${save.kind})`).join("\n");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`My field notes from Anshul's profile:\n${text}`).catch(() => undefined);
    }
  }, [saves]);

  const openSurprise = useCallback(() => {
    setFactIndex((current) => {
      let next = Math.floor(Math.random() * randomFacts.length);
      if (randomFacts.length > 1 && next === current) next = (next + 1) % randomFacts.length;
      return next;
    });
    setSearchOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchItems = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [
      {
        id: "top",
        kind: "Section",
        title: "The opening page",
        subtitle: "A person, in full colour — start here",
        section: "top",
        keywords: "home hero intro lens",
      },
      {
        id: "story",
        kind: "Section",
        title: "The short version",
        subtitle: "The thirty-second human summary",
        section: "story",
        keywords: "about bio summary human",
      },
      {
        id: "story-facts",
        kind: "Section",
        title: "Numbers that mean nothing",
        subtitle: "Chai, side projects, cities, playlists",
        section: "story",
        keywords: "stats fun facts chai playlists",
      },
      {
        id: "talents",
        kind: "Section",
        title: "Beyond the job title",
        subtitle: "A talent map: build, make, connect",
        section: "talents",
        keywords: "skills superpower strengths",
      },
      {
        id: "journey",
        kind: "Section",
        title: "The annotated path",
        subtitle: "Work, school and the human footnotes",
        section: "journey",
        keywords: "cv resume experience career education",
      },
      ...talents.map((t) => ({
        id: `talent-${t.id}`,
        kind: "Talent",
        title: `${t.label} — ${t.kicker}`,
        subtitle: `${t.skills.map((s) => s.name).join(", ")}`,
        section: "talents",
        keywords: `${t.blurb} ${t.proof} ${t.kryptonite} ${t.quote.text}`,
      })),
      {
        id: "library",
        kind: "Section",
        title: "The shelf",
        subtitle: "Anime, films, games, music and books",
        section: "shelf",
        keywords: "anime movies films games music books taste favourites recommendations",
      },
      ...shelf.map((item) => ({
        id: `shelf-${item.id}`,
        kind: "Shelf",
        title: item.title,
        subtitle: `${item.category} · ${item.creator}`,
        section: "shelf",
        tab: item.category,
        keywords: `${item.note} ${item.year} ${item.category}`,
      })),
      {
        id: "travels",
        kind: "Section",
        title: "The travel log",
        subtitle: "Kyoto, Spiti, Hanoi and a rainy Goa",
        section: "travels",
        keywords: "trips travel places lessons",
      },
      ...travels.map((trip) => ({
        id: `travel-${trip.id}`,
        kind: "Travel",
        title: `${trip.place}, ${trip.country}`,
        subtitle: `${trip.year} · ${trip.length} · ${trip.opener}`,
        section: "travels",
        keywords: `${trip.story} ${trip.lesson} ${trip.tags.join(" ")}`,
      })),
      {
        id: "notes-section",
        kind: "Section",
        title: "Notes you can steal",
        subtitle: "Advice, hot takes and the friendship test",
        section: "notes",
        keywords: "advice lessons tips opinions game two truths lie",
      },
      ...adviceNotes.map((note) => ({
        id: `note-${note.id}`,
        kind: "Note",
        title: note.title,
        subtitle: `${note.tag} · ${note.body.slice(0, 70)}…`,
        section: "notes",
        keywords: `${note.body} advice`,
      })),
      {
        id: "game",
        kind: "Game",
        title: "Two truths and one lie",
        subtitle: "The highly scientific friendship test",
        section: "notes",
        keywords: "game play guess lie truth fun",
      },
      {
        id: "wall",
        kind: "Section",
        title: "The guestbook wall",
        subtitle: "Leave a trace — notes, recommendations, corrections",
        section: "wall",
        keywords: "guestbook contact message hello wall note",
      },
      ...randomFacts.map((fact, i) => ({
        id: `fact-${i}`,
        kind: "Fact",
        title: fact.label,
        subtitle: fact.fact,
        section: "story",
        keywords: `random fact ${fact.fact}`,
      })),
    ];
    return items;
  }, []);

  const handleSelect = useCallback((item: SearchItem) => {
    setSearchOpen(false);
    if (item.tab && (shelfCategories as string[]).includes(item.tab)) {
      setCategory(item.tab as ShelfCategory);
    }
    window.setTimeout(() => {
      if (item.section === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(item.section);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, []);

  const fact = factIndex !== null ? randomFacts[factIndex] : null;

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <InkCursor />
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        onOpenSearch={() => setSearchOpen(true)}
        saveCount={saves.length}
        onOpenSaves={() => setSavesOpen(true)}
      />

      <main>
        <Hero
          lensId={lensId}
          onLensChange={(id) => setLensId(id)}
          onSurprise={openSurprise}
        />
        <Story lensId={lensId} />
        <Talents />
        <Journey />
        <Library
          category={category}
          onCategoryChange={setCategory}
          saves={saves}
          onToggleSave={toggleSave}
        />
        <Travels />
        <Notes saves={saves} onToggleSave={toggleSave} />
        <Wall />
        <Contact />
      </main>

      <Footer onOpenSearch={() => setSearchOpen(true)} onSurprise={openSurprise} />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        items={searchItems}
        onSelect={handleSelect}
        onSurprise={openSurprise}
      />

      {fact && (
        <RandomFactModal
          fact={fact}
          onAnother={openSurprise}
          onClose={() => setFactIndex(null)}
        />
      )}

      {savesOpen && (
        <SavesDrawer
          saves={saves}
          onClose={() => setSavesOpen(false)}
          onRemove={(id) => setSaves((current) => current.filter((save) => save.id !== id))}
          onNavigate={(section) => {
            const el = document.getElementById(section);
            el?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          onCopy={copyCollection}
        />
      )}
    </div>
  );
}
