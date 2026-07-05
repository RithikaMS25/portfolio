import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github } from 'lucide-react';
import MagneticButton from './MagneticButton.jsx';
import {
  BlogManagementMockup,
  CareerForgeMockup,
  PeerTutorMockup,
  PortfolioWebsiteMockup,
  SmartIrrigationMockup,
  TicketAutomationMockup,
} from './ProjectMockups.jsx';

gsap.registerPlugin(ScrollTrigger);

const MOCKUPS = {
  'ticket-automation': TicketAutomationMockup,
  careerforge: CareerForgeMockup,
  'blog-management': BlogManagementMockup,
  peertutor: PeerTutorMockup,
  'smart-irrigation': SmartIrrigationMockup,
  //'seminar-hall': SeminarHallMockup,
  'portfolio-website': PortfolioWebsiteMockup,
};

const STATUS_STYLE = {
  Completed: 'text-sage border-sage/30 bg-sage/[0.06]',
  Active: 'text-gold border-gold/30 bg-gold/[0.06]',
  Research: 'text-ivory/60 border-white/15 bg-white/[0.04]',
};

export default function ProjectCard({ project, index }) {
  const rootRef = useRef(null);
  const imageWrapRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        rootRef.current,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 85%' },
        }
      );
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: rootRef.current, start: 'top 82%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  function handleMouseMove(e) {
    const rect = imageWrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  const Mockup = MOCKUPS[project.mockup];

  return (
    <motion.div
      ref={rootRef}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-[26px] border border-white/10 bg-ink-900/50 p-3 transition-colors duration-500 hover:border-transparent"
    >
      {/* animated gradient border glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          padding: 1,
          background: 'linear-gradient(120deg, rgba(230,126,34,0.55), rgba(212,160,23,0.3), transparent 60%)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
        aria-hidden="true"
      />
      {/* ambient orange glow */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(closest-side, rgba(230,126,34,0.12), transparent 75%)' }}
        aria-hidden="true"
      />

      {/* ---------- browser-window mockup screenshot ---------- */}
      <div
        ref={imageWrapRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="relative aspect-[16/9] max-h-40 w-full cursor-none overflow-hidden rounded-t-2xl bg-ink-800 sm:max-h-36"
      >
        {/* browser chrome */}
        <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 bg-ink-950/90 px-4 py-2.5 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-rust/60" />
          <span className="h-2 w-2 rounded-full bg-gold/60" />
          <span className="h-2 w-2 rounded-full bg-sage/60" />
          <span className="ml-2 truncate font-mono text-[9px] text-ivory/35">
            {project.title.toLowerCase().replace(/\s+/g, '-')}.app
          </span>
        </div>

        <div className="h-full w-full overflow-hidden pt-9 transition-transform duration-700 ease-out group-hover:scale-[1.05]">
          {Mockup ? <Mockup /> : <div className="h-full w-full bg-gradient-to-br from-ink-800 to-ink-950" />}
        </div>

        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover pt-9 opacity-0 transition-opacity"
          onLoad={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />

        {/* cursor label */}
        {hovering && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute z-20 rounded-full bg-ivory px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wideish text-ink-950 shadow-lg"
            style={{ left: cursor.x + 14, top: cursor.y + 14 }}
          >
            View Project
          </motion.span>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />
        <span className="absolute right-4 top-12 z-10 rounded-full border border-white/10 bg-ink-950/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wideish text-ivory/50 backdrop-blur">
          {project.category}
        </span>
      </div>

      {/* ---------- content ---------- */}
      <div className="px-3 pb-3 pt-5">
        <div className="mb-2 flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-wideish text-ivory/35">
            {String(index + 1).padStart(2, '0')} · {project.year}
          </p>
          <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wideish ${STATUS_STYLE[project.status]}`}>
            {project.status}
          </span>
        </div>

        <h3 className="mb-2 font-display text-xl font-semibold tracking-tightest text-ivory">
          {project.title}
        </h3>
        <p className="mb-4 font-body text-[13px] leading-relaxed text-ivory/55">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, y: 4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-ivory/60"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <MagneticButton
            as="a"
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-body text-[13px] font-semibold text-ivory"
          >
            <Github size={14} />
            GitHub
          </MagneticButton>

          {project.liveUrl && (
            <MagneticButton
              as="a"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="shine-hover inline-flex items-center gap-2 rounded-full bg-rust px-4 py-2 font-body text-[13px] font-semibold text-ink-950"
            >
              Live Demo
              <ArrowUpRight size={13} />
            </MagneticButton>
          )}
        </div>
      </div>
    </motion.div>
  );
}
