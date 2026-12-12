"use client";

import { useEffect, useRef, useState } from "react";
import {
  Brain, Lightbulb, Puzzle, Sparkles, BookOpen, Code, Coffee, Atom, Leaf, Server,
  Database, Network, ShieldCheck, GitBranch, Container, FlaskConical, Gauge, Car,
  Box, PenTool, TrendingUp, Clapperboard, Users, Workflow, type LucideIcon,
} from "lucide-react";
import { passions } from "@/lib/data";

// icon name (used in data.ts) → icon component
const ICONS: Record<string, LucideIcon> = {
  brain: Brain, bulb: Lightbulb, puzzle: Puzzle, sparkles: Sparkles, book: BookOpen,
  code: Code, coffee: Coffee, atom: Atom, leaf: Leaf, server: Server, database: Database,
  network: Network, shield: ShieldCheck, git: GitBranch, container: Container,
  flask: FlaskConical, gauge: Gauge, car: Car, box: Box, pen: PenTool, chart: TrendingUp,
  clapperboard: Clapperboard, users: Users, workflow: Workflow,
};

// lens radius in px. Keep in sync with --r in globals.css
const lensRadius = () => (window.innerWidth <= 680 ? 85 : 120);

export default function PortraitReveal({ src, alt }: { src: string; alt: string }) {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // Called on every mouse move. Runs at most once per screen refresh,
  // so the lens sticks to the cursor with no lag.
  const update = (clientX: number, clientY: number) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const box = ref.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;

      // 1. move the lens
      box.style.setProperty("--mx", `${mx}px`);
      box.style.setProperty("--my", `${my}px`);

      // 2. show only the items whose icon is inside the lens
      const radius = lensRadius() - 12;
      box.querySelectorAll<HTMLElement>(".xray__item").forEach((el) => {
        const x = (Number(el.dataset.x) / 100) * rect.width;
        const y = (Number(el.dataset.y) / 100) * rect.height;
        el.classList.toggle("is-in", Math.hypot(x - mx, y - my) < radius);
      });
    });
  };

  const hide = () => {
    setOn(false);
    ref.current?.querySelectorAll(".xray__item.is-in").forEach((el) => el.classList.remove("is-in"));
  };

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // your cut-out photo is used as a stencil, so the blueprint only shows on your body
  const stencil = `url(${src}), linear-gradient(180deg, #000 70%, transparent 100%)`;

  return (
    <div
      ref={ref}
      className={`portrait ${on ? "portrait--on" : ""}`}
      onPointerEnter={(e) => { setOn(true); update(e.clientX, e.clientY); }}
      onPointerMove={(e) => update(e.clientX, e.clientY)}
      onPointerDown={(e) => { setOn(true); update(e.clientX, e.clientY); }} /* tap on phones */
      onPointerLeave={hide}
      aria-label="Portrait. Move your cursor over it to see what I'm made of."
    >
      {/* 1. your normal photo */}
      <img src={src} alt={alt} draggable={false} />

      {/* 2. blueprint background: cut to your body shape and to the lens circle */}
      <div className="xray" style={{ maskImage: stencil, WebkitMaskImage: stencil }} aria-hidden="true" />

           {/* 3. icon + name pills: NOT cut, each fades in fully when the lens reaches it */}
      <div className="xray__items" aria-hidden="true">
        {passions.map((p, i) => {
          const Icon = ICONS[p.icon] ?? Sparkles;
          return (
            <span
              key={p.label}
              data-x={p.x}
              data-y={p.y}
              className={`xray__item xray__item--${p.group}`}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                ["--float" as string]: `${2.6 + (i % 5) * 0.45}s`, // each floats at its own speed
                ["--fdelay" as string]: `${-(i % 7) * 0.4}s`,      // and starts at a different moment
              }}
            >
              <span className="xray__icon"><Icon size={14} strokeWidth={2} /></span>
              <span className="xray__label">{p.label}</span>
            </span>
          );
        })}
      </div>

      {/* 4. glowing ring */}
      <div className="lens" aria-hidden="true" />

      <span className="portrait__hint">
        <span className="pulse" />
        <span className="hint-mouse">Hover to see inside</span>
        <span className="hint-touch">Tap to see inside</span>
      </span>

      {/* list for screen readers */}
      <ul className="sr-only">
        {passions.map((p) => <li key={p.label}>{p.label}</li>)}
      </ul>
    </div>
  );
}