import { useMemo, useState } from 'react';
import { projects, categories } from '../data/projects';
import useCollection from '../hooks/useCollection';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

const normalize = (p) => ({
  ...p,
  id: `fs-${p.id}`,
  category: p.category || 'Personal',
  tags: Array.isArray(p.tags) ? p.tags : typeof p.tags === 'string' ? p.tags.split(',').map((t) => t.trim()) : [],
});

export default function Projects() {
  const { items } = useCollection('projects');
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const all = useMemo(() => {
    const titles = new Set(projects.map((p) => p.title.toLowerCase()));
    const extra = items.filter((p) => p.title && !titles.has(p.title.toLowerCase())).map(normalize);
    return [...projects, ...extra];
  }, [items]);

  const shown = all.filter((p) => {
    if (filter !== 'All' && p.category !== filter) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return [p.title, p.summary, p.description, ...(p.tags || [])].some((v) => v && v.toLowerCase().includes(q));
  });

  return (
    <section className="section container page">
      <h1 className="page-title">Projects</h1>
      <p className="lead">
        Personal builds, professional training and academic work. Projects marked private live in private repositories; ask
        me if you&apos;d like a walkthrough.
      </p>
      <div className="toolbar">
        <div className="filters" role="tablist">
          {['All', ...categories].map((c) => (
            <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? 'active' : ''} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        <input className="search" type="search" placeholder="Search by name or tech…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search projects" />
      </div>
      {shown.length === 0 ? (
        <p className="muted">No projects match.</p>
      ) : (
        <div className="grid">
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setSelected} />
          ))}
        </div>
      )}
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
