import { useEffect, useMemo, useRef, useState, type FormEvent, type MouseEvent, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import {
  Atom, Award, BookOpen, Briefcase, Bug, Calendar, Check, ChevronDown, Cloud, Code2, CreditCard, Database,
  Disc3, Droplets, Dumbbell, ExternalLink, FileText, Fish, Flame, Gem, Globe as Github, Globe, GraduationCap, Heart,
  HeartPulse, Hotel, Layers, LayoutGrid, Lightbulb, Globe as Linkedin, Mail, MapPin, Menu, MessageCircle, Minus, Moon,
  MousePointerClick, Music, Palette, Phone, Pizza, Play, RotateCcw, Scissors, Send, Server, ShieldAlert,
  Smartphone, Sparkles, Star, Stethoscope, Sun, Timer, Trophy, Users,
  Wallet, Waves, X, Zap,
} from "lucide-react";

/* ---------------- records API (contact messages + game high scores) ---------------- */
async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(json.error || "Could not reach the inbox. Please try again.");
  return json.data;
}

/* ---------------- scroll reveal ---------------- */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/* ---------------- count-up numbers ---------------- */
function CountUp({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1500);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }), { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{prefix}{n}{suffix}</span>;
}

/* ---------------- waves & bubbles ---------------- */
function WaveDivider({ fill, flip = false, className = "" }: { fill: string; flip?: boolean; className?: string }) {
  const path = "M0,52 C120,92 240,12 360,52 C480,92 600,12 720,52 C840,92 960,12 1080,52 C1200,92 1320,12 1440,52 L1440,110 L0,110 Z";
  return (
    <div aria-hidden className={`relative h-[54px] sm:h-[76px] overflow-hidden ${className}`} style={{ transform: flip ? "scaleY(-1)" : undefined }}>
      <svg className="wave-track-slow absolute bottom-0 left-0 h-full w-[200%] opacity-35" viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path d={path} fill={fill} /><path d={path} fill={fill} transform="translate(1440,0)" />
      </svg>
      <svg className="wave-track absolute bottom-0 left-0 h-[82%] w-[200%]" viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path d={path} fill={fill} /><path d={path} fill={fill} transform="translate(1440,0)" />
      </svg>
    </div>
  );
}

const BUBBLES = [
  { l: "4%", s: 16, d: 13, dl: 0 }, { l: "11%", s: 9, d: 10, dl: 3 }, { l: "19%", s: 22, d: 16, dl: 6 },
  { l: "31%", s: 11, d: 11, dl: 1.5 }, { l: "44%", s: 8, d: 9, dl: 5 }, { l: "57%", s: 18, d: 15, dl: 2.5 },
  { l: "68%", s: 10, d: 10.5, dl: 7 }, { l: "78%", s: 24, d: 17, dl: 4 }, { l: "87%", s: 12, d: 12, dl: .8 },
  { l: "94%", s: 8, d: 9.5, dl: 5.5 }, { l: "25%", s: 7, d: 8.5, dl: 8 }, { l: "63%", s: 7, d: 8, dl: 9 },
];
function Bubbles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {BUBBLES.map((b, i) => (
        <span key={i} className="bubble" style={{ left: b.l, width: b.s, height: b.s, animationDuration: `${b.d}s`, animationDelay: `${b.dl}s` }} />
      ))}
    </div>
  );
}

