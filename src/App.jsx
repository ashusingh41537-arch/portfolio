import React, { useEffect, useState, useRef } from "react";
import myPhoto from "./assets/my pic.png";
import {
  FaGithub,
  FaLinkedin,
  FaSun,
  FaMoon,
  FaSpinner,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaArrowUpRightFromSquare,
  FaCode,
} from "react-icons/fa6";
import {
  SiSpringboot,
  SiMysql,
  SiNextdotjs,
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiBootstrap,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import "./App.css";

// ─── DATA ───────────────────────────────────────────────────────────────────
const SKILLS = [
  { name: "HTML",       icon: <SiHtml5 />,       color: "#e34f26" },
  { name: "CSS",        icon: <SiCss />,        color: "#1572b6" },
  { name: "JavaScript",  icon: <SiJavascript />,  color: "#f7df1e" },
  { name: "React.js",    icon: <SiReact />,       color: "#61dafb" },
  { name: "Next.js",     icon: <SiNextdotjs />,   color: "#ffffff" },
  { name: "Java",        icon: <FaJava />,        color: "#f89820" },
  { name: "Spring Boot", icon: <SiSpringboot />,  color: "#6db33f" },
  { name: "MySQL",       icon: <SiMysql />,       color: "#00758f" },
  { name: "DSA",         icon: "🧠",             color: "#a78bfa" },
  { name: "GitHub",      icon: <FaGithub />,      color: "#ffffff" },
  { name: "REST API",    icon: "🔌",             color: "#00f5d4" },
  { name: "Bootstrap",   icon: <SiBootstrap />,   color: "#7952b3" },
];

const PROJECTS = [
  {
    id: 1,
    title: "Digital Library System",
    subtitle: "React JS + Spring Boot + MySQL",
    type: "Full Stack",
    desc: "Full-stack library management system with Java, Spring Boot, React.js, and MySQL — featuring book management, user auth, and a clean UI.",
    code: "https://github.com/ashusingh41537-arch/online-book-store.git",
    live: null,
    emoji: "📚",
  },
  {
    id: 2,
    title: "Temperature Analysis System",
    subtitle: "React JS + Spring Boot + MySQL",
    type: "Full Stack",
    desc: "TempWatch — real-time temperature monitoring system for tracking and managing temperature data with React, Spring Boot & MySQL.",
    code: "https://github.com/ashusingh41537-arch/TempWatch.git",
    live: null,
    emoji: "🌡️",
  },
  {
    id: 3,
    title: "Job Portal Platform",
    subtitle: "React JS + Spring Boot + MySQL",
    type: "Full Stack",
    desc: "Full-stack job portal with user authentication, job applications, and an admin dashboard for managing jobs, companies, and users.",
    code: "https://github.com/ashusingh41537-arch/StackPeak.git",
    live: null,
    emoji: "💼",
  },
  {
    id: 4,
    title: "Weather Forecasting App",
    subtitle: "HTML • CSS • JavaScript • API",
    type: "Frontend",
    desc: "Responsive weather app using OpenWeather API with current conditions and 5-day forecast.",
    code: "https://github.com/ashusingh41537-arch/weather-forecasting-web-project.git",
    live: "https://weather-forecasting-web-project.vercel.app/",
    emoji: "🌤️",
  },
  {
    id: 5,
    title: "Progress Tracker Web",
    subtitle: "React.js",
    type: "Frontend",
    desc: "Productivity app with Daily Goals, Monthly Goals, Pending Tasks & History — clean, modern UI.",
    code: "https://github.com/ashusingh41537-arch/Progress-Tracker-Web.git",
    live: "https://progress-tracker-web-one.vercel.app/",
    emoji: "✅",
  },
  {
    id: 6,
    title: "My Notes",
    subtitle: "React.js",
    type: "Frontend",
    desc: "Digital workspace for professionals and students to organize tasks, projects, and important info efficiently.",
    code: "https://github.com/ashusingh41537-arch/My-Notes.git",
    live: "https://my-notes-brown.vercel.app/",
    emoji: "📝",
  },
];

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(() => {
    try {
      const v = localStorage.getItem("theme");
      if (v) return v === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch { return true; }
  });
  const [showAbout, setShowAbout] = useState(false);
  const [modalProject, setModalProject] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const canvasRef = useRef(null);

  // Theme
  // ✅ Naya (sahi):
useEffect(() => {
  const root = document.documentElement;
  if (isDark) {
    root.classList.add("dark");
    root.classList.remove("light");
  } else {
    root.classList.add("light");
    root.classList.remove("dark");
  }
  try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch {}
}, [isDark]);

  // Loader
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    const stars = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < 100; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.3 + 0.2,
        o: Math.random() * 0.4 + 0.1,
        s: (Math.random() - 0.5) * 0.12,
      });
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.y += s.s;
        if (s.y > canvas.height) s.y = 0;
        if (s.y < 0) s.y = canvas.height;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,245,212,${s.o})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Scroll fade-in
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("visible"), i * 80);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [loading]);

  const handleContact = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name || !email || !message) return alert("Please fill all fields.");
    window.location.href = `mailto:ashusingh41537@gmail.com?subject=${encodeURIComponent(
      "Message from " + name
    )}&body=${encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")")}`;
  };

  if (loading) {
    return (
      <div className="loader-screen">
        <img src={myPhoto} alt="Akshay" style={{width:"80px", height:"80px", borderRadius:"50%", objectFit:"cover", marginBottom:"8px"}} />
        <div className="loader-ring" />
        <FaSpinner className="loader-spinner" />
        <div className="loader-name">AKSHAY PRATAP SINGH</div>
        <div className="loader-sub">Loading Portfolio…</div>
      </div>
    );
  }

  return (
    <div className="app">
      <canvas ref={canvasRef} className="bg-canvas" />

      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="nav-logo">
          <img src={myPhoto} alt="Akshay" style={{width:"36px", height:"36px", borderRadius:"50%", objectFit:"cover", border:"2px solid var(--cyan)"}} />
        </div>
        <div className="nav-links">
          {["home","about","skills","projects","contact"].map((s) => (
            <a key={s} href={`#${s}`} className="nav-link">
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </a>
          ))}
          <a href="https://github.com/ashusingh41537-arch" target="_blank" rel="noreferrer" className="nav-icon" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/pratapakshay" target="_blank" rel="noreferrer" className="nav-icon nav-linkedin" aria-label="LinkedIn"><FaLinkedin /></a>
          <button className="theme-btn" onClick={() => setIsDark(!isDark)} aria-label="Toggle theme">
            {isDark ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </nav>

      <main>
        {/* ── HERO ── */}
        <section id="home" className="hero-section">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-content fade-in" style={{overflow:"visible"}}>
                <span className="hero-badge">BCA 3rd Year &nbsp;·&nbsp; Java Full Stack Developer</span>
                <h1 className="hero-title">
                  Hi, I'm<br />
                  <span className="gradient-text">Akshay Pratap </span><br />
      
                </h1>
                <p className="hero-sub">
                  I build clean, responsive full-stack web apps using React, Spring Boot &amp; MySQL —
                  blending creativity with solid engineering.
                </p>
                <div className="hero-btns">
                  <a href="#projects" className="btn-primary">View Projects</a>
                  <a href="#contact" className="btn-secondary">Contact Me</a>
                  <a href="https://github.com/ashusingh41537-arch" target="_blank" rel="noreferrer" className="btn-secondary">GitHub</a>
                </div>
                <div className="hero-meta">
                  <span><FaLocationDot className="meta-icon" /> Lucknow, UP, India</span>
                  <span><FaEnvelope className="meta-icon" /> ashusingh41537@gmail.com</span>
                  <span><FaPhone className="meta-icon" /> +91 6393010328</span>
                </div>
              </div>
              <div className="hero-photo fade-in">
                <div className="photo-glow" />
                <div className="photo-wrap">
                  <img src={myPhoto} alt="Akshay Pratap Singh" style={{width:"100%", height:"100%", objectFit:"cover"}} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="section">
          <div className="container">
            <div className="sec-head fade-in">
              <span className="sec-label">Get to know me</span>
              <h2 className="sec-title">About Me</h2>
              <div className="sec-line" />
            </div>
            <div className="about-grid fade-in">
              <div className="about-txt">
                <p>
                  👋 I'm <strong className="cyan">Akshay Pratap Singh</strong>, a passionate tech enthusiast
                  and 3rd-year BCA student specializing in Full Stack Java Web Development.
                </p>
                <p>
                  I'm driven by a love for coding, problem-solving, and building impactful digital
                  experiences. I specialize in <strong>Java Full Stack Development</strong> with strong
                  expertise in Spring Boot, React.js, MySQL, and DSA in Java.
                </p>
                <p>
                  As a <strong>Full Stack Java Development Intern</strong>, I've worked on responsive UIs,
                  RESTful APIs, CRUD operations, and database optimization.
                </p>
                <p>
                  My goal is to become a proficient software engineer capable of building scalable,
                  production-level web applications — focusing on microservices and cloud integration.
                </p>
                <button className="btn-primary mt-4" onClick={() => setShowAbout(true)}>
                  Read Full Bio
                </button>
              </div>
              <div className="about-cards">
                {[
                  { title: "🎓 Education", val: "BCA 3rd Year — Sri Sharda Group Of Institution, Lucknow · Specialization: Web Development" },
                  { title: "💼 Internship", val: "Full Stack Java Dev Intern — Built REST APIs, CRUD operations, responsive UIs & DB optimization" },
                  { title: "📜 Certifications", val: "Java Full Stack · DSA (Java) · React & Next.js · MySQL · Git & GitHub · Spring Boot" },
                  { title: "🚀 Current Focus", val: "Microservices · Cloud Integration · Advanced Backend · Open Source Contributions" },
                ].map((c) => (
                  <div className="about-card" key={c.title}>
                    <div className="about-card-title">{c.title}</div>
                    <div className="about-card-val">{c.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="section">
          <div className="container">
            <div className="sec-head fade-in">
              <span className="sec-label">What I work with</span>
              <h2 className="sec-title">Tech Stack</h2>
              <div className="sec-line" />
            </div>
            <div className="skills-grid fade-in">
              {SKILLS.map((s) => (
                <div className="skill-card" key={s.name}>
                  <div className="skill-icon" style={{ color: s.color }}>
                    {typeof s.icon === "string" ? s.icon : s.icon}
                  </div>
                  <div className="skill-name">{s.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SKILL MARQUEE ── */}
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...SKILLS, ...SKILLS].map((s, i) => (
              <div className="marquee-item" key={i}>
                <span style={{ color: s.color }}>{typeof s.icon === "string" ? s.icon : s.icon}</span>
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── PROJECTS ── */}
        <section id="projects" className="section">
          <div className="container">
            <div className="sec-head fade-in">
              <span className="sec-label">What I've built</span>
              <h2 className="sec-title">Projects</h2>
              <div className="sec-line" />
            </div>
            <div className="proj-grid fade-in">
              {PROJECTS.map((p) => (
                <article className="proj-card" key={p.id}>
                  <div className="proj-thumb">
                    <span className="proj-emoji">{p.emoji}</span>
                    <span className={`proj-type-badge ${p.type === "Full Stack" ? "badge-fs" : "badge-fe"}`}>
                      {p.type}
                    </span>
                  </div>
                  <div className="proj-body">
                    <h3 className="proj-title">{p.title}</h3>
                    <div className="proj-sub">{p.subtitle}</div>
                    <p className="proj-desc">{p.desc}</p>
                    <div className="proj-btns">
                      <button onClick={() => setModalProject(p)} className="pbtn pbtn-details">
                        Details
                      </button>
                      <a href={p.code} target="_blank" rel="noreferrer" className="pbtn pbtn-code">
                        <FaCode /> Code
                      </a>
                      {p.live ? (
                        <a href={p.live} target="_blank" rel="noreferrer" className="pbtn pbtn-live">
                          <FaArrowUpRightFromSquare /> Live
                        </a>
                      ) : (
                        <span className="pbtn pbtn-na">🔴 Not Live</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="section">
          <div className="container">
            <div className="sec-head fade-in">
              <span className="sec-label">Let's work together</span>
              <h2 className="sec-title">Contact Me</h2>
              <div className="sec-line" />
            </div>
            <div className="contact-grid fade-in">
              <div className="contact-info">
                {[
                  { icon: <FaEnvelope />, label: "Email", val: "ashusingh41537@gmail.com", href: "mailto:ashusingh41537@gmail.com" },
                  { icon: <FaPhone />, label: "Phone", val: "+91 6393010328", href: "tel:+916393010328" },
                  { icon: <FaLocationDot />, label: "Location", val: "Lucknow, UP, India", href: null },
                ].map((c) => (
                  <div className="cinfo-item" key={c.label}>
                    <div className="cinfo-icon">{c.icon}</div>
                    <div>
                      <div className="cinfo-label">{c.label}</div>
                      {c.href
                        ? <a href={c.href} className="cinfo-val cinfo-link">{c.val}</a>
                        : <div className="cinfo-val">{c.val}</div>}
                    </div>
                  </div>
                ))}
                <div className="socials">
                  <a href="https://github.com/ashusingh41537-arch" target="_blank" rel="noreferrer" className="social-btn">
                    <FaGithub /> GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/pratapakshay" target="_blank" rel="noreferrer" className="social-btn social-li">
                    <FaLinkedin /> LinkedIn
                  </a>
                </div>
              </div>
              <form className="contact-form" onSubmit={handleContact}>
                <div className="form-row">
                  <div className="form-field">
                    <label>Your Name</label>
                    <input type="text" placeholder="Your name" value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  </div>
                  <div className="form-field">
                    <label>Email</label>
                    <input type="email" placeholder="you@example.com" value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                  </div>
                </div>
                <div className="form-field">
                  <label>Message</label>
                  <textarea rows={5} placeholder="Tell me about your project or opportunity…"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
                </div>
                <div className="form-btns">
                  <button type="submit" className="fbtn-send">Send Message ✈</button>
                  <button type="reset" className="fbtn-reset"
                    onClick={() => setFormData({ name: "", email: "", message: "" })}>
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} <span className="cyan">Akshay Pratap Singh</span> — Crafted with 😘</p>
      </footer>

      {/* ── PROJECT MODAL ── */}
      {modalProject && (
        <div className="modal-bg open" onClick={(e) => e.target === e.currentTarget && setModalProject(null)}>
          <div className="modal">
            <div className="modal-header">
              <div>
                <span className="modal-emoji">{modalProject.emoji}</span>
                <h3 className="modal-title">{modalProject.title}</h3>
                <p className="modal-sub">{modalProject.subtitle}</p>
              </div>
              <button className="modal-close" onClick={() => setModalProject(null)}>✕</button>
            </div>
            <p className="modal-desc">{modalProject.desc}</p>
            <div className="modal-links">
              <a href={modalProject.code} target="_blank" rel="noreferrer" className="btn-primary">
                <FaCode /> View Code
              </a>
              {modalProject.live
                ? <a href={modalProject.live} target="_blank" rel="noreferrer" className="pbtn pbtn-live">🟢 Live Demo</a>
                : <span className="pbtn pbtn-na">🔴 Not Live Yet</span>}
            </div>
          </div>
        </div>
      )}

      {/* ── ABOUT MODAL ── */}
      {showAbout && (
        <div className="modal-bg open" onClick={(e) => e.target === e.currentTarget && setShowAbout(false)}>
          <div className="modal modal-lg">
            <div className="modal-header">
              <h3 className="modal-title cyan">About Me — Full Bio</h3>
              <button className="modal-close" onClick={() => setShowAbout(false)}>✕</button>
            </div>
            <div className="modal-bio">
              <p>👋 <strong>Hi there!</strong><br />I'm Akshay Pratap Singh, a passionate tech enthusiast and 3rd-year BCA student specializing in Full Stack Java Web Development.</p>
              <h4>🎓 College &amp; Course</h4>
              <ul>
                <li>College: Sri Sharda Group Of Institution, Lucknow</li>
                <li>Course: Bachelor of Computer Applications (BCA), 3rd Year</li>
                <li>Specialization: Web Development</li>
              </ul>
              <h4>💼 Internship Experience</h4>
              <ul>
                <li>Full Stack Java Development Intern — Worked on frontend &amp; backend</li>
                <li>Built responsive UIs, REST APIs, CRUD operations</li>
                <li>Improved performance, database handling &amp; deployment concepts</li>
              </ul>
              <h4>📚 Certifications</h4>
              <ul>
                <li>Java Full Stack Certification</li>
                <li>Data Structures &amp; Algorithms (Java)</li>
                <li>HTML, CSS, JavaScript, React, Next.js</li>
                <li>MySQL + Database Management</li>
                <li>Git &amp; GitHub Version Control</li>
                <li>Java + Spring Boot Fundamentals</li>
              </ul>
              <h4>🌱 Learning &amp; Goals</h4>
              <p>I'm continuously learning new technologies &amp; improving my problem-solving. My goal is to become a highly skilled software engineer building scalable, production-level applications.</p>
            </div>
            <button className="btn-primary mt-4" onClick={() => setShowAbout(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
