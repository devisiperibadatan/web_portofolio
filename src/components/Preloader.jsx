import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { profileData } from '../data/profile';

/**
 * Komponen Preloader (Page Loader).
 * Menampilkan logo inisial dengan animasi skala & garis progres,
 * lalu melakukan fade-out halus menuju halaman utama.
 */
export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Durasi singkat agar pengalaman masuk terasa cepat namun tetap elegan
    const duration = shouldReduceMotion ? 300 : 1400;
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-light-bg dark:bg-dark-bg"
          aria-label="Memuat halaman"
        >
          {/* Logo inisial dengan animasi muncul & denyut halus */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-accent-gradient p-[2px] shadow-xl shadow-indigo-500/25"
          >
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-light-surface dark:bg-dark-surface">
              <span className="text-2xl font-extrabold tracking-tight text-gradient">
                {profileData.initials}
              </span>
            </div>
          </motion.div>

          {/* Bar progres animasi di bawah logo */}
          <div className="mt-6 h-1 w-36 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: shouldReduceMotion ? 0.2 : 1.1, ease: 'easeInOut' }}
              className="h-full w-full bg-accent-gradient"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
