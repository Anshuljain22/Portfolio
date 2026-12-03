import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

export function InkCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let frame = 0;
    let hovering = false;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      const nextHover = Boolean(target?.closest("a, button, [role='button'], input, textarea, label"));
      if (nextHover !== hovering) {
        hovering = nextHover;
        dot.current?.classList.toggle("is-link", hovering);
        ring.current?.classList.toggle("is-link", hovering);
      }
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      frame = window.requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    frame = window.requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="ink-cursor" aria-hidden="true" />
      <div ref={ring} className="ink-cursor-ring" aria-hidden="true" />
    </>
  );
}

export function Tilt({
  children,
  className,
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  return (
    <div
      ref={ref}
      className={cn("[perspective:900px]", className)}
      onMouseMove={(e) => {
        if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setStyle({
          transform: `rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`,
          transition: "transform .12s ease-out",
        });
      }}
      onMouseLeave={() =>
        setStyle({ transform: "rotateX(0deg) rotateY(0deg)", transition: "transform .6s cubic-bezier(.16,1,.3,1)" })
      }
    >
      <div style={style} className="[transform-style:preserve-3d]">
        {children}
      </div>
    </div>
  );
}

export function useParallax(strength = 0.06) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setOffset(window.scrollY * strength));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [strength]);

  return offset;
}

export function OrbitStamp({ lines = 4, size = 116 }: { lines?: number; size?: number }) {
  const words = ["a person, in full colour · not just a résumé · ", "keep scrolling, it gets more human · "];
  return (
    <div
      className="relative shrink-0 select-none"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="orbit-text absolute inset-0 h-full w-full">
        <defs>
          <path id={`orbit-${lines}`} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" fill="none" />
        </defs>
        <text className="mono" fontSize="7.1" letterSpacing="2.3" fill="currentColor">
          <textPath href={`#orbit-${lines}`}>{words.join("").toUpperCase()}</textPath>
        </text>
      </svg>
      <div className="absolute inset-[28%] flex items-center justify-center rounded-full border border-current/25">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 3v18M3 12h18M6.5 6.5l11 11M17.5 6.5l-11 11" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

export function Scribble({ className, length = 500 }: { className?: string; length?: number }) {
  return (
    <svg
      className={cn("scribble", className)}
      viewBox="0 0 300 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ ["--len" as string]: length }}
    >
      <path d="M3 14C46 6 109 4 155 8c38 3 78 7 142 2" />
    </svg>
  );
}
