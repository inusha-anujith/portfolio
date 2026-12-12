"use client";

import { useEffect, useRef } from "react";
import { journey, education } from "@/lib/data";

export default function Journey() {
  const timeline = useRef<HTMLDivElement>(null);

  // fill the glowing line as the timeline scrolls past the middle of the screen
  useEffect(() => {
    const el = timeline.current!;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      el.style.setProperty("--fill", String(progress));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="journey" className="section">
      <p className="eyebrow reveal"><span>03</span> Journey</p>
      <h2 className="display reveal">The story <span className="gradient-text">so far.</span></h2>

      <div className="journey" ref={timeline}>
        <div className="journey__line" aria-hidden="true" />
        {journey.map((stop, i) => (
          <article key={stop.title} className={`stop reveal ${i % 2 ? "stop--right" : ""}`}>
            <span className="stop__dot" aria-hidden="true" />
            <div className="stop__card card">
              <span className="stop__when">{stop.when}</span>
              <h3>{stop.title}</h3>
              <span className="stop__where">{stop.where}</span>
              <p>{stop.text}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Education card */}
      <div id="education" className="edu card reveal">
        <div className="edu__crest" aria-hidden="true">UoM</div>
        <div>
          <span className="dim edu__years">{education.years} · Sri Lanka</span>
          <h3>{education.degree}</h3>
          <p className="edu__school">{education.school}</p>
                <p className="dim" style={{ fontSize: 13, marginBottom: 8 }}>Key modules</p>
          <div className="chips">
            {education.focus.map((f) => <span key={f}>{f}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}