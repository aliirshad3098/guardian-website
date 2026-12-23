import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { PhoneMockup } from "@/components/PhoneMockup";
import { shots, type Shot } from "@/assets/shots";

type Row = {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  shot: Shot;
  alt: string;
  reverse?: boolean;
};

const fortressRow: Row = {
  eyebrow: "Commitment",
  title: "Fortress Mode",
  body: "Lock your protection for 3, 7, 14 or 30 days. Until the lock opens, protection settings can't be changed, not even by you. The rest of your phone works as usual, and the lock holds without internet.",
  points: ["Pick 3, 7, 14 or 30 days", "No early unlock, not even by you", "Keeps working without internet"],
  shot: shots.fortress,
  alt: "Parhez Fortress Mode locked for 7 days, with the time remaining and the date it opens",
};

const controlRows: Row[] = [
  {
    eyebrow: "Time",
    title: "Daily limits and blocked hours",
    body: "Give an app a daily limit, from 15 minutes to 4 hours, or block it during the hours you choose, like 10 PM to 7 AM. Screen Time in Insights shows where the hours really go.",
    points: ["A daily limit for each app", "Blocked hours you set", "Time and unlocks in Insights"],
    shot: shots.dailylimit,
    alt: "Parhez daily limit for Facebook with a one hour limit and a 10 PM to 7 AM blocked window",
  },
  {
    eyebrow: "Focus",
    title: "App Blocker",
    body: "Choose how each app behaves: leave it open, ask for your Parhez password each time it opens, or block it fully. The choice holds after a restart.",
    points: ["Leave it open", "Ask for your password", "Block it fully"],
    shot: shots.appblocker,
    alt: "Parhez App Blocker with the choices Not Blocked, Password Protected and Blocked for Facebook",
    reverse: true,
  },
  {
    eyebrow: "Focus",
    title: "Reels Blocker",
    body: "Keep the apps, lose the endless feed. Turn on Instagram Reels, YouTube Shorts, Facebook Reels or Snapchat Spotlight and that feed stays closed, while the rest of the app works as usual.",
    points: ["Instagram, YouTube, Facebook, Snapchat", "Only the short-video feed closes", "The rest of the app works as usual"],
    shot: shots.reels,
    alt: "Parhez Block Reels and Shorts screen with YouTube Shorts switched on",
  },
];

const insightTabs = [
  {
    label: "Overview",
    text: "Clean days in a row, your record, and blocks this week and this month.",
    shot: shots.overview,
  },
  {
    label: "Hard times",
    text: "The hours and days when blocks happen most, so you know when to be ready.",
    shot: shots.hardtimes,
  },
  {
    label: "Triggers",
    text: "The app you were in before a block, and how long it was before the block came.",
    shot: shots.triggers,
  },
  {
    label: "Screen Time",
    text: "Time in each app, how often you unlock the phone, and your daily average.",
    shot: shots.screentime,
  },
  {
    label: "Reports",
    text: "A two-page weekly report you can share as a PDF. Site names are left out.",
    shot: shots.reports,
  },
];

const partnerCards = [
  {
    title: "Protection at a glance",
    body: "Shows whether VPN, accessibility, AI detection and device admin are on, and any request waiting for an answer.",
    shot: shots.pHome,
    alt: "Parhez Partner home with protection 4 of 4 on and no requests waiting",
  },
  {
    title: "Every permission, checked",
    body: "Shows which of the 7 phone permissions Parhez needs are on. If one is off, they can ask you to turn it on.",
    shot: shots.pPermissions,
    alt: "Parhez Partner permissions page showing 6 of 7 permissions on and an Ask to turn on button",
  },
  {
    title: "A week to talk about",
    body: "A weekly summary with the hardest time and a few open questions, to start a calm talk, not blame.",
    shot: shots.pWeekly,
    alt: "Parhez Partner weekly summary titled A week to talk about",
  },
  {
    title: "Patterns, not details",
    body: "Blocks by time of day and past weekly reports. The sites you visit and what you search are never shown.",
    shot: shots.pAnalytics,
    alt: "Parhez Partner analytics with blocks by morning, afternoon, evening and night",
  },
];

