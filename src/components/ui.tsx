import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../utils/cn";
import { Icon } from "./icons";

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export function SectionHead({
  kicker,
  title,
  description,
  right,
  className,
}: {
  kicker: string;
  title: ReactNode;
  description?: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="tag-dot" />
          <span className="eyebrow">{kicker}</span>
        </div>
        <h2 className="serif text-[clamp(2.15rem,4.2vw,3.6rem)] leading-[1.02] text-[var(--ink)]">{title}</h2>
        {description && (
          <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-[var(--muted)]">{description}</p>
        )}
      </div>
      {right && <div className="shrink-0 md:pb-1">{right}</div>}
    </div>
  );
}

const toneStyles: Record<string, string> = {
  moss: "bg-[var(--moss)] text-[var(--moss-ink)]",
  lilac: "bg-[var(--lilac)] text-[var(--lilac-ink)]",
  peach: "bg-[var(--accent-soft)] text-[var(--accent)]",
  sky: "bg-[var(--sky)] text-[var(--sky-ink)]",
  butter: "bg-[var(--butter)] text-[var(--butter-ink)]",
  paper: "bg-[var(--paper-2)] text-[var(--ink)]",
};

export function toneClass(tone: string) {
  return toneStyles[tone] ?? toneStyles.paper;
}

export function Stars({ value, size = 12 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`${value} out of 5`}>
      <span className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Icon
            key={i}
            name="star"
            size={size}
            className={i <= Math.round(value) ? "fill-current text-[var(--accent)]" : "text-[var(--line-strong)]"}
          />
        ))}
      </span>
      <span className="mono text-[10px] tabular text-[var(--muted)]">{value.toFixed(1)}</span>
    </span>
  );
}

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  className,
  variant = "ghost",
  icon = true,
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  variant?: "ghost" | "chip";
  icon?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand("copy");
      } catch {
        /* noop */
      }
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? copiedLabel : label}
      className={cn(
        variant === "chip" ? "chip chip-button" : "btn btn-ghost",
        className,
      )}
    >
      {icon && <Icon name={copied ? "check" : "copy"} size={13} />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

export function Modal({
  children,
  onClose,
  labelledBy,
  className,
  variant = "center",
}: {
  children: ReactNode;
  onClose: () => void;
  labelledBy?: string;
  className?: string;
  variant?: "center" | "top";
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => panelRef.current?.focus(), 40);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      window.clearTimeout(timer);
    };
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className={cn("modal-backdrop", variant === "top" && "items-start pt-[8vh] md:pt-[12vh]")}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={cn("modal-panel outline-none", className)}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

export function Toggle({
  pressed,
  onChange,
  label,
}: {
  pressed: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      className="toggle"
      aria-pressed={pressed}
      aria-label={label}
      onClick={onChange}
    />
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="mono inline-flex h-5 min-w-5 items-center justify-center rounded border border-[var(--line)] bg-[var(--paper-2)] px-1.5 text-[10px] text-[var(--muted)]">
      {children}
    </kbd>
  );
}
