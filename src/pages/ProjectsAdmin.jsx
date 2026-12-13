import { useEffect, useState } from 'react';
import { addItem, deleteItem, fetchCollection } from '../db';

const empty = { title: '', description: '', link: '', github: '', imageUrl: '', tags: '' };
const fields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'description', label: 'Description', required: true, textarea: true },
  { name: 'link', label: 'Link', type: 'url' },
  { name: 'github', label: 'GitHub URL', type: 'url' },
  { name: 'imageUrl', label: 'Image URL', type: 'url' },
  { name: 'tags', label: 'Tags (comma-separated)' },
];

function CollectionManager({ name, label }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCollection(name).then(setItems).catch((e) => setError(e.message));
  }, [name]);

  const add = async (e) => {
    e.preventDefault();
    setError('');
    const data = { ...form, tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [] };
    try {
      const ref = await addItem(name, data);
      setItems((prev) => [...prev, { ...data, id: ref.id }]);
      setForm(empty);
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete "${item.title}"?`)) return;
    try {
      await deleteItem(name, item.id);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card admin-section">
      <h2>{label}</h2>
      {items.length === 0 ? (
        <p className="muted">No items yet.</p>
      ) : (
        <ul className="admin-list">
          {items.map((i) => (
            <li key={i.id}>
              <div>
                <strong>{i.title}</strong>
                <p className="muted">{i.description}</p>
              </div>
              <button className="btn btn-danger" onClick={() => remove(i)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
      <form className="form" onSubmit={add}>
        <h3>Add item</h3>
        {fields.map((f) => (
          <label key={f.name}>
            {f.label}
            {f.textarea ? (
              <textarea rows={3} required={f.required} value={form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
            ) : (
              <input type={f.type || 'text'} required={f.required} value={form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
            )}
          </label>
        ))}
        <button className="btn btn-primary" type="submit">Add</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}

export default function ProjectsAdmin() {
  return (
    <section className="section container page">
      <h1 className="page-title">Admin</h1>
      <p className="lead">
        Projects added here appear on the Projects page alongside the built-in list in <code>src/data/projects.js</code>.
      </p>
      <div className="admin-grid">
        <CollectionManager name="projects" label="Projects" />
        <CollectionManager name="miscellaneous" label="Miscellaneous" />
      </div>
    </section>
  );
}
