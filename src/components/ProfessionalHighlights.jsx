import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart2 } from 'lucide-react';
import { STATS } from '../data/stats.js';
import { PROFILE_CARDS, RECOGNITION } from '../data/highlights.js';
import CountUp from './CountUp.jsx';

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-70px' },
    transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
  };
}

function StatCard({ stat, index }) {
  const cardRef = useRef(null);

  function handleMouseMove(e) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`);
  }

  function handleMouseLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }

  const Icon = stat.icon;

  return (
    <motion.div
      {...fadeUp(0.05 * index)}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: 'perspective(700px) rotateX(var(--rx, 0)) rotateY(var(--ry, 0))',
        transition: 'transform 0.3s ease-out',
      }}
      className="group relative flex h-full flex-col justify-center overflow-hidden rounded-2xl border border-white/10 bg-ink-900/60 p-6 transition-colors duration-300 hover:border-rust/30"
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-rust/0 blur-2xl transition-colors duration-500 group-hover:bg-rust/15"
        aria-hidden="true"
      />
      <Icon size={16} className="mb-5 text-gold" />
      <p className="font-display text-3xl font-semibold tracking-tightest text-ivory md:text-4xl">
        {stat.value !== null ? (
          <CountUp value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
        ) : (
          stat.display
        )}
      </p>
      <p className="mt-2 font-body text-[13px] text-ivory/50">{stat.label}</p>
      <span className="mt-4 block h-px w-0 bg-gradient-to-r from-rust via-gold to-transparent transition-all duration-500 group-hover:w-10" />
    </motion.div>
  );
}

function RecognitionCard({ item, index }) {
  const Icon = item.icon;
  return (
    <motion.div
      {...fadeUp(0.04 * index)}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors duration-300 hover:border-gold/30 hover:bg-white/[0.04]"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-ink-950 text-gold transition-transform duration-300 group-hover:-rotate-6">
        <Icon size={15} />
      </span>
      <div className="min-w-0">
        <p className="truncate font-body text-sm font-semibold text-ivory">{item.title}</p>
        <p className="mt-0.5 truncate font-body text-xs text-ivory/45">{item.subtitle}</p>
        <span className="mt-1.5 inline-block rounded-full border border-white/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wideish text-ivory/35">
          {item.category}
        </span>
      </div>
    </motion.div>
  );
}

function ProfileCard({ card, index }) {
  const Icon = card.icon;
  return (
    <motion.a
      href={card.href}
      target="_blank"
      rel="noreferrer"
      {...fadeUp(0.04 * index)}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-950 p-5 transition-colors duration-300 hover:border-rust/40"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-rust">
          {Icon ? <Icon size={17} /> : <span className="font-mono text-sm font-bold">{'{}'}</span>}
        </span>
        <ArrowUpRight
          size={15}
          className="text-ivory/25 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-hover:text-rust"
        />
      </div>
      <p className="mt-4 font-body text-[15px] font-semibold text-ivory">{card.title}</p>
      <p className="mt-0.5 font-body text-xs text-ivory/45">{card.subtitle}</p>

      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-4">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-wideish text-ivory/35">
            {card.stat1.label}
          </p>
          <p className="mt-0.5 font-body text-sm font-semibold text-ivory/80">{card.stat1.value}</p>
        </div>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-wideish text-ivory/35">
            {card.stat2.label}
          </p>
          <p className="mt-0.5 font-body text-sm font-semibold text-ivory/80">{card.stat2.value}</p>
        </div>
      </div>
    </motion.a>
  );
}

export default function ProfessionalHighlights() {
  return (
    <section id="highlights" className="relative bg-ink-950 px-6 py-28 md:px-12">
      <div className="grid-texture pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="float-a absolute left-[8%] top-[15%] h-1 w-1 rounded-full bg-rust/40" />
        <span className="float-b absolute left-[85%] top-[25%] h-1.5 w-1.5 rounded-full bg-gold/40" />
        <span className="float-a absolute left-[60%] top-[85%] h-1 w-1 rounded-full bg-sage/40" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-96 opacity-40"
        style={{ background: 'radial-gradient(60% 100% at 50% 0%, rgba(230,126,34,0.08), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.div {...fadeUp()} className="mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-ivory/25" />
          <span className="font-mono text-[11px] uppercase tracking-wideish text-ivory/45">
            06 · Highlights
          </span>
        </motion.div>

        <motion.h2
          {...fadeUp(0.05)}
          className="font-display text-4xl font-semibold tracking-tightest text-ivory md:text-6xl"
        >
          Professional Highlights
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="mt-4 max-w-lg font-body text-ivory/55">
          A snapshot of my technical growth, consistency, and continuous learning.
        </motion.p>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10">
          {/* ---------- Left: Performance ---------- */}
          <div>
            <motion.div {...fadeUp(0.1)} className="mb-6 flex items-center gap-2 text-ivory/45">
              <BarChart2 size={14} />
              <span className="font-mono text-[11px] uppercase tracking-wideish">Performance</span>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STATS.map((stat, i) => (
                <StatCard key={stat.id} stat={stat} index={i} />
              ))}
            </div>
          </div>

          {/* ---------- Right: Learning & Recognition ---------- */}
          <div>
            <motion.div {...fadeUp(0.1)} className="mb-6 flex items-center gap-2 text-ivory/45">
              <span className="font-mono text-[11px] uppercase tracking-wideish">
                Learning &amp; Recognition
              </span>
            </motion.div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROFILE_CARDS.map((card, i) => (
                <ProfileCard key={card.id} card={card} index={i} />
              ))}
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {RECOGNITION.map((item, i) => (
                <RecognitionCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
