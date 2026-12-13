import { useEffect, useState } from 'react';

export default function useCollection(name) {
  const [state, setState] = useState({ items: [], loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    import('../db')
      .then(({ fetchCollection }) => fetchCollection(name))
      .then((items) => !cancelled && setState({ items, loading: false, error: null }))
      .catch((error) => !cancelled && setState({ items: [], loading: false, error }));
    return () => {
      cancelled = true;
    };
  }, [name]);

  return state;
}
