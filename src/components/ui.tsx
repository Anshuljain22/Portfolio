import { motion, AnimatePresence } from "framer-motion";
import type { ReactNode } from "react";
import type { LensId, Voice } from "../data";

export function Reveal({
  children,
  className = "",
  delay = 0,
  rotate = -0.5,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  rotate?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Crossfades its children whenever the lens changes — the document rewriting itself. */
export function Fade({
  k,
  children,
  className = "",
  duration = 0.32,
}: {
  k: string;
  children: ReactNode;
  className?: string;
  duration?: number;
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={k}
        className={className}
        initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
        transition={{ duration, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function Stamp({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`stamp label inline-block rounded-[2px] px-3 py-1.5 ${className}`}
    >
      {children}
    </span>
  );
}

export function Margin({
  children,
  title,
  className = "",
}: {
  children: ReactNode;
  title?: string;
  className?: string;
}) {
  return (
    <aside
      className={`border-l-2 border-oxide/70 pl-4 lg:-rotate-[0.6deg] ${className}`}
    >
      {title && (
        <div className="label text-oxide/90">{title}</div>
      )}
      <p className="hand mt-2 text-[0.95rem] leading-[1.55] text-ink2/85">
        {children}
      </p>
    </aside>
  );
}

export function SectionHead({
  index,
  voice,
  lens,
}: {
  index: string;
  voice: Voice;
  lens: LensId;
}) {
  return (
    <header className="pt-16 sm:pt-24">
      <div className="rule-heavy" />
      <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div>
          <div className="flex items-start gap-5 sm:gap-8">
            <div
              aria-hidden
              className="display select-none text-[clamp(3.2rem,7vw,6.4rem)] leading-[0.78] font-black"
              style={{
                color: "rgba(178,58,38,0.16)",
                WebkitTextStroke: "1.4px rgba(178,58,38,0.9)",
              }}
            >
              {index}
            </div>
            <div className="min-w-0 flex-1 pt-1">
              <Fade k={lens}>
                <div className="label text-taupe">{voice.kicker}</div>
              </Fade>
              <Fade k={lens} duration={0.36}>
                <h2 className="display mt-3 text-[clamp(1.8rem,3.5vw,3.15rem)] leading-[1.05] font-semibold tracking-[-0.022em] text-ink">
                  {voice.title}
                </h2>
              </Fade>
            </div>
          </div>
          <Fade k={lens} duration={0.4}>
            <p className="mt-6 max-w-[54ch] text-[1.02rem] leading-[1.62] text-ink2 sm:text-[1.12rem]">
              {voice.lede}
            </p>
          </Fade>
        </div>
        <div className="flex flex-col justify-between gap-6">
          <Fade k={lens}>
            <Margin title="Marginalia">{voice.note}</Margin>
          </Fade>
          <Fade k={lens}>
            <div>
              <Stamp>{voice.verdict}</Stamp>
            </div>
          </Fade>
        </div>
      </div>
    </header>
  );
}

/** Hexagonal radar drawn by hand — six axes, no chart library. */
export function Radar({
  data,
  size = 300,
}: {
  data: { axis: string; value: number }[];
  size?: number;
}) {
  const n = data.length;
  const cx = size / 2;
  const cy = size / 2;
  const R = size / 2 - 34;
  const pt = (i: number, r: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
  };
  const ring = (f: number) =>
    data.map((_, i) => pt(i, R * f).join(",")).join(" ");
  const shape = data
    .map((d, i) => pt(i, (R * d.value) / 100).join(","))
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="h-auto w-full max-w-[300px]"
      role="img"
      aria-label="Self-assessed capability profile"
    >
      {[1, 0.75, 0.5, 0.25].map((f) => (
        <polygon
          key={f}
          points={ring(f)}
          fill="none"
          stroke="#171310"
          strokeOpacity={f === 1 ? 0.42 : 0.16}
          strokeWidth={f === 1 ? 1.2 : 0.8}
        />
      ))}
      {data.map((_, i) => {
        const [x, y] = pt(i, R);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="#171310"
            strokeOpacity={0.16}
            strokeWidth={0.8}
          />
        );
      })}
      <motion.polygon
        points={shape}
        fill="rgba(178,58,38,0.22)"
        stroke="#b23a26"
        strokeWidth={1.6}
        strokeLinejoin="round"
        initial={{ opacity: 0, scale: 0.86 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      {data.map((d, i) => {
        const [x, y] = pt(i, (R * d.value) / 100);
        return <circle key={d.axis} cx={x} cy={y} r={2.6} fill="#b23a26" />;
      })}
    </svg>
  );
}
