import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, ChevronDown, Code2, Database, Terminal, Wrench } from 'lucide-react';
import { CATEGORIES, NODES, CONNECTIONS, USAGE } from '../data/stack.js';

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Terminal,
  ai: BrainCircuit,
  database: Database,
  tools: Wrench,
  lang: Code2,
};

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  };
}

export default function StackConsole() {
  const [hovered, setHovered] = useState(null);

  const neighborIds = useMemo(() => {
    if (!hovered) return new Set();
    const set = new Set();
    CONNECTIONS.forEach(([a, b]) => {
      if (a === hovered) set.add(b);
      if (b === hovered) set.add(a);
    });
    return set;
  }, [hovered]);

  const nodeById = useMemo(() => Object.fromEntries(NODES.map((n) => [n.id, n])), []);
  const activeNode = hovered ? nodeById[hovered] : null;
  const activeUsage = hovered ? USAGE[hovered] : null;

  return (
    <section id="skills" className="relative bg-ink-950 px-6 py-28 md:px-12">
      <div className="grid-texture pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      {/* floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="float-a absolute left-[12%] top-[20%] h-1.5 w-1.5 rounded-full bg-rust/50" />
        <span className="float-b absolute left-[75%] top-[30%] h-1 w-1 rounded-full bg-gold/50" />
        <span className="float-a absolute left-[55%] top-[75%] h-1.5 w-1.5 rounded-full bg-sage/50" />
        <span className="float-b absolute left-[25%] top-[65%] h-1 w-1 rounded-full bg-ivory/30" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <motion.div {...fadeUp()} className="mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-ivory/25" />
          <span className="font-mono text-[11px] uppercase tracking-wideish text-ivory/45">
            03 · System
          </span>
        </motion.div>

        <motion.h2
          {...fadeUp(0.05)}
          className="font-display text-4xl font-semibold tracking-tightest text-ivory md:text-6xl"
        >
          Stack Console
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="mt-4 max-w-md font-body text-ivory/55">
          Technologies I use to build intelligent systems.
        </motion.p>

        {/* ---------- Desktop: SVG node graph ---------- */}
        <motion.div {...fadeUp(0.15)} className="relative mt-16 hidden md:block">
          <div className="relative mx-auto aspect-[800/560] w-full max-w-4xl rounded-[28px] border border-white/10 bg-ink-900/40 p-4">
            <svg viewBox="0 0 800 560" className="h-full w-full">
              {/* connections */}
              <g>
                {CONNECTIONS.map(([a, b], i) => {
                  const na = nodeById[a];
                  const nb = nodeById[b];
                  const isActive = hovered && (a === hovered || b === hovered);
                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={na.x}
                      y1={na.y}
                      x2={nb.x}
                      y2={nb.y}
                      stroke={isActive ? CATEGORIES[na.category].color : '#FAF8F4'}
                      strokeOpacity={isActive ? 0.7 : 0.08}
                      strokeWidth={isActive ? 1.6 : 1}
                      strokeDasharray={isActive ? '0' : '3 5'}
                      style={{ transition: 'stroke-opacity 0.4s ease, stroke-width 0.4s ease' }}
                    />
                  );
                })}
              </g>

              {/* nodes */}
              <g>
                {NODES.map((node) => {
                  const color = CATEGORIES[node.category].color;
                  const isHovered = hovered === node.id;
                  const isNeighbor = neighborIds.has(node.id);
                  const dim = hovered && !isHovered && !isNeighbor;

                  return (
                    <g
                      key={node.id}
                      onMouseEnter={() => setHovered(node.id)}
                      onMouseLeave={() => setHovered(null)}
                      style={{ cursor: 'pointer' }}
                      opacity={dim ? 0.35 : 1}
                    >
                      {(isHovered || isNeighbor) && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isHovered ? 26 : 20}
                          fill={color}
                          opacity={0.16}
                          className="animate-[pulse_2.4s_ease-in-out_infinite]"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHovered ? 9 : 6.5}
                        fill={isHovered || isNeighbor ? color : '#181A1F'}
                        stroke={color}
                        strokeWidth={1.4}
                        style={{ transition: 'r 0.3s ease, fill 0.3s ease' }}
                      />
                      <text
                        x={node.x}
                        y={node.y - 16}
                        textAnchor="middle"
                        className="select-none font-mono"
                        fontSize={11}
                        fill={isHovered ? '#FAF8F4' : 'rgba(250,248,244,0.55)'}
                        style={{ transition: 'fill 0.3s ease' }}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* tooltip */}
            <AnimatePresence>
              {activeNode && activeUsage && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute bottom-5 left-5 max-w-xs rounded-2xl border border-white/10 bg-ink-950/90 px-5 py-4 backdrop-blur"
                >
                  <p
                    className="mb-1 font-mono text-[10px] uppercase tracking-wideish"
                    style={{ color: CATEGORIES[activeNode.category].color }}
                  >
                    {CATEGORIES[activeNode.category].label}
                  </p>
                  <p className="mb-2 font-body text-[15px] font-semibold text-ivory">
                    {activeNode.label}
                  </p>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-wideish text-ivory/40">
                    Used in
                  </p>
                  <ul className="mb-2 space-y-0.5">
                    {activeUsage.projects.map((p) => (
                      <li key={p} className="font-body text-[13px] text-ivory/75">
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="font-body text-[12px] text-ivory/45">{activeUsage.note}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* category legend */}
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {Object.entries(CATEGORIES).map(([key, cat]) => (
              <span key={key} className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wideish text-ivory/45">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: cat.color }} />
                {cat.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ---------- Mobile: grouped expandable sections ---------- */}
        <div className="mt-12 space-y-3 md:hidden">
          {Object.entries(CATEGORIES).map(([key, cat], i) => (
            <StackGroup key={key} categoryKey={key} category={cat} delay={0.05 * i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StackGroup({ categoryKey, category, delay }) {
  const [open, setOpen] = useState(false);
  const Icon = CATEGORY_ICONS[categoryKey];
  const items = NODES.filter((n) => n.category === categoryKey);

  return (
    <motion.div {...fadeUp(delay)} className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/50">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-5 py-4"
        aria-expanded={open}
      >
        <span className="flex items-center gap-3">
          <Icon size={16} style={{ color: category.color }} />
          <span className="font-body text-[15px] font-semibold text-ivory">{category.label}</span>
        </span>
        <ChevronDown
          size={16}
          className={`text-ivory/40 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="space-y-3 px-5 pb-5">
              {items.map((item) => {
                const usage = USAGE[item.id];
                return (
                  <li key={item.id} className="rounded-xl bg-white/[0.03] p-4">
                    <p className="mb-1 font-body text-sm font-semibold text-ivory">{item.label}</p>
                    <p className="font-body text-xs text-ivory/50">
                      {usage?.projects.join(' · ')}
                    </p>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
