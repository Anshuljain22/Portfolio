import { useEffect, useState } from "react";
import { adviceNotes, twoTruths, unpopularOpinions } from "../data/profile";
import type { SavedItem } from "./Overlays";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { CopyButton, Reveal, SectionHead } from "./ui";

const TRUTHS_KEY = "am-two-truths-guess";

function TwoTruths() {
  const [guess, setGuess] = useState<number | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(TRUTHS_KEY);
      if (stored !== null && Number(stored) >= 0) setGuess(Number(stored));
    } catch {
      /* noop */
    }
  }, []);

  function choose(index: number) {
    setGuess(index);
    try {
      window.localStorage.setItem(TRUTHS_KEY, String(index));
    } catch {
      /* noop */
    }
  }

  const answered = guess !== null;
  const correct = guess === twoTruths.lieIndex;

  return (
    <div className="relative overflow-hidden rounded-[22px] bg-[var(--ink)] p-5 text-[var(--paper)] sm:p-6">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-white/10" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <span className="mono text-[9px] uppercase tracking-[0.16em] text-[var(--paper)]/50">
            The highly scientific friendship test
          </span>
          <h3 className="serif mt-1.5 text-[29px] leading-none">Two truths & one lie.</h3>
        </div>
        <span className="stamp shrink-0 border-white/30 text-[var(--accent)]">pick one</span>
      </div>

      <div className="relative mt-5 space-y-1.5">
        {twoTruths.statements.map((statement, i) => {
          const isChosen = guess === i;
          const isLie = i === twoTruths.lieIndex;
          return (
            <button
              key={statement}
              type="button"
              onClick={() => choose(i)}
              disabled={answered}
              className={cn(
                "group flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all duration-200",
                !answered && "border-white/12 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.07]",
                answered && isLie && "border-[var(--accent)] bg-[var(--accent)]/15",
                answered && isChosen && !isLie && "border-white/40 bg-white/10",
                answered && !isLie && !isChosen && "border-white/8 bg-white/[0.02] opacity-55",
              )}
              aria-pressed={isChosen}
            >
              <span
                className={cn(
                  "mono mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[9px]",
                  answered && isLie
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-white/25 text-[var(--paper)]/60",
                )}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-[11.5px] leading-snug text-[var(--paper)]/85">{statement}</span>
              {answered && isLie && <Icon name="close" size={13} className="ml-auto mt-0.5 shrink-0 text-[var(--accent)]" />}
              {answered && isChosen && isLie && <Icon name="check" size={13} className="ml-auto mt-0.5 shrink-0 text-[var(--accent)]" />}
            </button>
          );
        })}
      </div>

      <div className="relative mt-4 rounded-xl border border-white/12 bg-white/[0.04] p-3.5 min-h-[76px]">
        {!answered ? (
          <p className="text-[11px] leading-relaxed text-[var(--paper)]/55">
            One of those is fabricated. Choose the lie — the answer is saved in this browser, so there’s no
            pretending later.
          </p>
        ) : (
          <div className="animate-[fade-in_.35s_ease_both]">
            <p className="serif flex items-center gap-2 text-[19px] leading-none">
              {correct ? "Correct. You’ve been paying attention." : "It was C. But honestly, same."}
              <Icon name={correct ? "sparkles" : "heart"} size={14} className="text-[var(--accent)]" />
            </p>
            <ul className="mt-2.5 space-y-1">
              {twoTruths.reveal.map((line, i) => (
                <li key={line} className="flex gap-2 text-[10.5px] leading-snug text-[var(--paper)]/65">
                  <span className="mono shrink-0 text-[var(--accent)]">{String.fromCharCode(65 + i)}</span>
                  {line}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setGuess(null);
                try {
                  window.localStorage.removeItem(TRUTHS_KEY);
                } catch {
                  /* noop */
                }
              }}
              className="mono mt-2.5 flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.12em] text-[var(--paper)]/50 transition-colors hover:text-[var(--accent)]"
            >
              <Icon name="shuffle" size={11} /> forget I asked
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function Notes({
  saves,
  onToggleSave,
}: {
  saves: SavedItem[];
  onToggleSave: (item: SavedItem) => void;
}) {
  const [open, setOpen] = useState<string | null>(adviceNotes[0].id);

  return (
    <section id="notes" className="section border-y border-[var(--line)] bg-[var(--paper-2)]">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="relative mt-6 md:mt-10">
          <span className="big-index absolute -right-2 -top-7 hidden md:block" aria-hidden="true">05</span>
        <Reveal>
          <SectionHead
            kicker="notes you can steal"
            title={
              <>
                Things I’ve learned, mostly <span className="accent-italic">the hard way.</span>
              </>
            }
            description="I’m not a guru. I’m just someone who writes down what he wishes he’d known earlier. Take what’s useful, leave the rest at the door."
            right={
              <CopyButton
                text={adviceNotes.map((n) => `${n.title}\n${n.body}`).join("\n\n")}
                label="Copy all the notes"
                copiedLabel="All copied"
                variant="chip"
              />
            }
          />
        </Reveal>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="border-t border-[var(--line)]">
            {adviceNotes.map((note, i) => {
              const isOpen = open === note.id;
              return (
                <div key={note.id} className="border-b border-[var(--line)] last:border-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : note.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-3.5 p-4 text-left transition-colors hover:bg-[var(--paper-2)]/70 sm:p-5"
                  >
                    <span
                      className={cn(
                        "serif mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[13px] italic transition-colors",
                        isOpen
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "border-[var(--line-strong)] text-[var(--muted)]",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">{note.tag}</span>
                        {i === 0 && (
                          <span className="mono rounded-full bg-[var(--accent-soft)] px-1.5 py-0.5 text-[7px] uppercase tracking-[0.08em] text-[var(--accent)]">
                            read this first
                          </span>
                        )}
                      </div>
                      <h3 className="serif mt-1 text-[clamp(1.2rem,2vw,1.55rem)] leading-[1.15] text-[var(--ink)]">
                        {note.title}
                      </h3>
                    </div>
                    <Icon
                      name={isOpen ? "minus" : "plus"}
                      size={16}
                      className="mt-2 shrink-0 text-[var(--muted)]"
                    />
                  </button>
                  <div className="accordion-body px-4 sm:px-5" data-open={isOpen}>
                    <div>
                      <div className="pb-4 pl-[46px] sm:pb-5">
                        <p className="text-[12.5px] leading-[1.75] text-[var(--ink-soft)]">{note.body}</p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="mono text-[8px] uppercase tracking-[0.1em] text-[var(--muted)]">
                            — from a notebook, some afternoon
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                onToggleSave({
                                  id: `note-${note.id}`,
                                  title: note.title,
                                  kind: "Note",
                                  section: "notes",
                                })
                              }
                              aria-pressed={saves.some((save) => save.id === `note-${note.id}`)}
                              className={cn(
                                "mono flex h-6 items-center gap-1 rounded-full border px-2 text-[9px] uppercase tracking-[0.06em] transition-colors",
                                saves.some((save) => save.id === `note-${note.id}`)
                                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                                  : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]",
                              )}
                            >
                              <Icon
                                name="bookmark"
                                size={10}
                                className={saves.some((save) => save.id === `note-${note.id}`) ? "fill-current" : ""}
                              />
                              {saves.some((save) => save.id === `note-${note.id}`) ? "kept" : "keep"}
                            </button>
                            <CopyButton
                              text={`${note.title} — ${note.body}`}
                              label="Copy"
                              copiedLabel="Copied"
                              variant="chip"
                              className="h-6 px-2 text-[10px]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] py-3">
              <span className="mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                Advice is free. Context is expensive.
              </span>
              <a href="#wall" className="mono flex items-center gap-1 text-[8.5px] uppercase tracking-[0.1em] text-[var(--accent)]">
                leave one of yours <Icon name="arrow-right" size={11} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            <Reveal delay={40}>
              <TwoTruths />
            </Reveal>

            <Reveal delay={90}>
              <div className="border-t border-[var(--line)] pt-5">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Mildly unpopular opinions</span>
                  <span className="stamp border-[var(--line-strong)] text-[var(--muted)]">be gentle</span>
                </div>
                <ul className="mt-3 divide-y divide-[var(--line)]">
                  {unpopularOpinions.map((opinion, i) => (
                    <li key={opinion} className="flex items-center gap-3 py-2.5 text-[11.5px] text-[var(--ink-soft)]">
                      <span className="mono text-[8.5px] text-[var(--muted)]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1">{opinion}</span>
                      <Icon name="spark" size={11} className="shrink-0 text-[var(--line-strong)]" />
                    </li>
                  ))}
                </ul>
                <p className="mono mt-2 text-[8px] uppercase leading-relaxed tracking-[0.08em] text-[var(--muted)]">
                  Opinions are current. Subject to a better argument.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
