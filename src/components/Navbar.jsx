import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../hooks/authContext';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/miscellaneous', label: 'Miscellaneous' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="nav-inner container">
        <Link to="/" className="nav-brand" onClick={close}>
          <span className="brand-mark">DS</span>
          <span className="brand-name">Dalton Short</span>
        </Link>
        <button
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={close}>
              {l.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/admin-projects" onClick={close}>
              Admin
            </NavLink>
          )}
          <NavLink to="/login" className="nav-login" onClick={close}>
            {isAdmin ? 'Account' : 'Login'}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
