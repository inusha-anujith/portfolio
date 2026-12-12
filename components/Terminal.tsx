"use client";

import { useEffect, useRef, useState } from "react";
import { profile, projects, skillGroups } from "@/lib/data";

type Line = { kind: "cmd" | "out" | "err"; text: string };

// section names you can "goto" → the id on the page
const SECTIONS: Record<string, string> = {
  home: "top", about: "about", skills: "skills", journey: "journey",
  education: "education", projects: "projects", work: "projects", lab: "lab", contact: "contact",
};

const HELP = [
  "available commands:",
  "  whoami          who is this?",
  "  ls projects     list my projects",
  "  skills          print my tech stack",
  "  goto <section>  jump to: about · skills · journey · projects · lab · contact",
  "  email           write to me",
  "  phone           show my number",
  "  github          open my GitHub",
  "  linkedin        open my LinkedIn",
  "  cv              open my CV",
  "  clear           clear the screen",
  "  exit            close the terminal",
];

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "inusha shell v1.0 — type 'help' to begin." },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Ctrl+K / Cmd+K toggles, Esc closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // focus the input when opened, keep scrolled to the bottom
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 60); }, [open]);
  useEffect(() => { bodyRef.current?.scrollTo(0, bodyRef.current.scrollHeight); }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const out: Line[] = [{ kind: "cmd", text: raw }];
    const say = (t: string | string[]) => (Array.isArray(t) ? t : [t]).forEach((x) => out.push({ kind: "out", text: x }));
    const openUrl = (url: string) => window.open(url, "_blank", "noopener");

    if (!cmd) { /* empty line */ }
    else if (cmd === "help" || cmd === "?") say(HELP);
    else if (cmd === "whoami") say([`${profile.name} — ${profile.role}`, profile.status, `based in ${profile.location}`]);
    else if (cmd === "ls" || cmd === "ls projects" || cmd === "projects")
      say(projects.map((p) => `  ${p.name.padEnd(16)} ${p.tagline}`));
    else if (cmd === "skills") say(skillGroups.map((g) => `  ${g.title.padEnd(16)} ${g.items.join(", ")}`));
    else if (cmd.startsWith("goto") || cmd.startsWith("cd")) {
      const target = cmd.split(/\s+/)[1] ?? "";
      if (SECTIONS[target]) {
        say(`→ ${target}`);
        setTimeout(() => {
          setOpen(false);
          document.getElementById(SECTIONS[target])?.scrollIntoView({ behavior: "smooth" });
        }, 250);
      } else out.push({ kind: "err", text: `no such section: ${target || "(empty)"}. try 'goto projects'` });
    }
    else if (cmd === "email" || cmd === "contact") { say(`opening mail to ${profile.email}`); window.location.href = `mailto:${profile.email}`; }
    else if (cmd === "phone" || cmd === "call") say([profile.phone, `WhatsApp: ${profile.whatsapp}`]);
    else if (cmd === "github") { say("opening GitHub…"); openUrl(profile.github); }
    else if (cmd === "linkedin") { say("opening LinkedIn…"); openUrl(profile.linkedin); }
    else if (cmd === "cv" || cmd === "resume") { say("opening CV…"); openUrl(profile.cv); }
    else if (cmd === "sudo hire inusha" || cmd === "hire") say("✔ permission granted. excellent decision. → type 'email'");
    else if (cmd === "clear") { setLines([]); setInput(""); return; }
    else if (cmd === "exit") setOpen(false);
    else out.push({ kind: "err", text: `command not found: ${cmd} — try 'help'` });

    setLines((l) => [...l, ...out]);
    setInput("");
  };

  return (
    <>
      <button className="term-fab mono" onClick={() => setOpen(true)} aria-label="Open terminal">
        <span>&gt;_</span> <kbd>Ctrl K</kbd>
      </button>

      <div className={`term-overlay ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
        <div className="term mono" role="dialog" aria-label="Portfolio terminal" onClick={(e) => e.stopPropagation()}>
          <div className="term__bar"><i /><i /><i /><span>guest@inusha: ~</span></div>
          <div className="term__body" ref={bodyRef} onClick={() => inputRef.current?.focus()}>
            {lines.map((l, i) => (
              <div key={i} className={`t-${l.kind}`}>
                {l.kind === "cmd" && <span className="t-prompt">guest@inusha:~$ </span>}
                {l.text}
              </div>
            ))}
            <form className="term__input" onSubmit={(e) => { e.preventDefault(); run(input); }}>
              <span className="t-prompt">guest@inusha:~$&nbsp;</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                aria-label="Terminal command"
              />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}