import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const STATEMENTS = [
  'Building AI that solves real-world problems.',
  'Full-stack developer — React, Node, MySQL.',
  '300+ DSA problems solved. 150-day streak.',
];

export default function RotatingStatements() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % STATEMENTS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-6 items-center gap-2 font-mono text-[13px] text-ivory/55">
      <span className="text-rust">›</span>
      <div className="relative h-6 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="block whitespace-nowrap"
          >
            {STATEMENTS[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
