import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Splits `text` into words and reveals them with a staggered
 * translateY + opacity GSAP animation on mount.
 */
export default function WordReveal({ text, as: Tag = 'span', className = '', delay = 0 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const words = el.querySelectorAll('.word-inner');

    gsap.fromTo(
      words,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.07,
        delay,
      }
    );
  }, [text, delay]);

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.15em] align-bottom">
          <span className="word-inner inline-block will-change-transform">
            {word}
            {i < text.split(' ').length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
