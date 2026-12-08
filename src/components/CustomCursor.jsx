import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Komponen CustomCursor.
 * Lingkaran halus yang mengikuti posisi mouse dan membesar saat hover pada link/tombol.
 * Otomatis nonaktif pada perangkat sentuh/mobile atau jika prefers-reduced-motion aktif.
 */
export default function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Efek pegas (spring) agar gerakan kursor terasa mengikuti secara organik
  const springConfig = { damping: 25, stiffness: 320, mass: 0.4 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Cek apakah perangkat memakai pointer presisi (mouse) dan layar >= 768px
    const isDesktopPointer =
      window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 768;

    if (!isDesktopPointer || shouldReduceMotion) {
      document.body.classList.remove('custom-cursor-active');
      setIsEnabled(false);
      return;
    }

    setIsEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], input, textarea');
      setIsHovering(Boolean(target));
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible, shouldReduceMotion]);

  if (!isEnabled) return null;

  return (
    <>
      {/* Lingkaran luar kursor yang membesar saat hover elemen interaktif */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 1.85 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none fixed top-0 left-0 z-[90] h-8 w-8 rounded-full border-2 border-indigo-500/70 bg-indigo-500/10 backdrop-blur-[1px] dark:border-cyan-400/70 dark:bg-cyan-400/10"
        aria-hidden="true"
      />
      {/* Titik tengah kursor */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 0 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        className="pointer-events-none fixed top-0 left-0 z-[91] h-2 w-2 rounded-full bg-indigo-600 dark:bg-cyan-400"
        aria-hidden="true"
      />
    </>
  );
}
