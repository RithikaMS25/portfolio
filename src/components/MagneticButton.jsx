import { useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Wraps children in a button/link that gently follows the cursor
 * within its bounds (a "magnetic" hover effect), then springs back.
 */
export default function MagneticButton({ as = 'a', className = '', children, strength = 0.35, ...props }) {
  const ref = useRef(null);
  const Tag = motion[as] ?? motion.a;

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    el.style.setProperty('--tx', `${x}px`);
    el.style.setProperty('--ty', `${y}px`);
  }

  function handleMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tx', '0px');
    el.style.setProperty('--ty', '0px');
  }

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: 'translate(var(--tx, 0), var(--ty, 0))', transition: 'transform 0.25s ease-out' }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}
