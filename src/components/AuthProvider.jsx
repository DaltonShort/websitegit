import { useEffect, useState } from 'react';
import { AuthContext } from '../hooks/authContext';
import { ADMIN_EMAIL } from '../config';

export default function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, isAdmin: false, ready: false });

  useEffect(() => {
    let unsubscribe = () => {};
    let cancelled = false;
    import('../auth').then(({ auth, onAuthStateChanged }) => {
      if (cancelled) return;
      unsubscribe = onAuthStateChanged(auth, (user) => {
        setState({
          user,
          isAdmin: Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL),
          ready: true,
        });
      });
    });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}
