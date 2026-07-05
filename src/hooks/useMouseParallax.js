import { useEffect, useRef } from 'react';

/**
 * Tracks normalized mouse position (-1 to 1 on each axis) relative to
 * the viewport center, and writes it into CSS custom properties on the
 * given ref so child elements can react via transform: translate(calc(...)).
 */
export function useMouseParallax(strength = 18) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function handleMove(e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      el.style.setProperty('--mx', `${(x * strength).toFixed(2)}px`);
      el.style.setProperty('--my', `${(y * strength).toFixed(2)}px`);
    }

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [strength]);

  return ref;
}