const partnerSteps = [
  "Your partner installs Parhez Partner on their phone.",
  "In Parhez, open Accountability, tap Add Partner and read them the 6-digit code.",
  "They enter the code within 10 minutes. From then on, turning protection off needs their OK.",
];

const languagePhones = [
  { en: shots.home, ur: shots.urHome, alt: "Parhez home screen" },
  { en: shots.triggers, ur: shots.urTriggers, alt: "Parhez Triggers screen" },
  { en: shots.fortress, ur: shots.urFortress, alt: "Parhez Fortress Mode screen" },
];

const grid = [
  {
    title: "On-device AI",
    body: "Search intent classified locally in English, Urdu and Roman Urdu, on your phone.",
  },
  {
    title: "4.9M domain blocklist",
    body: "Stored on your phone after first download, so filtering keeps working offline.",
  },
  {
    title: "Auto protection",
    body: "Protection turns on by itself at the times you set, so you don't have to remember.",
  },
  {
    title: "Panic button",
    body: "One tap on the Panic tile blocks the browser for 20 minutes when an urge hits.",
  },
  {
    title: "Urge-surfing timer",
    body: "A 10-minute wait before protection can be turned off. Most urges pass in that time.",
  },
  {
    title: "Decoy password",
    body: "Opens a harmless-looking screen instead of settings. Real settings stay sealed.",
  },
  {
    title: "Uninstall protection",
    body: "Parhez can't simply be deleted while protection is on.",
  },
  {
    title: "Custom lock screen",
    body: "Pick the background, colours, font and the message you see when something is blocked.",
  },
  {
    title: "Tamper resistance",
    body: "Turning off protection or its permissions, and repeated attempts to remove it, are reported to your partner.",
  },
];

/**
 * UFlow: three labels arranged in a U with a line through them.
 * An arrow travels along the U as the section scrolls into and past the view.
 */
