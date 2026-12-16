import { useEffect, useState } from 'react';
import useMediaQuery from '../hooks/useMediaQuery.js';

export default function Cursor() {
  const enabled = useMediaQuery('(hover: hover) and (pointer: fine)');
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    document.documentElement.classList.toggle('custom-cursor', enabled);
    if (!enabled) return undefined;
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div className="cursor-light" style={{ left: pos.x, top: pos.y }} aria-hidden="true" />
      <div className="cursor-dot" style={{ left: pos.x, top: pos.y }} aria-hidden="true" />
    </>
  );
}