function SectionHeading({ kicker, title, accent, dark = false }: { kicker: string; title: string; accent: string; dark?: boolean }) {
  return (
    <Reveal className="text-center">
      <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-[.18em] ${dark ? "bg-white/10 text-cyan-200" : "bg-cyan-100 text-cyan-800"}`}>
        <Droplets size={14} /> {kicker}
      </span>
      <h2 className={`font-display mt-4 text-[clamp(2rem,6vw,3.4rem)] font-extrabold leading-[1.05] ${dark ? "text-white" : "text-[var(--ink)]"}`}>
        {title} <span className={dark ? "water-text-light" : "water-text"}>{accent}</span>
      </h2>
    </Reveal>
  );
}

/* ---------------- cartoon character ---------------- */
function CartoonDeveloper() {
  return (
    <svg viewBox="0 0 420 440" className="w-full max-w-[430px]" role="img" aria-label="Cartoon illustration of Prateek waving hello while holding a laptop">
      <ellipse cx="210" cy="408" rx="118" ry="17" fill="#04101f" className="shadow-pulse" />
      <g className="squash">
        <path d="M172 318 q-8 48 -16 66 l34 4 q10-34 14-62Z" fill="#274b73" />
        <path d="M240 318 q12 46 26 62 l32-10 q-18-30-26-58Z" fill="#1d3d60" />
        <path d="M132 384 q-16 4-14 16 q2 10 22 10 l44-2 q10-1 8-12 q-2-12-24-13Z" fill="#ff6b5e" />
        <path d="M262 372 q-8 14 4 20 l46 8 q12 1 13-10 q0-13-24-16Z" fill="#ffc93c" />
        <path d="M120 402 h70 M268 394 l54 8" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <path d="M150 222 q-52 26-58 74 q-2 20 16 24 q16 3 24-14 q12-30 40-48Z" fill="#ff8a5c" />
        <circle cx="106" cy="316" r="17" fill="#f2b183" />
        <g transform="rotate(-7 108 300)">
          <rect x="52" y="238" width="112" height="80" rx="12" fill="#123a5e" />
          <rect x="62" y="248" width="92" height="60" rx="7" fill="#0b2239" />
          <text x="74" y="276" fontFamily="monospace" fontSize="19" fontWeight="bold" fill="#2ee6a8">&lt;/&gt;</text>
          <rect x="74" y="286" width="52" height="7" rx="3.5" fill="#22d3ee" />
          <rect x="74" y="298" width="34" height="7" rx="3.5" fill="#ff8fb2" />
          <rect x="44" y="316" width="128" height="13" rx="6" fill="#2a5d8f" />
        </g>
        <path d="M148 196 q62-30 124 0 q22 66 12 128 q-74 22-148 0 q-10-62 12-128Z" fill="#ff6b5e" />
        <path d="M148 196 q62-30 124 0 q6 18 8 38 q-70-24-140 0 q2-20 8-38Z" fill="#ff8577" />
        <path d="M182 292 h56 l-8 38 h-40Z" fill="#e85447" />
        <path d="M196 202 v34 M224 202 v34" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <circle cx="196" cy="242" r="6" fill="#ffc93c" /><circle cx="224" cy="242" r="6" fill="#ffc93c" />
        <circle cx="210" cy="262" r="15" fill="#fff" opacity=".92" />
        <text x="210" y="269" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="bold" fill="#0e7fb8">{"{ }"}</text>
        <g className="wave-arm">
          <path d="M268 210 q54-22 66-78 q4-20-13-25 q-16-5-26 12 q-18 34-52 52Z" fill="#ff8a5c" />
          <path d="M318 108 q-6-30 8-44 q10-9 18 2 l6-16 q9-8 16 3 l4 14 q14-6 17 6 q2 10-8 18 q16 2 12 14 q-6 20-30 26 q-30 6-43-23Z" fill="#f2b183" />
          <path d="M352 78 q4 16 0 30 M370 92 q0 14-8 24" stroke="#d98d5f" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
        <g className="head-tilt">
          <circle cx="146" cy="128" r="16" fill="#f2b183" /><circle cx="274" cy="128" r="16" fill="#f2b183" />
          <path d="M210 42 q66 0 66 74 q0 66-66 66 q-66 0-66-66 q0-74 66-74Z" fill="#f7bd8f" />
          <path d="M142 108 q-8-72 62-80 q74-8 76 62 q1 22-10 30 q2-34-22-44 q-14 16-44 12 q-34-4-44-22 q-12 14-12 42 q-4 6-6 0Z" fill="#22304a" />
          <path d="M196 30 q10-18 30-16 q-8 10-6 20Z" fill="#22304a" />
          <path d="M168 112 q12-8 24-2 M230 110 q12-6 24 2" stroke="#22304a" strokeWidth="6" fill="none" strokeLinecap="round" />
          <g className="blink"><ellipse cx="181" cy="130" rx="9" ry="12" fill="#1c2b40" /><circle cx="184" cy="125" r="3.4" fill="#fff" /></g>
          <g className="blink"><ellipse cx="241" cy="130" rx="9" ry="12" fill="#1c2b40" /><circle cx="244" cy="125" r="3.4" fill="#fff" /></g>
          <path d="M210 136 q7 10-2 16" stroke="#d98d5f" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M182 158 q28 26 56 0 q-4 26-28 26 q-24 0-28-26Z" fill="#7c3b2e" />
          <path d="M196 176 q14 8 28 0 q-4 9-14 9 q-10 0-14-9Z" fill="#ff8fb2" />
          <ellipse cx="162" cy="156" rx="13" ry="8" fill="#ff9d8a" opacity=".75" />
          <ellipse cx="260" cy="156" rx="13" ry="8" fill="#ff9d8a" opacity=".75" />
          <path d="M158 176 q52 34 104 0" stroke="#123a5e" strokeWidth="11" fill="none" strokeLinecap="round" />
          <rect x="146" y="164" width="24" height="34" rx="10" fill="#19c2d8" transform="rotate(18 158 181)" />
          <rect x="250" y="164" width="24" height="34" rx="10" fill="#19c2d8" transform="rotate(-18 262 181)" />
        </g>
      </g>
    </svg>
  );
}

/* ---------------- draggable spring badge ---------------- */
function DragBadge({ className = "", label, children, delay = "0s" }: { className?: string; label: string; children: ReactNode; delay?: string }) {
  const [off, setOff] = useState({ x: 0, y: 0 });
  const drag = useRef<{ sx: number; sy: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [popped, setPopped] = useState(0);
  return (
    <button type="button" aria-label={`${label} badge — drag me, I bounce back`}
      className={`absolute z-20 cursor-grab touch-none select-none active:cursor-grabbing ${className}`}
      style={{
        transform: `translate(${off.x}px,${off.y}px) rotate(${off.x / 14}deg) scale(${dragging ? 1.14 : 1})`,
        transition: dragging ? "none" : "transform .75s cubic-bezier(.34,1.9,.64,1)",
      }}
      onPointerDown={(e: RPointerEvent<HTMLButtonElement>) => {
        drag.current = { sx: e.clientX - off.x, sy: e.clientY - off.y };
        setDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e: RPointerEvent<HTMLButtonElement>) => {
        if (!drag.current) return;
        setOff({ x: e.clientX - drag.current.sx, y: e.clientY - drag.current.sy });
      }}
      onPointerUp={() => { drag.current = null; setDragging(false); setOff({ x: 0, y: 0 }); }}
      onPointerCancel={() => { drag.current = null; setDragging(false); setOff({ x: 0, y: 0 }); }}
      onClick={() => setPopped((p) => p + 1)}>
      <span key={popped} className={`${popped ? "pop-in" : "floaty"} flex items-center gap-1.5`} style={{ animationDelay: popped ? "0s" : delay }}>{children}</span>
    </button>
  );
}

/* ---------------- mascot companion ---------------- */
const MASCOT_LINES: Record<string, string> = {
  home: "Hi! I'm Droplet. Drag the badges, try the sun toggle!",
  about: "Real numbers here — Lighthouse 68 to 92, no fish tales.",
  skills: "Tap a skill chip for a fact. Fill the tank, too!",
  experience: "Follow the submarine down the timeline!",
  projects: "10+ projects here! Tap ClinicApp's phone screens, flip the cards, hit Show more.",
  play: "Game time! Pop tech bubbles, dodge the bugs. Then visit my pond.",
  education: "MCA from Jain University, Bengaluru. Smart cookie!",
  contact: "Drop Prateek a message — the envelope opens when you type.",
};
const MASCOT_TIPS = [
  "Psst — click the Prateek.dev logo 5 times…",
  "There's treasure hiding in the footer.",
  "Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A",
  "The Hire Me button goes splash. Try it!",
  "ClinicApp has Razorpay/UPI payments built in.",
];
function Mascot({ active }: { active: string }) {
  const [min, setMin] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const [tipIdx, setTipIdx] = useState(0);
  const [jumping, setJumping] = useState(false);
  const [wink, setWink] = useState(false);
  useEffect(() => { setTip(null); }, [active]);
  if (min) {
    return (
      <button type="button" aria-label="Show Droplet the mascot" onClick={() => setMin(false)}
        className="bubble-pop fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#19c2d8] text-white shadow-[0_12px_26px_rgba(6,60,100,.45)] ring-4 ring-white/70">
        <Droplets size={22} />
      </button>
    );
  }
  const poke = () => {
    setTip(MASCOT_TIPS[tipIdx % MASCOT_TIPS.length]);
    setTipIdx((i) => i + 1);
    setJumping(true); setWink(true);
    setTimeout(() => setJumping(false), 680);
    setTimeout(() => setWink(false), 900);
  };
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end">
      <div key={tip ?? active} className="bubble-pop relative mb-2 w-44 rounded-3xl bg-white p-3 pr-7 text-sm font-extrabold leading-snug text-[var(--ink)] shadow-[0_16px_34px_-12px_rgba(6,60,100,.55)] sm:w-52">
        {tip ?? MASCOT_LINES[active] ?? MASCOT_LINES.home}
        <button type="button" aria-label="Minimize Droplet" onClick={() => setMin(true)}
          className="absolute right-1.5 top-1.5 rounded-full bg-cyan-50 p-1 text-cyan-700 hover:bg-cyan-100"><Minus size={13} /></button>
        <span aria-hidden className="absolute -bottom-1.5 right-9 h-4 w-4 rotate-45 bg-white" />
      </div>
      <button type="button" aria-label="Poke Droplet the mascot for a tip" onClick={poke}
        className={`${jumping ? "mascot-jump" : "mascot-bob"} block drop-shadow-[0_14px_18px_rgba(6,60,100,.4)]`}>
        <svg viewBox="0 0 100 112" className="h-[74px] w-[66px]" aria-hidden>
          <path d="M50 4 C62 26 86 48 86 72 a36 36 0 1 1-72 0 C14 48 38 26 50 4Z" fill="#19c2d8" />
          <path d="M50 12 C60 30 78 49 78 70 a28 28 0 1 1-56 0 C22 49 40 30 50 12Z" fill="#35d0e8" />
          <ellipse cx="36" cy="52" rx="7" ry="12" fill="#fff" opacity=".55" transform="rotate(-18 36 52)" />
          {wink
            ? <path d="M30 68 q6 5 12 0" stroke="#0b2a44" strokeWidth="4" fill="none" strokeLinecap="round" />
            : <g className="blink"><ellipse cx="37" cy="66" rx="4.6" ry="6.4" fill="#0b2a44" /><circle cx="38.6" cy="63.6" r="1.7" fill="#fff" /></g>}
          <g className="blink"><ellipse cx="63" cy="66" rx="4.6" ry="6.4" fill="#0b2a44" /><circle cx="64.6" cy="63.6" r="1.7" fill="#fff" /></g>
          <path d="M41 79 q9 8 18 0" stroke="#0b2a44" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="27" cy="78" rx="6" ry="3.8" fill="#ff8fb2" opacity=".8" />
          <ellipse cx="73" cy="78" rx="6" ry="3.8" fill="#ff8fb2" opacity=".8" />
          <path d="M16 78 q-9 2-11 10 M84 78 q9 2 11 10" stroke="#0e9fd8" strokeWidth="6" fill="none" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

/* ---------------- pop-the-bubbles game ---------------- */
type GameBubble = { id: number; x: number; y: number; size: number; label: string; points: number; bug: boolean; speed: number; color: string };
const TECH_BUBBLES = [
  { label: "React", points: 10, color: "#0e9fd8" }, { label: "TypeScript", points: 10, color: "#3178c6" },
  { label: "Firebase", points: 15, color: "#e8a90c" }, { label: "React Native", points: 15, color: "#7c5cd6" },
  { label: "Redux", points: 10, color: "#9b59d0" }, { label: "Tailwind", points: 10, color: "#ff6b5e" },
  { label: "Node.js", points: 15, color: "#1da463" }, { label: "Jest", points: 20, color: "#c63d4e" },
  { label: "Zustand", points: 15, color: "#b07d2b" }, { label: "MongoDB", points: 15, color: "#2f9e44" },
];
function BubbleGame({ onCelebrate }: { onCelebrate: () => void }) {
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [bubbles, setBubbles] = useState<GameBubble[]>([]);
  const [floats, setFloats] = useState<{ id: number; x: number; y: number; text: string; color: string }[]>([]);
  const [saveMsg, setSaveMsg] = useState("");
  const bubblesRef = useRef<GameBubble[]>([]);
  const savedRef = useRef(false);
  const idRef = useRef(1);

  const loadBest = async () => {
    try {
      const listed = await api("records.list", { collection: "game_scores", limit: 100 });
      const scores = (listed?.records ?? []).map((r: { value: { score?: number } }) => Number(r.value?.score) || 0);
      if (scores.length) setBest(Math.max(...scores));
    } catch { /* preview without backend: best stays local */ }
  };
  useEffect(() => { loadBest(); }, []);

  const setAll = (next: GameBubble[]) => { bubblesRef.current = next; setBubbles(next); };

  const start = () => {
    savedRef.current = false;
    setScore(0); setCombo(0); setBestCombo(0); setTimeLeft(30);
    setFinished(false); setSaveMsg(""); setFloats([]); setAll([]);
    setPlaying(true);
  };

  /* spawn + rise */
  useEffect(() => {
    if (!playing) return;
    const spawn = setInterval(() => {
      if (bubblesRef.current.length >= 9) return;
      const bug = Math.random() < 0.18;
      const tech = TECH_BUBBLES[Math.floor(Math.random() * TECH_BUBBLES.length)];
      const b: GameBubble = {
        id: idRef.current++, x: 3 + Math.random() * 84, y: -90,
        size: 66 + Math.random() * 30, label: bug ? "Bug!" : tech.label,
        points: bug ? -15 : tech.points, bug, speed: 2.4 + Math.random() * 2.2,
        color: bug ? "#e5484d" : tech.color,
      };
      setAll([...bubblesRef.current, b]);
    }, 620);
    const move = setInterval(() => {
      let missed = false;
      const next: GameBubble[] = [];
      for (const b of bubblesRef.current) {
        const moved = { ...b, y: b.y + b.speed };
        if (moved.y > 470) { if (!b.bug) missed = true; }
        else next.push(moved);
      }
      setAll(next);
      if (missed) setCombo(0);
    }, 50);
    return () => { clearInterval(spawn); clearInterval(move); };
  }, [playing]);

  /* timer + finish */
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setTimeLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [playing]);

  useEffect(() => {
    if (!playing || timeLeft > 0) return;
    setPlaying(false); setFinished(true); setAll([]);
    if (score > 0) onCelebrate();
    if (score > 0 && !savedRef.current) {
      savedRef.current = true;
      (async () => {
        try {
          await api("records.create", {
            collection: "game_scores",
            value: { score, best_combo: bestCombo, played_at: new Date().toISOString() },
          });
          await loadBest();
          setBest((b) => Math.max(b ?? 0, score));
          setSaveMsg("Score saved to the leaderboard pool.");
        } catch {
          setBest((b) => Math.max(b ?? 0, score));
          setSaveMsg("Score kept here — saving is unavailable right now.");
        }
      })();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, playing]);

  const pop = (b: GameBubble) => {
    setAll(bubblesRef.current.filter((x) => x.id !== b.id));
    const fid = idRef.current++;
    if (b.bug) {
      setCombo(0);
      setScore((s) => Math.max(0, s - 15));
      setFloats((f) => [...f, { id: fid, x: b.x, y: b.y + b.size, text: "−15 Ouch!", color: "#ff8a80" }]);
    } else {
      const bonus = Math.floor(combo / 5) * 5;
      const gained = b.points + bonus;
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setBestCombo((c) => Math.max(c, nextCombo));
      setScore((s) => s + gained);
      setFloats((f) => [...f, { id: fid, x: b.x, y: b.y + b.size, text: `+${gained}${bonus ? " combo!" : ""}`, color: "#7fe7f7" }]);
    }
    setTimeout(() => setFloats((f) => f.filter((x) => x.id !== fid)), 880);
  };

  return (
    <div className="overflow-hidden rounded-[28px] border border-cyan-300/25 bg-white/[.06] shadow-[0_28px_52px_-24px_rgba(0,0,0,.6)] backdrop-blur">
      <div className="flex flex-wrap items-center gap-2.5 px-5 pt-5 sm:px-7">
        <span className="font-display inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-1.5 text-lg font-extrabold text-[#06263f]"><Trophy size={18} /> Score {score}</span>
        <span className={`font-display inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-lg font-extrabold transition ${combo >= 5 ? "bg-[#ff6b5e] text-white" : "bg-white/10 text-cyan-100"}`}>
          <Flame size={18} className={combo >= 5 ? "animate-bounce" : ""} /> Combo ×{combo}
        </span>
        <span className="font-display inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-lg font-extrabold text-cyan-100"><Timer size={18} /> {timeLeft}s</span>
        {best !== null && <span className="font-display inline-flex items-center gap-1.5 rounded-full bg-[#ffc93c] px-4 py-1.5 text-lg font-extrabold text-[#5c3d00]"><Star size={17} fill="currentColor" /> Best {best}</span>}
        <button type="button" onClick={start}
          className="liquid-btn font-display ml-auto inline-flex items-center gap-2 rounded-full bg-[#ff6b5e] px-5 py-2 font-extrabold text-white shadow-[0_10px_24px_rgba(255,107,94,.5)]">
          {playing ? <><RotateCcw size={17} /> Restart</> : <><Play size={17} /> {finished ? "Play again" : "Start popping"}</>}
        </button>
      </div>
      <div className="mx-5 mt-4 h-2.5 overflow-hidden rounded-full bg-white/10 sm:mx-7" aria-hidden>
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-[#2ee6a8] transition-[width] duration-1000 ease-linear" style={{ width: `${(timeLeft / 30) * 100}%` }} />
      </div>

      <div className="relative m-5 h-[430px] overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,#0d3a5f,#082a49_60%,#062038)] sm:m-7 sm:mt-5">
        <Bubbles />
        {bubbles.map((b) => (
          <button key={b.id} type="button" aria-label={b.bug ? "Bug bubble — avoid it" : `Pop the ${b.label} bubble for ${b.points} points`}
            onClick={() => pop(b)}
            className="absolute flex flex-col items-center justify-center rounded-full text-center shadow-[inset_-8px_-10px_18px_rgba(14,127,184,.35),0_10px_20px_rgba(0,0,0,.3)] transition-transform hover:scale-110 active:scale-90"
            style={{
              left: `${b.x}%`, bottom: b.y, width: b.size, height: b.size,
              background: b.bug
                ? "radial-gradient(circle at 32% 28%,#fff 0%,#ffd9d6 34%,rgba(229,72,77,.55) 78%)"
                : "radial-gradient(circle at 32% 28%,#fff 0%,#d9f6ff 36%,rgba(80,215,245,.5) 80%)",
              border: `2.5px solid ${b.color}`,
            }}>
            <span aria-hidden className="absolute left-[18%] top-[12%] h-[22%] w-[30%] rotate-[-24deg] rounded-full bg-white/90" />
            {b.bug
              ? <Bug size={26} className="text-[#c62f36]" />
              : <span className="font-display px-1 text-[13px] font-extrabold leading-tight" style={{ color: b.color }}>{b.label}</span>}
            <span className="text-[11px] font-black" style={{ color: b.color }}>{b.bug ? "−15" : `+${b.points}`}</span>
          </button>
        ))}
        {floats.map((f) => (
          <span key={f.id} aria-hidden className="float-score font-display pointer-events-none absolute z-10 text-xl font-extrabold drop-shadow-[0_2px_6px_rgba(0,0,0,.6)]"
            style={{ left: `${f.x}%`, bottom: f.y, color: f.color }}>{f.text}</span>
        ))}
        {!playing && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#04182e]/55 p-5">
            <div className="bubble-pop max-w-sm rounded-[26px] bg-white p-6 text-center shadow-2xl">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-100 text-[#0e9fd8]"><Droplets size={32} /></span>
              <h3 className="font-display mt-3 text-2xl font-extrabold text-[var(--ink)]">
                {finished ? `Time! You scored ${score}` : "Pop the Bubbles!"}
              </h3>
              <p className="mt-2 font-semibold leading-relaxed text-[var(--muted)]">
                {finished
                  ? `Best combo ×${bestCombo}. ${saveMsg}`
                  : "Tech bubbles float up for 30 seconds — tap to pop them. Chain pops for combo bonuses, but dodge the red bugs (−15)!"}
              </p>
              <button type="button" onClick={start}
                className="liquid-btn font-display mt-5 inline-flex items-center gap-2 rounded-full bg-[#ff6b5e] px-7 py-3 text-lg font-extrabold text-white shadow-[0_14px_28px_-10px_rgba(255,107,94,.8)]">
                <Play size={19} /> {finished ? "Play again" : "Start game"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- interactive pond ---------------- */
function Pond() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const actionRef = useRef<((kind: "stone" | "waves") => void) | null>(null);
  const [stones, setStones] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let w = 300, h = 340, raf = 0, t = 0;
    const ripples: { x: number; y: number; r: number; max: number; a: number; wdt: number }[] = [];
    const drops: { x: number; y: number; vx: number; vy: number; a: number }[] = [];
    const duck = { x: 120, y: 120, tx: 120, ty: 120, flip: 1 };
    const resize = () => { w = canvas.width = canvas.clientWidth; h = canvas.height = canvas.clientHeight; };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const addRipple = (x: number, y: number, big = false) => {
      ripples.push({ x, y, r: big ? 8 : 4, max: big ? 150 : 64, a: big ? 0.9 : 0.55, wdt: big ? 3.4 : 2 });
      if (big) ripples.push({ x, y, r: 2, max: 105, a: 0.7, wdt: 2.6 }, { x, y, r: 14, max: 190, a: 0.5, wdt: 2 });
    };
    const splash = (x: number, y: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.7;
        const sp = 2 + Math.random() * 3.4;
        drops.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, a: 1 });
      }
    };
    actionRef.current = (kind) => {
      if (kind === "stone") {
        const x = 50 + Math.random() * (w - 100), y = 60 + Math.random() * (h - 110);
        addRipple(x, y, true); splash(x, y, 20);
      } else {
        for (let i = 0; i < 7; i++) setTimeout(() => addRipple(40 + Math.random() * (w - 80), 50 + Math.random() * (h - 90), i % 3 === 0), i * 130);
      }
    };
    const pos = (e: globalThis.PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    let down = false, lastRipple = 0;
    const onDown = (e: globalThis.PointerEvent) => {
      down = true;
      const p = pos(e); duck.tx = p.x; duck.ty = p.y;
      addRipple(p.x, p.y, true); splash(p.x, p.y, 16);
    };
    const onMove = (e: globalThis.PointerEvent) => {
      const p = pos(e); duck.tx = p.x; duck.ty = p.y;
      const now = performance.now();
      if (down && now - lastRipple > 70) { lastRipple = now; addRipple(p.x, p.y); }
      else if (!down && now - lastRipple > 220) { lastRipple = now; addRipple(p.x, p.y); }
    };
    const onUp = () => { down = false; };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);

    const tick = () => {
      t += 0.016;
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#35c8e8"); grad.addColorStop(0.55, "#1293c4"); grad.addColorStop(1, "#0a5d8f");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      /* caustic light blobs */
      ctx.fillStyle = "rgba(255,255,255,.10)";
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 173 + Math.sin(t * 0.5 + i) * 36) % (w + 120)) - 60;
        const cy = 40 + ((i * 89) % Math.max(60, h - 80)) + Math.cos(t * 0.7 + i * 2) * 9;
        ctx.beginPath(); ctx.ellipse(cx, cy, 58, 13, -0.25, 0, Math.PI * 2); ctx.fill();
      }
      /* lily pads */
      const pads = [[0.14, 0.24, 30], [0.86, 0.7, 38], [0.72, 0.16, 22]] as const;
      for (const [fx, fy, r] of pads) {
        const px = fx * w, py = fy * h + Math.sin(t * 1.3 + fx * 9) * 3;
        ctx.fillStyle = "#2fae5f";
        ctx.beginPath(); ctx.moveTo(px, py);
        ctx.arc(px, py, r, 0.5, Math.PI * 2 - 0.35); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#35c26e";
        ctx.beginPath(); ctx.ellipse(px - r * 0.25, py - r * 0.3, r * 0.55, r * 0.34, -0.4, 0, Math.PI * 2); ctx.fill();
      }
      /* fish */
      const fishX = ((t * 42) % (w + 160)) - 80;
      const fishY = h - 44 + Math.sin(t * 2.2) * 10;
      ctx.save(); ctx.translate(fishX, fishY);
      ctx.fillStyle = "rgba(255,138,92,.92)";
      ctx.beginPath(); ctx.ellipse(0, 0, 21, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-32, -10 + Math.sin(t * 9) * 3); ctx.lineTo(-32, 10 - Math.sin(t * 9) * 3); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(11, -3, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#12314d"; ctx.beginPath(); ctx.arc(12, -3, 1.9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      /* ripples */
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.r += (r.max - r.r) * 0.045 + 0.7;
        r.a *= 0.982;
        if (r.a < 0.02 || r.r >= r.max) { ripples.splice(i, 1); continue; }
        ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * 0.38, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(230,250,255,${r.a})`; ctx.lineWidth = r.wdt; ctx.stroke();
      }
      /* splash drops */
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]; d.x += d.vx; d.y += d.vy; d.vy += 0.22; d.a -= 0.028;
        if (d.a <= 0) { drops.splice(i, 1); continue; }
        ctx.beginPath(); ctx.arc(d.x, d.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220,248,255,${d.a})`; ctx.fill();
      }
      /* duck follows cursor */
      const dx = duck.tx - duck.x, dy = duck.ty - duck.y;
      duck.x += dx * 0.045; duck.y += dy * 0.045;
      if (Math.abs(dx) > 4) duck.flip = dx > 0 ? 1 : -1;
      const bobY = Math.sin(t * 3) * 3;
      ctx.save(); ctx.translate(duck.x, duck.y + bobY); ctx.scale(duck.flip, 1);
      ctx.fillStyle = "rgba(4,40,66,.28)";
      ctx.beginPath(); ctx.ellipse(0, 20, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(230,250,255,.5)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, 19, 30 + Math.sin(t * 4) * 5, 8 + Math.sin(t * 4) * 1.6, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#ffd93c";
      ctx.beginPath(); ctx.ellipse(0, 4, 30, 19, -0.12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-26, -4); ctx.quadraticCurveTo(-40, -16, -34, 2); ctx.quadraticCurveTo(-28, 8, -20, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f5c61d";
      ctx.beginPath(); ctx.ellipse(-4, 4, 17, 10, -0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd93c";
      ctx.beginPath(); ctx.arc(24, -14, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ff8a3c";
      ctx.beginPath(); ctx.ellipse(39, -11, 9, 5.4, 0.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#12314d"; ctx.beginPath(); ctx.arc(27, -18, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(28, -19, 1.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,143,178,.75)";
      ctx.beginPath(); ctx.ellipse(19, -9, 5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-[28px] border border-cyan-300/25 bg-white/[.06] p-5 shadow-[0_28px_52px_-24px_rgba(0,0,0,.6)] backdrop-blur sm:p-7">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="font-display text-2xl font-extrabold text-white">The Pond</h3>
        <p className="font-semibold text-cyan-100/80">Drag to ripple, tap to drop a stone — the duck follows you.</p>
        <span className="ml-auto flex flex-wrap gap-2.5">
          <button type="button" onClick={() => { actionRef.current?.("stone"); setStones((s) => s + 1); }}
            className="liquid-btn font-display rounded-full bg-[#ffc93c] px-5 py-2 font-extrabold text-[#5c3d00]">
            Drop a stone{stones > 0 ? ` (${stones})` : ""}
          </button>
          <button type="button" onClick={() => actionRef.current?.("waves")}
            className="liquid-btn font-display inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2 font-extrabold text-[#06263f]">
            <Waves size={17} /> Make waves
          </button>
        </span>
      </div>
      <canvas ref={canvasRef} aria-label="Interactive pond: drag for ripples, tap to drop a stone, a cartoon duck follows your pointer"
        className="mt-5 block h-[320px] w-full cursor-pointer rounded-[22px] sm:h-[350px]" style={{ touchAction: "pan-y" }} />
    </div>
  );
}

/* ---------------- resume data ---------------- */
const STATS = [
  { value: 3, prefix: "~", suffix: " yrs", l: "Web development experience" },
  { value: 92, prefix: "68 → ", suffix: "", l: "Lighthouse performance" },
  { value: 30, prefix: "", suffix: "%", l: "Faster data loading" },
  { value: 50, prefix: "", suffix: "+", l: "Reusable RN components" },
  { value: 250, prefix: "", suffix: "+", l: "Admissions leads collected" },
];

/* fill = visual water level only, not a claimed proficiency score */
const CORE_SKILLS = [
  { name: "React.js", fill: 92, icon: Atom, color: "#0e9fd8" },
  { name: "React Native", fill: 88, icon: Smartphone, color: "#7c5cd6" },
  { name: "TypeScript / JS", fill: 90, icon: Code2, color: "#e8a90c" },
  { name: "Tailwind CSS", fill: 90, icon: Palette, color: "#ff6b5e" },
  { name: "Redux / Zustand", fill: 84, icon: Layers, color: "#9b59d0" },
  { name: "Firebase", fill: 82, icon: Zap, color: "#f59e0b" },
  { name: "Node / Express", fill: 68, icon: Server, color: "#1da463" },
  { name: "MongoDB", fill: 72, icon: Database, color: "#2f9e44" },
];

const SKILL_GROUPS = [
  { title: "Front end", color: "#0e9fd8", items: ["React.js", "Redux Toolkit", "Zustand", "Context API", "Tailwind CSS", "Material UI", "HTML5", "CSS3"] },
  { title: "Mobile", color: "#7c5cd6", items: ["React Native (Android, iOS)", "React Navigation", "Firebase Cloud Messaging"] },
  { title: "Languages", color: "#e8a90c", items: ["JavaScript (ES6+)", "TypeScript"] },
  { title: "APIs & back end", color: "#1da463", items: ["REST APIs", "Axios", "Node.js & Express.js (working knowledge)", "MongoDB", "Firebase (Auth, Firestore, Storage)", "Razorpay", "UPI"] },
  { title: "Testing & tools", color: "#ff6b5e", items: ["Jest", "Git", "GitHub", "Xcode", "Android Studio", "Postman", "Agile", "GitHub Copilot", "Cursor"] },
];

const SKILL_FACTS: Record<string, string> = {
  "React.js": "Built a role-based Learning Management System in React.js + Redux Toolkit at Satellitekey — and raised its Lighthouse score from 68 to 92.",
  "Redux Toolkit": "Powers the role-based views and access control in the LMS Prateek built at Satellitekey.",
  "Zustand": "State management for ClinicApp — its auth store even has Jest unit tests.",
  "Tailwind CSS": "Used across the school website, client modules and this very portfolio.",
  "React Native (Android, iOS)": "Working with React Native since 2025 — ClinicApp and PatientApp both target Android and iOS.",
  "React Navigation": "Drives the screen flow in PatientApp: booking, records and vitals.",
  "Firebase Cloud Messaging": "Push notifications for ClinicApp, alongside Firebase Auth, Firestore and Storage.",
  "TypeScript": "ClinicApp and PatientApp are built with reusable TypeScript components.",
  "JavaScript (ES6+)": "The doctorApp client project: 50+ reusable React Native components in JavaScript.",
  "REST APIs": "Caching + lazy loading across 15+ REST APIs cut data-loading time by about 30%.",
  "MongoDB": "Part of the Eduverse stack, with React, Node.js, Express and JWT auth.",
  "Firebase (Auth, Firestore, Storage)": "The backbone of ClinicApp — auth, patient data, files and notifications.",
  "Razorpay": "ClinicApp takes payments through Razorpay and UPI.",
  "UPI": "UPI payments in ClinicApp — with Jest tests for the UPI helpers.",
  "Jest": "18 unit tests in ClinicApp, mocking native modules and fetch.",
  "GitHub Copilot": "AI-assisted workflows with Copilot and Cursor are part of the daily toolkit.",
  "Cursor": "AI-assisted workflows with Copilot and Cursor are part of the daily toolkit.",
};

function SkillGauge({ name, fill, icon: Icon, color, index }: (typeof CORE_SKILLS)[number] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setFilled(true); io.disconnect(); } }), { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="flex flex-col items-center gap-3">
      <div className="gauge-slosh wiggle-hover relative h-32 w-32 overflow-hidden rounded-full border-4 bg-white shadow-[0_16px_30px_-14px_rgba(6,60,100,.4)] sm:h-36 sm:w-36" style={{ borderColor: color }}>
        <div className="absolute bottom-0 left-0 w-full transition-[height] duration-[1600ms] ease-out"
          style={{ height: filled ? `${fill}%` : "0%", transitionDelay: `${index * 120}ms`, background: `linear-gradient(180deg,#6fe9f7,${color})` }}>
          <svg aria-hidden className="gauge-wave absolute -top-[13px] left-0 h-[16px] w-[200%]" viewBox="0 0 400 20" preserveAspectRatio="none">
            <path d="M0,12 C33,2 66,20 100,12 C133,4 166,20 200,12 C233,4 266,20 300,12 C333,4 366,20 400,12 L400,20 L0,20Z" fill="#6fe9f7" />
          </svg>
          <span className="bubble" style={{ left: "26%", width: 9, height: 9, animationDuration: "3.4s" }} />
          <span className="bubble" style={{ left: "62%", width: 6, height: 6, animationDuration: "2.7s", animationDelay: "1s" }} />
        </div>
        <div className="relative z-10 flex h-full items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-[0_8px_18px_rgba(6,60,100,.25)]">
            <Icon size={34} style={{ color }} strokeWidth={2.3} />
          </span>
        </div>
      </div>
      <span className="font-display text-center text-lg font-bold leading-tight text-[var(--ink)]">{name}</span>
    </div>
  );
}

