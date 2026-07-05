const PARTICLES = [
  { top: '8%', left: '6%', size: 5, color: 'bg-rust/40', float: 'float-a' },
  { top: '22%', left: '92%', size: 4, color: 'bg-gold/40', float: 'float-b' },
  { top: '46%', left: '3%', size: 3, color: 'bg-sage/40', float: 'float-a' },
  { top: '64%', left: '96%', size: 5, color: 'bg-rust/30', float: 'float-b' },
  { top: '80%', left: '10%', size: 4, color: 'bg-gold/30', float: 'float-a' },
  { top: '92%', left: '88%', size: 3, color: 'bg-sage/30', float: 'float-b' },
];

/**
 * A handful of very low-opacity dots fixed to the viewport, drifting slowly
 * via the existing float-a/float-b keyframes. Purely decorative and
 * lightweight — no per-frame JS, just CSS animation, so it costs nothing
 * as the person scrolls through the rest of the site.
 */
export default function GlobalParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={`absolute rounded-full ${p.color} ${p.float}`}
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
        />
      ))}
    </div>
  );
}
