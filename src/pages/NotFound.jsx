import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section container page narrow center">
      <h1 className="page-title">Page not found</h1>
      <p className="muted">That page doesn&apos;t exist.</p>
      <Link to="/" className="btn btn-primary">Back home</Link>
    </section>
  );
}
