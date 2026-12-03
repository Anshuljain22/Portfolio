import { useEffect, useState, type FormEvent } from "react";
import { moods, profile, seedGuestbook, type GuestbookEntry } from "../data/profile";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { Reveal, SectionHead } from "./ui";

const ENTRIES_KEY = "am-guestbook-entries";
const LIKED_KEY = "am-guestbook-liked";

function readEntries(): GuestbookEntry[] {
  try {
    const stored = window.localStorage.getItem(ENTRIES_KEY);
    if (!stored) return seedGuestbook;
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed) && parsed.length) return parsed as GuestbookEntry[];
  } catch {
    /* noop */
  }
  return seedGuestbook;
}

const avatarStyles: Record<string, string> = {
  moss: "bg-[var(--moss)] text-[var(--moss-ink)]",
  lilac: "bg-[var(--lilac)] text-[var(--lilac-ink)]",
  paper: "bg-[var(--paper-2)] text-[var(--ink)]",
  sky: "bg-[var(--sky)] text-[var(--sky-ink)]",
  butter: "bg-[var(--butter)] text-[var(--butter-ink)]",
};

export function Wall() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(seedGuestbook);
  const [liked, setLiked] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [mood, setMood] = useState("✦");
  const [error, setError] = useState("");
  const [justPosted, setJustPosted] = useState(false);

  useEffect(() => {
    setEntries(readEntries());
    try {
      const stored = window.localStorage.getItem(LIKED_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) setLiked(parsed);
      }
    } catch {
      /* noop */
    }
  }, []);

  function persist(next: GuestbookEntry[]) {
    setEntries(next);
    try {
      window.localStorage.setItem(ENTRIES_KEY, JSON.stringify(next));
    } catch {
      /* noop */
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("A name (at least 2 characters), please — even a fake one.");
      return;
    }
    if (message.trim().length < 6) {
      setError("Give the wall a little more to work with — 6 characters minimum.");
      return;
    }
    const entry: GuestbookEntry = {
      id: `note-${Date.now()}`,
      name: name.trim().slice(0, 40),
      message: message.trim().slice(0, 400),
      mood,
      date: "just now",
      likes: 0,
    };
    persist([entry, ...entries]);
    setName("");
    setMessage("");
    setMood("✦");
    setError("");
    setJustPosted(true);
    window.setTimeout(() => setJustPosted(false), 5000);
  }

  function like(id: string) {
    if (liked.includes(id)) return;
    persist(entries.map((entry) => (entry.id === id ? { ...entry, likes: entry.likes + 1 } : entry)));
    const next = [...liked, id];
    setLiked(next);
    try {
      window.localStorage.setItem(LIKED_KEY, JSON.stringify(next));
    } catch {
      /* noop */
    }
  }

  const ordered = [...entries].sort((a, b) => b.likes - a.likes);
  const noteTones = ["paper", "butter", "moss", "lilac", "sky"];
  const noteTilt = ["-0.9deg", "0.7deg", "-0.5deg", "0.9deg"];

  return (
    <section id="wall" className="section">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="relative mt-6 md:mt-10">
          <span className="big-index absolute -right-2 -top-7 hidden md:block" aria-hidden="true">06</span>
        <Reveal>
          <SectionHead
            kicker="leave a trace"
            title={
              <>
                The guestbook. <span className="accent-italic">Yes, actually.</span>
              </>
            }
            description="Most portfolios are a one-way conversation. This one has a wall. Leave a thought, a recommendation, a correction — anything that makes the room a little more interesting."
            right={
              <div className="flex items-center gap-2">
                <span className="chip">
                  <Icon name="people" size={13} className="text-[var(--accent)]" />
                  {entries.length} notes on the wall
                </span>
                <span className="mono hidden text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)] sm:block">
                  be nice, be odd
                </span>
              </div>
            }
          />
        </Reveal>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <Reveal>
            <form onSubmit={submit} className="relative rotate-[-0.7deg] rounded-[3px] bg-[var(--surface)] p-5 shadow-[0_22px_44px_-34px_rgba(40,32,12,.9)] sm:p-6" noValidate>
              <span className="tape -top-2.5 left-1/2 -translate-x-1/2 rotate-[2deg]" aria-hidden="true" />
              <div className="flex items-center justify-between">
                <span className="eyebrow">Add your note</span>
                <Icon name="pen" size={15} className="text-[var(--accent)]" />
              </div>
              <h3 className="serif mt-2 text-[27px] leading-tight text-[var(--ink)]">Say something worth reading.</h3>

              <div className="mt-5 space-y-3.5">
                <label className="block">
                  <span className="mono mb-1.5 block text-[8.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    Your name or alias
                  </span>
                  <input
                    className="field"
                    placeholder="e.g. Sam, from the internet"
                    value={name}
                    maxLength={40}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError("");
                    }}
                  />
                </label>

                <div>
                  <span className="mono mb-1.5 block text-[8.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    Today’s mood
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {moods.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMood(m)}
                        aria-pressed={mood === m}
                        aria-label={`Mood ${m}`}
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-full border text-[15px] transition-all",
                          mood === m
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--line-strong)]",
                        )}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="mono mb-1.5 flex items-center justify-between text-[8.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    <span>Your note</span>
                    <span className="tabular">{message.length}/400</span>
                  </span>
                  <textarea
                    className="field min-h-[106px] resize-y"
                    placeholder="A recommendation, a hello, a hot take, a correction…"
                    value={message}
                    maxLength={400}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError("");
                    }}
                  />
                </label>
              </div>

              {error && (
                <p className="animate-[fade-in_.2s_ease_both] mt-3 rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-2 text-[11px] text-[var(--accent)]">
                  {error}
                </p>
              )}
              {justPosted && (
                <p className="animate-[fade-in_.25s_ease_both] mt-3 flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--moss)] px-3 py-2 text-[11px] text-[var(--moss-ink)]">
                  <Icon name="check" size={13} /> Pinned. The room feels warmer already.
                </p>
              )}

              <button type="submit" className="btn btn-primary mt-4 w-full">
                Pin it to the wall
                <Icon name="arrow-up-right" size={14} />
              </button>
              <p className="mono mt-3 text-[8px] uppercase leading-relaxed tracking-[0.07em] text-[var(--muted)]">
                Draft note: entries save in this browser only. Connect a backend when this goes live.
              </p>
            </form>
          </Reveal>

          <Reveal delay={60}>
            <div className="space-y-5">
              {entries.slice(0, 2).length > 0 && (
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
                  <span className="mono flex items-center gap-2 text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                    <Icon name="heart" size={11} className="text-[var(--accent)]" />
                    most-loved note — {ordered[0]?.name ?? "nobody yet"}
                  </span>
                  <span className="mono text-[8.5px] text-[var(--muted)]">{ordered[0]?.likes ?? 0} ♥</span>
                </div>
              )}

              {entries.map((entry, index) => (
                <article
                  key={entry.id}
                  className={cn(
                    "sticky-note rise relative p-4 sm:p-5",
                    avatarStyles[noteTones[index % noteTones.length]],
                    entry.id === ordered[0]?.id && "outline outline-1 outline-[var(--accent)]/40",
                  )}
                  style={{ transform: `rotate(${noteTilt[index % noteTilt.length]})`, animationDelay: `${index * 50}ms` }}
                >
                  <span className="tape -top-2 right-1/4 !h-[17px] !w-14 rotate-[-4deg]" aria-hidden="true" />
                  <div className="flex items-start gap-3">
                    <span className="serif flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-current/20 text-[16px] italic">
                      {entry.name.trim().charAt(0).toUpperCase() || "?"}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[12px] font-medium">{entry.name}</span>
                        <span className="text-[14px] leading-none text-[var(--accent)]">{entry.mood}</span>
                        <span className="mono ml-auto text-[8px] uppercase tracking-[0.08em] opacity-55">
                          {entry.date}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12.5px] leading-[1.65]">{entry.message}</p>
                      <div className="mt-2.5 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => like(entry.id)}
                          aria-pressed={liked.includes(entry.id)}
                          className={cn(
                            "mono flex items-center gap-1.5 text-[9px] uppercase tracking-[0.08em] transition-colors",
                            liked.includes(entry.id) ? "text-[var(--accent)]" : "opacity-60 hover:opacity-100",
                          )}
                          aria-label={`Appreciate ${entry.name}'s note`}
                        >
                          <Icon name="heart" size={12} className={liked.includes(entry.id) ? "fill-current" : ""} />
                          {entry.likes}
                        </button>
                        <span className="h-3 w-px bg-current opacity-20" />
                        <span className="mono text-[8px] uppercase tracking-[0.08em] opacity-50">
                          visitor no. {String(entries.length - entries.indexOf(entry)).padStart(3, "0")}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="px-5 pb-14 pt-2 lg:px-8">
      <Reveal className="mx-auto max-w-[1240px]">
        <div className="relative overflow-hidden rounded-[28px] bg-[var(--ink)] px-6 py-10 text-[var(--paper)] sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 right-24 h-64 w-64 rounded-full bg-[var(--accent)]/15 blur-2xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <span className="mono flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-[var(--paper)]/50">
                <span className="live-dot" /> The other side of the page
              </span>
              <h2 className="serif mt-3 max-w-2xl text-[clamp(2rem,4.2vw,3.4rem)] leading-[0.98]">
                Enough about the portfolio. <span className="italic text-[var(--accent)]">What are you making?</span>
              </h2>
              <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-[var(--paper)]/65">
                I like thoughtful people, odd problems, and conversations that don’t begin with a calendly link.
                Tell me what you’re working on — or which trip I should take next.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 transition-colors hover:border-[var(--accent)]"
              >
                <span>
                  <span className="mono block text-[8px] uppercase tracking-[0.14em] text-[var(--paper)]/45">
                    Email
                  </span>
                  <span className="mt-0.5 block text-[12.5px]">{profile.email}</span>
                </span>
                <Icon name="arrow-up-right" size={15} className="text-[var(--paper)]/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
              </a>
              <div className="flex gap-2">
                {[
                  { label: "GitHub", icon: "code", href: "https://github.com" },
                  { label: "Letterboxd", icon: "film", href: "https://letterboxd.com" },
                  { label: "Are.na", icon: "layers", href: "https://www.are.na" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/12 px-2 py-2.5 text-[10.5px] text-[var(--paper)]/65 transition-colors hover:border-white/35 hover:text-[var(--paper)]"
                  >
                    <Icon name={link.icon} size={12} /> {link.label}
                  </a>
                ))}
              </div>
              <p className="mono mt-1 text-center text-[8px] uppercase tracking-[0.08em] text-[var(--paper)]/35">
                placeholder links — swap in your own
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
