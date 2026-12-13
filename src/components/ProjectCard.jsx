import { FaGithub, FaExternalLinkAlt, FaLock } from 'react-icons/fa';

const stop = (e) => e.stopPropagation();

export default function ProjectCard({ project, onOpen }) {
  const { title, summary, description, tags = [], github, link, linkLabel, year, category, imageUrl } = project;
  const text = summary || description;
  return (
    <article
      className="card project-card"
      tabIndex={0}
      role="button"
      aria-label={`Open details for ${title}`}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(project))}
    >
      {imageUrl && <img className="card-image" src={imageUrl} alt="" loading="lazy" />}
      <div className="card-meta">
        {category && <span>{category}</span>}
        {year && <span>{year}</span>}
      </div>
      <h3>{title}</h3>
      <p className="card-text">{text}</p>
      <ul className="tags">
        {tags.slice(0, 5).map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="card-links">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" onClick={stop}>
            <FaGithub /> Code
          </a>
        )}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" onClick={stop}>
            <FaExternalLinkAlt /> {linkLabel || 'Live'}
          </a>
        )}
        {project.private && (
          <span className="muted">
            <FaLock /> Private repo
          </span>
        )}
      </div>
    </article>
  );
}
