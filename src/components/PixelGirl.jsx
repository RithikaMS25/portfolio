import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function PixelGirl() {
  const [direction, setDirection] = useState(1);
  const [moving, setMoving] = useState(false);
  const [waving, setWaving] = useState(false);

  const lastMouseX = useRef(0);
  const stopTimer = useRef(null);
  const waveTimer = useRef(null);

  const x = useMotionValue(0);

  const smoothX = useSpring(x, {
    stiffness: 75,
    damping: 18,
    mass: 0.6,
  });

  useEffect(() => {
    function handleMouseMove(event) {
      const hero = document.querySelector('#top');

      if (!hero) return;

      const heroRect = hero.getBoundingClientRect();

      const girlWidth = 38;

      const relativeX =
        event.clientX - heroRect.left - girlWidth / 2;

      const maxX =
        heroRect.width - girlWidth - 20;

      const targetX = Math.max(
        20,
        Math.min(relativeX, maxX)
      );

      if (event.clientX > lastMouseX.current) {
        setDirection(1);
      } else if (event.clientX < lastMouseX.current) {
        setDirection(-1);
      }

      lastMouseX.current = event.clientX;

      setMoving(true);
      setWaving(false);

      x.set(targetX);

      clearTimeout(stopTimer.current);
      clearTimeout(waveTimer.current);

      stopTimer.current = setTimeout(() => {
        setMoving(false);
        setWaving(true);

        waveTimer.current = setTimeout(() => {
          setWaving(false);
        }, 850);
      }, 500);
    }

    window.addEventListener('mousemove', handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        'mousemove',
        handleMouseMove
      );

      clearTimeout(stopTimer.current);
      clearTimeout(waveTimer.current);
    };
  }, [x]);

  return (
    <motion.div
      className="pixel-girl-wrapper"
      style={{
        x: smoothX,
      }}
      aria-hidden="true"
    >
      <div
  className="pixel-girl"
  style={{
    transform: `scaleX(${direction})`,
  }}
>
  {/* Hair */}
  <div className="pg hair-back" />
  <div className="pg hair-top" />
  <div className="pg hair-left" />
  <div className="pg hair-right" />

  {/* Face */}
  <div className="pg face-main" />
  <div className="pg ear-left" />
  <div className="pg ear-right" />

  {/* Cute pixel eyes */}
  <div className="pg eye-left" />
  <div className="pg eye-right" />

  {/* Tiny smile */}
  <div className="pg smile" />

  {/* Neck */}
  <div className="pg neck" />

  {/* Blue dress */}
  <div className="pg dress-top" />
  <div className="pg dress-mid" />
  <div className="pg dress-skirt" />
  <div className="pg dress-light" />

  {/* Arms */}
  <div
    className={`
      pg-arm arm-left
      ${moving ? 'cute-arm-walk-left' : ''}
    `}
  />

  <div
    className={`
      pg-arm arm-right
      ${moving ? 'cute-arm-walk-right' : ''}
      ${waving ? 'cute-wave-once' : ''}
    `}
  />

  {/* Legs */}
  <div
    className={`
      pg-leg leg-left
      ${moving ? 'cute-leg-left' : ''}
    `}
  />

  <div
    className={`
      pg-leg leg-right
      ${moving ? 'cute-leg-right' : ''}
    `}
  />

  {/* Shoes */}
  <div className="pg shoe-left" />
  <div className="pg shoe-right" />
</div>
    </motion.div>
  );
}