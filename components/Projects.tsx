import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <p className="eyebrow reveal"><span>04</span> Selected work</p>
      <h2 className="display reveal">
        Things I&apos;ve <span className="gradient-text">built.</span>
      </h2>

      <div className="projects">
        {projects.map((p, i) => (
          <article
            key={p.name}
            className="project reveal"
            style={{ ["--pa" as string]: p.accent }}
          >
            {/* Clickable showcase: opens the GitHub repo in a new tab */}
            <a
              className="window"
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.name}: view the code on GitHub`}
            >
              <div className="window__bar">
                <i /><i /><i />
                <span>{p.name}</span>
                <em>{String(i + 1).padStart(2, "0")}</em>
              </div>
              <div className="window__body">
                <img src={p.image} alt={`${p.name}: ${p.tagline}`} loading="lazy" />
                <span className="window__cta">View code on GitHub ↗</span>
              </div>
            </a>

            {/* Details under the image */}
            <div className="project__info">
              <div>
                <div className="project__meta">
                  <span>{p.kind}</span>
                  {p.status && <span className="project__status">{p.status}</span>}
                </div>
                <h3>What I built</h3>
                <ul className="project__points">
                  {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>

              <div className="project__side">
                <div className="chips">
                  {p.stack.map((s) => <span key={s}>{s}</span>)}
                </div>
                <div className="project__links">
                  {p.links.map((l) => (
                    <a key={l.href} className="btn btn--sm" href={l.href} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}