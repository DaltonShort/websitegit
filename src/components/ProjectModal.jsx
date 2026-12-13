import { useEffect, useRef } from 'react';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    return () => opener?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const { title, summary, description, details, tags = [], github, link, linkLabel, year, category, imageUrl } = project;
  const extra = Array.isArray(details) ? details : details ? [details] : [];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal card" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close">
          <FaTimes />
        </button>
        <div className="card-meta">
          {category && <span>{category}</span>}
          {year && <span>{year}</span>}
        </div>
        <h2>{title}</h2>
        {imageUrl && <img className="modal-image" src={imageUrl} alt="" />}
        <p>{summary || description}</p>
        {extra.length > 0 && (
          <ul className="modal-details">
            {extra.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}
        <ul className="tags">
          {tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="card-links">
          {github && (
            <a className="btn btn-ghost" href={github} target="_blank" rel="noopener noreferrer">
              <FaGithub /> View code
            </a>
          )}
          {link && (
            <a className="btn btn-primary" href={link} target="_blank" rel="noopener noreferrer">
              <FaExternalLinkAlt /> {linkLabel || 'Open live'}
            </a>
          )}
          {project.private && <span className="muted">Source is in a private repository.</span>}
        </div>
      </div>
    </div>
  );
}
