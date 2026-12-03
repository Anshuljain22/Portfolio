import { useState } from "react";
import { futureTrips, roadLessons, travels } from "../data/profile";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { Modal, Reveal, SectionHead, toneClass } from "./ui";

type Travel = (typeof travels)[number];

function TravelModal({ travel, onClose }: { travel: Travel; onClose: () => void }) {
  return (
    <Modal onClose={onClose} labelledBy="travel-title" className="max-w-[760px]">
      <div className="relative">
        <img src={travel.image} alt={travel.alt} className="h-[220px] w-full object-cover sm:h-[280px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur transition-colors hover:bg-black/50"
          aria-label="Close travel story"
        >
          <Icon name="close" size={16} />
        </button>
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <div className="mono flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-white/70">
            <span>{travel.country}</span>
            <span>·</span>
            <span>{travel.year}</span>
            <span>·</span>
            <span>{travel.length}</span>
          </div>
          <h3 id="travel-title" className="serif mt-1.5 text-[38px] leading-none text-white sm:text-[46px]">
            {travel.place}
          </h3>
          <p className="serif mt-1.5 text-[17px] italic text-white/80">{travel.opener}</p>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap gap-1.5">
          {travel.tags.map((tag) => (
            <span key={tag} className="chip bg-[var(--paper-2)]">
              <Icon name="map-pin" size={11} className="text-[var(--accent)]" />
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-4 text-[13.5px] leading-[1.75] text-[var(--ink-soft)]">{travel.story}</p>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          <div className={cn("rounded-xl border border-[var(--line)] p-4", toneClass(travel.tone))}>
            <div className="mono flex items-center gap-1.5 text-[8px] uppercase tracking-[0.14em] opacity-65">
              <Icon name="compass" size={12} /> What it taught me
            </div>
            <p className="serif mt-1.5 text-[19px] leading-[1.15]">{travel.lesson}</p>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--paper-2)] p-4">
            <div className="mono flex items-center gap-1.5 text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <Icon name="arrow-right" size={12} /> Would I go back?
            </div>
            <p className="serif mt-1.5 text-[19px] leading-[1.15] text-[var(--ink)]">{travel.revisit}</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line)] px-4 py-3">
          <span className="flex items-center gap-2 text-[11.5px] text-[var(--muted)]">
            <Icon name="music" size={14} className="text-[var(--accent)]" />
            Trip soundtrack — <span className="text-[var(--ink-soft)]">{travel.soundtrack}</span>
          </span>
          <a href="#wall" onClick={onClose} className="mono flex items-center gap-1.5 text-[9px] uppercase tracking-[0.1em] text-[var(--accent)]">
            Send me a trip <Icon name="arrow-up-right" size={12} />
          </a>
        </div>
      </div>
    </Modal>
  );
}

export function Travels() {
  const [selected, setSelected] = useState<Travel | null>(null);
  const rotations = ["-2.2deg", "1.4deg", "-0.8deg", "2.4deg"];
  const lifts = ["lg:mt-0", "lg:mt-12", "lg:mt-4", "lg:mt-16"];

  return (
    <section id="travels" className="section relative overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="relative mb-2 mt-6 md:mt-10">
          <span className="big-index absolute -left-2 -top-8 hidden md:block" aria-hidden="true">04</span>
          <Reveal>
            <SectionHead
              kicker="the travel log"
              title={
                <>
                  Places I went for the photos, and stayed for <span className="accent-italic">the sentences.</span>
                </>
              }
              description="I keep a notebook on every trip and rarely take the photos I planned. These are the four I still find myself describing to people."
              right={<span className="hand text-[22px] text-[var(--accent)]">tap a photo to open the notebook ↗</span>}
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-5">
          {travels.map((travel, i) => (
            <Reveal key={travel.id} delay={i * 70} className={lifts[i % 4]}>
              <button
                type="button"
                onClick={() => setSelected(travel)}
                className="group relative block w-full text-left"
                aria-label={`Open the ${travel.place} travel story`}
                style={{ transform: `rotate(${rotations[i % 4]})` }}
              >
                <span className="tape -top-2.5 left-1/2 z-10 -translate-x-1/2 rotate-[-3deg]" aria-hidden="true" />
                <div className="cover relative overflow-hidden rounded-[4px] bg-[var(--paper-2)] p-1.5 shadow-[0_22px_34px_-28px_rgba(32,26,10,.8)]">
                  <div className="relative overflow-hidden">
                    <img
                      src={travel.image}
                      alt={travel.alt}
                      loading="lazy"
                      className={cn(
                        "w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]",
                        i % 2 === 0 ? "aspect-[4/5]" : "aspect-[5/6]",
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
                    <span className="mono absolute left-2 top-2 text-[8px] uppercase tracking-[0.14em] text-white/80 [text-shadow:0_1px_4px_rgba(0,0,0,.5)]">
                      {travel.country} · {travel.year}
                    </span>
                    <span className="serif absolute bottom-2 left-2.5 text-[27px] leading-none text-white [text-shadow:0_2px_12px_rgba(0,0,0,.45)]">
                      {travel.place}
                    </span>
                    <span className="mono absolute bottom-2.5 right-2 rounded-full bg-[var(--surface)]/90 px-2 py-1 text-[7.5px] uppercase tracking-[0.1em] text-[var(--ink)]">
                      {travel.length}
                    </span>
                  </div>
                </div>
                <div className="px-1.5 pt-3">
                  <p className="hand text-[19px] leading-[1.02] text-[var(--accent)]">{travel.opener}</p>
                  <div className="mt-2 flex items-center justify-between border-t border-[var(--line)] pt-2">
                    <span className="mono text-[7.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      {travel.tags.slice(0, 2).join(" · ")}
                    </span>
                    <Icon
                      name="arrow-up-right"
                      size={13}
                      className="text-[var(--muted)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                    />
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-10 border-t border-[var(--line)] pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div>
              <div className="flex items-center justify-between">
                <span className="eyebrow">Lessons from the road</span>
                <Icon name="compass" size={15} className="text-[var(--accent)]" />
              </div>
              <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-3">
                {roadLessons.map((lesson, i) => (
                  <div key={lesson.title} className="border-t border-[var(--line)] pt-2.5">
                    <span className="mono text-[9px] text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
                    <h4 className="serif mt-1 text-[19px] leading-[1.1] text-[var(--ink)]">{lesson.title}</h4>
                    <p className="mt-1.5 text-[10.5px] leading-[1.65] text-[var(--muted)]">{lesson.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className={cn("sticky-note relative rotate-[1.2deg] p-5", toneClass("sky"))}>
              <span className="tape -top-2 right-6 rotate-[6deg]" aria-hidden="true" />
              <div className="flex items-start justify-between">
                <div>
                  <span className="mono text-[8.5px] uppercase tracking-[0.16em] opacity-65">Next up</span>
                  <p className="serif mt-1 text-[24px] leading-tight">A wishlist, not a plan.</p>
                </div>
                <Icon name="map-pin" size={17} className="opacity-70" />
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                {futureTrips.map((trip, i) => (
                  <span key={trip} className={cn("flex items-center gap-1.5 text-[11px]", i === 0 && "font-medium")}>
                    <span className="h-1 w-1 rounded-full bg-current opacity-50" />
                    {trip}
                  </span>
                ))}
              </div>
              <p className="hand mt-3 border-t border-current/15 pt-2 text-[17px] leading-none opacity-70">
                I plan loosely. The good part is always unplanned.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {selected && <TravelModal travel={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
