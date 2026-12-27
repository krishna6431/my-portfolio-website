import React from "react";
import "./App.css";

const skills = [
  "Java", "Spring Boot", "Microservices", "System Design",
  "AWS", "Kafka", "Kubernetes", "Temporal",
  "YugabyteDB", "PostgreSQL", "MongoDB", "MySQL",
  "React", "Next.js", "Node.js", "Express",
  "C++", "Python", "SQL", "Docker", "Dapr", "GCP",
];

const projects = [
  {
    name: "DukaanOS",
    tag: "Featured · Building in public",
    description:
      "SaaS for small shopkeepers and Instagram sellers: inventory, POS billing, udhaar/khata, orders and a shareable storefront, with AI integrations. Java Spring Boot backend, Next.js frontend, deployed with CI on every push.",
    stack: ["Java 25", "Spring Boot", "Next.js", "PostgreSQL", "Docker", "GitHub Actions"],
    live: "https://dukaan-os-ochre.vercel.app/",
    code: "https://github.com/krishna6431/DukaanOS",
  },
  {
    name: "Stop-N-Rest",
    tag: "Microservices · Hotel booking",
    description:
      "Microservices-based hotel room booking system with a robust Spring Boot backend API for search, booking and room management.",
    stack: ["Java", "Spring Boot", "Microservices"],
    code: "https://github.com/krishna6431",
  },
  {
    name: "Algorithm Visualizer",
    tag: "Interactive learning",
    description:
      "Visualizes sorting and searching algorithms step by step so the complexity trade-offs are visible, not just theoretical.",
    stack: ["React", "JavaScript", "Algorithms"],
    live: "https://algo-viz-6jrv.vercel.app",
    code: "https://github.com/krishna6431",
  },
  {
    name: "CampusVue — College ERP",
    tag: "Full-stack",
    description:
      "MERN-based college ERP simplifying academic and administrative management for students, staff and administration.",
    stack: ["React", "Express", "MongoDB", "Node.js"],
    code: "https://github.com/krishna6431",
  },
  {
    name: "Dynamic Knowledge Graph Alignment",
    tag: "Research · AI/ML",
    description:
      "Improved evolving knowledge graph alignment with GNN techniques, raising F1 score from 0.70 to 0.72 and surpassing state-of-the-art models. M.Tech research at IIT Patna.",
    stack: ["PyTorch", "GNN", "GCN", "Python"],
    code: "https://github.com/krishna6431",
  },
];

const profiles = [
  { name: "LeetCode", detail: "Knight · Rated 2067" },
  { name: "CodeChef", detail: "4 star · Rated 1851" },
  { name: "Codeforces", detail: "Specialist · Rated 1577" },
  { name: "GeeksforGeeks", detail: "Institute rank #1" },
  { name: "DSA", detail: "3000+ problems solved across platforms" },
  { name: "TCS CodeVita 2024", detail: "Rank 112 in Round 1 · Rank 409 in Round 2" },
  { name: "GATE CS", detail: "98.5 percentile in 2022 · 97 percentile in 2021" },
];

export default function App() {
  return (
    <div className="page">
      <header className="nav">
        <a className="logo" href="#top">KKV</a>
        <nav>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">Software Engineer @ Amazon · IIT Patna</p>
          <h1>Krishna Kant Verma</h1>
          <p className="hero-sub">
            I build backend systems that scale and products people actually use.
            Currently shipping DukaanOS in public — one meaningful commit every day.
          </p>
          <div className="cta">
            <a className="btn primary" href="#projects">View projects</a>
            <a className="btn" href="https://github.com/krishna6431" target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href="https://www.linkedin.com/in/krishna6431" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <div className="stats">
            <div><strong>Amazon</strong><span>Software Engineer</span></div>
            <div><strong>2067</strong><span>LeetCode Knight</span></div>
            <div><strong>Daily</strong><span>GitHub commits</span></div>
            <div><strong>9.01 CPI</strong><span>M.Tech CSE, IIT Patna</span></div>
          </div>
        </section>

        <section id="experience" className="section">
          <h2>Experience</h2>
          <article className="card">
            <div className="card-head">
              <h3>Software Development Engineer — Amazon</h3>
              <span>Apr 2025 – Present · Gurugram</span>
            </div>
            <p>
              Lifecycle Management team within ShipTech, focusing on Deviation
              Management: identifying and addressing deviations reactively and
              proactively across Amazon systems to ensure stability and
              operational excellence throughout product lifecycles.
            </p>
            <ul className="chips"><li>Java</li><li>Spring Boot</li><li>AWS</li><li>Microservices</li></ul>
          </article>
          <article className="card">
            <div className="card-head">
              <h3>Senior Software Engineer — FYNDNA Tech Corp</h3>
              <span>Jul 2024 – Mar 2025 · Pune</span>
            </div>
            <p>
              Originations team building customer onboarding for HDFC Bank.
              Architected and developed the Credit Card against Fixed Deposit
              flow from the ground up, with cloud-based, seamlessly integrated
              modules optimised for efficiency, automation and upfront validation.
            </p>
            <ul className="chips"><li>Java</li><li>Spring Boot</li><li>YugabyteDB</li><li>Temporal</li><li>Kafka</li><li>Kubernetes</li></ul>
          </article>
          <article className="card">
            <div className="card-head">
              <h3>Education</h3>
              <span>IIT Patna</span>
            </div>
            <p>
              M.Tech in Computer Science and Engineering, IIT Patna (2022–2024),
              CPI 9.01/10. B.Tech in Computer Science and Engineering, AKTU
              Lucknow (2018–2022), CGPA 8.8/10.
            </p>
          </article>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article className="card project" key={p.name}>
                <p className="tag">{p.tag}</p>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <ul className="chips">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
                  <a href={p.code} target="_blank" rel="noreferrer">Code</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <ul className="chips big">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <h2 className="subhead">Coding profiles</h2>
          <div className="grid">
            {profiles.map((p) => (
              <article className="card" key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>Contact</h2>
          <p>Open to SDE2 opportunities and interesting backend/system-design conversations.</p>
          <div className="cta">
            <a className="btn primary" href="https://www.linkedin.com/in/krishna6431" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href="https://github.com/krishna6431" target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href="https://dukaan-os-ochre.vercel.app/" target="_blank" rel="noreferrer">DukaanOS live</a>
          </div>
        </section>
      </main>

      <footer>Krishna Kant Verma · Software Engineer @ Amazon · Built with React, deployed on Vercel</footer>
    </div>
  );
}
