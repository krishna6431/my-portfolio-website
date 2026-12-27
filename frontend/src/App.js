import React, { useEffect, useState } from "react";
import "./App.css";

const logoOverrides = {
  amazon: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  amazonaws: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
  linkedin: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
  code: "https://cdn.simpleicons.org/github",
};
const logo = (slug) => logoOverrides[slug] || `https://cdn.simpleicons.org/${slug}`;
const themes = [
  { id: "midnight", label: "Midnight", color: "#ff6b35" },
  { id: "light", label: "Light", color: "#faf7f0" },
  { id: "ocean", label: "Ocean", color: "#22d3ee" },
  { id: "sunset", label: "Sunset", color: "#fb7185" },
];

const skills = [
  { name: "Java", level: 95 }, { name: "Spring Boot", level: 92 },
  { name: "Microservices", level: 90 }, { name: "System Design", level: 88 },
  { name: "DSA", level: 94 }, { name: "AWS", level: 85 },
  { name: "Kafka", level: 82 }, { name: "Kubernetes", level: 80 },
  { name: "PostgreSQL / YugabyteDB", level: 86 }, { name: "React / Next.js", level: 84 },
  { name: "Node.js / Express", level: 82 }, { name: "Docker", level: 85 },
];
const timeline = [
  { year: "2025 – Present", icon: "amazon", title: "Software Development Engineer · Amazon", detail: "ShipTech Lifecycle Management, Deviation Management, Gurugram" },
  { year: "2024 – 2025", icon: "hdfcbank", title: "Senior Software Engineer · FYNDNA", detail: "HDFC Bank onboarding, Credit Card against FD flow, Pune" },
  { year: "2022 – 2024", icon: "googlescholar", title: "M.Tech CSE · IIT Patna", detail: "CPI 9.01/10 · Graph Neural Network research" },
  { year: "2018 – 2022", icon: "leetcode", title: "B.Tech CSE · AKTU Lucknow", detail: "CGPA 8.8/10 · Coding club head, GATE CS 98.5 percentile" },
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
    name: "CampusVue - College ERP",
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

const skillIcons = {
  "Java": "openjdk", "Spring Boot": "springboot", "Microservices": "amazonaws",
  "System Design": "diagramsdotnet", "DSA": "leetcode", "AWS": "amazonaws",
  "Kafka": "apachekafka", "Kubernetes": "kubernetes",
  "PostgreSQL / YugabyteDB": "postgresql", "React / Next.js": "react",
  "Node.js / Express": "nodedotjs", "Docker": "docker",
};
const profileIcons = {
  "LeetCode": "leetcode", "CodeChef": "codechef", "Codeforces": "codeforces",
  "GeeksforGeeks": "geeksforgeeks", "DSA": "leetcode",
  "TCS CodeVita 2024": "tata", "GATE CS": "googlescholar",
};

export default function App() {
  const roles = ["Software Engineer @ Amazon", "LeetCode Knight 2067", "Building DukaanOS in public", "System Design + DSA daily"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState("");
  useEffect(() => {
    const word = roles[roleIndex];
    let i = 0;
    const type = setInterval(() => { i += 1; setTyped(word.slice(0, i)); if (i >= word.length) clearInterval(type); }, 55);
    const next = setTimeout(() => setRoleIndex((roleIndex + 1) % roles.length), 2600);
    return () => { clearInterval(type); clearTimeout(next); };
  }, [roleIndex]);
  const [termLines, setTermLines] = useState(["Type 'help' and press Enter"]);
  const [termInput, setTermInput] = useState("");
  const runCommand = (e) => {
    if (e.key !== "Enter") return;
    const cmd = termInput.trim().toLowerCase();
    const replies = {
      help: "commands: about | projects | skills | contact | dukaanos | clear",
      about: "SDE @ Amazon ShipTech, M.Tech IIT Patna, LeetCode Knight 2067",
      projects: "DukaanOS (live), Stop-N-Rest, CampusVue, Knowledge Graph GNN",
      skills: "Java, Spring Boot, AWS, Kafka, Kubernetes, System Design, DSA",
      contact: "Fastest reply on LinkedIn: linkedin.com/in/krishna6431",
      dukaanos: "Live at dukaan-os-ochre.vercel.app - daily commits in public",
    };
    if (cmd === "clear") setTermLines([]);
    else setTermLines([...termLines, "$ " + cmd, replies[cmd] || "command not found - try 'help'"]);
    setTermInput("");
  };
  const [palette, setPalette] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dukaanStatus, setDukaanStatus] = useState("checking");
  useEffect(() => {
    fetch("https://dukaanos-backend-qnjz.onrender.com/api/health").then(r => r.json()).then(d => setDukaanStatus(d.status === "UP" ? "live" : "down")).catch(() => setDukaanStatus("waking"));
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette(v => !v); } };
    window.addEventListener("keydown", onKey);
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) en.target.classList.add("visible"); }), { threshold: 0.12 });
    document.querySelectorAll(".section,.card").forEach(el => { el.classList.add("reveal"); io.observe(el); });
    return () => { window.removeEventListener("keydown", onKey); io.disconnect(); };
  }, []);
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme-v2") || "midnight");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme-v2", theme);
  }, [theme]);
  return (
    <div className="page">
      <header className="nav">
        <a className="logo" href="#top">KKV</a>
        <nav>
          <a href="#experience">💼 Experience</a>
          <a href="#projects">🛠️ Projects</a>
          <a href="#skills">⚡ Skills</a>
          <a href="#contact">✉️ Contact</a>
        </nav>
        <div className="themes">
          {themes.map((th) => (
            <button key={th.id} title={th.label} aria-label={th.label + " theme"} className={theme === th.id ? "theme-dot active" : "theme-dot"} style={{ background: th.color }} onClick={() => setTheme(th.id)} />
          ))}
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">{typed}<span className="cursor">|</span></p>
          <div className="hero-top"><img loading="lazy" decoding="async" className="avatar" src="https://github.com/krishna6431.png" alt="Krishna Kant Verma" /><span className={"status-dot " + dukaanStatus} /> DukaanOS backend: {dukaanStatus}</div>
          <h1>Krishna Kant Verma</h1>
          <p className="hero-sub">
            Backend engineer at Amazon. I design systems that stay reliable at scale, and I ship in public - DukaanOS, one meaningful commit every day.
          </p>
          <div className="cta">
            <a className="btn primary" href="#projects">See my work</a>
            <a className="btn" href="https://github.com/krishna6431" target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href="https://www.linkedin.com/in/krishna6431" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href="/resume.html" target="_blank" rel="noreferrer">Resume</a>
            <button className="btn" onClick={() => { navigator.clipboard.writeText("vermakrish921@gmail.com"); setCopied(true); }}>{copied ? "Copied" : "Copy email"}</button>
          </div>
          <div className="socials">
            <a href="https://github.com/krishna6431" target="_blank" rel="noreferrer" aria-label="GitHub"><img loading="lazy" decoding="async" src={logo("github")} alt="GitHub" /></a>
            <a href="https://www.linkedin.com/in/krishna6431" target="_blank" rel="noreferrer" aria-label="LinkedIn"><img loading="lazy" decoding="async" src={logo("linkedin")} alt="LinkedIn" /></a>
            <a href="https://leetcode.com/krishna6431" target="_blank" rel="noreferrer" aria-label="LeetCode"><img loading="lazy" decoding="async" src={logo("leetcode")} alt="LeetCode" /></a>
            <a href="https://www.codechef.com/users/krishna6431" target="_blank" rel="noreferrer" aria-label="CodeChef"><img loading="lazy" decoding="async" src={logo("codechef")} alt="CodeChef" /></a>
            <a href="https://codeforces.com/profile/krishna6431" target="_blank" rel="noreferrer" aria-label="Codeforces"><img loading="lazy" decoding="async" src={logo("codeforces")} alt="Codeforces" /></a>
            <a href="https://x.com/krishna6431" target="_blank" rel="noreferrer" aria-label="X"><img loading="lazy" decoding="async" src={logo("x")} alt="X" /></a>
          </div>
          <div className="terminal">
            <div className="terminal-head"><span className="dot red" /><span className="dot yellow" /><span className="dot green" /><span className="terminal-title">krishna@amazon: ~/portfolio</span></div>
            <pre>{`$ cat profile.json
{
  "name": "Krishna Kant Verma",
  "role": "SDE @ Amazon (ShipTech)",
  "education": "M.Tech CSE, IIT Patna",
  "leetcode": "Knight, 2067",
  "currently": "Building DukaanOS - daily commits",
  "goal": "SDE2 at a top MNC"
}
$ ./hire-me --role SDE2`}</pre>
            <div className="term-output">{termLines.map((line, i) => <div key={i}>{line}</div>)}</div>
            <div className="term-input-row"><span>$</span><input value={termInput} onChange={(e) => setTermInput(e.target.value)} onKeyDown={runCommand} placeholder="try: help" aria-label="Terminal command" /></div>
          </div>
          <div className="stats">
            <div><strong><img loading="lazy" decoding="async" className="logo-img" src={logo("amazon")} alt="Amazon" /> Amazon</strong><span>Software Engineer</span></div>
            <div><strong><img loading="lazy" decoding="async" className="logo-img" src={logo("leetcode")} alt="LeetCode" /> 2067</strong><span>LeetCode Knight</span></div>
            <div><strong><img loading="lazy" decoding="async" className="logo-img" src={logo("github")} alt="GitHub" /> Daily</strong><span>GitHub commits</span></div>
            <div><strong>🎓 9.01</strong><span>CPI, M.Tech CSE IIT Patna</span></div>
          </div>
        </section>

        <section id="experience" className="section">
          <h2>Where I have worked</h2>
          <article className="card">
            <div className="card-head">
              <h3><img loading="lazy" decoding="async" className="logo-img" src={logo("amazon")} alt="Amazon" /> Software Development Engineer - Amazon</h3>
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
              <h3><img loading="lazy" decoding="async" className="logo-img" src={logo("hdfcbank")} alt="HDFC Bank" /> Senior Software Engineer - FYNDNA Tech Corp</h3>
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

        <section className="section">
          <h2>The journey so far</h2>
          <div className="timeline">
            {timeline.map((item) => (
              <div className="tl-item" key={item.title}>
                <div className="tl-dot"><img loading="lazy" decoding="async" className="logo-img" src={logo(item.icon)} alt="" /></div>
                <div className="tl-body">
                  <span className="tl-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Things I have built</h2>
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
          <h2>What I bring to the table</h2>
          <div className="bars">
            {skills.map((s) => (
              <div className="bar-row" key={s.name}>
                <div className="bar-label"><span><img loading="lazy" decoding="async" className="logo-img small" src={logo(skillIcons[s.name] || "code")} alt="" /> {s.name}</span><span>{s.level}%</span></div>
                <div className="bar-track"><div className="bar-fill" style={{ width: s.level + "%" }} /></div>
              </div>
            ))}
          </div>
          <h2 className="subhead">Proof of problem solving</h2>
          <div className="grid">
            {profiles.map((p) => (
              <article className="card" key={p.name}>
                <h3><img loading="lazy" decoding="async" className="logo-img" src={logo(profileIcons[p.name] || "code")} alt={p.name} /> {p.name}</h3>
                <p>{p.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Daily commit streak</h2>
          <img loading="lazy" decoding="async" className="streak" src="https://streak-stats.demolab.com?user=krishna6431&theme=dark&hide_border=true" alt="GitHub streak" />
          <h2 className="subhead">Build in public log</h2>
          <div className="grid">
            {["Added POS billing flow","Added Docker and CI deployment setup","Made database connection optional at startup","Fixed auth service wiring for deployment","Rebuilt portfolio in developer terminal style"].map(c => (
              <article className="card" key={c}><p className="tag">DukaanOS / portfolio</p><h3>{c}</h3></article>
            ))}
          </div>
          <h2 className="subhead">Achievements wall</h2>
          <div className="grid">
            {["GATE CS 98.5 percentile (2022)","TCS CodeVita rank 112 / 409 (2024)","Hacktoberfest selected twice","HackerRank DSA Intermediate","Google Kickstart + Meta HackerCup","MHRD appreciation letter"].map(a => (
              <article className="card" key={a}><h3>🏅 {a}</h3></article>
            ))}
          </div>
          <h2 className="subhead">Notes I am learning from</h2>
          <div className="grid">
            {["Caching: cache-aside vs write-through, TTL and invalidation","Transactions and isolation levels, with overselling as the example","Replication, consistency models and CAP trade-offs","Money as integer paise, never float - from DukaanOS billing"].map(n => (
              <article className="card" key={n}><p className="tag">System design</p><h3>{n}</h3></article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>Let us build something great</h2>
          <p>Open to SDE2 roles and good conversations on backend systems, system design and building products. Fastest reply on LinkedIn.</p>
          <div className="cta">
            <a className="btn primary" href="https://www.linkedin.com/in/krishna6431" target="_blank" rel="noreferrer"><img loading="lazy" decoding="async" className="logo-img small" src={logo("linkedin")} alt="" /> LinkedIn</a>
            <a className="btn" href="https://github.com/krishna6431" target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href="https://dukaan-os-ochre.vercel.app/" target="_blank" rel="noreferrer">DukaanOS live</a>
          </div>
        </section>
      </main>

      {palette && (
        <div className="palette" onClick={() => setPalette(false)}>
          <div className="palette-box" onClick={e => e.stopPropagation()}>
            <p>$ jump to</p>
            {[["Experience","#experience"],["Projects","#projects"],["Skills","#skills"],["Contact","#contact"]].map(([label,href]) => (
              <a key={href} href={href} onClick={() => setPalette(false)}>{label}</a>
            ))}
          </div>
        </div>
      )}
      <footer>Krishna Kant Verma · Software Engineer @ Amazon · Built with React, deployed on Vercel</footer>
    </div>
  );
}
