import { useState, useEffect } from "react";
import { profile, projects, skills } from "./data";
import "./App.css";

const links = ["home", "skills", "projects", "contact"];

// Typing effect: ஒவ்வொரு role-ஐயும் ஒவ்வொரு எழுத்தா காட்டும்
function Typing({ words }) {
  const [word, setWord] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const done = count === words[word].length;
    const timer = setTimeout(() => {
      if (done) {
        setWord((word + 1) % words.length);
        setCount(0);
      } else setCount(count + 1);
    }, done ? 1500 : 90);
    return () => clearTimeout(timer);
  }, [word, count, words]);

  return <span className="typing">{words[word].slice(0, count)}</span>;
}

export default function App() {
  const [open, setOpen] = useState("");           // open ஆன skill
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu
  const [dark, setDark] = useState(false);         // dark mode
  const [filter, setFilter] = useState("All");     // project filter
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // எல்லா tags-யும் எடுத்து, duplicate நீக்குறோம்
  const tags = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  const shown = projects.filter((p) => filter === "All" || p.tags.includes(filter));

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Backend இல்லாததால் user-ஓட email app திறக்கும்
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <header className="nav">
        <strong>{profile.name}</strong>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu" aria-expanded={menuOpen}>☰</button>
        <nav className={menuOpen ? "open" : ""}>
          {links.map((l) => (
            <a key={l} href={`#${l}`} onClick={() => setMenuOpen(false)}>{l}</a>
          ))}
          <button onClick={() => setDark(!dark)}>{dark ? "Light" : "Dark"}</button>
        </nav>
      </header>

      <section id="home" className="hero">
        <img src={profile.photo} alt={profile.name} />
        <h1>Hi, I’m {profile.name}</h1>
        <h2><Typing words={profile.roles} /></h2>
        <p>{profile.about} Based in {profile.city}.</p>
        <a className="btn" href="#projects">View projects</a>
      </section>

      <section id="skills" className="wrap">
        <h2>My skills</h2>
        <div className="skills">
          {skills.map((s) => (
            <button key={s.name} className="skill" aria-expanded={open === s.name}
              onClick={() => setOpen(open === s.name ? "" : s.name)}>
              <span>{s.icon}</span>
              <strong>{s.name}</strong>
              {open === s.name && <small>{s.items}</small>}
            </button>
          ))}
        </div>
      </section>

      <section id="projects" className="wrap">
        <h2>My projects</h2>
        <div className="filters">
          {tags.map((t) => (
            <button key={t} className={filter === t ? "active" : ""}
              onClick={() => setFilter(t)}>{t}</button>
          ))}
        </div>
        <div className="grid">
          {shown.map((p) => (
            <article key={p.id} className="card">
              <img src={p.image} alt={p.title} />
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="tags">
                {p.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
              <a href={p.live}>View live</a> <a href={p.code}>GitHub</a>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="wrap">
        <h2>Contact me</h2>
        <div className="contact">
          <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <textarea name="message" rows="4" placeholder="Message" value={form.message} onChange={handleChange} required />
            <button className="btn">Send message</button>
          </form>
          <address>
            <p>{profile.email}</p>
            <p>Based in {profile.city}</p>
            <a href={profile.linkedin}>LinkedIn</a> <a href={profile.github}>GitHub</a>
          </address>
        </div>
      </section>
    </div>
  );
}
