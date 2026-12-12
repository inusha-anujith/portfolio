"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";
import PortraitReveal from "@/components/PortraitReveal";

/* ── Slowly drifting, twinkling stars drawn on a <canvas> ── */
function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, t = 0, raf = 0;
    let stars: { x: number; y: number; z: number; tw: number }[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 5200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1, // depth: closer stars are bigger and faster
        tw: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!reduce) {
          s.y -= s.z * 0.12;
          if (s.y < -2) { s.y = h + 2; s.x = Math.random() * w; }
        }
        const alpha = 0.25 + 0.55 * s.z * (0.6 + 0.4 * Math.sin(t * 1.5 + s.tw));
        ctx.fillStyle = `rgba(170, 205, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.z * 1.25, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="stars" aria-hidden="true" />;
}

/* ── Types a word, deletes it, types the next one ── */
function Typer({ words }: { words: string[] }) {
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0, j = 0, deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[i];
      j += deleting ? -1 : 1;
      setText(word.slice(0, j));

      let delay = deleting ? 35 : 65;
      if (!deleting && j === word.length) { deleting = true; delay = 1700; }      // pause on full word
      else if (deleting && j === 0) { deleting = false; i = (i + 1) % words.length; delay = 350; }

      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span className="typer">
      {text}
      <span className="caret" />
    </span>
  );
}

/* ── Live Sri Lanka time ── */
function Clock() {
  const [now, setNow] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Colombo", hour: "2-digit", minute: "2-digit", second: "2-digit",
    });
    const update = () => setNow(fmt.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return <span>{now || "--:--:--"} GMT+5:30</span>;
}

/* ── The Hero section ── */
export default function Hero() {
  return (
    <section className="hero" id="top">
      <StarField />
      <div className="hero__aurora" aria-hidden="true" />
      <div className="hero__giant" aria-hidden="true">
        <span>{profile.first.toUpperCase()}</span>
      </div>

      {/* Left: status, name, typing line */}
      <div className="hero__left">
        <p className="status mono">
          <span className="pulse" />
          {profile.status}
        </p>
         <p className="hero__hello">Hi, I&apos;m</p>
        <h1 className="hero__title">
          <span className="hero__first">{profile.first}</span>
          <span className="hero__last">{profile.last}.</span>
        </h1>
        <p className="hero__sub mono">
          <span className="dim">~/building</span> <span className="accent">›</span>{" "}
          <Typer words={profile.roles} />
        </p>
      </div>

        {/* Centre: portrait with hover icons */}
      <div className="hero__photo">
        <PortraitReveal src={profile.photo} alt={`Portrait of ${profile.name}`} />
      </div>

      {/* Right: short intro + buttons */}
      <div className="hero__right">
        <p>
          {profile.role} and IT &amp; Management undergraduate at the{" "}
          <b>University of Moratuwa</b>.
        </p>
        <div className="hero__cta">
          <a href="#projects" className="btn btn--primary">See my work</a>
          <a href="#contact" className="btn">Get in touch</a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="hero__meta">
        <span>{profile.location} · <Clock /></span>
        <span className="scrollcue">Scroll <i /></span>
      </div>
    </section>
  );
}