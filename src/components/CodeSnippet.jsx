import { motion } from 'framer-motion';

const LINES = [
  { indent: 0, text: 'class Rithika extends Engineer {' },
  { indent: 1, text: 'skills = ["AI", "ML", "DS", "Web"];' },
  { indent: 1, text: 'passion = "Building intelligent' },
  { indent: 1, text: 'solutions";' },
  { indent: 1, text: 'solve(problem) {' },
  { indent: 2, text: 'return impact;' },
  { indent: 1, text: '}' },
  { indent: 0, text: '}' },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const lineVariant = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Purely decorative background code block for the Hero's left column.
 * Kept low-opacity and non-interactive so it never competes with the
 * real content — it's atmosphere, not information.
 */
export default function CodeSnippet() {
  return (
    <motion.pre
      variants={container}
      initial="hidden"
      animate="show"
      className="pointer-events-none select-none whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-ivory/20 md:text-[12px]"
      aria-hidden="true"
    >
      {LINES.map((line, i) => (
        <motion.div key={i} variants={lineVariant} style={{ paddingLeft: `${line.indent * 16}px` }}>
          {line.text}
          {i === LINES.length - 1 && (
            <span className="blink-cursor ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-violet/50" />
          )}
        </motion.div>
      ))}
    </motion.pre>
  );
}
