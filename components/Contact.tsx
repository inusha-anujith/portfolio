import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <>
      <section id="contact" className="section contact">
        <p className="eyebrow reveal"><span>06</span> Contact</p>
        <p className="dim reveal">Have an internship, a project or just an idea?</p>

        <h2 className="contact__big reveal">
          Let&apos;s build <span className="gradient-text">something</span> together.
        </h2>

        <a className="contact__mail reveal" href={`mailto:${profile.email}`}>
          {profile.email} <span>↗</span>
        </a>

        <div className="contact__links reveal">
          <a href={profile.phoneHref}>📞 {profile.phone}</a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.cv} target="_blank" rel="noreferrer">Download CV ↗</a>
        </div>

        <p className="contact__hint dim reveal">
          psst… press <kbd>Ctrl</kbd> + <kbd>K</kbd> to open my terminal. Try{" "}
          <span className="mono accent">sudo hire inusha</span>
        </p>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="dim">Designed &amp; built by me with Next.js</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}