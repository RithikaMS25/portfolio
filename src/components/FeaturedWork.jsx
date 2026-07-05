import { motion } from 'framer-motion';
import { PROJECTS } from '../data/projects.js';
import ProjectPanel from './ProjectPanel.jsx';

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  };
}

export default function FeaturedWork() {
  return (
    <section id="projects" className="relative bg-ink-950 px-6 py-24 md:px-12">
      <div className="grid-texture pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div {...fadeUp()} className="mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-ivory/25" />
          <span className="font-mono text-[11px] uppercase tracking-wideish text-ivory/45">
            04 · Work
          </span>
        </motion.div>

        <motion.h2
          {...fadeUp(0.05)}
          className="font-display text-4xl font-semibold tracking-tightest text-ivory md:text-6xl"
        >
          Featured Work
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="mt-4 max-w-md font-body text-ivory/55">
          A closer look at two systems I designed and built end-to-end.
        </motion.p>

        <div className="mt-6 divide-y divide-white/[0.06]">
          {PROJECTS.map((project, i) => (
            <div key={project.id} id={`project-${project.id}`}>
              <ProjectPanel project={project} reversed={i % 2 === 1} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
