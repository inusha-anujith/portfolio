import { profile } from "@/lib/data";

// Section ids these links jump to (we create those sections in later steps)
const links = [
  ["about", "About"],
  ["skills", "Skills"],
  ["journey", "Journey"],
  ["projects", "Work"],
  ["lab", "Lab"],
  ["contact", "Contact"],
];

export default function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="nav__logo" aria-label="Back to top">
        IA<span className="nav__dot" />
      </a>

      <nav className="nav__links" aria-label="Main">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`}>{label}</a>
        ))}
      </nav>

      <a className="btn btn--sm" href={profile.cv} target="_blank" rel="noreferrer">
        Résumé ↗
      </a>
    </header>
  );
}