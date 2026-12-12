import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="eyebrow reveal"><span>02</span> Skills</p>
      <h2 className="display reveal">
        A toolkit that runs from <span className="gradient-text">database</span> to{" "}
        <span className="gradient-text">pixel</span>.
      </h2>

      <div className="skills">
        {skillGroups.map((group, i) => (
          <div
            key={group.title}
            className={`skill card reveal ${group.title === "Creative & Data" ? "skill--creative" : ""}`}
            style={{ transitionDelay: `${(i % 4) * 70}ms` }}
          >
            <h3 className="skill__title">{group.title}</h3>
            <ul>
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}