function UFlow({ points }: { points: string[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const arrowRef = useRef<SVGPathElement>(null);

  // Track the box size in pixels so the U and the arrow share one coordinate system.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => setSize({ w: box.clientWidth, h: box.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  const top = h * 0.28;
  const x1 = w * 0.16;
  const x2 = w * 0.84;
  const d = `M ${x1} ${top} C ${x1} ${h}, ${x2} ${h}, ${x2} ${top}`;

  // Move the arrow along the path based on how far the section has scrolled.
  useEffect(() => {
    const box = boxRef.current;
    const path = pathRef.current;
    if (!box || !path) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = box.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.85 - rect.top) / (rect.height + vh * 0.5);
      const t = Math.min(1, Math.max(0, raw));
      const len = path.getTotalLength();
      const at = path.getPointAtLength(t * len);
      const ahead = path.getPointAtLength(Math.min(len, t * len + 2));
      const behind = path.getPointAtLength(Math.max(0, t * len - 2));
      const deg = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
      // Write straight to the DOM: avoids a React re-render on every scroll frame,
      // which is what made the arrow trail behind on phones.
      arrowRef.current?.setAttribute(
        "transform",
        `translate(${at.x} ${at.y}) rotate(${deg})`,
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [size]);

  return (
    <div ref={boxRef} className="relative mt-7 h-[300px] w-full max-w-[420px] sm:h-[240px]">
      <svg
        aria-hidden
        className="absolute inset-0 size-full"
        viewBox={w ? `0 0 ${w} ${h}` : undefined}
      >
        <path
          ref={pathRef}
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          ref={arrowRef}
          d="M -7 -6 L 7 0 L -7 6 Z"
          fill="var(--accent)"
          transform="translate(0 0)"
        />
      </svg>
      {points.map((p, i) => (
        <p
          key={p}
          className={`absolute w-[36%] text-center text-[13px] leading-snug text-ink-muted sm:w-[34%] sm:text-[14px] ${
            ["left-0 top-0", "left-1/2 bottom-[66px] -translate-x-1/2", "right-0 top-0"][i]
          }`}
        >
          {p}
        </p>
      ))}
    </div>
  );
}


function FeatureRow({ s }: { s: Row }) {
  return (
    <Reveal variant={s.reverse ? "right" : "left"} className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
      <div className={`flex flex-col items-center text-center ${s.reverse ? "md:order-2" : ""}`}>
        <span className="eyebrow">{s.eyebrow}</span>
        <h2 className="mt-4 text-[clamp(26px,3.6vw,36px)]">{s.title}</h2>
        <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">{s.body}</p>
        <UFlow points={s.points} />
      </div>
      <div className={`flex w-full items-center justify-center py-6 ${s.reverse ? "md:order-1" : ""}`}>
        <div className="w-[230px] shrink-0 sm:w-[240px]">
          <PhoneMockup shot={s.shot} alt={s.alt} finish="frame" floatDelay={s.reverse ? "1.2s" : "0s"} />
        </div>
      </div>
    </Reveal>
  );
}

/**
 * Insights: laid out like the other feature rows (phone on one side, text on the
 * other). The numbered tabs use the How it works nav style; the open tab's line
 * fills over 6 s, then the next tab opens. Hover pauses it; reduced motion stops it.
 */
function InsightsRow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tab = insightTabs[active] ?? insightTabs[0]!;
  const next = () => setActive((i) => (i + 1) % insightTabs.length);
  const navRef = useRef<HTMLDivElement>(null);

  // On a narrow screen the tab row scrolls sideways; keep the open tab in view
  // (moves the row only, never the page).
  useEffect(() => {
    const nav = navRef.current;
    const btn = nav?.children[active] as HTMLElement | undefined;
    if (!nav || !btn || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: btn.offsetLeft - (nav.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  function onKey(e: KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    const to = (active + step + insightTabs.length) % insightTabs.length;
    setActive(to);
    document.getElementById(`insight-tab-${to}`)?.focus();
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Reveal variant="right" className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="flex min-w-0 flex-col items-center text-center md:order-2">
          <span className="eyebrow">Insights</span>
          <h2 className="mt-4 text-[clamp(26px,3.6vw,36px)]">See what leads to a hard moment</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
            Parhez keeps a quiet record on your phone: when blocks happen, which app came before
            them and where your time goes. Knowing the pattern makes it easier to step around it.
          </p>
          <div ref={navRef} role="tablist" aria-label="Insights pages" className="insights-nav mt-7 w-full" onKeyDown={onKey}>
            {insightTabs.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.label}
                  id={`insight-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="insight-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={on ? "on" : ""}
                >
                  <span>0{i + 1}</span>
                  {t.label}
                  <i>
                    {on && (
                      <b
                        key={active}
                        onAnimationEnd={next}
                        style={{ animationPlayState: paused ? "paused" : "running" }}
                      />
                    )}
                  </i>
                </button>
              );
            })}
          </div>
          <p key={`t${active}`} className="swap-in mt-6 min-h-[3.2em] max-w-md text-[15px] leading-relaxed text-ink-muted">
            <strong className="font-semibold text-ink">{tab.label}.</strong> {tab.text}
          </p>
        </div>
        <div id="insight-panel" role="tabpanel" aria-labelledby={`insight-tab-${active}`} className="flex w-full items-center justify-center py-6 md:order-1">
          <div className="w-[230px] shrink-0 sm:w-[240px]">
            <div key={active} className="swap-in">
              <PhoneMockup shot={tab.shot} alt={`Parhez Insights, ${tab.label} page`} finish="frame" floatDelay="1.2s" />
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/** Parhez Partner: the second app, for the person who supports you. */
function PartnerShowcase() {
  return (
    <section className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">Parhez Partner</span>
        <h2 className="mt-5 text-[clamp(26px,3.8vw,40px)]">A separate app for the person who has your back</h2>
        <p className="mt-4 text-ink-muted">
          Your partner gets their own app. They hear about blocks and decide when you ask to turn
          protection off. One partner can support more than one person with Add another connection.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-6">
        {partnerCards.map((c, i) => (
          <Reveal key={c.title} variant="scale" delayMs={i * 90} className="flex flex-col items-center text-center">
            <div className="w-[210px] lg:w-[200px]">
              <PhoneMockup shot={c.shot} alt={c.alt} finish="frame" floatDelay={`${i * 0.8}s`} />
            </div>
            <h3 className="mt-8 text-[20px]">{c.title}</h3>
            <p className="mt-2 max-w-[32ch] text-[14.5px] leading-relaxed text-ink-muted">{c.body}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="panel-card mt-16 grid gap-6 p-7 md:grid-cols-3 md:p-9">
        {partnerSteps.map((s, i) => (
          <div key={s} className="flex gap-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-[15px] font-semibold text-white">
              {i + 1}
            </span>
            <p className="text-[15px] leading-relaxed text-ink-muted">{s}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/** English or Urdu: a switch that turns three phones between the two languages. */
function UrduShowcase() {
  const [urdu, setUrdu] = useState(true);
  return (
    <section className="border-y border-line bg-panel">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 py-20 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:px-8 md:py-24">
        <Reveal className="text-center md:text-left">
          <span className="eyebrow">Urdu</span>
          <h2 className="mt-4 text-[clamp(26px,3.6vw,38px)]">The whole app, in English or Urdu</h2>
          <p lang="ur" dir="rtl" className="urdu mt-5 text-[clamp(26px,3.4vw,36px)] text-accent">
            پوری ایپ، اردو میں
          </p>
          <p className="mt-5 text-[15.5px] leading-relaxed text-ink-muted">
            Switch the language in Settings and every screen changes, in Parhez and in Parhez Partner.
            Urdu is set in Noto Nastaliq, the way it is meant to be read.
          </p>
          <div role="group" aria-label="Language of the screenshots" className="mt-8 inline-flex rounded-full border border-line-strong bg-panel-2 p-1">
            {[
              { v: false, label: "English", cls: "" },
              { v: true, label: "اردو", cls: "urdu" },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={urdu === o.v}
                onClick={() => setUrdu(o.v)}
                lang={o.v ? "ur" : "en"}
                className={`min-h-[44px] min-w-[104px] rounded-full px-5 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent ${o.cls} ${
                  urdu === o.v ? "bg-accent text-white" : "text-ink-muted hover:text-ink"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="flex items-end justify-center gap-3 sm:gap-5">
          {languagePhones.map((p, i) => (
            <div key={p.alt} className={`w-[31%] max-w-[190px] ${i === 1 ? "md:-translate-y-6" : ""}`}>
              <div key={String(urdu)} className="swap-in">
                <PhoneMockup
                  shot={urdu ? p.ur : p.en}
                  alt={`${p.alt} in ${urdu ? "Urdu" : "English"}`}
                  finish="frame"
                  floatDelay={`${i * 0.7}s`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section>
      <header className="mx-auto max-w-[1180px] px-5 pb-10 pt-12 text-center md:px-8 md:pb-14 md:pt-16">
        <Reveal>
          <span className="eyebrow">Features</span>
          <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(34px,5.4vw,56px)] leading-[1.08]">
            Protection that holds when motivation runs low, <em>with privacy intact</em>.
          </h2>
        </Reveal>
      </header>

      <div className="relative z-10 border-y border-line bg-panel">
        <div className="mx-auto max-w-[1180px] space-y-16 px-5 py-16 md:space-y-24 md:px-8 md:py-24">
          <FeatureRow s={fortressRow} />
          <InsightsRow />
          {controlRows.map((s) => (
            <FeatureRow key={s.title} s={s} />
          ))}
        </div>
      </div>
      <PartnerShowcase />
      <UrduShowcase />

      <section className="mx-auto max-w-[1180px] px-5 py-20 md:px-8 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Also included</span>
          <h2 className="mt-5 text-[clamp(26px,3.8vw,38px)]">The rest of the toolkit</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((g, i) => (
            <Reveal key={g.title} variant="scale" delayMs={i * 60} className="panel-card p-7 text-center">
              <h3 className="text-[19px]">{g.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">{g.body}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link to="/download" className="btn-primary">
            Download for Android
          </Link>
          <Link to="/" hash="privacy" className="btn-ghost">
            How privacy works
          </Link>
        </div>
      </section>
    </section>
  );
}
