import { motion } from "framer-motion";
import { HERO, PERSON, TICKER, LENSES, type LensId } from "../data";
import { IMG } from "../images";
import { Fade, Margin, Stamp } from "./ui";

export function Ticker() {
  const line = TICKER.join("   ·   ");
  return (
    <div className="relative overflow-hidden border-b border-ink/20 bg-sheet/50 py-2">
      <div className="drift flex w-max whitespace-nowrap">
        <span className="label text-taupe pr-10">{line}   ·   </span>
        <span className="label text-taupe pr-10" aria-hidden>
          {line}   ·   
        </span>
      </div>
    </div>
  );
}

export function LensBar({
  lens,
  setLens,
}: {
  lens: LensId;
  setLens: (l: LensId) => void;
}) {
  return (
    <div className="sticky top-0 z-50 border-b border-ink/25 bg-paper/95 backdrop-blur-[6px]">
      <div className="mx-auto flex max-w-[92rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 lg:px-10">
        <div className="flex items-baseline gap-3">
          <span className="label text-oxide">Index of a person</span>
          <span className="label hidden text-taupe sm:inline">{PERSON.since}</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="label hidden text-taupe md:inline">Read through</span>
          <div
            role="radiogroup"
            aria-label="Narrative lens"
            className="flex items-stretch border border-ink/30"
          >
            {LENSES.map((l) => {
              const on = l.id === lens;
              return (
                <button
                  key={l.id}
                  role="radio"
                  aria-checked={on}
                  onClick={() => setLens(l.id)}
                  className={`label relative cursor-pointer border-r border-ink/20 px-3 py-2 transition-colors last:border-r-0 sm:px-4 ${
                    on ? "text-paper" : "text-ink2 hover:bg-ink/10"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="lens-plate"
                      className="absolute inset-0 bg-oxide"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{l.tab}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="border-t border-ink/15 bg-sheet/50">
        <div className="mx-auto max-w-[92rem] px-5 lg:px-10">
          <Fade k={lens} duration={0.28}>
            <p className="hand py-1.5 text-[0.86rem] text-taupe">
              {LENSES.find((l) => l.id === lens)?.sub} — every entry below is
              rewritten in this voice.
            </p>
          </Fade>
        </div>
      </div>
    </div>
  );
}

export function Hero({ lens }: { lens: LensId }) {
  const v = HERO[lens];
  const first = PERSON.name.split(" ")[0];
  const last = PERSON.name.split(" ")[1];
  return (
    <section id="s00" className="scroll-mt-32 pt-10 sm:pt-16">
      <div className="grid items-end gap-x-12 gap-y-10 lg:grid-cols-[1.12fr_0.88fr]">
        <div>
          <Fade k={lens}>
            <div className="label text-oxide">{v.kicker}</div>
          </Fade>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
            className="display mt-5 text-[clamp(2.9rem,9.5vw,8.5rem)] leading-[0.84] font-black tracking-[-0.035em] text-ink"
          >
            {first}
            <br />
            <span className="text-oxide">{last}</span>
          </motion.h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-ink/20 py-3">
            <span className="label text-ink2">{PERSON.role}</span>
            <span className="label text-taupe">{PERSON.base}</span>
            <span className="label text-taupe">{PERSON.since}</span>
          </div>

          <Fade k={lens} duration={0.4}>
            <h2 className="hand mt-7 max-w-[24ch] text-[clamp(1.35rem,3.2vw,2.15rem)] leading-[1.18] font-semibold text-ink">
              {v.title}
            </h2>
          </Fade>

          <Fade k={lens} duration={0.42}>
            <p className="mt-5 max-w-[56ch] text-[1.05rem] leading-[1.62] text-ink2 sm:text-[1.16rem]">
              {v.lede}
            </p>
          </Fade>

          <Fade k={lens}>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Stamp className="text-[0.72rem]">{v.verdict}</Stamp>
              <a
                href="#s05"
                className="label group inline-flex items-center gap-2 text-archive underline decoration-archive/40 decoration-1 underline-offset-[6px] transition-colors hover:decoration-archive"
              >
                Jump to the advice file
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </Fade>
        </div>

        <div className="relative">
          <motion.figure
            initial={{ opacity: 0, y: 26, rotate: 1.1 }}
            animate={{ opacity: 1, y: 0, rotate: 0.7 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
            className="relative"
          >
            <div className="relative overflow-hidden border border-ink/25 bg-sheet">
              <img
                src={IMG.desk}
                alt="Overhead view of a desk: index cards, film negatives, a game cartridge and ticket stubs"
                className="plate h-[clamp(18rem,42vw,31rem)] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-oxide/15 mix-blend-multiply" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
            </div>
            <figcaption className="label mt-3 flex items-start justify-between gap-4 text-taupe">
              <span>Plate I — the desk, as of last Sunday</span>
              <span className="figure">fig. 00</span>
            </figcaption>
          </motion.figure>

          <Fade k={lens} duration={0.5}>
            <div className="mt-6">
              <Margin title="In the margin">{v.note}</Margin>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}
