import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TRAVELLER,
  COUNSELLOR,
  STOPS,
  ADVICE,
  PERSON,
  type LensId,
} from "../data";
import { IMG } from "../images";
import { Fade, Margin, Reveal, SectionHead, Stamp } from "./ui";

/* ---------------- 04 · THE TRAVELLER ---------------- */

function RouteMap({
  active,
  setActive,
}: {
  active: number;
  setActive: (i: number) => void;
}) {
  const path = STOPS.reduce((acc, s, i) => {
    if (i === 0) return `M ${s.x} ${s.y}`;
    const p = STOPS[i - 1];
    const cx = (p.x + s.x) / 2 + (i % 2 === 0 ? 5 : -5);
    const cy = (p.y + s.y) / 2 - 5;
    return `${acc} Q ${cx} ${cy} ${s.x} ${s.y}`;
  }, "");

  return (
    <svg
      viewBox="0 0 100 92"
      className="h-auto w-full"
      role="img"
      aria-label="Route map of places visited"
    >
      <defs>
        <pattern id="grat" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#171310" strokeOpacity="0.09" strokeWidth="0.25" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="100" height="92" fill="url(#grat)" />
      <rect x="0" y="0" width="100" height="92" fill="none" stroke="#171310" strokeOpacity="0.35" strokeWidth="0.5" />

      {/* faint landmass suggestion */}
      <path
        d="M 12 34 C 20 18, 46 12, 58 22 C 70 31, 88 30, 92 44 C 96 58, 78 72, 58 74 C 38 76, 18 70, 12 56 C 8 46, 8 42, 12 34 Z"
        fill="#e4daca"
        stroke="#171310"
        strokeOpacity="0.22"
        strokeWidth="0.4"
      />

      <motion.path
        d={path}
        fill="none"
        stroke="#b23a26"
        strokeWidth="0.9"
        strokeDasharray="2.2 1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.1, ease: "easeInOut" }}
      />

      {STOPS.map((s, i) => {
        const on = i === active;
        return (
          <g
            key={s.place}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            className="cursor-pointer"
          >
            <circle cx={s.x} cy={s.y} r={on ? 2.6 : 1.5} fill="#b23a26" />
            {on && (
              <circle
                cx={s.x}
                cy={s.y}
                r="5.2"
                fill="none"
                stroke="#b23a26"
                strokeWidth="0.5"
                strokeDasharray="1 1"
              />
            )}
            <text
              x={s.x + 3.6}
              y={s.y + 1.2}
              fontSize="3.3"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.12"
              fill={on ? "#b23a26" : "#8c8071"}
            >
              {s.place.toUpperCase()} · {s.year}
            </text>
          </g>
        );
      })}

      {/* compass + scale */}
      <g stroke="#171310" strokeOpacity="0.5" fill="none" strokeWidth="0.4">
        <path d="M 92 8 L 92 16 M 90 10.5 L 92 8 L 94 10.5" />
        <path d="M 6 86 L 18 86 M 6 84.5 L 6 87.5 M 18 84.5 L 18 87.5" />
      </g>
      <text x="92" y="19" fontSize="2.8" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fill="#8c8071">N</text>
      <text x="6" y="82" fontSize="2.6" fontFamily="IBM Plex Mono, monospace" fill="#8c8071">500 KM</text>
    </svg>
  );
}