const EXPERIENCE = [
  {
    role: "Independent Mobile Developer", org: "Self-directed", period: "May 2026 – Present", color: "#2ee6a8",
    points: ["Building ClinicApp and PatientApp, React Native healthcare apps, alongside other personal projects (see Projects)."],
  },
  {
    role: "Technical Coordinator (Web, Digital & Admin)", org: "Upasna Group", period: "Nov 2025 – Apr 2026", color: "#19c2d8",
    points: [
      "Built company web pages and lead-tracking workflows, reducing response turnaround by about 25% across 100+ client inquiries.",
      "Turned 20+ client requests into technical specifications and shipped responsive front-end updates.",
    ],
  },
  {
    role: "Front-End Developer", org: "Satellitekey I.T. Solutions Pvt. Ltd.", period: "Apr 2025 – Sep 2025", color: "#ff6b5e",
    points: [
      "Delivered 3 client modules across web and mobile using React Native, TypeScript and Tailwind CSS.",
      "Built a Learning Management System in React.js and Redux Toolkit, with separate views and access for each user role.",
      "Added caching and lazy loading across 15+ REST APIs, cutting data-loading time by about 30%.",
      "Raised web Lighthouse performance from 68 to 92 and fixed 40+ bugs from manual QA before release.",
      "Built 50+ reusable React Native components for the doctorApp client project (JavaScript, Tailwind CSS), covering core flows such as patient management, medical history and appointment scheduling.",
    ],
  },
  {
    role: "Freelance Front-End Developer", org: "Independent Clients", period: "Nov 2024 – Mar 2025", color: "#ffc93c",
    points: ["Developed a cross-platform React Native app and handled web and mobile projects from requirements to deployment."],
  },
  {
    role: "Web Developer", org: "V.S.P.K International School (Remote)", period: "Nov 2022 – Nov 2024", color: "#7c5cd6",
    points: [
      "Built and launched the school website with React.js and Tailwind CSS, improving page-load speed by about 35%.",
      "Added inquiry forms that collected 250+ admissions leads.",
    ],
  },
];

type ProjectCat = "mobile" | "web" | "fullstack";
const SMALL_PROJECTS: { title: string; kind: string; period: string; icon: typeof BookOpen; hue: string; bg: string; desc: string; tags: string[]; cats: ProjectCat[] }[] = [
  { title: "groove music player", kind: "Full-stack music player", period: "Oct 2026", icon: Disc3, hue: "#7c5cd6", bg: "linear-gradient(135deg,#ece4ff,#ffd9ec)",
    desc: "Full-stack JavaScript music player: a Node.js backend serves the browser UI, with a track library, persisted favorites and uploaded-track metadata, and audio streaming with byte-range support. Uploads up to 60MB — MP3, M4A, AAC, WAV, OGG, Opus, FLAC and WebM.",
    tags: ["JavaScript", "Node.js", "Byte-range streaming", "60MB uploads"], cats: ["web", "fullstack"] },
  { title: "ChatApp", kind: "React Native CLI", period: "Aug 2026 – Sep 2026", icon: MessageCircle, hue: "#1da463", bg: "linear-gradient(135deg,#dcfbe9,#c8f4ff)",
    desc: "WhatsApp-style React Native CLI app in JavaScript: chat list with search, avatars and unread badges, a gifted-chat conversation screen, new-chat/contacts and profile — with dark/light theme on local mock data, no backend.",
    tags: ["React Native CLI", "JavaScript", "gifted-chat", "Dark/light theme"], cats: ["mobile"] },
  { title: "EduVerse", kind: "Course platform", period: "May 2026 – Jul 2026", icon: BookOpen, hue: "#e8a90c", bg: "linear-gradient(135deg,#fff3d6,#ffe0a8)",
    desc: "Full-stack MERN course platform: course catalog with category filters, enrollment with progress tracking, and an admin dashboard for courses and users. Responsive React UI over a Node/Express REST API with MongoDB and JWT authentication.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"], cats: ["web", "fullstack"] },
  { title: "FitnessApp", kind: "React Native", period: "2026 – Present", icon: Dumbbell, hue: "#ff6b5e", bg: "linear-gradient(135deg,#ffe3de,#fff3d6)",
    desc: "Offline-first workout tracker with a timer and saved workout history.",
    tags: ["React Native", "Offline-first"], cats: ["mobile"] },
  { title: "MusicPlayer", kind: "React Native", period: "2026 – Present", icon: Music, hue: "#0e9fd8", bg: "linear-gradient(135deg,#d6f4ff,#ece4ff)",
    desc: "Audio player for Android and iOS with playlist controls. (Separate from the groove web player above.)",
    tags: ["React Native", "Android", "iOS"], cats: ["mobile"] },
  { title: "Hotel Management Application", kind: "Web app", period: "Jan 2025", icon: Hotel, hue: "#b07d2b", bg: "linear-gradient(135deg,#fff3d6,#ffe3de)",
    desc: "Real-time booking and reservations, guest personalization, automated front desk, housekeeping and maintenance tracking, plus analytics and reporting dashboards — built to apply advanced JavaScript, TypeScript, database query skills and React.js.",
    tags: ["React.js", "TypeScript", "JavaScript", "Analytics"], cats: ["web", "fullstack"] },
  { title: "Fast React Pizza Co. (Next Level)", kind: "Ordering web app", period: "Feb 2024 – Jul 2024", icon: Pizza, hue: "#e5484d", bg: "linear-gradient(135deg,#ffe3de,#fff3d6)",
    desc: "Two iterations (a Redux version, then the Next Level build): no-login ordering by name, dynamic menu from an API, cart, order with GPS address, priority orders at +20%, POST order submission, pay on delivery, and unique order ID tracking.",
    tags: ["React", "Redux", "REST API", "GPS address"], cats: ["web"] },
  { title: "User Behaviour Analytics for Intrusion Detection", kind: "ML / security", period: "Sep 2023 – Nov 2023", icon: ShieldAlert, hue: "#3178c6", bg: "linear-gradient(135deg,#dbeafe,#d6f4ff)",
    desc: "ML and statistical anomaly detection over user activity: learns a baseline of normal behavior and flags insider threats, compromised accounts and cyberattacks, with SIEM integration.",
    tags: ["Machine learning", "Anomaly detection", "SIEM"], cats: ["fullstack"] },
  { title: "Shraddha Makeup Studio & Training Institute", kind: "Website", period: "Jun 2020 – Jul 2020", icon: Scissors, hue: "#d6336c", bg: "linear-gradient(135deg,#ffd9ec,#fff3d6)",
    desc: "Website for a salon and training institute founded on 8 February 1988, with branches in Jaipur (2), Delhi and Alwar.",
    tags: ["Website", "Jaipur", "Delhi", "Alwar"], cats: ["web"] },
];

