import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

const SOCIALS = [
  { id: 'github', icon: Github, href: 'https://github.com/RithikaMS25', label: 'GitHub' },
  { id: 'linkedin', icon: Linkedin, href: 'https://linkedin.com/in/rithika-m-s', label: 'LinkedIn' },
  { id: 'leetcode', icon: null, href: 'https://leetcode.com/u/p9Kq19cVl6/', label: 'LeetCode' },
  { id: 'email', icon: Mail, href: 'mailto:vysurithi@gmail.com', label: 'Email' },
];

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function Footer() {
  return (
    <footer className="relative bg-ink-950 px-6 pb-10 pt-16 md:px-12">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mb-14 h-px w-full max-w-6xl origin-center bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center"
      >
      
      
        <div className="flex items-center gap-5">
          {SOCIALS.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ivory/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-rust/40 hover:text-rust"
            >
              {s.icon ? (
                <s.icon size={15} />
              ) : (
                <span className="font-mono text-[12px] font-bold">{'{}'}</span>
              )}
            </a>
          ))}
        </div>

        <button
          onClick={scrollToTop}
          className="group mt-2 flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-mono text-[11px] uppercase tracking-wideish text-ivory/50 transition-colors hover:border-gold/40 hover:text-gold"
        >
          Back to top
          <ArrowUp size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>

        <p className="mt-6 font-mono text-[11px] text-ivory/30">
          © 2026 Rithika M S
        </p>
      </motion.div>
    </footer>
  );
}
