import { useEffect, useState } from "react";
import {
  describedAs,
  humanStats,
  lenses,
  marqueeWords,
  profile,
  quickRead,
  rightNow,
  type LensId,
} from "../data/profile";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { OrbitStamp, Scribble, Tilt, useParallax } from "./Motion";
import { CopyButton, Reveal, SectionHead, toneClass } from "./ui";

function useIndiaTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

function DescribedCard() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIndex((v) => (v + 1) % describedAs.length), 5200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={cn("relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--line)] p-6", toneClass("peach"))}>
      <div className="flex items-center justify-between">
        <span className="mono text-[9px] uppercase tracking-[0.16em] opacity-70">Described by others</span>
        <Icon name="quote" size={18} className="opacity-60" />
      </div>
      <div className="mt-5 flex-1">
        <p key={index} className="serif animate-[fade-in_.45s_ease_both] text-[23px] leading-[1.2]">
          “{describedAs[index]}”
        </p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1.5" role="tablist" aria-label="Other descriptions">
          {describedAs.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Description ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === i ? "w-5 bg-[var(--accent)]" : "w-1.5 bg-[var(--line-strong)] hover:bg-[var(--muted)]",
              )}
            />
          ))}
        </div>
        <span className="mono text-[9px] uppercase tracking-[0.12em] opacity-60">
          {String(index + 1).padStart(2, "0")} / {String(describedAs.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

export function Hero({
  lensId,
  onLensChange,
  onSurprise,
}: {
  lensId: LensId;
  onLensChange: (id: LensId) => void;
  onSurprise: () => void;
}) {
  const lens = lenses.find((l) => l.id === lensId) ?? lenses[0];
  const time = useIndiaTime();
  const drift = useParallax(0.05);

  return (
    <section id="top" className="hero-wash relative overflow-hidden pt-[100px]">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] py-4">
          <span className="mono flex items-center gap-2 text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
            <span className="live-dot" />
            A living profile · draft {profile.version}
          </span>
          <span className="mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
            {profile.location} · {time} IST
          </span>
        </div>

        <div className="grid gap-12 pb-14 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-10 lg:pb-16 lg:pt-14">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="chip bg-[var(--moss)] text-[var(--moss-ink)]">
                <span className="live-dot" />
                Open to good conversations
              </span>
              <span className="chip border-[var(--line-strong)]">{profile.role}</span>
            </div>

            <h1 className="serif text-balance text-[clamp(2.85rem,5.5vw,4.75rem)] leading-[0.93] text-[var(--ink)]">
              <span className="rise block" style={{ animationDelay: "60ms" }}>Not just a résumé.</span>
              <span className="rise relative mt-1 inline-block" style={{ animationDelay: "180ms" }}>
                <span className="accent-italic">A person,</span>
                <Scribble length={520} />
              </span>
              <span className="rise inline-block" style={{ animationDelay: "300ms" }}> in full colour.</span>
            </h1>

            <div key={lens.id} className="lens-swap">
              <p className="mt-6 max-w-[570px] text-[15px] leading-[1.7] text-[var(--ink-soft)]">{lens.intro}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {lens.focus.map((f) => (
                  <span key={f} className="chip bg-transparent text-[var(--muted)]">
                    <span className="text-[var(--accent)]">+</span> {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a href="#story" className="btn btn-primary">
                Explore the facets
                <Icon name="arrow-down" size={15} />
              </a>
              <button type="button" onClick={onSurprise} className="btn btn-ghost">
                <Icon name="dice" size={15} />
                Roll the dice
              </button>
              <CopyButton
                text={`${profile.name} — ${profile.role}. ${lens.intro}`}
                label="Copy intro"
                copiedLabel="Intro copied"
                variant="chip"
                className="ml-0.5"
              />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[430px] lg:mt-2">
            <div
              className="pointer-events-none absolute -left-24 top-10 hidden h-56 w-56 rounded-full border border-[var(--line-strong)]/60 lg:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-16 top-24 hidden h-32 w-32 rounded-full bg-[var(--moss)]/60 blur-[1px] lg:block"
              aria-hidden="true"
            />

            <div style={{ transform: `translateY(${-drift}px)` }}>
              <Tilt max={8} className="relative mt-8">
                <div className="absolute -right-2 top-8 hidden h-[84%] w-[88%] rotate-[5deg] rounded-[26px] border border-[var(--line-strong)] bg-[var(--moss)] sm:block" />
                <div className="relative rotate-[-1.4deg] rounded-[24px] border border-[var(--line-strong)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow)]">
                  <span className="tape -top-4 left-1/2 -translate-x-1/2 rotate-[-3deg]" aria-hidden="true" />
                  <div className="relative overflow-hidden rounded-[17px] bg-[var(--paper-2)]">
                    <img
                      src={profile.portrait}
                      alt={`${profile.name}, portrait`}
                      className="aspect-[4/5] w-full object-cover"
                      style={{ filter: "saturate(0.82) contrast(1.03)" }}
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#17140e]/80 via-[#17140e]/5 to-transparent" />
                    <div className="absolute left-3 top-3">
                      <span className="stamp bg-[var(--paper)]/90 text-[var(--ink)] backdrop-blur">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
                        Portrait · {profile.version}
                      </span>
                    </div>
                    <div className="absolute right-3 top-3">
                      <span className="stamp-round border-white/30 text-white/80">not my linkedin face</span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent" />
                  </div>
                  <div className="flex items-end justify-between gap-3 px-2 pb-1 pt-3">
                    <div>
                      <p className="serif text-[25px] leading-none text-[var(--ink)]">{profile.name}</p>
                      <p className="mono mt-1.5 text-[8px] uppercase leading-relaxed tracking-[0.13em] text-[var(--muted)]">
                        engineer · designer · chronic collector of good sentences
                      </p>
                    </div>
                    <span className="mono shrink-0 pb-0.5 text-[8px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      fig. 01
                    </span>
                  </div>
                </div>
              </Tilt>
            </div>

            <div className="absolute -left-3 top-[62%] z-10 max-w-[186px] rotate-[-4deg] rounded-[3px] bg-[var(--butter)] px-3 py-2.5 shadow-[0_14px_30px_-18px_rgba(0,0,0,0.55)] sm:-left-8">
              <span className="tape -top-2 left-4 !h-4 !w-12 rotate-[-6deg]" aria-hidden="true" />
              <span className="mono text-[8px] uppercase tracking-[0.14em] text-[var(--butter-ink)]/70">
                currently
              </span>
              <p className="hand mt-0.5 text-[16px] leading-tight text-[var(--butter-ink)]">
                building small tools, asking better questions, making chai.
              </p>
            </div>

            <div className="absolute -right-16 bottom-14 hidden text-[var(--muted)] sm:block">
              <OrbitStamp size={112} />
            </div>

            <div className="absolute right-0 -top-4 hidden rotate-[7deg] text-[var(--accent)] sm:-right-8 sm:-top-6 sm:block">
              <p className="hand text-[21px] leading-[0.95]">
                hi, that’s me.
                <br />
                the non-CV bits →
              </p>
              <svg width="58" height="34" viewBox="0 0 58 34" fill="none" className="ml-10 mt-1" aria-hidden="true">
                <path d="M2 3c14 2 27 8 34 19m0 0-2-11m2 11 9-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        <div className="mb-14 border-t border-[var(--line)] pt-6">
          <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-10">
            <div className="flex items-start gap-3">
              <span className="mono mt-1 text-[9px] text-[var(--accent)]">↳</span>
              <div>
                <span className="eyebrow">Choose a lens</span>
                <p className="serif mt-2 text-[24px] leading-[1.05] text-[var(--ink)]">
                  Who’s <span className="accent-italic">reading?</span>
                </p>
                <p className="mt-2 max-w-[210px] text-[11.5px] leading-relaxed text-[var(--muted)]">
                  The page tilts for each of you. Pick a perspective and it rearranges itself.
                </p>
                <p key={`${lens.id}-note`} className="hand lens-swap mt-4 max-w-[230px] text-[19px] leading-[1.05] text-[var(--accent)]">
                  {lens.note}
                </p>
              </div>
            </div>

            <div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 sm:grid-cols-4">
                {lenses.map((l, i) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onLensChange(l.id)}
                    aria-pressed={lensId === l.id}
                    className={cn(
                      "group relative flex flex-col items-start gap-1 border-t-2 px-1 pb-3 pt-2.5 text-left transition-all duration-300",
                      lensId === l.id
                        ? "border-[var(--accent)] text-[var(--ink)]"
                        : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]",
                    )}
                  >
                    <span className="flex w-full items-center justify-between">
                      <span className="mono text-[8px] uppercase tracking-[0.12em] opacity-60">0{i + 1}</span>
                      <Icon
                        name={l.icon}
                        size={16}
                        className={lensId === l.id ? "text-[var(--accent)]" : "opacity-45 group-hover:opacity-90"}
                      />
                    </span>
                    <span className="mt-1 text-[13px] font-medium leading-tight">{l.label}</span>
                    <span className="mono text-[7.5px] uppercase leading-relaxed tracking-[0.08em] opacity-60">
                      {l.hint}
                    </span>
                    <span
                      className={cn(
                        "mt-2 h-[2px] w-full origin-left bg-[var(--accent)] transition-transform duration-500",
                        lensId === l.id ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </button>
                ))}
              </div>

              <div key={`${lens.id}-facts`} className="lens-swap mt-3 grid gap-x-6 gap-y-3 border-t border-[var(--line)] pt-3 sm:grid-cols-3">
                {lens.facts.map((fact) => (
                  <div key={fact.label}>
                    <span className="mono block text-[7.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {fact.label}
                    </span>
                    <span className="mt-1 block text-[11.5px] leading-snug text-[var(--ink-soft)]">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-[var(--line)] bg-[var(--paper-2)] py-3.5">
        <div className="marquee" aria-label={`Described as: ${marqueeWords.join(", ")}`}>
          {[0, 1].map((copy) => (
            <div className="marquee-track" aria-hidden="true" key={copy}>
              {marqueeWords.map((word, i) => (
                <span key={`${word}-${i}`} className="flex items-center gap-6">
                  <span className={cn("serif text-[19px] italic", i % 3 === 1 ? "text-[var(--accent)]" : "text-[var(--ink-soft)]")}>
                    {word}
                  </span>
                  <span className="text-[var(--line-strong)]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Story({ lensId }: { lensId: LensId }) {
  const lens = lenses.find((l) => l.id === lensId) ?? lenses[0];

  return (
    <section id="story" className="section overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="relative">
          <span className="big-index absolute -right-2 -top-6 hidden md:block" aria-hidden="true">01</span>
          <Reveal>
            <SectionHead
              kicker="the human, briefly"
              title={
                <>
                  The short version, then the parts that <span className="accent-italic">don’t fit</span> on LinkedIn.
                </>
              }
              description="A portfolio usually asks: what can this person do for me? A fair question. This page also asks: who is this person, and what would it be like to know them?"
              right={
                <CopyButton
                  text={`${quickRead.body[0]} ${quickRead.body[1]}`}
                  label="Copy the short version"
                  variant="chip"
                />
              }
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="chip border-0 bg-[var(--moss)] pl-2.5 pr-3 text-[var(--moss-ink)]">
                <span className="live-dot" /> open to good conversations
              </span>
              <span className="mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">
                your lens — {lens.label}
              </span>
            </div>

            <h3 className="serif mt-5 text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.05] text-[var(--ink)]">
              {lens.id === "recruiter" && (
                <>Good at the work. Also good at being a <span className="accent-italic">person to work with.</span></>
              )}
              {lens.id === "friend" && (
                <>A slow conversationalist in a city that <span className="accent-italic">rewards fast ones.</span></>
              )}
              {lens.id === "nerd" && (
                <>Mostly here for the art that makes you <span className="accent-italic">stare at a wall</span> afterwards.</>
              )}
              {lens.id === "curious" && (
                <>A collection of questions wearing a <span className="accent-italic">person</span> as a disguise.</>
              )}
            </h3>

            <div className="mt-6 max-w-[600px] space-y-4 text-[14.5px] leading-[1.8] text-[var(--ink-soft)]">
              {quickRead.body.map((paragraph, i) => (
                <p key={paragraph.slice(0, 20)} className={i === 0 ? "border-l-2 border-[var(--accent)] pl-4 text-[15px] leading-[1.8] text-[var(--ink)]" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--line)] pt-4">
              {quickRead.askMeAbout.slice(0, 5).map((topic) => (
                <span key={topic} className="group flex items-center gap-1.5 text-[11.5px] text-[var(--ink-soft)]">
                  <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                  {topic}
                </span>
              ))}
              <a href="#notes" className="mono flex items-center gap-1 text-[9px] uppercase tracking-[0.08em] text-[var(--accent)]">
                more conversation starters <Icon name="arrow-right" size={11} />
              </a>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[var(--line)] pt-7 sm:grid-cols-4">
              {humanStats.map((stat, i) => (
                <div key={stat.label} className="rise" style={{ animationDelay: `${i * 70}ms` }}>
                  <span className="serif block text-[44px] leading-none text-[var(--ink)] tabular">{stat.value}</span>
                  <p className="mt-2 text-[11px] font-medium leading-tight text-[var(--ink-soft)]">{stat.label}</p>
                  <p className="mt-0.5 text-[9.5px] leading-snug text-[var(--muted)]">{stat.note}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="relative flex flex-col gap-6">
            <Reveal delay={80}>
              <div className="handlines relative rounded-[3px] bg-[var(--surface)] px-5 pb-5 pt-4 shadow-[0_18px_40px_-34px_rgba(40,32,12,.8)] rotate-[-0.8deg]">
                <span className="tape -top-2.5 right-10 rotate-[5deg]" aria-hidden="true" />
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Right now</span>
                  <span className="mono flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                    <span className="live-dot" /> live-ish
                  </span>
                </div>
                <div className="mt-2 space-y-0">
                  {rightNow.map((item, i) => (
                    <div key={item.label} className="group py-[9px]">
                      <span className="mono flex items-center gap-2 text-[8px] uppercase tracking-[0.13em] text-[var(--muted)]">
                        <span className="text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
                        {item.label}
                      </span>
                      <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--ink-soft)] transition-transform duration-300 group-hover:translate-x-1">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex items-end justify-between">
                  <span className="hand text-[17px] text-[var(--accent)]">…subject to change, happily.</span>
                  <span className="mono text-[8px] text-[var(--muted)]">updated weekly</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="relative pl-5">
                <span className="absolute left-0 top-1 font-serif text-[52px] leading-none text-[var(--line-strong)]">“</span>
                <DescribedCard />
              </div>
            </Reveal>

            <Reveal delay={190}>
              <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                <p className="hand max-w-[220px] text-[19px] leading-[1.05] text-[var(--muted)]">
                  pick any of these, I’ll talk for too long.
                </p>
                <a href="#notes" className="btn btn-ghost h-8 px-3 text-[11px]" aria-label="Jump to notes">
                  the notes <Icon name="arrow-down" size={12} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export { DescribedCard };
