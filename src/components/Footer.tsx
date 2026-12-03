import { useState } from "react";
import { profile } from "../data/profile";
import { Icon } from "./icons";

const exploreLinks = [
  { id: "story", label: "The human, briefly" },
  { id: "talents", label: "Beyond the job title" },
  { id: "journey", label: "The annotated path" },
  { id: "shelf", label: "The shelf" },
  { id: "travels", label: "The travel log" },
  { id: "notes", label: "Notes to steal" },
  { id: "wall", label: "The guestbook" },
];

export function Footer({ onOpenSearch, onSurprise }: { onOpenSearch: () => void; onSurprise: () => void }) {
  const [showNotes, setShowNotes] = useState(false);

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--paper-2)]">
      <div className="mx-auto max-w-[1240px] px-5 py-10 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.7fr_0.7fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="serif flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--ink)] pb-1 text-[21px] italic leading-none text-[var(--paper)]">
                a<span className="text-[var(--accent)]">.</span>
              </span>
              <div>
                <p className="serif text-[18px] leading-none text-[var(--ink)]">anshul jain</p>
                <p className="mono mt-1 text-[8px] uppercase tracking-[0.15em] text-[var(--muted)]">
                  not just a résumé
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-[11.5px] leading-relaxed text-[var(--muted)]">
              A living template for a three-dimensional portfolio: work, taste, places, opinions and the
              things that don’t fit in a bullet point.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={onOpenSearch} className="chip chip-button">
                <Icon name="search" size={12} /> Explore everything
              </button>
              <button type="button" onClick={onSurprise} className="chip chip-button">
                <Icon name="dice" size={12} /> Surprise me
              </button>
            </div>
          </div>

          <div>
            <p className="eyebrow">Wander</p>
            <ul className="mt-3 space-y-2">
              {exploreLinks.slice(0, 4).map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="group flex items-center gap-1.5 text-[11.5px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                  >
                    {link.label}
                    <Icon
                      name="arrow-up-right"
                      size={10}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Keep going</p>
            <ul className="mt-3 space-y-2">
              {exploreLinks.slice(4).map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="group flex items-center gap-1.5 text-[11.5px] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
                  >
                    {link.label}
                    <Icon
                      name="arrow-up-right"
                      size={10}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-1.5 text-[11.5px] text-[var(--accent)]"
                >
                  Say hello <Icon name="arrow-right" size={10} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">The fine print</p>
            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              aria-expanded={showNotes}
              className="mt-3 flex w-full items-start justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 text-left transition-colors hover:border-[var(--line-strong)]"
            >
              <span>
                <span className="block text-[11px] font-medium text-[var(--ink)]">Make this template yours</span>
                <span className="mono mt-0.5 block text-[8px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  a note for whoever inherits this
                </span>
              </span>
              <Icon
                name={showNotes ? "minus" : "plus"}
                size={14}
                className="mt-0.5 shrink-0 text-[var(--muted)]"
              />
            </button>
            <div className="accordion-body" data-open={showNotes}>
              <div>
                <ul className="mt-2 space-y-2 rounded-xl border border-dashed border-[var(--line-strong)] p-3">
                  <li className="flex gap-2 text-[10px] leading-relaxed text-[var(--muted)]">
                    <span className="mono text-[var(--accent)]">01</span>
                    Every name, story, shelf item and trip lives in one place — swap the placeholder content for
                    your own.
                  </li>
                  <li className="flex gap-2 text-[10px] leading-relaxed text-[var(--muted)]">
                    <span className="mono text-[var(--accent)]">02</span>
                    Pick four lenses you'd want a visitor to read you through. Rewrite the intros for each one.
                  </li>
                  <li className="flex gap-2 text-[10px] leading-relaxed text-[var(--muted)]">
                    <span className="mono text-[var(--accent)]">03</span>
                    The wall and the mini game save in the browser as a demo. Connect a backend when it’s real.
                  </li>
                </ul>
              </div>
            </div>
            <p className="mono mt-3 text-[8px] uppercase leading-relaxed tracking-[0.08em] text-[var(--muted)]">
              Content is placeholder. The structure is the product.
            </p>
          </div>
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-3 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center">
          <p className="mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
            © {new Date().getFullYear()} {profile.name} · {profile.version} · last rearranged {profile.updated}
          </p>
          <div className="flex items-center gap-4">
            <span className="mono hidden text-[8px] uppercase tracking-[0.1em] text-[var(--muted)] sm:block">
              built slowly, in public
            </span>
            <a href="#top" className="mono flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.1em] text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]">
              Back to top <Icon name="arrow-down" size={11} className="rotate-180" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
