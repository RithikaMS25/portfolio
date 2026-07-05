import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { ARCHIVE } from '../data/archive.js';

const STATUS_STYLE = {
  Completed: 'text-sage border-sage/30 bg-sage/[0.06]',
  Active: 'text-gold border-gold/30 bg-gold/[0.06]',
  Research: 'text-ivory/60 border-white/15 bg-white/[0.04]',
};

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
  };
}

export default function ProjectArchive() {
  return (
    <section id="archive" className="relative bg-ink-950 px-6 py-24 md:px-12">
      <div className="grid-texture pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div {...fadeUp()} className="mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-ivory/25" />
          <span className="font-mono text-[11px] uppercase tracking-wideish text-ivory/45">
            05 · Archive
          </span>
        </motion.div>

        <motion.h2
          {...fadeUp(0.05)}
          className="font-display text-4xl font-semibold tracking-tightest text-ivory md:text-6xl"
        >
          Project Archive
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="mt-4 max-w-md font-body text-ivory/55">
          More experiments. More learning. More building.
        </motion.p>

        {/* column headers - desktop only */}
        <div className="mt-14 hidden grid-cols-[1.3fr_1fr_1.6fr_auto_auto_auto] gap-6 border-b border-white/[0.08] pb-3 font-mono text-[10px] uppercase tracking-wideish text-ivory/35 md:grid">
          <span>Project</span>
          <span>Category</span>
          <span>Stack</span>
          <span>Status</span>
          <span>Year</span>
          <span className="text-right">Links</span>
        </div>

        <div>
          {ARCHIVE.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              {...fadeUp(0.06 * i)}
              whileHover={{ scale: 1.008 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="group relative grid grid-cols-1 gap-3 border-b border-white/[0.06] py-6 transition-colors hover:bg-white/[0.02] md:grid-cols-[1.3fr_1fr_1.6fr_auto_auto_auto] md:items-center md:gap-6 md:py-5"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(280px 120px at 0% 50%, rgba(230,126,34,0.06), transparent 70%)',
                }}
                aria-hidden="true"
              />

              <div className="relative">
                <p className="font-body text-[15px] font-semibold text-ivory">{project.name}</p>
                <p className="mt-1 font-body text-[13px] text-ivory/45 md:hidden">
                  {project.description}
                </p>
              </div>

              <p className="relative hidden font-body text-sm text-ivory/50 md:block">
                {project.category}
              </p>

              <p className="relative hidden font-body text-[13px] leading-relaxed text-ivory/45 md:block">
                {project.description}
              </p>

              <div className="relative hidden flex-wrap gap-1.5 md:flex">
                {project.tech.map((t, ti) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: ti * 0.03 }}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-ivory/55"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>

              <div className="relative flex flex-wrap gap-1.5 md:hidden">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-ivory/55"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <span
                className={`relative hidden w-fit items-center rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wideish md:inline-flex ${STATUS_STYLE[project.status]}`}
              >
                {project.status}
              </span>

              <p className="relative hidden font-mono text-[12px] text-ivory/40 md:block">
                {project.year}
              </p>

              <div className="relative flex items-center gap-3 md:justify-end">
                <span
                  className={`inline-flex w-fit items-center rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wideish md:hidden ${STATUS_STYLE[project.status]}`}
                >
                  {project.status}
                </span>
                <Github size={15} className="text-ivory/40 transition-colors group-hover:text-ivory" />
                <ArrowUpRight
                  size={15}
                  className="translate-x-0 text-ivory/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-rust"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
