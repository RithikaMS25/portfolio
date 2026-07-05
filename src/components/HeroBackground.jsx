import { useMemo } from 'react';

// Small deterministic "random" particle field — fixed positions so layout
// doesn't shift between renders, but a spread of durations (8/12/15/20s)
// and colors so the motion doesn't read as one uniform pulse.
const PARTICLES = [
  { x: '6%', y: '18%', size: 3, color: 'bg-violet/60', duration: 'particle-8', shape: 'rounded-full' },
  { x: '14%', y: '62%', size: 2, color: 'bg-rust/60', duration: 'particle-12', shape: 'rounded-full' },
  { x: '22%', y: '38%', size: 2, color: 'bg-blush/50', duration: 'particle-15', shape: 'rounded-sm rotate-45' },
  { x: '9%', y: '82%', size: 2, color: 'bg-violet/40', duration: 'particle-20', shape: 'rounded-full' },
  { x: '88%', y: '22%', size: 2, color: 'bg-rust/50', duration: 'particle-12', shape: 'rounded-full' },
  { x: '92%', y: '58%', size: 3, color: 'bg-violet/50', duration: 'particle-8', shape: 'rounded-sm rotate-45' },
  { x: '80%', y: '78%', size: 2, color: 'bg-blush/45', duration: 'particle-15', shape: 'rounded-full' },
  { x: '95%', y: '38%', size: 2, color: 'bg-gold/50', duration: 'particle-20', shape: 'rounded-full' },
  { x: '38%', y: '10%', size: 2, color: 'bg-rust/40', duration: 'particle-15', shape: 'rounded-full' },
  { x: '64%', y: '12%', size: 2, color: 'bg-violet/40', duration: 'particle-12', shape: 'rounded-sm rotate-45' },
  { x: '48%', y: '90%', size: 2, color: 'bg-blush/40', duration: 'particle-8', shape: 'rounded-full' },
  { x: '70%', y: '88%', size: 2, color: 'bg-gold/40', duration: 'particle-20', shape: 'rounded-full' },
];

// A handful of grid lines that occasionally carry a traveling light pulse,
// evoking data moving through a network rather than a moving background.
const PULSE_LINES = [
  { x1: '4%', y1: '0%', x2: '4%', y2: '100%', delay: '0s' },
  { x1: '0%', y1: '32%', x2: '100%', y2: '32%', delay: '1.6s' },
  { x1: '96%', y1: '0%', x2: '96%', y2: '100%', delay: '3.2s' },
  { x1: '0%', y1: '74%', x2: '100%', y2: '74%', delay: '4.8s' },
];

export default function HeroBackground({ reduced = false }) {
  const particles = useMemo(() => PARTICLES, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* static technical grid, kept from the existing design system */}
      <div className="grid-texture absolute inset-0 opacity-50" />

      {/* occasional light traveling through select grid lines */}
      {!reduced && (
        <svg className="absolute inset-0 h-full w-full opacity-70">
          {PULSE_LINES.map((line, i) => (
            <line
              key={i}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke={i % 2 === 0 ? '#8B6FE0' : '#E67E22'}
              strokeWidth="1"
              className="grid-pulse"
              style={{ animationDelay: line.delay }}
            />
          ))}
        </svg>
      )}

      {/* floating digital particles — dots and small squares, hidden on small screens to save perf */}
      <div className="hidden sm:block">
        {particles.map((p, i) => (
          <span
            key={i}
            className={`absolute ${p.shape} ${p.color} ${!reduced ? p.duration : ''}`}
            style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          />
        ))}
      </div>

      {/* decorative circuit-style lines, corners only, drawn once on mount */}
      <svg className="absolute left-0 top-0 h-40 w-40 opacity-30 md:h-56 md:w-56">
        <path
          d="M4 4 L4 60 L40 60 L40 100"
          fill="none"
          stroke="#8B6FE0"
          strokeWidth="1"
          className="draw-path"
        />
        {!reduced && (
          <circle r="2.2" fill="#8B6FE0" className="travel-dot" style={{ offsetPath: "path('M4 4 L4 60 L40 60 L40 100')" }} />
        )}
      </svg>
      <svg className="absolute bottom-0 right-0 h-40 w-40 opacity-30 md:h-56 md:w-56">
        <path
          d="M216 216 L216 160 L180 160 L180 120"
          fill="none"
          stroke="#E67E22"
          strokeWidth="1"
          className="draw-path"
          style={{ animationDelay: '0.4s' }}
        />
        {!reduced && (
          <circle r="2.2" fill="#E67E22" className="travel-dot" style={{ animationDelay: '1.5s', offsetPath: "path('M216 216 L216 160 L180 160 L180 120')" }} />
        )}
      </svg>
    </div>
  );
}
