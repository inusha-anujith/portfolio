// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Inusha Anujith",
  first: "Inusha",
  last: "Anujith",
  role: "Full-Stack Software Engineer",
  roles: ["full-stack web apps", "secure REST APIs", "Power BI dashboards", "3D worlds in Blender"],
  location: "Sri Lanka",
  status: "Open to software engineering internships",
  email: "inushaanujith19@gmail.com",
  phone: "+94 70 103 4868",
  phoneHref: "tel:+94701034868",
  whatsapp: "https://wa.me/94701034868",
  github: "https://github.com/inusha-anujith",
  linkedin: "https://linkedin.com/in/inusha-anujith",
  cv: "/cv.pdf",
  photo: "/me.png",
  summary:
    "I'm an IT & Management undergraduate at the University of Moratuwa who builds full-stack web applications with Spring Boot, Node.js, React and Next.js. I care about the parts users never see: clean REST APIs, airtight authentication and data that stays where it belongs.",
  summary2:
    "Away from the code editor I model and render scenes in Blender, edit videos, and turn raw numbers into Power BI dashboards. I'm also a big fan of vehicles and supercars, where engineering and design meet — the same balance I aim for in software.",
};

export const stats = [
  { value: "4", label: "Full-stack projects" },
  { value: "14", label: "JUnit tests in one app" },
  { value: "3", label: "Databases used in projects" },
  { value: "2", label: "Creative crafts: 3D & data" },
];

export const skillGroups = [
  { title: "Languages", items: ["Java", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "React Router", "Context API"] },
  { title: "Backend", items: ["Spring Boot", "Node.js", "Express.js", "REST APIs", "JWT", "bcrypt", "node-cron"] },
  { title: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Mongoose"] },
  { title: "Testing", items: ["JUnit 5", "Unit testing", "Postman"] },
  { title: "Tools", items: ["Git", "GitHub", "Docker Compose", "Linux terminal"] },
  { title: "Concepts", items: ["OOP", "Data Structures & Algorithms", "REST API design"] },
  { title: "Creative & Data", items: ["Blender 3D", "Power BI", "Video editing", "Data visualisation"] },
];

export const journey = [
  {
    when: "2024",
    title: "Started B.Sc. (Hons) IT & Management",
    where: "University of Moratuwa",
    text: "Joined one of Sri Lanka's leading universities, balancing software engineering with business and management thinking.",
  },
  {
    when: "Solo builds",
    title: "WealthWise & APEXDESK",
    where: "Personal projects",
    text: "Built secure full-stack systems on my own, from JWT auth and ledgers in Spring Boot to SLA escalation jobs in Node.js.",
  },
  {
    when: "Year 2",
    title: "Waveskill HR System",
    where: "Team software project",
    text: "Took full ownership of the employee module, from database schema to the last pixel of the UI.",
  },
  {
    when: "Now",
    title: "H & A Clothing · Seeking an internship",
    where: "Ongoing",
    text: "Building the cart-to-checkout flow of an e-commerce app, and looking for a team where I can ship real software and keep learning fast.",
  },
];

export type Project = {
  name: string;
  tagline: string;
  kind: string;
  status?: string;
  stack: string[];
  points: string[];
  repo: string;                          // clicking the image opens this
  links: { label: string; href: string }[];
  image: string;                         // showcase image in /public/projects
  accent: string;                        // glow colour on hover
  
};

export const projects: Project[] = [
  {
    name: "WealthWise",
    tagline: "Personal wealth management system",
    kind: "Solo · Full-stack",
    stack: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "Docker Compose"],
    points: [
      "Spring Boot REST API with stateless JWT auth and ownership checks that keep each user's financial data isolated.",
      "Linked ledger entries: buying shares records an expense, dividends credit income automatically.",
      "Dashboard computes net worth and asset allocation across CSE stocks, fixed deposits and cash.",
      "14 JUnit tests covering the stock, fixed-deposit and salary calculators.",
    ],
    repo: "https://github.com/inusha-anujith/wealthwise",
    links: [{ label: "GitHub", href: "https://github.com/inusha-anujith/wealthwise" }],
    image: "/projects/wealthwise.webp",
    accent: "#4da3ff",
  },
  {
    name: "Waveskill",
    tagline: "HR management system",
    kind: "Team · 2nd-year project",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    points: [
      "Owned the entire employee module end-to-end: attendance, overtime, leave, profile, projects and announcements.",
      "Sign-up, sign-in and JWT-protected routes, with one login that routes each user to the right portal by role.",
      "CV and photo uploads, live password validation, and a nightly job that checks out employees who forgot.",
    ],
    repo: "https://github.com/inusha-anujith/Waveskill-HR-System",
    links: [
      { label: "Frontend", href: "https://github.com/inusha-anujith/Waveskill-HR-System" },
      { label: "Backend", href: "https://github.com/inusha-anujith/Waveskill-Backend" },
    ],
    image: "/projects/waveskill.webp",
    accent: "#7c8cff",
  },
  {
    name: "APEXDESK",
    tagline: "SLA ticketing system",
    kind: "Solo · Full-stack",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MySQL", "node-cron"],
    points: [
      "React app and Express REST API to create, track and resolve customer support tickets.",
      "A background job checks every minute and escalates neglected tickets to Urgent so no SLA slips through.",
    ],
    repo: "https://github.com/inusha-anujith/enterprise-ticketing-system",
    links: [{ label: "GitHub", href: "https://github.com/inusha-anujith/enterprise-ticketing-system" }],
    image: "/projects/apexdesk.webp",
    accent: "#38d6c4",
  },
  {
    name: "H & A Clothing",
    tagline: "E-commerce web application",
    kind: "Team · Frontend",
    status: "Ongoing",
    stack: ["React", "React Router", "Context API"],
    points: [
      "Own the path from cart to checkout in a team-built online clothing store.",
      "Cart with quantity updates, order summary, free-delivery progress bar, and checkout forms.",
    ],
    repo: "https://github.com/H-A-Clothing",
    links: [{ label: "GitHub", href: "https://github.com/H-A-Clothing" }],
    image: "/projects/ha-clothing.webp",
    accent: "#a98bff",
  },
];
export const education = {
  school: "University of Moratuwa",
  degree: "B.Sc. (Hons) in Information Technology & Management",
  years: "2024 – Present",
  focus: ["Software engineering", "Data structures & algorithms", "Databases", "Management & business"],
};

