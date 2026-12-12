import { profile } from "@/lib/data";

export default function Home() {
  return (
    <main className="section">
      <p className="eyebrow"><span>00</span> Setup check</p>
      <h1 className="display">
        Hi, I&apos;m <span className="gradient-text">{profile.first}</span> {profile.last}.
      </h1>
      <p className="dim" style={{ maxWidth: 560, marginBottom: 28 }}>{profile.summary}</p>
      <div style={{ display: "flex", gap: 12 }}>
        <a className="btn btn--primary" href="#">Primary button</a>
        <a className="btn" href="#">Secondary button</a>
      </div>
      <p className="mono dim" style={{ marginTop: 40, fontSize: 13 }}>~/building › mono font test</p>
    </main>
  );
}