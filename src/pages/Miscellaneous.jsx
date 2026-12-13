import { useState } from 'react';
import useCollection from '../hooks/useCollection';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

const normalize = (p) => ({
  ...p,
  tags: Array.isArray(p.tags) ? p.tags : typeof p.tags === 'string' ? p.tags.split(',').map((t) => t.trim()) : [],
});

export default function Miscellaneous() {
  const { items, loading, error } = useCollection('miscellaneous');
  const [selected, setSelected] = useState(null);

  return (
    <section className="section container page">
      <h1 className="page-title">Miscellaneous</h1>
      <p className="lead">Hobby work outside of software: video editing, AI image generation and other experiments.</p>
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="error">Couldn&apos;t load these right now. Please try again later.</p>}
      {!loading && !error && items.length === 0 && <p className="muted">Nothing here yet.</p>}
      <div className="grid">
        {items.map((p) => (
          <ProjectCard key={p.id} project={normalize(p)} onOpen={setSelected} />
        ))}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
