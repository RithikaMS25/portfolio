import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LINKS = [
  { number: '01.', label: 'About', href: '#about' },
  { number: '02.', label: 'Projects', href: '#projects' },
  { number: '03.', label: 'Skills', href: '#skills' },
  { number: '04.', label: 'Contact', href: '#contact' },
];

const navContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const navItem = {
  hidden: {
    opacity: 0,
    y: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y:0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/[0.06] bg-[#06070d]/80 backdrop-blur-2xl'
          : 'bg-transparent'
      }`}
    >
      <motion.nav
        variants={navContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-6 md:px-10 lg:px-16"
      >
        {/* LOGO */}
        <motion.a
          variants={navItem}
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-white"
        >
          RMS
          <span className="text-orange-500">.</span>
        </motion.a>

        {/* DESKTOP NAVIGATION */}
        <motion.ul className="hidden items-center md:flex">
          {LINKS.map((link) => (
            <motion.li
              key={link.label}
              variants={navItem}
            >
              <a
                href={link.href}
                className="group relative flex items-center gap-3 px-6 py-4"
              >
                <span className="font-mono text-xs text-orange-400/80">
                  {link.number}
                </span>

                <span
                  className="
                    text-sm
                    font-medium
                    tracking-wide
                    text-white/70
                    transition-all
                    duration-300
                    group-hover:text-white
                  "
                >
                  {link.label}
                </span>

                {/* Animated underline */}
                <span
                  className="
                    absolute
                    bottom-1
                    left-6
                    right-6
                    h-px
                    origin-left
                    scale-x-0
                    bg-gradient-to-r
                    from-orange-500
                    to-purple-500
                    transition-transform
                    duration-300
                    group-hover:scale-x-100
                  "
                />
              </a>
            </motion.li>
          ))}
        </motion.ul>

        {/* CTA */}
        <motion.a
          variants={navItem}
          href="#contact"
          className="
            hidden
            rounded-full
            border
            border-orange-400/30
            px-5
            py-2.5
            text-sm
            text-white/75
            transition-all
            duration-300
            hover:border-orange-400/70
            hover:bg-orange-400/[0.06]
            hover:text-white
            lg:inline-flex
          "
        >
          Let&apos;s Talk
        </motion.a>

        {/* MOBILE */}
        <motion.a
          variants={navItem}
          href="#contact"
          className="
            rounded-full
            border
            border-orange-400/40
            px-4
            py-2
            text-xs
            text-white
            md:hidden
          "
        >
          Contact
        </motion.a>
      </motion.nav>
    </motion.header>
  );
}