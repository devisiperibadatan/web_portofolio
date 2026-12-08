import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Komponen ScrollProgress.
 * Menampilkan garis tipis berwarna gradient di bagian paling atas halaman
 * yang memanjang sesuai progres scroll pengguna.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  // useSpring membuat gerakan bar lebih halus dan tidak kaku
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-accent-gradient"
      aria-hidden="true"
    />
  );
}
