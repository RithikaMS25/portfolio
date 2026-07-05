import { useMemo } from 'react';

const COLORS = ['#E67E22', '#D4A017', '#8BA888', '#FAF8F4'];

/**
 * A single fixed, full-page layer of slowly drifting particles that shows
 * through every section (behind content, non-interactive). Mounted once
 * at the App root instead of per-section so it feels continuous while
 * scrolling rather than restarting at each section boundary.
 */
export default function FloatingParticles({ count = 26 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 2,
        color: COLORS[i % COLORS.length],
        duration: 12 + Math.random() * 14,
        delay: Math.random() * 10,
        dx: `${(Math.random() - 0.5) * 60}px`,
        dy: `${-40 - Math.random() * 60}px`,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="ambient-particle"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            '--dur': `${p.duration}s`,
            '--delay': `${p.delay}s`,
            '--dx': p.dx,
            '--dy': p.dy,
          }}
        />
      ))}
    </div>
  );
}