const EDUCATION = [
  { degree: "Master of Computer Applications (MCA)", school: "Jain (Deemed-to-be University), Bengaluru", period: "2021 – 2023", color: "#0e9fd8" },
  { degree: "Bachelor of Computer Applications (BCA)", school: "Poornima University, Jaipur", period: "2016 – 2020", color: "#ff6b5e" },
];

const CERTIFICATIONS = [
  { issuer: "Anthropic", name: "Claude Code in Action", when: "Dec 2026", color: "#ff8a5c" },
  { issuer: "Microsoft", name: "Generative AI and Agents", when: "Dec 2026", color: "#0e9fd8" },
  { issuer: "Microsoft", name: "Data Analytics", when: "Dec 2026", color: "#19c2d8" },
  { issuer: "HackerRank", name: "React · JavaScript · SQL", when: "", color: "#1da463" },
  { issuer: "OpenAI Academy", name: "AI Foundations", when: "", color: "#7c5cd6" },
  { issuer: "Forage", name: "Job simulations — Deloitte, PwC", when: "", color: "#e8a90c" },
];

const NAV = [
  { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" }, { id: "projects", label: "Projects" }, { id: "play", label: "Play" },
  { id: "education", label: "Education" }, { id: "contact", label: "Contact" },
];

const ROLES = ["Front-End Developer", "React Native Developer", "React.js Developer", "TypeScript Developer", "Mobile App Builder"];
const CONFETTI_COLORS = ["#19c2d8", "#ff6b5e", "#ffc93c", "#2ee6a8", "#ff8fb2", "#7c5cd6", "#ffffff"];

/* ---------------- app ---------------- */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState<"night" | "day">("night");
  const [progress, setProgress] = useState(0);
  const [subP, setSubP] = useState(0);
  const [splashes, setSplashes] = useState<{ id: number; x: number; y: number }[]>([]);
  const [confetti, setConfetti] = useState<{ id: number; pieces: { dx: number; dy: number; rot: number; color: string; size: number; round: boolean; delay: number }[] }[]>([]);
  const [rain, setRain] = useState(false);
  const [fishJump, setFishJump] = useState(0);
  const [chestOpen, setChestOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | ProjectCat>("all");
  const [flipped, setFlipped] = useState<string | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [clinicScreen, setClinicScreen] = useState(0);
  const [patientScreen, setPatientScreen] = useState(0);
  const [tank, setTank] = useState(65);
  const [fact, setFact] = useState<{ skill: string; text: string }>({
    skill: "Pick a skill chip",
    text: "Tap any skill chip above and Droplet will tell you where Prateek actually used it.",
  });
  const [typed, setTyped] = useState("");
  const [tickIdx, setTickIdx] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [formMsg, setFormMsg] = useState("");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const expRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const idemRef = useRef<string | null>(null);
  const logoClicks = useRef(0);

  const celebrate = () => {
    const id = Date.now() + Math.random();
    const pieces = Array.from({ length: 42 }, () => {
      const ang = Math.random() * Math.PI * 2;
      const dist = 130 + Math.random() * 320;
      return {
        dx: Math.cos(ang) * dist, dy: Math.sin(ang) * dist * 0.72 + 190,
        rot: Math.random() * 720 - 360, color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        size: 7 + Math.random() * 8, round: Math.random() < 0.45, delay: Math.random() * 0.12,
      };
    });
    setConfetti((c) => [...c.slice(-2), { id, pieces }]);
    setTimeout(() => setConfetti((c) => c.filter((x) => x.id !== id)), 1700);
  };

  const startRain = () => {
    setRain(true);
    setTimeout(() => setRain(false), 4600);
  };
  const rainDrops = useMemo(() => Array.from({ length: 46 }, (_, i) => ({
    left: (i * 37.7) % 100, delay: (i % 14) * 0.22, dur: 2.4 + (i % 7) * 0.35,
    size: 12 + (i % 5) * 6, star: i % 4 === 0,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  })), []);

  /* typewriter roles */
  useEffect(() => {
    let role = 0, chars = 0, deleting = false, timer: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = ROLES[role];
      if (!deleting) {
        chars++;
        setTyped(word.slice(0, chars));
        if (chars === word.length) { deleting = true; timer = setTimeout(step, 1700); return; }
        timer = setTimeout(step, 62);
      } else {
        chars--;
        setTyped(word.slice(0, chars));
        if (chars === 0) { deleting = false; role = (role + 1) % ROLES.length; timer = setTimeout(step, 320); return; }
        timer = setTimeout(step, 30);
      }
    };
    timer = setTimeout(step, 400);
    return () => clearTimeout(timer);
  }, []);

  /* tech ticker highlight sweep */
  useEffect(() => {
    const t = setInterval(() => setTickIdx((i) => (i + 1) % 12), 950);
    return () => clearInterval(t);
  }, []);

  /* scroll: active section, progress wave, submarine */
  useEffect(() => {
    const onScroll = () => {
      let current = "home";
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) current = n.id;
      }
      setActive(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      const exp = expRef.current;
      if (exp) {
        const r = exp.getBoundingClientRect();
        setSubP(Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top) / r.height)));
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* konami easter egg + occasional fish jump */
  useEffect(() => {
    const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      idx = e.key === seq[idx] ? idx + 1 : e.key === seq[0] ? 1 : 0;
      if (idx === seq.length) { idx = 0; startRain(); celebrate(); }
    };
    window.addEventListener("keydown", onKey);
    const fish = setInterval(() => setFishJump((f) => f + 1), 12000);
    const first = setTimeout(() => setFishJump(1), 5000);
    return () => { window.removeEventListener("keydown", onKey); clearInterval(fish); clearTimeout(first); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* water ripple canvas + droplet cursor */
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let w = 0, h = 0, raf = 0, last = 0;
    const ripples: { x: number; y: number; r: number; a: number }[] = [];
    const drops: { x: number; y: number; vx: number; vy: number; a: number }[] = [];
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    resize(); window.addEventListener("resize", resize);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMove = (e: PointerEvent) => {
      if (cursorRef.current) cursorRef.current.style.transform = `translate(${e.clientX - 9}px,${e.clientY - 4}px)`;
      const now = performance.now();
      if (!reduced && now - last > 90) { last = now; ripples.push({ x: e.clientX, y: e.clientY, r: 3, a: 0.5 }); }
    };
    const onDown = (e: PointerEvent) => {
      if (reduced) return;
      ripples.push({ x: e.clientX, y: e.clientY, r: 4, a: 0.85 }, { x: e.clientX, y: e.clientY, r: 1, a: 0.6 });
      for (let i = 0; i < 14; i++) {
        const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
        drops.push({ x: e.clientX, y: e.clientY, vx: Math.cos(ang) * (1.6 + Math.random() * 2.4), vy: Math.sin(ang) * (1.6 + Math.random() * 2.4) - 1.4, a: 1 });
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]; r.r += 1.5; r.a -= 0.012;
        if (r.a <= 0) { ripples.splice(i, 1); continue; }
        ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(80,215,245,${r.a})`; ctx.lineWidth = 2; ctx.stroke();
      }
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]; d.x += d.vx; d.y += d.vy; d.vy += 0.14; d.a -= 0.03;
        if (d.a <= 0) { drops.splice(i, 1); continue; }
        ctx.beginPath(); ctx.arc(d.x, d.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(90,220,250,${d.a})`; ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerdown", onDown); };
  }, []);

  const heroParallax = (e: MouseEvent) => {
    const el = heroRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const cardTilt = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget; const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 9;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  };
  const cardReset = (e: MouseEvent<HTMLElement>) => { e.currentTarget.style.transform = ""; };
  const cardSplash = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setSplashes((s) => [...s.slice(-5), { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setSplashes((s) => s.filter((x) => x.id !== id)), 800);
  };
  const splashLayer = (
    <>
      {splashes.map((s) => (
        <span key={s.id} aria-hidden className="pointer-events-none absolute z-20" style={{ left: s.x, top: s.y }}>
          {Array.from({ length: 10 }).map((_, k) => {
            const ang = (Math.PI * 2 * k) / 10;
            return <span key={k} className="splash-drop absolute h-2.5 w-2.5 rounded-full bg-cyan-400"
              style={{ "--dx": `${Math.cos(ang) * 64}px`, "--dy": `${Math.sin(ang) * 64 - 18}px` } as React.CSSProperties} />;
          })}
        </span>
      ))}
    </>
  );

  const logoClick = () => {
    logoClicks.current += 1;
    if (logoClicks.current >= 5) { logoClicks.current = 0; startRain(); celebrate(); }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (formState === "sending") return;
    if (!form.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email) || form.message.trim().length < 4) {
      setFormState("error"); setFormMsg("Please add your name, a valid email, and a short message."); return;
    }
    setFormState("sending"); setFormMsg("");
    if (!idemRef.current) idemRef.current = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    try {
      const created = await api("records.create", {
        collection: "messages",
        value: { name: form.name.trim(), email: form.email.trim(), message: form.message.trim(), sent_at: new Date().toISOString() },
        idempotency_key: idemRef.current,
      });
      const listed = await api("records.list", { collection: "messages", limit: 100 });
      const confirmed = (listed?.records ?? []).some((r: { id: string }) => r.id === created?.id);
      if (!confirmed) throw new Error("Your message could not be confirmed. Please try again.");
      idemRef.current = null;
      setFormState("sent");
      setFormMsg(`Splash! Thanks ${form.name.trim().split(" ")[0]} — your message landed safely. I'll reply soon.`);
      setForm({ name: "", email: "", message: "" });
      celebrate();
    } catch (err) {
      setFormState("error");
      setFormMsg(err instanceof Error ? err.message : "Something splashed wrong. Please try again.");
    }
  };

  const showClinic = filter === "all" || filter === "mobile";
  const showPatient = filter === "all" || filter === "mobile";
  const smallFiltered = SMALL_PROJECTS.filter((p) => filter === "all" || p.cats.includes(filter));
  const smallShown = filter === "all" && !showAllProjects ? smallFiltered.slice(0, 5) : smallFiltered;
  const day = theme === "day";

  const clinicScreens = [
    { label: "Dashboard", icon: Stethoscope, title: "ClinicApp", rows: ["Today's appointments", "Patient records", "Doctor availability"] },
    { label: "Appointments", icon: Calendar, title: "Appointments", rows: ["10:00 · Check-up", "11:30 · Follow-up", "12:15 · New patient"] },
    { label: "Billing", icon: Wallet, title: "Billing", rows: ["Razorpay checkout", "UPI payment", "PDF prescription"] },
  ];
  const patientScreens = [
    { label: "Book", icon: Calendar, title: "Book a visit", rows: ["Pick a doctor", "Choose a slot", "Confirm booking"] },
    { label: "Records", icon: FileText, title: "My records", rows: ["Prescriptions", "Visit history", "Reports"] },
    { label: "Vitals", icon: HeartPulse, title: "Vitals", rows: ["Heart rate chart", "Blood pressure", "Weight trend"] },
  ];

  return (
    <div data-safe-area-inset-root="true" className="min-h-screen overflow-x-clip bg-[var(--navy)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-40" />
      <div ref={cursorRef} aria-hidden className="cursor-drop pointer-events-none fixed left-0 top-0 z-50 h-[22px] w-[18px] bg-gradient-to-b from-cyan-200 to-cyan-500 opacity-80 shadow-[0_4px_10px_rgba(25,194,216,.5)]" style={{ transform: "translate(-100px,-100px)" }} />

      {/* confetti + rain + fish overlays */}
      {confetti.map((burst) => (
        <div key={burst.id} aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
          {burst.pieces.map((p, i) => (
            <span key={i} className="confetti-piece absolute left-1/2 top-[38%]"
              style={{
                width: p.size, height: p.round ? p.size : p.size * 0.55, background: p.color,
                borderRadius: p.round ? "50% 50% 50% 50% / 62% 62% 38% 38%" : 2,
                animationDelay: `${p.delay}s`,
                "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--rot": `${p.rot}deg`,
              } as React.CSSProperties} />
          ))}
        </div>
      ))}
      {rain && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[55] overflow-hidden">
          {rainDrops.map((d, i) => (
            <span key={i} className="rain-drop absolute top-0" style={{ left: `${d.left}%`, animationDelay: `${d.delay}s`, animationDuration: `${d.dur}s` }}>
              {d.star
                ? <Star size={d.size} fill={d.color} style={{ color: d.color }} />
                : <Droplets size={d.size} style={{ color: d.color }} fill={d.color} />}
            </span>
          ))}
        </div>
      )}
      {fishJump > 0 && (
        <span key={fishJump} aria-hidden className="fish-jump pointer-events-none fixed bottom-6 left-[8%] z-30 text-[#ff8a5c] drop-shadow-[0_8px_12px_rgba(6,60,100,.4)]">
          <Fish size={44} fill="currentColor" />
        </span>
      )}

      {/* ---------- nav ---------- */}
      <header data-safe-area-sticky-top="true" className="sticky z-30 border-b border-white/10 bg-[#06182e]/85 backdrop-blur-md"
        style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <a href="#home" onClick={logoClick} className="font-display flex items-center gap-2 text-xl font-extrabold text-white">
            <span className="blob flex h-10 w-10 items-center justify-center bg-gradient-to-br from-cyan-300 to-blue-600 text-white"><Waves size={20} /></span>
            Prateek<span className="water-text-light">.dev</span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`}
                className={`rounded-full px-3 py-2 text-sm font-extrabold transition-all ${active === n.id ? "bg-cyan-400 text-[#06263f] shadow-[0_6px_16px_rgba(34,211,238,.45)]" : "text-cyan-100/80 hover:bg-white/10 hover:text-white"}`}>
                {n.label}
              </a>
            ))}
            <button type="button" aria-label={day ? "Switch hero to night" : "Switch hero to day"} aria-pressed={day}
              onClick={() => setTheme(day ? "night" : "day")}
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-amber-300 transition hover:bg-white/20">
              {day ? <Moon size={19} /> : <Sun size={19} />}
            </button>
            <a href="#contact" onClick={celebrate} className="liquid-btn ml-2 rounded-full bg-[#ff6b5e] px-4 py-2 text-sm font-black text-white shadow-[0_8px_20px_rgba(255,107,94,.45)]">Hire Me</a>
          </nav>
          <span className="flex items-center gap-2 lg:hidden">
            <button type="button" aria-label={day ? "Switch hero to night" : "Switch hero to day"} aria-pressed={day}
              onClick={() => setTheme(day ? "night" : "day")}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-amber-300">
              {day ? <Moon size={19} /> : <Sun size={19} />}
            </button>
            <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)} className="rounded-full bg-white/10 p-2.5 text-white">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </span>
        </div>
        {menuOpen && (
          <nav aria-label="Sections mobile" className="bubble-pop border-t border-white/10 px-4 pb-4 pt-2 lg:hidden">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setMenuOpen(false)}
                className={`block rounded-2xl px-4 py-3 font-display text-lg font-bold ${active === n.id ? "bg-cyan-400 text-[#06263f]" : "text-cyan-50"}`}>
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => { setMenuOpen(false); celebrate(); }}
              className="font-display mt-2 block rounded-2xl bg-[#ff6b5e] px-4 py-3 text-center text-lg font-extrabold text-white">Hire Me</a>
            <span className="mt-3 flex gap-3">
              <a href="https://www.linkedin.com/in/prateekjain2302" target="_blank" rel="noopener" aria-label="Prateek Jain on LinkedIn (opens in a new tab)"
                className="font-display flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#0a66c2] px-4 py-3 font-extrabold text-white"><Linkedin size={18} /> LinkedIn</a>
              <a href="https://github.com/prateek2302" target="_blank" rel="noopener" aria-label="Prateek Jain on GitHub (opens in a new tab)"
                className="font-display flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 font-extrabold text-[#0b2a44]"><Github size={18} /> GitHub</a>
            </span>
          </nav>
        )}
        {/* scroll progress wave */}
        <div aria-hidden className="absolute inset-x-0 -bottom-[3px] h-[6px]">
          <div className="relative h-full rounded-r-full bg-gradient-to-r from-cyan-300 via-[#19c2d8] to-[#2ee6a8] transition-[width] duration-150"
            style={{ width: `${progress * 100}%` }}>
            <span className="absolute -right-1.5 -top-[5px] flex h-4 w-4 items-center justify-center rounded-full bg-cyan-300 text-[#06263f] shadow">
              <Droplets size={11} />
            </span>
          </div>
        </div>
      </header>

      {/* ---------- hero ---------- */}
      <section id="home" ref={heroRef} onMouseMove={heroParallax}
        className="relative overflow-hidden transition-[background] duration-700"
        style={{
          background: day
            ? "radial-gradient(1000px 520px at 82% -10%,#ffb25e 0%,transparent 55%),radial-gradient(800px 480px at 8% 110%,#1a7fb8 0%,transparent 55%),linear-gradient(180deg,#2b6ea8,#123f6e 62%,#0a2c4d)"
            : "radial-gradient(1100px 560px at 82% -10%,#14507e 0%,transparent 60%),radial-gradient(800px 480px at 8% 110%,#0b4a6e 0%,transparent 55%),linear-gradient(180deg,#06182e,#0a2c4d)",
        }}>
        <Bubbles />
        {day ? (
          <svg aria-hidden viewBox="0 0 120 120" className="absolute right-[7%] top-8 h-24 w-24 sm:h-28 sm:w-28">
            <g className="sun-rays" stroke="#ffc93c" strokeWidth="5" strokeLinecap="round">
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (Math.PI / 4) * i;
                return <line key={i} x1={60 + Math.cos(a) * 38} y1={60 + Math.sin(a) * 38} x2={60 + Math.cos(a) * 52} y2={60 + Math.sin(a) * 52} />;
              })}
            </g>
            <circle cx="60" cy="60" r="30" fill="#ffd93c" />
            <circle cx="50" cy="56" r="3.4" fill="#8a5a00" /><circle cx="70" cy="56" r="3.4" fill="#8a5a00" />
            <path d="M48 68 q12 10 24 0" stroke="#8a5a00" strokeWidth="4" fill="none" strokeLinecap="round" />
            <ellipse cx="42" cy="66" rx="5.5" ry="3.4" fill="#ff9d8a" /><ellipse cx="78" cy="66" rx="5.5" ry="3.4" fill="#ff9d8a" />
          </svg>
        ) : (
          <>
            <span aria-hidden className="absolute right-[9%] top-10 text-amber-200 drop-shadow-[0_0_18px_rgba(255,220,130,.8)]"><Moon size={52} fill="currentColor" /></span>
            <Star aria-hidden className="twinkle absolute left-[44%] top-16 text-amber-300" fill="currentColor" size={20} />
            <Star aria-hidden className="twinkle absolute left-[14%] top-[46%] text-amber-300/80" fill="currentColor" size={16} style={{ animationDelay: ".9s" } as React.CSSProperties} />
            <Star aria-hidden className="twinkle absolute left-[66%] top-24 text-white/90" fill="currentColor" size={14} style={{ animationDelay: "1.5s" } as React.CSSProperties} />
            <Star aria-hidden className="twinkle absolute left-[30%] top-10 text-cyan-200" fill="currentColor" size={13} style={{ animationDelay: ".4s" } as React.CSSProperties} />
          </>
        )}
        <Cloud aria-hidden className="floaty absolute left-[6%] top-14 text-white/15" size={76} fill="currentColor"
          style={{ transform: "translate(calc(var(--px,0)*-26px),0)" } as React.CSSProperties} />
        <Cloud aria-hidden className="floaty absolute right-[22%] top-32 text-white/10" size={52} fill="currentColor" style={{ animationDelay: "1.4s" } as React.CSSProperties} />

        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pb-4 pt-10 sm:px-6 lg:grid-cols-2 lg:pt-16">
          <div className="text-center lg:text-left" style={{ transform: "translate(calc(var(--px,0)*-10px),calc(var(--py,0)*-8px))" }}>
            <span className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="bubble-pop inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-1.5 text-sm font-black text-cyan-200">
                <MapPin size={15} /> Jaipur, Rajasthan, India
              </span>
              <a href="https://github.com/prateek2302" target="_blank" rel="noopener"
                className="bubble-pop liquid-btn inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-black text-[#0b2a44] [overflow-wrap:anywhere]">
                <Github size={15} /> prateek2302 (Prateek ) · GitHub
              </a>
            </span>
            <p className="font-display mt-6 text-xl font-bold text-cyan-200">Hey there, I'm</p>
            <h1 className="font-display text-[clamp(3rem,11vw,5.6rem)] font-extrabold leading-[.98] text-white">
              Prateek <span className="water-text-light">Jain</span>
            </h1>
            <p className="font-display mt-3 min-h-[2.2em] text-[clamp(1.25rem,4.5vw,1.8rem)] font-bold text-white/90 sm:min-h-[1.5em]">
              <span className="text-[#ffc93c]">{typed}</span>
              <span aria-hidden className="type-caret ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.14em] rounded bg-cyan-300" />
              <span className="sr-only">Front-End and Mobile Developer</span>
              <span className="block text-[.72em] font-bold text-white/75 sm:inline"> making splashes with React &amp; React Native</span>
            </p>
            <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2.5 rounded-3xl border border-cyan-300/25 bg-white/[.06] px-4 py-3 text-left text-[15px] font-bold leading-relaxed text-cyan-50 lg:mx-0 sm:text-base">
              <Github size={20} className="mt-0.5 shrink-0 text-cyan-300" />
              <span>Front-End Developer | React.js • React Native • TypeScript • JavaScript | Building responsive, high-performance web &amp; mobile apps 🚀</span>
            </p>
            <p className="mx-auto mt-4 max-w-xl text-base font-semibold leading-relaxed text-cyan-100/80 lg:mx-0 sm:text-lg">
              Around 3 years of web development, building role-based products in React.js and — since 2025 —
              React Native apps for Android and iOS. Currently building ClinicApp, a clinic management app
              with Firebase and Razorpay/UPI payments.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a href="#contact" onClick={celebrate} className="liquid-btn font-display inline-flex items-center gap-2 rounded-full bg-[#ff6b5e] px-7 py-3.5 text-lg font-extrabold text-white shadow-[0_14px_30px_-8px_rgba(255,107,94,.7)]">
                <Sparkles size={20} /> Hire Me
              </a>
              <a href="#projects" className="liquid-btn font-display rounded-full border-2 border-cyan-300/60 bg-white/5 px-7 py-3.5 text-lg font-extrabold text-cyan-100">
                Dive into my work
              </a>
              <a href="#play" className="liquid-btn font-display inline-flex items-center gap-2 rounded-full bg-[#ffc93c] px-6 py-3.5 text-lg font-extrabold text-[#5c3d00] shadow-[0_14px_30px_-10px_rgba(255,201,60,.8)]">
                <Play size={19} /> Play a game
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <a href="https://www.linkedin.com/in/prateekjain2302" target="_blank" rel="noopener" aria-label="Prateek Jain - Jaipur, Rajasthan, India | Professional Profile | LinkedIn" className="liquid-btn inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-4 py-2 text-sm font-black text-white"><Linkedin size={16} /> LinkedIn @prateekjain2302</a>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/15 px-3 py-2 text-sm font-black text-amber-200 ring-1 ring-amber-300/40"><Users size={15} /> 358 followers</span>
              <a href="https://github.com/prateek2302" target="_blank" rel="noopener" aria-label="prateek2302 (Prateek ) · GitHub" className="liquid-btn inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#0b2a44]"><Github size={16} /> GitHub @prateek2302</a>
              <a href="mailto:jainpj96@gmail.com" className="liquid-btn inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-black text-cyan-100 ring-1 ring-cyan-300/40"><Mail size={16} /> jainpj96@gmail.com</a>
              <a href="tel:+919929260046" className="liquid-btn inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-black text-cyan-100 ring-1 ring-cyan-300/40"><Phone size={16} /> +91 9929260046</a>
            </div>
            <div className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-4 lg:justify-start">
              {STATS.slice(0, 4).map((s) => (
                <div key={s.l} className="max-w-[130px] text-center lg:text-left">
                  <div className="font-display text-3xl font-extrabold text-white"><CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} /></div>
                  <div className="text-xs font-black uppercase tracking-wider text-cyan-200/70">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]" style={{ transform: "translate(calc(var(--px,0)*16px),calc(var(--py,0)*12px))" }}>
            <div aria-hidden className="blob absolute inset-6 bg-gradient-to-br from-cyan-400/35 via-blue-500/25 to-fuchsia-400/20" />
            <div aria-hidden className="spin-slower absolute inset-0 m-auto h-[86%] w-[86%] rounded-full border-[3px] border-dashed border-cyan-300/30" />
            <div className="bubble-pop absolute -top-1 left-0 z-20 sm:left-2" style={{ animationDelay: ".35s" }}>
              <div className="floaty relative rounded-3xl bg-white px-5 py-3 font-display text-lg font-extrabold text-[var(--ink)] shadow-xl" style={{ "--r": "-4deg" } as React.CSSProperties}>
                Hello! 👋 Drag my badges!
                <span aria-hidden className="absolute -bottom-2 right-8 h-5 w-5 rotate-45 bg-white" />
              </div>
            </div>
            <div className="relative z-10 flex justify-center pt-14"><CartoonDeveloper /></div>
            <DragBadge label="React" className="right-0 top-16" delay="0s">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0b2a44] shadow-xl ring-4 ring-cyan-300/50">
                <Atom className="spin-slow text-cyan-300" size={38} />
              </span>
            </DragBadge>
            <DragBadge label="Code" className="-left-1 bottom-28" delay=".8s">
              <span className="rounded-2xl bg-[#ffc93c] px-3.5 py-2 font-mono text-lg font-black text-[#5c3d00] shadow-xl">&lt;/&gt;</span>
            </DragBadge>
            <DragBadge label="React Native" className="bottom-8 right-2" delay="1.6s">
              <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-black text-[var(--ink)] shadow-xl">
                <Smartphone size={16} className="text-violet-500" /> React Native
              </span>
            </DragBadge>
            <DragBadge label="Firebase" className="left-4 top-36 hidden sm:block" delay="2.2s">
              <span className="flex items-center gap-1.5 rounded-full bg-[#123a5e] px-3.5 py-2 text-sm font-black text-amber-300 shadow-xl">
                <Zap size={16} /> Firebase
              </span>
            </DragBadge>
          </div>
        </div>

        <div className="relative z-10 flex justify-center pb-2">
          <a href="#about" aria-label="Scroll down to About" className="flex flex-col items-center gap-0.5 text-cyan-200/80 transition hover:text-white">
            <MousePointerClick size={18} /><ChevronDown className="animate-bounce" size={22} />
          </a>
        </div>
        <WaveDivider fill="#f2fbff" />
      </section>

      {/* skills ticker: highlight sweeps the stack (decorative; stack also listed in Skills) */}
      <div className="bg-[var(--surface)] px-4 py-4" aria-hidden="true">
        <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-2 gap-y-2 font-display text-base font-extrabold sm:text-lg">
          {["React.js", "React Native", "TypeScript", "Redux Toolkit", "Zustand", "Tailwind CSS", "Firebase", "REST APIs", "Node.js", "MongoDB", "Jest", "Razorpay"].map((s, i) => (
            <li key={s} className={`flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 transition-all duration-500 ${tickIdx === i ? "scale-110 bg-cyan-500 text-white shadow-[0_10px_22px_-8px_rgba(14,159,216,.9)]" : "text-cyan-800/50"}`}>
              {s}<Droplets size={14} className={tickIdx === i ? "text-white" : "text-cyan-300"} />
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- about ---------- */}
      <section id="about" className="relative overflow-hidden bg-[var(--surface)]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div className="relative mx-auto max-w-[380px]">
              <div aria-hidden className="blob absolute -inset-3 bg-gradient-to-br from-cyan-300 to-blue-500 opacity-90" />
              <div className="blob relative flex aspect-square flex-col items-center justify-center bg-[#0a2c4d] p-8 text-center">
                <span className="font-mono text-6xl font-black text-cyan-300">{"{ PJ }"}</span>
                <span className="font-display mt-3 text-xl font-bold text-white">Prateek Jain</span>
                <span className="mt-1 text-sm font-bold text-cyan-200/90">Front-End &amp; Mobile Developer</span>
                <span className="mt-1 flex items-center gap-1.5 text-sm font-bold text-cyan-200/80"><MapPin size={15} /> Jaipur, Rajasthan, India</span>
                <span className="mt-4 flex flex-wrap justify-center gap-2">
                  {["React.js", "React Native", "TypeScript"].map((t) => <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-cyan-100">{t}</span>)}
                </span>
              </div>
              <span aria-hidden className="floaty absolute -right-3 -top-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#ffc93c] shadow-lg"><Code2 className="text-[#5c3d00]" size={26} /></span>
              <span aria-hidden className="floaty absolute -bottom-3 -left-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#ff6b5e] shadow-lg" style={{ animationDelay: "1.2s" }}><Heart className="text-white" fill="currentColor" size={24} /></span>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan-100 px-4 py-1.5 text-xs font-black uppercase tracking-[.18em] text-cyan-800"><Droplets size={14} /> About me</span>
              <h2 className="font-display mt-4 text-[clamp(2rem,6vw,3.2rem)] font-extrabold leading-[1.05] text-[var(--ink)]">
                Fast interfaces, <span className="water-text">real numbers</span> behind them
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 text-lg font-semibold leading-relaxed text-[var(--muted)]">
                I'm a front-end and React Native developer with around 3 years of web development experience.
                At Satellitekey, I built a role-based Learning Management System in React.js, cut data-loading
                time by about 30% and raised Lighthouse performance from 68 to 92.
              </p>
              <p className="mt-4 text-lg font-semibold leading-relaxed text-[var(--muted)]">
                I've been working with React Native on Android and iOS since 2025, and I'm currently building
                ClinicApp — a clinic management app with Firebase and Razorpay/UPI payments — alongside
                PatientApp and other personal projects.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {STATS.map((s) => (
                  <div key={s.l} className="wiggle-hover rounded-3xl bg-white px-4 py-4 text-center shadow-[0_14px_28px_-16px_rgba(6,60,100,.4)]">
                    <div className="font-display text-2xl font-extrabold text-[var(--deep)]"><CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} /></div>
                    <div className="mt-0.5 text-xs font-black uppercase tracking-wide text-[var(--muted)]">{s.l}</div>
                  </div>
                ))}
                <a href="#experience" className="liquid-btn flex items-center justify-center rounded-3xl bg-[#0e9fd8] px-4 py-4 text-center font-display text-lg font-extrabold text-white shadow-[0_14px_28px_-14px_rgba(14,159,216,.8)]">
                  See experience →
                </a>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {[
                  { icon: Trophy, text: "Lighthouse 68 → 92", color: "#e8a90c" },
                  { icon: Zap, text: "30% faster loading", color: "#ff6b5e" },
                  { icon: Layers, text: "50+ reusable components", color: "#7c5cd6" },
                  { icon: Heart, text: "250+ admissions leads", color: "#1da463" },
                ].map((b) => (
                  <span key={b.text} className="wiggle-hover inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[var(--ink)] shadow-[0_10px_22px_-12px_rgba(6,60,100,.45)] ring-2" style={{ ["--tw-ring-color" as string]: `${b.color}55` }}>
                    <b.icon size={16} style={{ color: b.color }} /> {b.text}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- skills ---------- */}
      <section id="skills" className="relative overflow-hidden bg-[var(--surface)] pb-4">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <SectionHeading kicker="Skills" title="Filled to the brim with" accent="good stuff" />
          <Reveal delay={100}>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg font-semibold text-[var(--muted)]">
              My core tools, as water gauges — watch them fill as you scroll, hover to make them slosh,
              and tap any skill chip below for a true story.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {CORE_SKILLS.map((s, i) => <Reveal key={s.name} delay={i * 70}><SkillGauge {...s} index={i} /></Reveal>)}
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 100} className={i === 3 ? "lg:col-span-2" : ""}>
                <div className="h-full rounded-[26px] bg-white p-6 shadow-[0_18px_36px_-20px_rgba(6,60,100,.4)] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-[-.6deg]">
                  <h3 className="font-display flex items-center gap-2.5 text-xl font-extrabold text-[var(--ink)]">
                    <span aria-hidden className="blob flex h-9 w-9 shrink-0 items-center justify-center text-white" style={{ background: g.color }}><Droplets size={18} /></span>
                    {g.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <button key={t} type="button" aria-label={`Fun fact about ${t}`}
                        onClick={() => setFact({ skill: t, text: SKILL_FACTS[t] ?? `${t} — part of Prateek's everyday toolkit.` })}
                        className={`wiggle-hover rounded-full px-3.5 py-1.5 text-sm font-black text-[var(--ink)] ring-2 transition ${fact.skill === t ? "scale-105 shadow-md" : ""}`}
                        style={{ background: fact.skill === t ? `${g.color}40` : `${g.color}18`, ["--tw-ring-color" as string]: `${g.color}88` }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={200}>
              <div className="flex h-full flex-col items-start justify-center rounded-[26px] bg-[#0a2c4d] p-6 shadow-[0_18px_36px_-20px_rgba(6,60,100,.6)]">
                <Sparkles className="text-[#ffc93c]" size={30} />
                <p className="font-display mt-3 text-xl font-extrabold leading-snug text-white">Agile teams, Jest tests, and AI-assisted workflows with Copilot &amp; Cursor.</p>
                <a href="#projects" className="mt-3 font-black text-cyan-300 underline decoration-wavy underline-offset-4 hover:text-white">See them in action →</a>
              </div>
            </Reveal>
          </div>

          {/* fill-the-tank + fact bubble */}
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-[26px] bg-white p-6 shadow-[0_18px_36px_-20px_rgba(6,60,100,.4)] sm:p-7">
                <h3 className="font-display flex items-center gap-2.5 text-xl font-extrabold text-[var(--ink)]">
                  <span aria-hidden className="blob flex h-9 w-9 items-center justify-center bg-[#0e9fd8] text-white"><Waves size={18} /></span>
                  Fill the tank
                </h3>
                <div className="relative mx-auto mt-5 h-44 w-full max-w-sm overflow-hidden rounded-[22px] border-4 border-cyan-200 bg-cyan-50">
                  <div className="tank-water absolute bottom-0 left-0 w-full bg-gradient-to-b from-[#6fe9f7] to-[#0e7fb8]" style={{ height: `${tank}%` }}>
                    <svg aria-hidden className="gauge-wave absolute -top-[13px] left-0 h-[16px] w-[200%]" viewBox="0 0 400 20" preserveAspectRatio="none">
                      <path d="M0,12 C33,2 66,20 100,12 C133,4 166,20 200,12 C233,4 266,20 300,12 C333,4 366,20 400,12 L400,20 L0,20Z" fill="#6fe9f7" />
                    </svg>
                    <span className="bubble" style={{ left: "18%", width: 12, height: 12, animationDuration: "3.2s" }} />
                    <span className="bubble" style={{ left: "72%", width: 9, height: 9, animationDuration: "2.6s", animationDelay: ".8s" }} />
                    <span aria-hidden className="floaty absolute left-[16%] top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow"><Atom size={24} className="spin-slow text-[#0e9fd8]" /></span>
                    <span aria-hidden className="floaty absolute right-[16%] top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow" style={{ animationDelay: ".7s" }}><Smartphone size={22} className="text-violet-500" /></span>
                    <span aria-hidden className="floaty absolute left-[44%] top-8 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 font-mono text-sm font-black text-[#b07d2b] shadow" style={{ animationDelay: "1.3s" }}>TS</span>
                  </div>
                  <span className="font-display absolute inset-0 flex items-center justify-center text-4xl font-extrabold text-[var(--ink)]/70">{tank}%</span>
                </div>
                <label className="mt-5 block">
                  <span className="font-display font-bold text-[var(--ink)]">
                    Water level — {tank < 30 ? "just a puddle…" : tank < 70 ? "nice and splashy" : tank < 100 ? "nearly full!" : "full to the brim!"}
                  </span>
                  <input type="range" min={0} max={100} value={tank} aria-label="Tank water level"
                    onChange={(e) => setTank(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0e9fd8]" />
                </label>
                <button type="button" onClick={() => setTank(Math.floor(Math.random() * 101))}
                  className="liquid-btn font-display mt-3 self-start rounded-full bg-cyan-100 px-5 py-2 font-extrabold text-cyan-800">
                  Surprise me
                </button>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="relative flex h-full flex-col justify-center rounded-[26px] bg-[#0a2c4d] p-6 shadow-[0_18px_36px_-20px_rgba(6,60,100,.6)] sm:p-7">
                <Bubbles />
                <div key={fact.skill} className="bubble-pop relative rounded-[22px] bg-white p-6 shadow-xl">
                  <span aria-hidden className="absolute -bottom-2 left-10 h-5 w-5 rotate-45 bg-white" />
                  <p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0e7fb8]">
                    <Lightbulb size={16} className="text-[#e8a90c]" /> Skill fact
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-extrabold text-[var(--ink)]">{fact.skill}</h3>
                  <p className="mt-2 text-lg font-semibold leading-relaxed text-[var(--muted)]">{fact.text}</p>
                </div>
                <p className="relative mt-6 flex items-center gap-2 font-bold text-cyan-100/85">
                  <Droplets size={18} className="shrink-0 text-cyan-300" />
                  Droplet approves of every fact above — they're all from the real resume.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
        <WaveDivider fill="#0a2c4d" />
      </section>

      {/* ---------- experience ---------- */}
      <section id="experience" className="relative overflow-hidden bg-[linear-gradient(180deg,#0a2c4d,#06182e)]">
        <Bubbles />
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading dark kicker="Experience" title="Following the" accent="current" />
          <Reveal delay={100}>
            <p className="mx-auto mt-4 max-w-xl text-center text-lg font-semibold text-cyan-100/80">
              Keep scrolling — the little submarine travels the timeline with you.
            </p>
          </Reveal>
          <div ref={expRef} className="relative mt-14">
            <svg aria-hidden className="absolute left-[23px] top-0 h-full w-4 sm:left-1/2 sm:-translate-x-1/2" viewBox="0 0 16 800" preserveAspectRatio="none">
              <path d="M8 0 C 14 130, 2 260, 8 400 C 14 540, 2 670, 8 800" fill="none" stroke="#19c2d8" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 16" className="dash-flow" />
            </svg>
            {/* travelling submarine */}
            <div aria-hidden className="pointer-events-none absolute left-0 z-20 transition-[top] duration-200 ease-linear sm:left-1/2 sm:-translate-x-1/2"
              style={{ top: `calc(${subP * 100}% - 26px)` }}>
              <svg viewBox="0 0 96 56" className="sub-bob w-14 drop-shadow-[0_10px_16px_rgba(0,0,0,.45)] sm:w-20">
                <path d="M40 14 v-8 h14" stroke="#ffc93c" strokeWidth="6" fill="none" strokeLinecap="round" />
                <rect x="50" y="2" width="12" height="8" rx="3" fill="#ff6b5e" />
                <ellipse cx="48" cy="34" rx="42" ry="18" fill="#ffc93c" />
                <path d="M8 34 L-2 22 v24Z" fill="#f5a623" transform="translate(4,0)" />
                <circle cx="34" cy="34" r="7.5" fill="#bdf3ff" stroke="#0e7fb8" strokeWidth="3.5" />
                <circle cx="54" cy="34" r="7.5" fill="#bdf3ff" stroke="#0e7fb8" strokeWidth="3.5" />
                <circle cx="72" cy="34" r="5.5" fill="#bdf3ff" stroke="#0e7fb8" strokeWidth="3" />
                <circle cx="36" cy="31" r="2" fill="#fff" /><circle cx="56" cy="31" r="2" fill="#fff" />
                <path d="M30 48 q18 6 36 0" stroke="#e8a90c" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            <div className="space-y-8">
              {EXPERIENCE.map((j, i) => (
                <Reveal key={j.role + j.period} delay={60}>
                  <div className={`relative flex gap-4 sm:w-[calc(50%+2rem)] sm:gap-0 ${i % 2 ? "sm:ml-auto sm:pl-16" : "sm:pr-16 sm:-ml-8"}`}>
                    <span aria-hidden className={`z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-lg ring-4 ring-[#0a2c4d] sm:absolute sm:top-2 ${i % 2 ? "sm:left-2" : "sm:right-2"}`} style={{ background: j.color }}>
                      <Droplets size={22} />
                    </span>
                    <div className="min-w-0 flex-1 rounded-[24px] bg-white p-6 shadow-[0_20px_40px_-20px_rgba(0,0,0,.6)] transition-transform duration-300 hover:-translate-y-1.5">
                      <span className="inline-block rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider text-white" style={{ background: j.color }}>{j.period}</span>
                      <h3 className="font-display mt-2.5 text-xl font-extrabold leading-tight text-[var(--ink)] [overflow-wrap:anywhere]">{j.role}</h3>
                      <p className="font-black text-[var(--deep)]">{j.org}</p>
                      <ul className="mt-3 space-y-2">
                        {j.points.map((pt) => (
                          <li key={pt} className="flex gap-2 font-semibold leading-relaxed text-[var(--muted)]">
                            <Check size={18} strokeWidth={3.5} className="mt-1 shrink-0" style={{ color: j.color }} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <WaveDivider fill="#f2fbff" />
      </section>

      {/* ---------- projects ---------- */}
      <section id="projects" className="relative overflow-hidden bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading kicker="Projects" title="Recent" accent="splashes" />
          <Reveal delay={100}>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg font-semibold text-[var(--muted)]">
              10+ projects, newest first — healthcare apps I'm building now, plus favourites from the
              pool going back to 2020. Filter them, tap the phone screens, flip the small cards.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-9 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter projects">
              {([
                { id: "all", label: "All projects", icon: LayoutGrid },
                { id: "mobile", label: "Mobile", icon: Smartphone },
                { id: "web", label: "Web", icon: Globe },
                { id: "fullstack", label: "Full-stack", icon: Server },
              ] as const).map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => { setFilter(f.id); setShowAllProjects(false); }}
                  className={`liquid-btn font-display inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-extrabold transition ${filter === f.id ? "bg-[#0e9fd8] text-white shadow-[0_12px_26px_-10px_rgba(14,159,216,.8)]" : "bg-white text-[var(--ink)] ring-2 ring-cyan-100"}`}>
                  <f.icon size={17} /> {f.label}
                </button>
              ))}
            </div>
          </Reveal>

          {/* featured: ClinicApp */}
          {showClinic && (
            <Reveal key={`clinic-${filter}`} delay={80} className="mt-10">
              <article onMouseMove={cardTilt} onMouseLeave={cardReset} onClick={cardSplash}
                className="project-card group relative cursor-pointer overflow-hidden rounded-[30px] bg-white shadow-[0_28px_52px_-24px_rgba(6,60,100,.5)]">
                {splashLayer}
                <div className="grid md:grid-cols-[1fr_1.35fr]">
                  <div className="relative flex min-h-[340px] flex-col items-center justify-end overflow-hidden px-4 pt-12" style={{ background: "linear-gradient(150deg,#d6f4ff,#b8ecff 55%,#ffd9e2)" }}>
                    <span aria-hidden className="blob absolute -left-10 -top-12 h-40 w-40 bg-[#0e9fd8] opacity-30" />
                    <span aria-hidden className="blob absolute -right-8 top-16 h-24 w-24 bg-white/60" />
                    <Star aria-hidden className="twinkle absolute left-6 top-6 text-amber-400" fill="currentColor" size={24} />
                    <Sparkles aria-hidden className="twinkle absolute right-8 top-10 text-[#0e9fd8]" size={24} style={{ animationDelay: ".7s" } as React.CSSProperties} />
                    <span className="absolute left-5 top-5 z-10 rounded-full bg-[#ff6b5e] px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-white shadow-lg">★ Featured</span>
                    <div className="relative w-44 rounded-[26px] border-4 border-[#12314d] bg-white p-3 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-2deg]">
                      <div className="mx-auto mb-2.5 h-1.5 w-12 rounded-full bg-slate-300" />
                      <div key={clinicScreen} className="bubble-pop">
                        <div className="flex h-24 flex-col items-center justify-center gap-1 rounded-2xl bg-gradient-to-br from-cyan-100 to-rose-100">
                          {(() => { const Icon = clinicScreens[clinicScreen].icon; return <Icon size={42} className="text-[#0e7fb8]" />; })()}
                          <span className="font-display text-sm font-extrabold text-[var(--ink)]">{clinicScreens[clinicScreen].title}</span>
                        </div>
                        <div className="mt-3 space-y-2">
                          {clinicScreens[clinicScreen].rows.map((r) => (
                            <div key={r} className="flex items-center gap-2 rounded-full bg-cyan-50 px-2.5 py-1.5">
                              <span className="h-2 w-2 shrink-0 rounded-full bg-[#0e9fd8]" />
                              <span className="truncate text-[11px] font-black text-[var(--ink)]">{r}</span>
                            </div>
                          ))}
                          <div className="h-7 rounded-full bg-[#0e9fd8]" />
                        </div>
                      </div>
                    </div>
                    <div className="relative z-10 mb-4 mt-4 flex flex-wrap justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      {clinicScreens.map((s, i) => (
                        <button key={s.label} type="button" aria-pressed={clinicScreen === i} aria-label={`Show ClinicApp ${s.label} screen`}
                          onClick={() => setClinicScreen(i)}
                          className={`rounded-full px-3 py-1.5 text-xs font-black shadow transition ${clinicScreen === i ? "bg-[#12314d] text-white" : "bg-white/90 text-[var(--ink)] hover:bg-white"}`}>
                          {s.label}
                        </button>
                      ))}
                    </div>
                    <span aria-hidden className="floaty absolute bottom-24 left-4 z-10 hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-black text-[var(--ink)] shadow-lg sm:flex" style={{ "--r": "-5deg" } as React.CSSProperties}><CreditCard size={14} className="text-emerald-500" /> Razorpay / UPI</span>
                    <span aria-hidden className="floaty absolute bottom-40 right-4 z-10 hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-black text-[var(--ink)] shadow-lg sm:flex" style={{ "--r": "4deg", animationDelay: "1s" } as React.CSSProperties}><MessageCircle size={14} className="text-emerald-500" /> WhatsApp</span>
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-3xl font-extrabold text-[var(--ink)]">ClinicApp</h3>
                      <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-cyan-800">Nov 2026 – Present</span>
                    </div>
                    <p className="mt-1 font-black text-[var(--deep)]">Clinic management app — doctor, receptionist &amp; patient flows</p>
                    <ul className="mt-4 space-y-2.5">
                      {[
                        "10+ screens: a dashboard with stats, patients CRUD with search, an appointments calendar with upcoming / completed / cancelled status, doctors list and availability, prescriptions, and billing with invoices.",
                        "React Native 0.75.4 (CLI) with React Navigation 6, Zustand, an MMKV offline-ready store, Vector Icons and TypeScript.",
                        "Razorpay and UPI payments, shareable PDF prescriptions and WhatsApp messaging.",
                        "Firebase Auth, Firestore, Storage and Cloud Messaging, plus a Node.js API for authentication, patients and appointments.",
                        "18 Jest unit tests for the auth store, UPI and WhatsApp helpers and API client, mocking native modules and fetch.",
                      ].map((pt) => (
                        <li key={pt} className="flex gap-2 font-semibold leading-relaxed text-[var(--muted)]">
                          <Check size={18} strokeWidth={3.5} className="mt-1 shrink-0 text-[#0e9fd8]" /><span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {["React Native 0.75.4", "TypeScript", "React Navigation 6", "Zustand", "MMKV", "Node.js", "Firebase", "Razorpay", "Jest"].map((t) => (
                        <span key={t} className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-black text-cyan-800 ring-1 ring-cyan-100">{t}</span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href="https://github.com/prateek2302" target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()} aria-label="Prateek Jain on GitHub (opens in a new tab)" className="liquid-btn font-display inline-flex items-center gap-2 rounded-full bg-[#12314d] px-5 py-2.5 font-extrabold text-white"><Github size={17} /> GitHub <ExternalLink size={14} /></a>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-4 py-2.5 text-sm font-black text-rose-500"><FileText size={15} /> PDF prescriptions</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* PatientApp + small projects */}
          <div className="mt-7 grid gap-7 lg:grid-cols-2">
            {showPatient && (
              <Reveal key={`patient-${filter}`} delay={60}>
                <article onMouseMove={cardTilt} onMouseLeave={cardReset} onClick={cardSplash}
                  className="project-card group relative h-full cursor-pointer overflow-hidden rounded-[28px] bg-white shadow-[0_24px_44px_-22px_rgba(6,60,100,.45)]">
                  {splashLayer}
                  <div className="relative flex flex-col items-center overflow-hidden px-4 pt-8" style={{ background: "linear-gradient(135deg,#dcfbe9,#c8f4ff)" }}>
                    <span aria-hidden className="blob absolute -left-8 -top-10 h-32 w-32 bg-[#1da463] opacity-30" />
                    <span aria-hidden className="blob absolute -right-6 top-10 h-20 w-20 bg-white/50" />
                    <div className="relative w-36 rounded-[22px] border-4 border-[#12314d] bg-white p-2.5 shadow-xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[2deg]">
                      <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-slate-300" />
                      <div key={patientScreen} className="bubble-pop">
                        <div className="flex h-16 flex-col items-center justify-center gap-0.5 rounded-xl bg-gradient-to-br from-emerald-100 to-cyan-100">
                          {(() => { const Icon = patientScreens[patientScreen].icon; return <Icon size={32} className="text-[#1da463]" />; })()}
                          <span className="font-display text-xs font-extrabold text-[var(--ink)]">{patientScreens[patientScreen].title}</span>
                        </div>
                        {patientScreen === 2 ? (
                          <svg viewBox="0 0 100 30" className="mt-2 w-full" aria-hidden><path d="M2 16 H24 L32 5 L43 25 L51 16 H98" fill="none" stroke="#ff6b5e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        ) : (
                          <div className="mt-2 space-y-1.5">
                            {patientScreens[patientScreen].rows.map((r) => (
                              <div key={r} className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-1">
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1da463]" />
                                <span className="truncate text-[10px] font-black text-[var(--ink)]">{r}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="mt-2 h-5 rounded-full bg-[#1da463]" />
                      </div>
                    </div>
                    <div className="relative z-10 mb-4 mt-4 flex flex-wrap justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      {patientScreens.map((s, i) => (
                        <button key={s.label} type="button" aria-pressed={patientScreen === i} aria-label={`Show PatientApp ${s.label} screen`}
                          onClick={() => setPatientScreen(i)}
                          className={`rounded-full px-3 py-1.5 text-xs font-black shadow transition ${patientScreen === i ? "bg-[#14532d] text-white" : "bg-white/90 text-[var(--ink)] hover:bg-white"}`}>
                          {s.label}
                        </button>
                      ))}
                    </div>
                    <Star aria-hidden className="twinkle absolute left-6 top-6 text-amber-400" fill="currentColor" size={22} />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-extrabold text-[var(--ink)]">PatientApp</h3>
                      <span className="rounded-full px-3 py-1 text-xs font-black uppercase tracking-wide text-white" style={{ background: "#1da463" }}>Nov 2026 – Present</span>
                    </div>
                    <p className="mt-2.5 font-semibold leading-relaxed text-[var(--muted)]">
                      Android and iOS app with authentication, a dashboard, appointments, medical records,
                      vitals tracking and profile management — React Native CLI with TypeScript, CocoaPods,
                      React Navigation and reusable components.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["React Native CLI", "TypeScript", "React Navigation", "CocoaPods", "Android", "iOS"].map((t) => <span key={t} className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-black text-cyan-800 ring-1 ring-cyan-100">{t}</span>)}
                    </div>
                    <a href="https://github.com/prateek2302" target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()} aria-label="Prateek Jain on GitHub (opens in a new tab)" className="liquid-btn font-display mt-6 inline-flex items-center gap-2 rounded-full bg-[#1da463] px-5 py-2.5 font-extrabold text-white"><Github size={17} /> GitHub <ExternalLink size={14} /></a>
                  </div>
                </article>
              </Reveal>
            )}

            {smallShown.map((p, i) => {
                const isFlipped = flipped === p.title;
                return (
                  <Reveal key={`${filter}-${p.title}`} delay={i * 90}>
                    <div className="flip-scene h-[330px] sm:h-[258px]">
                      <div className={`flip-inner h-full ${isFlipped ? "is-flipped" : ""}`}>
                        {/* front */}
                        <article onMouseMove={cardTilt} onMouseLeave={cardReset}
                          onClick={(e) => { cardSplash(e); setFlipped(p.title); }}
                          className="project-card flip-face group absolute inset-0 flex cursor-pointer items-stretch overflow-hidden rounded-[26px] bg-white shadow-[0_20px_40px_-22px_rgba(6,60,100,.45)]">
                          {splashLayer}
                          <div className="relative flex w-24 shrink-0 items-center justify-center overflow-hidden sm:w-32" style={{ background: p.bg }}>
                            <span aria-hidden className="blob absolute -right-6 -top-8 h-20 w-20 opacity-30" style={{ background: p.hue }} />
                            <span className="relative flex h-16 w-16 items-center justify-center rounded-[20px] bg-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                              <p.icon size={34} style={{ color: p.hue }} />
                            </span>
                          </div>
                          <div className="min-w-0 flex-1 p-5">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <h3 className="font-display text-xl font-extrabold text-[var(--ink)]">{p.title}</h3>
                              <span className="text-xs font-black uppercase tracking-wide" style={{ color: p.hue }}>{p.kind} · {p.period}</span>
                            </div>
                            <p className="mt-1 line-clamp-5 font-semibold leading-relaxed text-[var(--muted)] sm:line-clamp-4">{p.desc}</p>
                            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black text-white" style={{ background: p.hue }}>
                              <RotateCcw size={13} /> Tap to flip
                            </p>
                          </div>
                        </article>
                        {/* back */}
                        <article onClick={() => setFlipped(null)}
                          className="flip-face flip-back absolute inset-0 cursor-pointer overflow-hidden rounded-[26px] p-5 text-white shadow-[0_20px_40px_-22px_rgba(6,60,100,.55)]"
                          style={{ background: `linear-gradient(140deg,${p.hue},#0a2c4d 130%)` }}>
                          <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/20"><p.icon size={24} /></span>
                            <div className="min-w-0">
                              <h3 className="font-display text-xl font-extrabold leading-tight">{p.title}</h3>
                              <p className="text-xs font-black uppercase tracking-wide text-white/75">{p.kind} · {p.period}</p>
                            </div>
                          </div>
                          <p className="mt-3 font-semibold leading-relaxed text-white/90">{p.desc}</p>
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            {p.tags.map((t) => <span key={t} className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-black">{t}</span>)}
                            <a href="https://github.com/prateek2302" target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()} aria-label="Prateek Jain on GitHub (opens in a new tab)"
                              className="liquid-btn ml-auto inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-black text-[var(--ink)]">
                              <Github size={15} /> GitHub <ExternalLink size={13} />
                            </a>
                          </div>
                          <p className="mt-3 text-xs font-black uppercase tracking-wide text-white/60">Tap card to flip back</p>
                        </article>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            {smallShown.length === 0 && !showClinic && (
              <p className="rounded-[26px] bg-white p-8 text-center font-bold text-[var(--muted)]">Nothing in this part of the pool yet.</p>
            )}
          </div>
          {filter === "all" && smallFiltered.length > 5 && (
            <div className="mt-9 text-center">
              <button type="button" aria-expanded={showAllProjects} onClick={() => setShowAllProjects((s) => !s)}
                className="liquid-btn font-display inline-flex items-center gap-2 rounded-full bg-[#12314d] px-7 py-3.5 text-lg font-extrabold text-white shadow-[0_16px_32px_-14px_rgba(6,60,100,.8)]">
                {showAllProjects ? "Show fewer projects" : `Show more projects (${smallFiltered.length - 5} more)`}
                <ChevronDown size={20} className={`transition-transform duration-300 ${showAllProjects ? "rotate-180" : ""}`} />
              </button>
            </div>
          )}
        </div>
        <WaveDivider fill="#0a2c4d" />
      </section>

      {/* ---------- play: game + pond ---------- */}
      <section id="play" className="relative overflow-hidden bg-[linear-gradient(180deg,#0a2c4d,#06182e)]">
        <Bubbles />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading dark kicker="Fun break" title="Take a" accent="splash break" />
          <Reveal delay={100}>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg font-semibold text-cyan-100/80">
              A 30-second bubble-popping game (high scores are saved), then a pond to ripple in.
              Recruiters get bonus points for beating the best score.
            </p>
          </Reveal>
          <Reveal delay={140} className="mt-11">
            <BubbleGame onCelebrate={celebrate} />
          </Reveal>
          <Reveal delay={120} className="mt-8">
            <Pond />
          </Reveal>
        </div>
        <WaveDivider fill="#f2fbff" />
      </section>

      {/* ---------- education & certifications ---------- */}
      <section id="education" className="relative overflow-hidden bg-[var(--surface)] pb-4">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <SectionHeading kicker="Education" title="Where I learned to" accent="swim" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {EDUCATION.map((e, i) => (
              <Reveal key={e.degree} delay={i * 120}>
                <div className="group flex h-full gap-5 rounded-[26px] bg-white p-6 shadow-[0_18px_36px_-20px_rgba(6,60,100,.4)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-[-.7deg] sm:p-7">
                  <span className="blob flex h-16 w-16 shrink-0 items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110" style={{ background: e.color }}>
                    <GraduationCap size={32} />
                  </span>
                  <div className="min-w-0">
                    <span className="rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider text-white" style={{ background: e.color }}>{e.period}</span>
                    <h3 className="font-display mt-2.5 text-xl font-extrabold leading-tight text-[var(--ink)]">{e.degree}</h3>
                    <p className="mt-1 font-bold text-[var(--muted)]">{e.school}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div id="certifications" className="mt-16">
            <SectionHeading kicker="Certifications" title="Badges from the" accent="deep end" />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((c, i) => (
                <Reveal key={c.issuer + c.name} delay={(i % 3) * 100}>
                  <div className="group flex h-full items-center gap-4 rounded-[24px] bg-white p-5 shadow-[0_16px_32px_-20px_rgba(6,60,100,.4)] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-[.7deg]">
                    <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white shadow-lg" style={{ background: c.color }}>
                      <Award size={27} />
                      <Star aria-hidden className="twinkle absolute -right-1.5 -top-1.5 text-amber-400" fill="currentColor" size={16} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-black uppercase tracking-widest" style={{ color: c.color }}>{c.issuer}{c.when ? ` · ${c.when}` : ""}</p>
                      <h3 className="font-display text-lg font-extrabold leading-tight text-[var(--ink)]">{c.name}</h3>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <WaveDivider fill="#0a2c4d" />
      </section>

      {/* ---------- contact ---------- */}
      <section id="contact" className="relative overflow-hidden bg-[linear-gradient(180deg,#0a2c4d,#06182e)]">
        <Bubbles />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-black uppercase tracking-[.18em] text-cyan-200"><Mail size={14} /> Contact</span>
              <h2 className="font-display mt-4 text-[clamp(2.2rem,6.5vw,3.6rem)] font-extrabold leading-[1.05] text-white">
                Let's make a <span className="water-text-light">splash</span> together
              </h2>
              <p className="mx-auto mt-4 max-w-md text-lg font-semibold leading-relaxed text-cyan-100/80 lg:mx-0">
                Got a web or mobile product to build, or a team that needs a front-end developer?
                Drop a message in the bottle — or reach me directly below.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <div className={`envelope-bob mx-auto mt-10 w-64 lg:mx-0 ${envelopeOpen ? "envelope-open" : ""}`} aria-hidden>
                <svg viewBox="0 0 260 190" className="w-full drop-shadow-[0_22px_28px_rgba(0,0,0,.4)]">
                  <g className="envelope-letter">
                    <rect x="42" y="34" width="176" height="118" rx="10" fill="#ffffff" />
                    <path d="M62 66 h90 M62 88 h136 M62 110 h110" stroke="#bfe9f5" strokeWidth="10" strokeLinecap="round" />
                    <text x="196" y="72" fontSize="26">👋</text>
                  </g>
                  <path d="M14 70 h232 v96 q0 14-14 14 h-204 q-14 0-14-14Z" fill="#19c2d8" />
                  <path d="M14 74 L130 150 L246 74 L246 166 q0 14-14 14 h-204 q-14 0-14-14Z" fill="#0e9fd8" />
                  <path d="M14 70 L130 146 L246 70" fill="none" stroke="#7fe7f7" strokeWidth="5" strokeLinejoin="round" />
                  <g className="envelope-flap"><path d="M14 70 L130 152 L246 70 L246 60 q0-12-12-12 h-208 q-12 0-12 12Z" fill="#35d0e8" /></g>
                  <circle cx="130" cy="122" r="17" fill="#ff6b5e" />
                  <path d="M130 110 c6 8 9 12 9 17 a9 9 0 1 1-18 0 c0-5 3-9 9-17Z" fill="#fff" />
                </svg>
              </div>
              <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
                <a href="mailto:jainpj96@gmail.com" className="liquid-btn inline-flex max-w-full items-center gap-2.5 rounded-full bg-white px-5 py-3 font-black text-[var(--ink)] shadow-lg [overflow-wrap:anywhere]"><Mail size={18} className="shrink-0 text-[#0e9fd8]" /> jainpj96@gmail.com</a>
                <a href="tel:+919929260046" className="liquid-btn inline-flex items-center gap-2.5 rounded-full bg-white/10 px-5 py-3 font-black text-cyan-50 ring-1 ring-cyan-300/40"><Phone size={18} className="text-cyan-300" /> +91 9929260046</a>
                <span className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-5 py-3 font-black text-cyan-50 ring-1 ring-cyan-300/40"><MapPin size={18} className="text-cyan-300" /> Jaipur, Rajasthan, India</span>
                <span className="flex flex-wrap justify-center gap-3 lg:justify-start">
                  <a href="https://www.linkedin.com/in/prateekjain2302" target="_blank" rel="noopener" aria-label="Prateek Jain on LinkedIn (opens in a new tab)" className="liquid-btn inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-5 py-3 font-black text-white"><Linkedin size={18} /> LinkedIn</a>
                  <a href="https://github.com/prateek2302" target="_blank" rel="noopener" aria-label="Prateek Jain on GitHub (opens in a new tab)" className="liquid-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-black text-[#0b2a44]"><Github size={18} /> GitHub</a>
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <form onSubmit={submit} onFocus={() => setEnvelopeOpen(true)} onBlur={() => setEnvelopeOpen(false)}
              className="relative rounded-[30px] bg-white p-6 shadow-[0_30px_60px_-24px_rgba(0,0,0,.6)] sm:p-8" noValidate>
              <span aria-hidden className="blob absolute -right-4 -top-4 flex h-14 w-14 items-center justify-center bg-[#ffc93c] shadow-lg"><Send size={24} className="text-[#5c3d00]" /></span>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="font-display font-bold text-[var(--ink)]">Your name</span>
                  <input value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); idemRef.current = null; }}
                    placeholder="Ada Lovelace" autoComplete="name"
                    className="mt-1.5 w-full rounded-2xl border-2 border-slate-200 bg-cyan-50/50 px-4 py-3 font-semibold text-[var(--ink)] placeholder:text-slate-400" />
                </label>
                <label className="block">
                  <span className="font-display font-bold text-[var(--ink)]">Email</span>
                  <input value={form.email} onChange={(e) => { setForm({ ...form, email: e.target.value }); idemRef.current = null; }}
                    placeholder="ada@example.com" type="email" autoComplete="email"
                    className="mt-1.5 w-full rounded-2xl border-2 border-slate-200 bg-cyan-50/50 px-4 py-3 font-semibold text-[var(--ink)] placeholder:text-slate-400" />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="font-display font-bold text-[var(--ink)]">Message</span>
                <textarea value={form.message} onChange={(e) => { setForm({ ...form, message: e.target.value }); idemRef.current = null; }}
                  placeholder="Hi Prateek! I have an idea for an app that…" rows={5}
                  className="mt-1.5 w-full resize-y rounded-2xl border-2 border-slate-200 bg-cyan-50/50 px-4 py-3 font-semibold text-[var(--ink)] placeholder:text-slate-400" />
              </label>
              <button type="submit" disabled={formState === "sending"}
                className="liquid-btn font-display relative mt-6 w-full rounded-full bg-[#ff6b5e] px-7 py-4 text-xl font-extrabold text-white shadow-[0_16px_32px_-10px_rgba(255,107,94,.8)] disabled:opacity-70">
                {formState === "sending" ? "Making waves…" : formState === "sent" ? "Sent with a splash! 💦" : "Send message"}
              </button>
              {formMsg && (
                <p role="status" className={`bubble-pop mt-4 rounded-2xl px-4 py-3 text-center font-extrabold ${formState === "sent" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>
                  {formMsg}
                </p>
              )}
            </form>
          </Reveal>
        </div>

        {/* find me online */}
        <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
          <SectionHeading dark kicker="Find me online" title="Two pools I" accent="swim in daily" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal>
              <a href="https://www.linkedin.com/in/prateekjain2302" target="_blank" rel="noopener"
                aria-label="Prateek Jain on LinkedIn, @prateekjain2302 (opens in a new tab)"
                className="group relative block h-full overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0a66c2] to-[#084a8a] p-6 text-white shadow-[0_24px_44px_-20px_rgba(0,0,0,.6)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-[-.6deg] sm:p-7">
                <span aria-hidden className="blob absolute -right-8 -top-10 h-36 w-36 bg-white/15" />
                <span aria-hidden className="floaty absolute bottom-6 right-6 text-white/25"><Droplets size={44} /></span>
                <span className="relative flex items-center gap-4">
                  <span className="blob flex h-16 w-16 shrink-0 items-center justify-center bg-white text-[#0a66c2] shadow-lg transition-transform duration-300 group-hover:scale-110"><Linkedin size={34} /></span>
                  <span className="min-w-0">
                    <span className="font-display block text-2xl font-extrabold leading-tight">LinkedIn</span>
                    <span className="block font-black text-cyan-100 [overflow-wrap:anywhere]">@prateekjain2302</span>
                  </span>
                  <ExternalLink className="ml-auto shrink-0 text-white/70 transition group-hover:text-white" size={22} />
                </span>
                <span className="relative mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-black"><Users size={15} /> 358 followers</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-black"><MapPin size={15} /> Jaipur, Rajasthan, India</span>
                </span>
                <span className="relative mt-4 block font-semibold leading-relaxed text-cyan-50/90">
                  Experience, projects and certifications — the full professional story, kept up to date.
                </span>
                <span className="relative mt-3 block text-sm font-bold text-cyan-100/80 [overflow-wrap:anywhere]">
                  Prateek Jain - Jaipur, Rajasthan, India | Professional Profile | LinkedIn
                </span>
                <span className="font-display relative mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-extrabold text-[#0a66c2] shadow">
                  Connect on LinkedIn <ExternalLink size={16} />
                </span>
              </a>
            </Reveal>
            <Reveal delay={120}>
              <a href="https://github.com/prateek2302" target="_blank" rel="noopener"
                aria-label="Prateek Jain on GitHub, @prateek2302 (opens in a new tab)"
                className="group relative block h-full overflow-hidden rounded-[28px] bg-white p-6 text-[var(--ink)] shadow-[0_24px_44px_-20px_rgba(0,0,0,.6)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-[.6deg] sm:p-7">
                <span aria-hidden className="blob absolute -right-8 -top-10 h-36 w-36 bg-cyan-100" />
                <span aria-hidden className="floaty absolute bottom-6 right-6 text-cyan-200" style={{ animationDelay: ".8s" }}><Code2 size={44} /></span>
                <span className="relative flex items-center gap-4">
                  <span className="blob flex h-16 w-16 shrink-0 items-center justify-center bg-[#12314d] text-white shadow-lg transition-transform duration-300 group-hover:scale-110"><Github size={34} /></span>
                  <span className="min-w-0">
                    <span className="font-display block text-2xl font-extrabold leading-tight">GitHub</span>
                    <span className="block font-black text-[var(--deep)] [overflow-wrap:anywhere]">@prateek2302</span>
                  </span>
                  <ExternalLink className="ml-auto shrink-0 text-slate-400 transition group-hover:text-[var(--ink)]" size={22} />
                </span>
                <span className="relative mt-5 block rounded-2xl bg-cyan-50 px-4 py-3 font-bold leading-relaxed text-[var(--ink)]">
                  Front-End Developer | React.js • React Native • TypeScript • JavaScript | Building responsive, high-performance web &amp; mobile apps 🚀
                </span>
                <span className="relative mt-3 block text-sm font-bold text-[var(--muted)] [overflow-wrap:anywhere]">
                  prateek2302 (Prateek ) · GitHub
                </span>
                <span className="font-display relative mt-5 inline-flex items-center gap-2 rounded-full bg-[#12314d] px-5 py-2.5 font-extrabold text-white shadow">
                  View GitHub profile <ExternalLink size={16} />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- footer ---------- */}
      <footer className="relative bg-[#04101f]">
        <WaveDivider fill="#0a2c4d" flip className="bg-[#06182e]" />
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 pb-24 pt-2 text-center sm:px-6">
          <a href="#home" onClick={logoClick} className="font-display flex items-center gap-2 text-2xl font-extrabold text-white">
            <span className="blob flex h-10 w-10 items-center justify-center bg-gradient-to-br from-cyan-300 to-blue-600"><Waves size={20} /></span>
            Prateek<span className="water-text-light">.dev</span>
          </a>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {NAV.map((n) => <a key={n.id} href={`#${n.id}`} className="font-extrabold text-cyan-100/70 transition hover:text-white">{n.label}</a>)}
            <a href="#certifications" className="font-extrabold text-cyan-100/70 transition hover:text-white">Certifications</a>
          </nav>
          <span className="flex flex-wrap justify-center gap-3">
            <a href="https://www.linkedin.com/in/prateekjain2302" target="_blank" rel="noopener" aria-label="Prateek Jain on LinkedIn (opens in a new tab)"
              className="liquid-btn inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-5 py-2.5 font-black text-white"><Linkedin size={17} /> LinkedIn · 358 followers</a>
            <a href="https://github.com/prateek2302" target="_blank" rel="noopener" aria-label="Prateek Jain on GitHub (opens in a new tab)"
              className="liquid-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-black text-[#0b2a44]"><Github size={17} /> GitHub @prateek2302</a>
          </span>
          <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 font-semibold text-cyan-100/60">
            <a href="mailto:jainpj96@gmail.com" className="inline-flex items-center gap-1.5 hover:text-white"><Mail size={15} /> jainpj96@gmail.com</a>
            <a href="tel:+919929260046" className="inline-flex items-center gap-1.5 hover:text-white"><Phone size={15} /> +91 9929260046</a>
            <span className="inline-flex items-center gap-1.5"><MapPin size={15} /> Jaipur, Rajasthan, India</span>
          </p>
          <p className="flex items-center gap-1.5 font-semibold text-cyan-100/50">
            <Briefcase size={15} /> Front-End &amp; Mobile Developer · React.js · React Native
          </p>

          {/* treasure chest easter egg */}
          <div className="mt-2 flex flex-col items-center">
            <button type="button" aria-label={chestOpen ? "Close the treasure chest" : "Open the treasure chest"}
              aria-expanded={chestOpen}
              onClick={() => { if (!chestOpen) celebrate(); setChestOpen((o) => !o); }}
              className={`${chestOpen ? "" : "chest-glow"} relative h-[86px] w-28 rounded-[20px] transition-transform hover:scale-105 active:scale-95`}>
              <span aria-hidden className="absolute inset-x-2 bottom-0 h-12 rounded-b-[16px] rounded-t-md bg-gradient-to-b from-[#a16207] to-[#713f12] shadow-lg" />
              <span aria-hidden className="absolute bottom-0 left-1/2 h-12 w-4 -translate-x-1/2 bg-[#ffc93c]" />
              <span aria-hidden className="absolute inset-x-2 bottom-0 h-12 overflow-hidden rounded-b-[16px]">
                <span className={`absolute inset-x-4 top-1 flex justify-center gap-1 transition-all duration-500 ${chestOpen ? "-translate-y-1 opacity-100" : "translate-y-4 opacity-0"}`}>
                  <Gem size={18} className="text-cyan-300" /><Star size={16} fill="#ffc93c" className="text-[#ffc93c]" /><Gem size={18} className="text-rose-300" />
                </span>
              </span>
              <span aria-hidden className="absolute inset-x-1 bottom-11 h-10 origin-bottom rounded-t-[44px] bg-gradient-to-b from-[#ca8a04] to-[#854d0e] shadow-md transition-transform duration-500"
                style={{ transform: chestOpen ? "rotate(-38deg) translateY(-8px)" : "none" }} />
              <span aria-hidden className="absolute bottom-8 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-[#ffc93c] shadow ring-2 ring-[#b45309]">
                <span className="h-3 w-2 rounded-full bg-[#713f12]" />
              </span>
            </button>
            <span className="mt-1.5 text-sm font-black text-cyan-100/50">{chestOpen ? "You found it!" : "Psst… what's in the chest?"}</span>
            {chestOpen && (
              <p className="bubble-pop mt-3 max-w-sm rounded-3xl bg-white px-5 py-4 font-bold leading-relaxed text-[var(--ink)] shadow-xl">
                The real treasure? A developer who ships.{" "}
                <a href="mailto:jainpj96@gmail.com" className="font-black text-[#0e7fb8] underline decoration-wavy underline-offset-4">jainpj96@gmail.com</a>
              </p>
            )}
          </div>

          <p className="text-sm font-semibold text-cyan-100/40">© {new Date().getFullYear()} Prateek Jain. Click anywhere — go on, make a splash.</p>
        </div>
      </footer>

      <Mascot active={active} />
    </div>
  );
}
