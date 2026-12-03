import { useState } from "react";
import {
  ENGINEER,
  VIEWER,
  PLAYER,
  RADAR,
  STACK,
  PROJECTS,
  WATCHLIST,
  PLAYLOG,
  type LensId,
} from "../data";
import { IMG } from "../images";
import { Fade, Margin, Radar, Reveal, SectionHead, Stamp } from "./ui";

/* ---------------- 01 · THE ENGINEER ---------------- */

export function Engineer({ lens }: { lens: LensId }) {
  const v = ENGINEER[lens];
  return (
    <section id="s01" className="scroll-mt-32">
      <SectionHead index="01" voice={v} lens={lens} />

      <div className="mt-14 grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        {/* dense stack ledger */}
        <Reveal>
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="label text-ink">Table 1.1 — working stack</h3>
              <span className="label text-taupe">comfort, self-scored</span>
            </div>
            <div className="mt-4">
              <div className="rule-heavy" />
              <div className="label grid grid-cols-[1fr_auto] gap-4 border-b border-ink/15 py-2 text-taupe sm:grid-cols-[11rem_1fr_3.5rem_7rem]">
                <span>Domain</span>
                <span className="hidden sm:block">Tools</span>
                <span className="text-right sm:text-left">Yrs</span>
                <span className="hidden sm:block">Comfort</span>
              </div>
              {STACK.map((s) => (
                <div
                  key={s.domain}
                  className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-b border-ink/12 py-3.5 transition-colors hover:bg-sheet/70 sm:grid-cols-[11rem_1fr_3.5rem_7rem]"
                >
                  <span className="font-semibold text-ink">{s.domain}</span>
                  <span className="col-span-2 text-[0.95rem] text-ink2 sm:col-span-1">
                    {s.items}
                  </span>
                  <span className="figure text-right text-taupe sm:text-left">
                    {s.years}
                  </span>
                  <span className="col-span-2 flex items-center gap-2 sm:col-span-1">
                    <span className="relative block h-[3px] flex-1 bg-ink/15">
                      <span
                        className="absolute inset-y-0 left-0 bg-oxide transition-[width] duration-700"
                        style={{ width: `${s.comfort}%` }}
                      />
                    </span>
                    <span className="figure w-7 text-right text-[0.72rem] text-taupe">
                      {s.comfort}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* radar */}
        <Reveal delay={0.08}>
          <div className="flex flex-col items-start">
            <h3 className="label text-ink">Fig. 1.2 — capability profile</h3>
            <div className="mt-6 flex w-full flex-col items-center gap-8 sm:flex-row sm:items-center">
              <Radar data={RADAR} />
              <ul className="w-full max-w-[15rem] space-y-2">
                {RADAR.map((r) => (
                  <li
                    key={r.axis}
                    className="flex items-baseline justify-between gap-3 border-b border-dotted border-ink/25 pb-1.5"
                  >
                    <span className="text-[0.86rem] text-ink2">{r.axis}</span>
                    <span className="figure text-[0.82rem] text-oxide">
                      {r.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <Fade k={lens} className="mt-8 w-full">
              <Margin title="On the numbers">{v.note}</Margin>
            </Fade>
          </div>
        </Reveal>
      </div>

      {/* projects ledger */}
      <Reveal>
        <div className="mt-20">
          <h3 className="label text-ink">Ledger 1.3 — selected work</h3>
          <div className="mt-4 rule-heavy" />
          {PROJECTS.map((p) => (
            <article
              key={p.no}
              className="group grid gap-x-8 gap-y-4 border-b border-ink/15 py-8 transition-colors hover:bg-sheet/60 lg:grid-cols-[4rem_minmax(0,1fr)_13rem]"
            >
              <div
                className="display text-[2.2rem] leading-none font-black text-oxide/25 transition-colors group-hover:text-oxide"
                aria-hidden
              >
                {p.no}
              </div>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <h4 className="display text-[1.75rem] leading-tight font-semibold text-ink">
                    {p.name}
                  </h4>
                  <span className="label text-taupe">{p.year}</span>
                  <span className="label text-archive">{p.role}</span>
                </div>
                <p className="mt-3 max-w-[58ch] text-[1.02rem] leading-[1.6] text-ink2">
                  {p.blurb}
                </p>
                <p className="label mt-4 text-taupe">{p.stack}</p>
              </div>
              <div className="lg:text-right">
                <div className="hand text-[1.25rem] leading-tight text-oxide">
                  {p.metric}
                </div>
                <div className="label mt-2 text-taupe">measured impact</div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- 02 · THE VIEWER ---------------- */

export function Viewer({ lens }: { lens: LensId }) {
  const v = VIEWER[lens];
  return (
    <section id="s02" className="scroll-mt-32">
      <SectionHead index="02" voice={v} lens={lens} />

      <Reveal>
        <div className="mt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="label text-ink">Shelf 2.1 — the permanent rotation</h3>
            <span className="label text-taupe">scroll →</span>
          </div>
          <div className="mt-5">
            <div className="rule-heavy" />
          </div>
        </div>
      </Reveal>

      <div className="scroll-x -mx-5 mt-6 flex gap-5 overflow-x-auto px-5 pb-6 lg:-mx-10 lg:px-10">
        {WATCHLIST.map((m, i) => (
          <Reveal
            key={m.title}
            delay={Math.min(i * 0.05, 0.3)}
            className="w-[17.5rem] shrink-0 sm:w-[19.5rem]"
          >
            <article className="flex h-full flex-col border border-ink/25 bg-sheet/45 p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[6px_8px_0_rgba(23,19,16,0.12)]">
              <div className="flex items-center justify-between">
                <span className="label text-archive">{m.medium}</span>
                <span className="figure text-[0.78rem] text-taupe">{m.year}</span>
              </div>
              <h4 className="display mt-4 text-[1.45rem] leading-[1.12] font-semibold text-ink">
                {m.title}
              </h4>
              <p className="label mt-2 text-taupe">{m.maker}</p>
              <p className="hand mt-4 flex-1 text-[1.02rem] leading-[1.5] text-ink2">
                {m.verdict}
              </p>
              <div className="mt-6 flex items-end justify-between gap-3">
                <div>
                  <div className="label text-taupe">revisits</div>
                  <div className="mt-1 text-[0.86rem] text-ink2">{m.rewatch}</div>
                </div>
                <Stamp className="text-[0.62rem]">{m.stamp}</Stamp>
              </div>
            </article>
          </Reveal>
        ))}
        <div className="w-2 shrink-0" />
      </div>

      {/* full-bleed band */}
      <Reveal>
        <figure className="relative mt-10 overflow-hidden border border-ink/25">
          <img
            src={IMG.crt}
            alt="A small CRT television glowing in a dark room"
            className="plate h-[clamp(16rem,38vw,26rem)] w-full object-cover object-center"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
          <figcaption className="absolute inset-y-0 left-0 flex max-w-[34rem] flex-col justify-center p-6 sm:p-10">
            <p className="hand text-[clamp(1.25rem,3vw,2.05rem)] leading-[1.25] font-semibold text-paper">
              “A film is a machine for deciding what you are allowed to see, and
              when. I steal from that constantly.”
            </p>
            <p className="label mt-5 text-paper/75">
              Plate II — the room where most of the watching happens
            </p>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

/* ---------------- 03 · THE PLAYER ---------------- */

export function Player({ lens }: { lens: LensId }) {
  const v = PLAYER[lens];
  const [sort, setSort] = useState<"hours" | "title">("hours");
  const rows = [...PLAYLOG].sort((a, b) =>
    sort === "hours" ? b.hours - a.hours : a.title.localeCompare(b.title),
  );
  const total = PLAYLOG.reduce((s, r) => s + r.hours, 0);

  return (
    <section id="s03" className="scroll-mt-32">
      <SectionHead index="03" voice={v} lens={lens} />

      <Reveal>
        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="label text-ink">Table 3.1 — play log, to date</h3>
            <div className="flex items-center gap-3">
              <span className="label text-taupe">sort</span>
              {(
                [
                  ["hours", "by hours"],
                  ["title", "a–z"],
                ] as const
              ).map(([id, name]) => (
                <button
                  key={id}
                  onClick={() => setSort(id)}
                  className={`label cursor-pointer border px-2.5 py-1 transition-colors ${
                    sort === id
                      ? "border-oxide bg-oxide text-paper"
                      : "border-ink/25 text-ink2 hover:bg-ink/10"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <div className="rule-heavy" />
            <div className="label grid grid-cols-[2.2rem_minmax(0,1fr)_5.5rem] gap-x-4 border-b border-ink/20 py-2.5 text-taupe md:grid-cols-[2.2rem_minmax(0,1fr)_6.5rem_5.5rem_7.5rem_minmax(0,1.25fr)]">
              <span>#</span>
              <span>Title</span>
              <span className="hidden md:block">Platform</span>
              <span className="text-right">Hours</span>
              <span className="hidden md:block">Status</span>
              <span className="hidden md:block">Note</span>
            </div>

            {rows.map((r, i) => (
              <div
                key={r.title}
                className="group grid grid-cols-[2.2rem_minmax(0,1fr)_5.5rem] items-baseline gap-x-4 gap-y-1 border-b border-ink/12 py-3.5 transition-colors hover:bg-sheet/70 md:grid-cols-[2.2rem_minmax(0,1fr)_6.5rem_5.5rem_7.5rem_minmax(0,1.25fr)]"
              >
                <span className="figure text-[0.76rem] text-taupe">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="text-[1.05rem] font-semibold text-ink">
                    {r.title}
                  </span>
                  {r.essential && (
                    <span className="label ml-2 align-middle text-oxide">
                      ★ essential
                    </span>
                  )}
                  <span className="hand mt-1 block text-[0.92rem] text-ink2/85 md:hidden">
                    {r.note}
                  </span>
                </span>
                <span className="label hidden text-taupe md:block">
                  {r.platform}
                </span>
                <span className="figure text-right text-[1.02rem] text-ink">
                  {r.hours.toLocaleString("en-US")}
                </span>
                <span className="label hidden text-archive md:block">
                  {r.status}
                </span>
                <span className="hand hidden text-[0.95rem] leading-[1.45] text-ink2/85 md:block">
                  {r.note}
                </span>
              </div>
            ))}

            <div className="grid grid-cols-[2.2rem_minmax(0,1fr)_5.5rem] items-baseline gap-x-4 border-t-2 border-ink py-3 md:grid-cols-[2.2rem_minmax(0,1fr)_6.5rem_5.5rem_7.5rem_minmax(0,1.25fr)]">
              <span />
              <span className="label text-ink">Total logged</span>
              <span className="label hidden text-taupe md:block">—</span>
              <span className="figure text-right text-[1.15rem] font-semibold text-oxide">
                {total.toLocaleString("en-US")}
              </span>
              <span className="hidden md:block" />
              <span className="hand hidden text-[0.95rem] text-taupe md:block">
                {v.verdict}
              </span>
            </div>
          </div>
        </div>
      </Reveal>

      <Fade k={lens}>
        <div className="mt-10 max-w-[46rem]">
          <Margin title="On the ledger">{v.note}</Margin>
        </div>
      </Fade>
    </section>
  );
}
