import { useState } from "react";
import { journey, realCurriculum, talents } from "../data/profile";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { Reveal, SectionHead, Toggle } from "./ui";

export function Talents() {
  const [activeId, setActiveId] = useState(talents[0].id);
  const active = talents.find((t) => t.id === activeId) ?? talents[0];
  const activeIndex = talents.findIndex((t) => t.id === activeId);

  return (
    <section id="talents" className="section relative overflow-hidden border-y border-[var(--line)] bg-[var(--paper-2)]">
      <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full border border-[var(--line-strong)]/40" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 top-32 h-[260px] w-[260px] rounded-full border border-[var(--line-strong)]/50" aria-hidden="true" />
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="relative mt-6 md:mt-10">
          <span className="big-index absolute -left-1 -top-8 hidden md:block" aria-hidden="true">02</span>
          <Reveal>
            <SectionHead
              kicker="beyond the job title"
              title={
                <>
                  Talent is the thing you notice <span className="accent-italic">in a room</span>, not on a bar chart.
                </>
              }
              description="I can list technologies. Most of them I'd be happy to never touch again. What stays is how I work: building, making and connecting — with proof and a couple of honest weak spots."
              right={
                <span className="hand text-[22px] text-[var(--accent)]">three ways of being useful ↗</span>
              }
            />
          </Reveal>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal>
            <div className="border-t border-[var(--line)]">
              {talents.map((talent, i) => {
                const isActive = talent.id === activeId;
                return (
                  <button
                    key={talent.id}
                    type="button"
                    onClick={() => setActiveId(talent.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "group flex w-full items-center gap-4 border-b border-[var(--line)] py-4 text-left transition-all duration-300",
                      !isActive && "opacity-55 hover:opacity-100",
                    )}
                  >
                    <span className={cn("mono w-6 shrink-0 text-[10px]", isActive ? "text-[var(--accent)]" : "text-[var(--muted)]")}>
                      0{i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={cn("serif block leading-[0.95] transition-all duration-300", isActive ? "text-[clamp(2.6rem,5vw,3.7rem)] text-[var(--ink)]" : "text-[clamp(1.8rem,3vw,2.4rem)] text-[var(--ink-soft)]")}>
                        {talent.label}
                      </span>
                      <span className={cn("mt-1 block text-[11px] leading-snug", isActive ? "text-[var(--ink-soft)]" : "text-[var(--muted)]")}>
                        {isActive ? talent.blurb : talent.kicker}
                      </span>
                    </span>
                    <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all", isActive ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]" : "border-[var(--line-strong)] text-[var(--muted)]")}>
                      <Icon name={talent.icon} size={15} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="hand max-w-[230px] text-[19px] leading-[1.05] text-[var(--muted)]">
                the percentages are vibes. the stories are the evidence.
              </p>
              <div className="relative hidden h-16 w-16 shrink-0 sm:block">
                <div className="absolute inset-0 rounded-full border border-dashed border-[var(--line-strong)]" />
                <div className="serif absolute inset-0 flex items-center justify-center text-[26px] italic text-[var(--accent)]">
                  {String(activeIndex + 1).padStart(2, "0")}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <Reveal delay={60}>
              <div key={active.id} className="lens-swap">
                <div className="flex items-center gap-2">
                  <Icon name={active.icon} size={14} className="text-[var(--accent)]" />
                  <span className="eyebrow">{active.kicker} — in practice</span>
                </div>

                <div className="mt-6 space-y-3">
                  {active.skills.map((skill, i) => (
                    <div key={skill.name} className="group border-b border-[var(--line)] pb-2.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="serif text-[clamp(1.3rem,2.4vw,1.7rem)] leading-none text-[var(--ink)]">{skill.name}</span>
                        <span className="mono text-[9px] tabular text-[var(--muted)]">{skill.level}</span>
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="h-px flex-1 bg-[var(--line)]">
                          <div
                            className="h-px bg-[var(--accent)] transition-[width] duration-700 ease-out"
                            style={{ width: `${skill.level}%`, transitionDelay: `${i * 70}ms` }}
                            role="progressbar"
                            aria-valuenow={skill.level}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={skill.name}
                          />
                        </div>
                        <span className="mono hidden text-[8.5px] uppercase tracking-[0.06em] text-[var(--muted)] sm:block">
                          {skill.note}
                        </span>
                      </div>
                      <p className="mt-1 text-[10px] text-[var(--muted)] sm:hidden">{skill.note}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-[1.1fr_0.9fr]">
                  <div className="border-l-2 border-[var(--accent)] pl-3.5">
                    <span className="mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">proof, not promises</span>
                    <p className="mt-1.5 text-[12px] leading-[1.7] text-[var(--ink-soft)]">{active.proof}</p>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-1 -top-3 serif text-[34px] leading-none text-[var(--line-strong)]">“</span>
                    <p className="serif text-[18px] leading-[1.2] text-[var(--ink)]">{active.quote.text}</p>
                    <p className="mono mt-2 text-[8px] uppercase tracking-[0.1em] text-[var(--muted)]">— {active.quote.source}</p>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-2.5 border-t border-dashed border-[var(--line-strong)] pt-3">
                  <Icon name="lock" size={12} className="mt-0.5 shrink-0 text-[var(--muted)]" />
                  <p className="text-[10.5px] leading-relaxed text-[var(--muted)]">
                    <span className="mono mr-1.5 text-[8px] uppercase tracking-[0.1em]">honest weak spot —</span>
                    {active.kryptonite}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  const [showNotes, setShowNotes] = useState(false);

  return (
    <section id="journey" className="section">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <Reveal>
          <SectionHead
            kicker="03 — the annotated path"
            title={
              <>
                The résumé is the outline. Here’s <span className="accent-italic">the story around it.</span>
              </>
            }
            description="Work and school, in the order they happened. The useful part isn’t the titles — it’s what each one quietly rearranged."
            right={
              <div className="flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--surface)] py-2 pl-4 pr-2">
                <div className="text-left">
                  <span className="block text-[11.5px] font-medium leading-tight text-[var(--ink)]">Human footnotes</span>
                  <span className="mono block text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                    {showNotes ? "the real version" : "off the record"}
                  </span>
                </div>
                <Toggle pressed={showNotes} onChange={() => setShowNotes((v) => !v)} label="Show human footnotes" />
              </div>
            }
          />
        </Reveal>

        <div className="mt-10">
          {journey.map((entry, i) => (
            <Reveal key={`${entry.year}-${entry.role}`} delay={Math.min(i * 50, 150)}>
              <article className="group grid gap-3 border-t border-[var(--line)] py-6 md:grid-cols-[168px_1fr] md:gap-8 md:py-7 lg:grid-cols-[210px_1fr]">
                <div className="flex items-center gap-3 md:block">
                  <span className="mono text-[11px] tabular text-[var(--ink)]">{entry.year}</span>
                  <span className="chip mt-0 h-6 px-2 text-[9.5px] md:mt-2 md:flex md:w-fit">{entry.type}</span>
                  <span className="mono ml-auto text-[9px] text-[var(--muted)] md:hidden">0{i + 1}</span>
                </div>

                <div className="relative pl-5 md:pl-7">
                  <span className="absolute left-0 top-[7px] h-2 w-2 rounded-full border border-[var(--line-strong)] bg-[var(--paper)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]" />
                  <span className="absolute bottom-2 left-[3.5px] top-5 w-px bg-[var(--line)]" aria-hidden="true" />

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="serif text-[clamp(1.35rem,2.2vw,1.75rem)] leading-tight text-[var(--ink)]">
                      {entry.role}
                    </h3>
                    <span className="text-[12.5px] text-[var(--muted)]">
                      at <span className="text-[var(--ink-soft)]">{entry.org}</span> · {entry.place}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-[13px] leading-[1.7] text-[var(--ink-soft)]">{entry.summary}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="chip h-6 border-0 bg-[var(--paper-2)] px-2.5 text-[10px] text-[var(--muted)]">
                      <Icon name="spark" size={11} className="text-[var(--accent)]" />
                      {entry.highlight}
                    </span>
                  </div>

                  <div className="accordion-body" data-open={showNotes}>
                    <div>
                      <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--butter)] px-3.5 py-3 text-[var(--butter-ink)]">
                        <Icon name="quote" size={15} className="mt-0.5 shrink-0 opacity-60" />
                        <div>
                          <span className="mono text-[8px] uppercase tracking-[0.14em] opacity-60">
                            human footnote
                          </span>
                          <p className="mt-0.5 text-[11.5px] leading-relaxed">{entry.footnote}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-4 grid overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--moss)] text-[var(--moss-ink)] md:grid-cols-[0.9fr_1.1fr]">
            <div className="border-b border-[var(--moss-ink)]/15 p-6 sm:p-8 md:border-b-0 md:border-r">
              <span className="mono text-[9px] uppercase tracking-[0.16em] opacity-65">The real curriculum</span>
              <h3 className="serif mt-3 text-[30px] leading-[1.08]">Things the syllabus didn’t teach me.</h3>
              <p className="mt-3 max-w-xs text-[12px] leading-relaxed opacity-75">
                None of these had a module code. All of them are currently in use.
              </p>
            </div>
            <div className="p-6 sm:p-8">
              <ul className="space-y-0">
                {realCurriculum.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-[var(--moss-ink)]/15 py-2.5 text-[12.5px] last:border-0"
                  >
                    <span className="mono text-[9px] opacity-55">{String(i + 1).padStart(2, "0")}</span>
                    {item}
                    <Icon name="check" size={13} className="ml-auto opacity-45" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
