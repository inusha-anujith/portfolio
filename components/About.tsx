import { profile, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section">
      <p className="eyebrow reveal"><span>01</span> About</p>

      <h2 className="display reveal" style={{ maxWidth: "22ch" }}>
        I build the <span className="gradient-text">invisible</span> parts of software and make the
        visible ones <span className="gradient-text">feel right.</span>
      </h2>

      <div className="about__grid">
        <div className="about__text reveal">
          <p>{profile.summary}</p>
          <p>{profile.summary2}</p>
        </div>

        {/* "me" written as code */}
        <div className="codecard card reveal mono" aria-label="Profile summary as code">
          <div className="codecard__bar"><i /><i /><i /><span>inusha.ts</span></div>
          <pre>
<span className="k">const</span> <span className="v">inusha</span> = {"{"}{"\n"}
{"  "}role: <span className="s">&quot;Full-Stack Engineer&quot;</span>,{"\n"}
{"  "}studying: <span className="s">&quot;B.Sc. IT &amp; Management&quot;</span>,{"\n"}
{"  "}at: <span className="s">&quot;University of Moratuwa&quot;</span>,{"\n"}
{"  "}stack: [<span className="s">&quot;Spring&quot;</span>, <span className="s">&quot;Node&quot;</span>, <span className="s">&quot;Next.js&quot;</span>],{"\n"}
{"  "}afterHours: [<span className="s">&quot;Blender&quot;</span>, <span className="s">&quot;Power BI&quot;</span>, <span className="s">&quot;Supercars&quot;</span>],{"\n"}
{"  "}lookingFor: <span className="s">&quot;SE internship&quot;</span>,{"\n"}
{"  "}available: <span className="k">true</span>,{"\n"}
{"}"};
          </pre>
        </div>
      </div>

      <div className="stats">
        {stats.map((s, i) => (
          <div key={s.label} className="stat reveal" style={{ transitionDelay: `${i * 80}ms` }}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}