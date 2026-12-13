import { useState } from 'react';
import { FaGoogle } from 'react-icons/fa';
import { useAuth } from '../hooks/authContext';

export default function Login() {
  const { user, isAdmin, ready } = useAuth();
  const [error, setError] = useState('');

  const login = async () => {
    setError('');
    try {
      const { signIn } = await import('../auth');
      await signIn();
    } catch (err) {
      setError(err.message);
    }
  };

  const logout = async () => {
    const { logOut } = await import('../auth');
    await logOut();
  };

  return (
    <section className="section container page narrow">
      <div className="card login-card">
        <h1 className="page-title">{user ? 'Account' : 'Sign in'}</h1>
        {!ready ? (
          <p className="muted">Loading…</p>
        ) : user ? (
          <>
            <p>Signed in as <strong>{user.displayName}</strong> ({user.email}).</p>
            <p className={isAdmin ? 'success' : 'muted'}>{isAdmin ? 'Admin access granted.' : 'This account does not have admin access.'}</p>
            <button className="btn btn-ghost" onClick={logout}>Sign out</button>
          </>
        ) : (
          <>
            <p className="muted">Admin sign-in for managing site content.</p>
            <button className="btn btn-primary" onClick={login}><FaGoogle /> Sign in with Google</button>
          </>
        )}
        {error && <p className="error" role="alert">Login failed: {error}</p>}
      </div>
    </section>
  );
}
