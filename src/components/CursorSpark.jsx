import { useEffect, useRef } from 'react';

/**
 * A soft glowing spark that follows the mouse across the entire site.
 * Uses direct DOM transform updates (no React state) so it stays smooth
 * at 60fps without triggering re-renders.
 */
export default function CursorSpark() {
  const sparkRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(e) {
      target.current = { x: e.clientX, y: e.clientY };
    }
    window.addEventListener('mousemove', handleMove, { passive: true });

    let raf;
    function animate() {
      pos.current.x += (target.current.x - pos.current.x) * 0.15;
      pos.current.y += (target.current.y - pos.current.y) * 0.15;
      if (sparkRef.current) {
        sparkRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(animate);
    }
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={sparkRef} className="cursor-spark" aria-hidden="true" />;
}
