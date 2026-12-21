import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import headshot from '../assets/headshot.webp';
import { profile, skills, timeline } from '../data/profile';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import { useState } from 'react';

const featured = projects.filter((p) => p.featured);
const stats = [
  { value: projects.length, label: 'Public projects' },
  { value: new Set(projects.flatMap((p) => p.tags)).size, label: 'Technologies' },
  { value: projects.filter((p) => p.category === 'Personal').length, label: 'Personal builds' },
];

export default function Home() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section className="hero container">
        <div className="hero-text">
          <p className="eyebrow">Hi, I&apos;m</p>
          <h1>{profile.name}</h1>
          <h2 className="hero-role">{profile.title}</h2>
          <p className="lead">{profile.tagline}</p>
          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">
              View projects <FaArrowRight />
            </Link>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedin /> LinkedIn
            </a>
            <Link to="/contact" className="btn btn-ghost">Get in touch</Link>
            <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          </div>
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero-photo">
          <img src={headshot} alt={profile.name} width="480" height="480" fetchPriority="high" />
        </div>
      </section>

      <section className="section container" id="about">
        <h2 className="section-title">About</h2>
        <p className="about-text">{profile.summary}</p>
        <div className="skills-grid">
          {skills.map((s) => (
            <div className="card skill-card" key={s.group}>
              <h3>{s.group}</h3>
              <ul className="tags">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2 className="section-title">Featured projects</h2>
          <Link to="/projects" className="text-link">All projects <FaArrowRight /></Link>
        </div>
        <div className="grid">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setSelected} />
          ))}
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title">Experience &amp; education</h2>
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.title}>
              <span className="timeline-period">{t.period}</span>
              <div>
                <h3>{t.title}</h3>
                <p className="muted">{t.org}</p>
                <p>{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section container cta card">
        <h2>Let&apos;s connect.</h2>
        <p className="muted">Open to software engineering roles, collaborations, and good conversations.</p>
        <div className="cta-actions">
          <Link to="/contact" className="btn btn-primary">Contact me</Link>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin /> LinkedIn
          </a>
        </div>
      </section>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