export function Travel({ lens }: { lens: LensId }) {
  const v = TRAVELLER[lens];
  const [active, setActive] = useState(0);
  const stop = STOPS[active];

  return (
    <section id="s04" className="scroll-mt-32">
      <SectionHead index="04" voice={v} lens={lens} />

      <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Reveal>
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="label text-ink">Map 4.1 — routes taken</h3>
              <span className="label text-taupe">hover a marker</span>
            </div>
            <div className="mt-4 border border-ink/25 bg-paper p-3 sm:p-5">
              <RouteMap active={active} setActive={setActive} />
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {STOPS.map((s, i) => (
                <button
                  key={s.place}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`label cursor-pointer border-b px-1 pb-0.5 transition-colors ${
                    i === active
                      ? "border-oxide text-oxide"
                      : "border-transparent text-taupe hover:text-ink"
                  }`}
                >
                  {s.place}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={stop.place}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="flex-1"
              >
                <div className="label text-taupe">Field note</div>
                <h4 className="display mt-3 text-[clamp(1.9rem,4.4vw,2.9rem)] leading-[1.02] font-semibold text-ink">
                  {stop.place}
                </h4>
                <div className="label mt-2 text-archive">
                  {stop.region} · {stop.year}
                </div>
                <p className="hand mt-5 text-[1.12rem] leading-[1.55] text-ink2">
                  {stop.note}
                </p>
              </motion.div>
            </AnimatePresence>
            <Fade k={lens}>
              <div className="mt-8">
                <Margin title="Marginalia">{v.note}</Margin>
              </div>
            </Fade>
          </div>
        </Reveal>
      </div>

      {/* plates, deliberately asymmetric */}
      <div className="mt-16 grid gap-8 sm:grid-cols-12">
        <Reveal className="sm:col-span-7">
          <figure>
            <div className="relative overflow-hidden border border-ink/25">
              <img
                src={IMG.travelHills}
                alt="Layered hills seen through a moving train window"
                className="plate h-[clamp(15rem,32vw,24rem)] w-full object-cover"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-archive/18 mix-blend-multiply" />
            </div>
            <figcaption className="label mt-3 text-taupe">
              Plate III — somewhere between two decisions, 07:40
            </figcaption>
          </figure>
        </Reveal>
        <Reveal className="sm:col-span-5 sm:mt-16" delay={0.08}>
          <figure>
            <div className="relative overflow-hidden border border-ink/25">
              <img
                src={IMG.streetDusk}
                alt="A narrow street at dusk after rain"
                className="plate h-[clamp(15rem,32vw,24rem)] w-full object-cover"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-oxide/15 mix-blend-multiply" />
            </div>
            <figcaption className="label mt-3 text-taupe">
              Plate IV — the long way back to the guesthouse
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 05 · THE COUNSELLOR ---------------- */

const TAGS = ["All", "Craft", "Nerve", "Living", "People", "Travel"] as const;

export function Counsel({ lens }: { lens: LensId }) {
  const v = COUNSELLOR[lens];
  const [tag, setTag] = useState<(typeof TAGS)[number]>("All");
  const shown = ADVICE.filter((a) => tag === "All" || a.tag === tag);

  return (
    <section id="s05" className="scroll-mt-32">
      <SectionHead index="05" voice={v} lens={lens} />

      <Reveal>
        <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-2">
          <span className="label mr-2 text-taupe">File under</span>
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`label cursor-pointer border px-3 py-1.5 transition-colors ${
                tag === t
                  ? "border-oxide bg-oxide text-paper"
                  : "border-ink/25 text-ink2 hover:bg-ink/10"
              }`}
            >
              {t}
            </button>
          ))}
          <span className="figure ml-auto text-[0.78rem] text-taupe">
            {String(shown.length).padStart(2, "0")} / {ADVICE.length} cards
          </span>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((a) => (
            <motion.article
              key={a.id}
              layout
              initial={{ opacity: 0, y: 14, rotate: -0.8 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.34, ease: [0.22, 0.61, 0.36, 1] }}
              className="group flex flex-col border border-ink/25 bg-sheet/50 p-6 transition-shadow duration-300 hover:shadow-[7px_9px_0_rgba(23,19,16,0.13)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="figure text-[0.72rem] text-taupe">{a.id}</span>
                <span className="label text-oxide">{a.tag}</span>
              </div>
              <h4 className="display mt-5 text-[1.35rem] leading-[1.15] font-semibold text-ink">
                {a.title}
              </h4>
              <p className="mt-3 flex-1 text-[0.98rem] leading-[1.6] text-ink2">
                {a.body}
              </p>
              <div className="mt-6 border-t border-dotted border-ink/30 pt-3">
                <span className="label text-taupe">{a.cost}</span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {shown.length === 0 && (
        <div className="mt-8 border border-dashed border-ink/30 p-10 text-center">
          <p className="hand text-[1.15rem] text-taupe">
            Nothing filed under this heading yet. Some lessons are still being
            learned the expensive way.
          </p>
        </div>
      )}

      <Fade k={lens}>
        <div className="mt-12 max-w-[46rem]">
          <Margin title="Closing the file">{v.note}</Margin>
        </div>
      </Fade>
    </section>
  );
}

/* ---------------- COLOPHON ---------------- */

export function Colophon({ lens }: { lens: LensId }) {
  return (
    <footer id="s06" className="scroll-mt-32 pt-20">
      <div className="rule-heavy" />
      <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <h2 className="display text-[clamp(2.2rem,6vw,4.2rem)] leading-[0.95] font-black tracking-[-0.03em] text-ink">
            End of
            <br />
            <span className="text-oxide">volume one.</span>
          </h2>
          <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-[1.62] text-ink2">
            The document is closed but the person is not. If something in here
            was useful, funny, or wrong — I would genuinely like to hear which.
          </p>

          <div className="mt-8 grid max-w-[32rem] grid-cols-1 gap-y-3 sm:grid-cols-2">
            {[
              ["Email", "jainanshul222004@gmail.com", "mailto:jainanshul222004@gmail.com"],
              ["Code", "github.com/Anshuljain22", "https://github.com/Anshuljain22"],
              ["LinkedIn", "linkedin.com/in/anshul-jain", "https://www.linkedin.com/in/anshul-jain-7b780a270/"],
              ["Phone", "+91-8770118797", "tel:+918770118797"],
            ].map(([k, val, href]) => (
              <a
                key={k}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-baseline gap-3 border-b border-ink/15 py-1.5 transition-colors hover:border-oxide"
              >
                <span className="label w-16 shrink-0 text-taupe">{k}</span>
                <span className="text-[0.98rem] text-archive decoration-archive/40 underline-offset-4 group-hover:underline">
                  {val}
                </span>
              </a>
            ))}
          </div>

          <div className="mt-8">
            <Stamp>{PERSON.base} · {PERSON.since}</Stamp>
          </div>
        </div>

        <Reveal>
          <figure>
            <div className="relative overflow-hidden border border-ink/25">
              <img
                src={IMG.windowDesk}
                alt="A person seen from behind, sitting at a desk in front of a window"
                className="plate h-[clamp(18rem,36vw,27rem)] w-full object-cover object-center"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-ink/12 mix-blend-multiply" />
            </div>
            <figcaption className="label mt-3 text-taupe">
              Plate V — the author, not posing
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-x-12 gap-y-8 border-t border-ink/20 pt-8 md:grid-cols-3">
        <div>
          <div className="label text-oxide">Colophon</div>
          <p className="mt-3 text-[0.92rem] leading-[1.6] text-ink2">
            Set in Fraunces and Archivo, with IBM Plex Mono for the catalogue
            furniture. Printed on nothing at all — this is a web page pretending
            to be uncoated stock.
          </p>
        </div>
        <div>
          <div className="label text-oxide">Method</div>
          <p className="mt-3 text-[0.92rem] leading-[1.6] text-ink2">
            Five specimens, three lenses, one person. Everything here is written
            to be argued with; the ratings are personal and non-negotiable.
          </p>
        </div>
        <div>
          <div className="label text-oxide">Revision</div>
          <p className="mt-3 text-[0.92rem] leading-[1.6] text-ink2">
            Vol. 01 — revised February 2026. Next revision scheduled for
            whenever something important changes, which is roughly never on
            schedule.
          </p>
          <a
            href="#s00"
            className="label mt-5 inline-flex items-center gap-2 text-archive underline decoration-archive/40 underline-offset-[6px] hover:decoration-archive"
          >
            ↑ back to the title page
          </a>
        </div>
      </div>

      <div className="mt-12 pb-10">
        <div className="label text-taupe">
          Current lens: {lens} · change it at the top of the page and read the
          whole thing again
        </div>
      </div>
    </footer>
  );
}
