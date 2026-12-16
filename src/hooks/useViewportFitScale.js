import { useEffect, useState } from 'react';

const MIN_SCALE = 0.7;
const VERTICAL_PADDING = 56;

// On desktop, shrink the home card so it always fits in the viewport.
export default function useViewportFitScale(ref, enabled) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!enabled) {
      setScale(1);
      return undefined;
    }

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const available = window.innerHeight - VERTICAL_PADDING;
      const height = el.scrollHeight;
      setScale(height <= available ? 1 : Math.max(MIN_SCALE, available / height));
    };
    const schedule = () => requestAnimationFrame(update);

    schedule();
    const observer = new ResizeObserver(schedule);
    if (ref.current) observer.observe(ref.current);
    window.addEventListener('resize', schedule);
    document.fonts?.ready.then(schedule);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [ref, enabled]);

  return scale;
}
