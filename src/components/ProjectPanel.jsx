import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from './MagneticButton.jsx';
import { CareerForgeMockup, TicketAutomationMockup } from './ProjectMockups.jsx';

gsap.registerPlugin(ScrollTrigger);

const MOCKUPS = {
  'ai-ticket-automation': TicketAutomationMockup,
  careerforge: CareerForgeMockup,
};

export default function ProjectPanel({ project, reversed = false, index }) {
  const rootRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const textRefs = useRef([]);
  textRefs.current = [];

  const addTextRef = (el) => {
    if (el && !textRefs.current.includes(el)) textRefs.current.push(el);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // mask reveal on the image
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.1,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 78%',
          },
        }
      );

      // subtle background scale on scroll (parallax zoom)
      gsap.fromTo(
        imageRef.current,
        { scale: 1.14 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // staggered text reveal
      gsap.fromTo(
        textRefs.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 70%',
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:gap-4 md:py-24"
    >
      {/* ---------- Image ---------- */}
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`relative ${reversed ? 'md:order-2' : 'md:order-1'}`}
      >
        <div
          ref={imageWrapRef}
          className="relative aspect-[16/11] w-full overflow-hidden rounded-[24px] bg-ink-800"
        >
          <div ref={imageRef} className="h-full w-full">
            {(() => {
              const Mockup = MOCKUPS[project.id];
              return Mockup ? <Mockup /> : null;
            })()}
          </div>
          {/* If a real screenshot exists at project.image, it renders on top of the mockup. */}
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent" />
        </div>
        <span className="absolute -top-4 left-5 rounded-full border border-white/10 bg-ink-950/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wideish text-ivory/50 backdrop-blur">
          {String(index + 1).padStart(2, '0')} · {project.year}
        </span>
      </motion.div>

      {/* ---------- Content ---------- */}
      <div className={`${reversed ? 'md:order-1' : 'md:order-2'} md:px-8`}>
        <p ref={addTextRef} className="mb-3 font-mono text-[11px] uppercase tracking-wideish text-rust">
          Featured Project
        </p>
        <h3 ref={addTextRef} className="mb-4 font-display text-3xl font-semibold tracking-tightest text-ivory md:text-4xl">
          {project.title}
        </h3>
        <p ref={addTextRef} className="mb-6 font-body text-[15px] leading-relaxed text-ivory/60">
          {project.description}
        </p>

        <div ref={addTextRef} className="mb-6 space-y-4">
          <div>
            <p className="mb-1 font-mono text-[10px] uppercase tracking-wideish text-ivory/35">Problem</p>
            <p className="font-body text-sm leading-relaxed text-ivory/70">{project.problem}</p>
          </div>
          <div>
            <p className="mb-1 font-mono text-[10px] uppercase tracking-wideish text-ivory/35">Approach</p>
            <p className="font-body text-sm leading-relaxed text-ivory/70">{project.approach}</p>
          </div>
          <div>
            <p className="mb-1 font-mono text-[10px] uppercase tracking-wideish text-ivory/35">Outcome</p>
            <ul className="flex flex-wrap gap-2">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-1.5 rounded-full bg-sage/10 px-3 py-1 font-body text-xs text-sage"
                >
                  <Sparkles size={11} />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div ref={addTextRef} className="mb-8 flex flex-wrap gap-2">
          {project.stack.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ivory/60"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        <div ref={addTextRef} className="flex flex-wrap items-center gap-3">
          <MagneticButton
            as="a"
            href={`#project-${project.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-rust px-5 py-2.5 font-body text-sm font-semibold text-ink-950"
          >
            View Case Study
            <ArrowUpRight size={15} />
          </MagneticButton>

          <MagneticButton
            as="a"
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-body text-sm font-semibold text-ivory"
          >
            <Github size={15} />
            GitHub
          </MagneticButton>

          {project.liveUrl && (
            <MagneticButton
              as="a"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-2 py-2.5 font-body text-sm font-semibold text-ivory/60 hover:text-gold"
            >
              Live Demo
              <ArrowUpRight size={14} />
            </MagneticButton>
          )}
        </div>
      </div>
    </div>
  );
}
