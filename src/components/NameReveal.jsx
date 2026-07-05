import { motion } from 'framer-motion';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.045, delayChildren: 0.05 },
  },
};

const letter = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Letter-by-letter reveal for the hero name, with a slow (non-bouncing)
 * gradient sweep across the letters via the `.name-gradient` CSS class.
 */
export default function NameReveal({ text, className = '' }) {
  return (
    <motion.h1
      variants={container}
      initial="hidden"
      animate="show"
      aria-label={text}
      className={`name-gradient bg-gradient-to-r from-violet via-blush to-rust bg-clip-text text-transparent ${className}`}
    >
      {text.split('').map((char, i) => (
        <motion.span key={i} variants={letter} className="inline-block will-change-transform">
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.h1>
  );
}
