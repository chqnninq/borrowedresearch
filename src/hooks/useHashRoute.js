import { useEffect, useState } from 'react';

export function routeFromHash(hash) {
  const path = (hash.startsWith('#') ? hash.slice(1) : hash).replace(/\/+$/, '') || '/';
  if (path === '/essays') return { view: 'essays', slug: null };
  if (path.startsWith('/essays/')) {
    const raw = path.slice('/essays/'.length);
    try {
      return { view: 'essay', slug: decodeURIComponent(raw) };
    } catch {
      return { view: 'essays', slug: null };
    }
  }
  return { view: 'home', slug: null };
}

export default function useHashRoute() {
  const [route, setRoute] = useState(() => routeFromHash(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(routeFromHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
