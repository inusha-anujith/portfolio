import { models, dashboards } from "@/lib/data";
import ModelViewer from "@/components/ModelViewer";

export default function Lab() {
  return (
    <section id="lab" className="section">
      <p className="eyebrow reveal"><span>05</span> Creative lab</p>
      <h2 className="display reveal">
        Beyond the code: <span className="gradient-text">3D</span> &amp;{" "}
        <span className="gradient-text">data.</span>
      </h2>

      {/* Blender models */}
      <div className="lab__head reveal">
        <span className="lab__tag">Blender · 3D</span>
        <h3>Modelled, shaded and lit in Blender</h3>
        <p>These are my actual models, live in your browser. Drag to spin them.</p>
      </div>
      <div className="lab__grid">
        {models.map((m) => (
          <figure key={m.file} className="lab__item card reveal">
            <ModelViewer file={m.file} />
            <figcaption><b>{m.title}</b><span>{m.note}</span></figcaption>
          </figure>
        ))}
      </div>

      {/* Power BI dashboards */}
      <div className="lab__head reveal">
        <span className="lab__tag">Power BI · Data</span>
        <h3>Dashboards that tell a story</h3>
        <p>Clean data models, useful KPIs and visuals that answer real questions. Click a dashboard to open it.</p>
      </div>
            <div className="lab__grid">
        {dashboards.map((d, i) => (
          <figure key={d.src} className="lab__item reveal" style={{ ["--pa" as string]: d.accent }}>
            <a
              className="window"
              href={d.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${d.title}: ${d.cta}`}
            >
              <div className="window__bar">
                <i /><i /><i />
                <span>Power BI</span>
                <em>{String(i + 1).padStart(2, "0")}</em>
              </div>
              <div className="window__body">
                <img src={d.src} alt={d.title} loading="lazy" />
                <span className="window__cta">{d.cta}</span>
              </div>
            </a>
            <figcaption><b>{d.title}</b><span>{d.note}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}