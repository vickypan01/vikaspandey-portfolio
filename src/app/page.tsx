 "use client";

import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, Moon, Sun,
  Code2, Layers3, Palette, Workflow, X, ExternalLink
} from "lucide-react";
import { experiences, highlights, principles, profile, projects, skills } from "@/data/portfolio";

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("vp-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(saved ? saved === "dark" : prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("vp-theme", dark ? "dark" : "light");
  }, [dark]);

  const closeMenu = () => setMenuOpen(false);
  const navItems = ["About", "Experience", "Expertise", "Projects", "Design", "Contact"];

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Vikas Pandey home"><span>VP</span><i>.</i></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}<span>{dark ? "Light" : "Dark"}</span>
          </button>
          <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={16} /></a>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR THE RIGHT OPPORTUNITY</div>
          <h1>Engineering thoughtful<br /><em>digital experiences.</em></h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-secondary" href={`mailto:${profile.email}`}>Get in touch <Mail size={17} /></a>
          </div>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href={profile.behance} target="_blank" rel="noreferrer"><Palette size={17} /> Behance</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Profile image placeholder">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="profile-placeholder">
            <span className="profile-monogram">VP</span>
            <span className="profile-caption">YOUR PHOTO</span>
          </div>
          <div className="floating-card card-top"><Code2 size={17} /><span>React + TypeScript</span></div>
          <div className="floating-card card-bottom"><Layers3 size={17} /><span>Architecture mindset</span></div>
          <div className="hero-stamp">BUILD<br />WITH<br /><b>IMPACT.</b></div>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="stats-strip">
        <div className="section-wrap stats-grid">{highlights.map((item) => <div className="stat" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
      </section>

      <section className="section section-wrap" id="about">
        <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Bridging engineering and architecture." />
        <div className="about-grid">
          <p className="about-lead">I enjoy solving complex frontend problems and turning them into <em>simple, reliable experiences.</em></p>
          <div className="about-copy">
            <p>With 10+ years in web and application development, I work across hands-on engineering, solution architecture and team collaboration. I contribute to architecture from the early stages of a project and help teams deliver maintainable products at pace.</p>
            <p>My experience spans travel, healthcare communities, transportation, data analytics, finance and payment experiences. Alongside engineering, I bring a practical UI/UX design perspective to product decisions.</p>
          </div>
        </div>
      </section>

      <section className="section section-muted" id="experience">
        <div className="section-wrap">
          <SectionHeading number="02" eyebrow="CAREER JOURNEY" title="Experience that compounds." />
          <div className="timeline">{experiences.map((job, index) => <article className="timeline-item" key={job.company}>
            <div className="timeline-index">0{index + 1}</div>
            <div className="timeline-content">
              <div className="timeline-meta"><span>{job.period}</span><span className="tag">{job.company}</span></div>
              <h3>{job.role}</h3><p>{job.description}</p>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>)}</div>
          <p className="editor-note">Update the employment date placeholders in <code>src/data/portfolio.ts</code> before publishing.</p>
        </div>
      </section>

      <section className="section section-wrap" id="expertise">
        <SectionHeading number="03" eyebrow="WHAT I BRING" title="A broad toolkit. A focused mindset." />
        <div className="principles-grid">{principles.map(([title, body], i) => <article className="principle-card" key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
        <div className="skills-grid">{skills.map((group) => <article className="skill-group" key={group.category}><h3>{group.category}</h3><div className="skill-tags">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>
      </section>

      <section className="section section-muted" id="projects">
        <div className="section-wrap">
          <SectionHeading number="04" eyebrow="SELECTED WORK" title="Problems worth solving." />
          <div className="projects-grid">{projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.name}>
            <div className="project-top"><span>0{index + 1} / CASE STUDY</span><ArrowUpRight size={19} /></div>
            <div className="project-art"><div className="art-symbol">{index === 0 ? <Layers3 /> : index === 1 ? <Workflow /> : index === 2 ? <Code2 /> : <div className="pulse-mark">↗</div>}</div><span>{project.detail}</span></div>
            <div className="project-info"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
          </article>)}</div>
        </div>
      </section>

      <section className="section section-wrap" id="design">
        <SectionHeading number="05" eyebrow="DESIGN PRACTICE" title="Design thinking, built into the process." />
        <div className="design-panel">
          <div className="design-copy"><div className="design-icon"><Palette size={24} /></div><h3>From first sketch to polished interface.</h3><p>My design experience helps me collaborate across the full product journey—from visual exploration and layout systems to production-ready, responsive UI. I work with design tools as well as frontend technologies, keeping usability and implementation in view.</p><a className="button button-primary" href={profile.behance} target="_blank" rel="noreferrer">Explore my Behance <ExternalLink size={16} /></a></div>
          <div className="design-tools"><div><b>01</b><span>Figma</span><small>Interface & prototyping</small></div><div><b>02</b><span>Adobe Photoshop</span><small>Image editing & composition</small></div><div><b>03</b><span>Adobe Illustrator</span><small>Vector & visual design</small></div><div><b>04</b><span>Adobe InDesign</span><small>Editorial & layout design</small></div></div>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner">
        <SectionHeading number="06" eyebrow="HAVE A PROJECT IN MIND?" title="Let's build something meaningful." />
        <p>For senior frontend, architecture and product engineering opportunities, I&apos;d be happy to connect.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a>
        <div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a><a href={profile.behance} target="_blank" rel="noreferrer"><Palette /> Behance</a></div>
      </div></section>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span>VP</span><i>.</i></a><span>© {new Date().getFullYear()} Vikas Pandey. Designed & built with care.</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}

function SectionHeading({ number, eyebrow, title }: { number: string; eyebrow: string; title: string }) {
  return <div className="section-heading"><span className="section-number">{number}</span><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div></div>;
}