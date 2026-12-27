import React from "react";
import "./App.css";

const skills = [
  "Java", "Spring Boot", "System Design", "Data Structures & Algorithms",
  "Next.js", "React", "TypeScript", "Node.js",
  "PostgreSQL", "Redis", "Docker", "AWS",
  "REST APIs", "Microservices", "CI/CD", "Git",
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
    name: "Algorithm Visualizer",
    tag: "Interactive learning",
    description:
      "Visualizes sorting and searching algorithms step by step so the complexity trade-offs are visible, not just theoretical.",
    stack: ["React", "JavaScript", "Algorithms"],
    live: "https://algo-viz-6jrv.vercel.app",
    code: "https://github.com/krishna6431",
  },
  {
    name: "School ERP System",
    tag: "Full-stack",
    description:
      "End-to-end school management system covering students, staff and administration workflows with role-based access.",
    stack: ["React", "Express", "MongoDB", "Node.js"],
    code: "https://github.com/krishna6431",
  },
  {
    name: "Dynamic Knowledge Graph Alignment",
    tag: "Research · AI/ML",
    description:
      "Graph Neural Network approach to aligning dynamic knowledge graphs, built during my M.Tech research at IIT Patna.",
    stack: ["PyTorch", "GNN", "GCN", "Python"],
    code: "https://github.com/krishna6431",
  },
];

const profiles = [
  { name: "LeetCode", detail: "Rated 2000+ · 850+ problems" },
  { name: "CodeChef", detail: "1760+ · 3 star" },
  { name: "Codeforces", detail: "1487 · Specialist" },
  { name: "GeeksforGeeks", detail: "Institute rank #1 · 1000+ problems" },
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
            <div><strong>2000+</strong><span>LeetCode rating</span></div>
            <div><strong>Daily</strong><span>GitHub commits</span></div>
            <div><strong>IIT Patna</strong><span>M.Tech CSE</span></div>
          </div>
        </section>

        <section id="experience" className="section">
          <h2>Experience</h2>
          <article className="card">
            <div className="card-head">
              <h3>Software Engineer — Amazon</h3>
              <span>Gurugram, India</span>
            </div>
            <p>
              Building and operating production software at Amazon scale:
              backend services, APIs, and the engineering practices that keep
              them reliable — design reviews, testing, observability and
              incremental delivery.
            </p>
          </article>
          <article className="card">
            <div className="card-head">
              <h3>M.Tech, Computer Science — IIT Patna</h3>
              <span>Research in AI/ML</span>
            </div>
            <p>
              Research on graph neural networks and knowledge graph alignment,
              alongside competitive programming and full-stack development.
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