// 3D models shown in the Lab section (exported from Blender as .glb in Step 7)
export const models = [
  { file: "/models/donut.glb", title: "Glazed donut", note: "Modelled in Blender, 700 particle sprinkles" },
  { file: "/models/teacup.glb", title: "Glass coffee cup", note: "Glass and liquid materials, saucer" },
];

export const dashboards = [
  {
    src: "/lab/powerbi-kadelk.webp",
    title: "KadeLK.com Sales Review 2024–2025",
    note: "KPIs, YoY growth, revenue and return rate by province, 4 slicers",
    href: "/lab/powerbi-kadelk.png",
    cta: "View full dashboard ↗",
    accent: "#6c8cff",
  },
  {
    src: "/lab/powerbi-financial.webp",
    title: "Financial Sales Dashboard 2013/2014",
    note: "Profit margin, sales by month, product and country, segment filter",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7531547257519775744/",
    cta: "View post on LinkedIn ↗",
    accent: "#4da3ff",
  },
];

// Revealed inside the portrait by the x-ray lens (Step 4)
// x, y  = where the icon sits ON your body, in % of the photo (0,0 top-left → 100,100 bottom-right)
//         the name always appears to the right of the icon, in the same pill
// group = colour: mind = teal, heart = pink, tech = blue, hands = violet
export type Passion = {
  label: string;
  icon: string;
  group: "mind" | "heart" | "tech" | "hands";
  x: number;
  y: number;
};

export const passions: Passion[] = [
  // 🧠 head
  { label: "Thinking", icon: "brain", group: "mind", x: 49, y: 5 },
  { label: "Problem solving", icon: "puzzle", group: "mind", x: 48, y: 20 },
  { label: "Creativity", icon: "sparkles", group: "mind", x: 55, y: 31 },
  { label: "Ideas", icon: "bulb", group: "mind", x: 34, y: 32 },
  { label: "Fast learner", icon: "book", group: "mind", x: 56, y: 39 },

  // ❤️ heart side
  { label: "Automobile", icon: "car", group: "heart", x: 64, y: 59 },
  { label: "Supercars", icon: "gauge", group: "heart", x: 72, y: 70 },

  // 🤲 arms
  { label: "3D modelling", icon: "box", group: "hands", x: 19, y: 68 },
  { label: "Teamwork", icon: "users", group: "hands", x: 15, y: 77 },
  { label: "Power BI", icon: "chart", group: "hands", x: 14, y: 86 },
  { label: "Video editing", icon: "clapperboard", group: "hands", x: 89, y: 79 },
  { label: "Designing", icon: "pen", group: "hands", x: 88, y: 87 },
  { label: "Coordinating", icon: "workflow", group: "hands", x: 87, y: 95 },

  // 💻 chest & body
  { label: "REST APIs", icon: "network", group: "tech", x: 38, y: 47 },
  { label: "Databases", icon: "database", group: "tech", x: 64, y: 51 },
  { label: "Spring Boot", icon: "leaf", group: "tech", x: 21, y: 59 },
  { label: "React", icon: "atom", group: "tech", x: 52, y: 68 },
  { label: "Coding", icon: "code", group: "tech", x: 47, y: 76 },
  { label: "Git", icon: "git", group: "tech", x: 69, y: 78 },
  { label: "Testing", icon: "flask", group: "tech", x: 38, y: 86 },
  { label: "Security", icon: "shield", group: "tech", x: 61, y: 87 },
  { label: "Node.js", icon: "server", group: "tech", x: 23, y: 95 },
  { label: "Docker", icon: "container", group: "tech", x: 46, y: 96 },
  { label: "Java", icon: "coffee", group: "tech", x: 69, y: 96 },
];