import { useRef } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Rocket } from 'lucide-react';

const FOCUS_ITEMS = [
  { icon: BrainCircuit, text: 'Building AI-powered solutions', color: 'text-violet' },
  { icon: Code2, text: 'Solving real-world problems', color: 'text-rust' },
  { icon: Rocket, text: 'Creating impact through code', color: 'text-sage' },
];

const container = {
  hidden: { opacity: 0, x: 40 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * A small decorative "current focus" readout for the Hero's right column.
 * Reuses the same info-card language as the rest of the site (mono label,
 * bordered panel) rather than introducing a new visual system.
 */
export default function CurrentFocusCard() {
  const cardRef = useRef(null);

  function handleMouseMove(e) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--fx', `${(px * 5).toFixed(1)}px`);
    el.style.setProperty('--fy', `${(py * 5).toFixed(1)}px`);
  }

  function handleMouseLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--fx', '0px');
    el.style.setProperty('--fy', '0px');
  }

  return (
    <motion.div
      ref={cardRef}
      variants={container}
      initial="hidden"
      animate="show"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: 'translate(var(--fx, 0), var(--fy, 0))',
        transition: 'transform 0.3s ease-out',
      }}
      className="w-full max-w-[15rem] rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wideish text-ivory/40">
          // Current Focus
        </span>
        <span className="pulse-dot ml-auto h-1.5 w-1.5 rounded-full bg-sage text-sage" />
      </div>

      <ul className="space-y-3.5">
        {FOCUS_ITEMS.map(({ icon: Icon, text, color }) => (
          <motion.li key={text} variants={item} className="flex items-start gap-2.5">
            <motion.span
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className={color}
            >
              <Icon size={15} className="mt-0.5" />
            </motion.span>
            <span className="font-body text-[13px] leading-snug text-ivory/70">{text}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
