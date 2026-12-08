import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'framer-motion';
import { profileData } from '../data/profile';

/**
 * Sub-komponen StatCounter.
 * Menganimasikan angka naik (count-up) dari 0 ke nilai target saat masuk viewport.
 */
function StatCounter({ value, suffix, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, value, shouldReduceMotion]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl p-5 text-center transition-shadow hover:shadow-indigo-500/15"
    >
      <div className="text-3xl font-extrabold text-gradient sm:text-4xl">
        {displayValue}
        {suffix}
      </div>
      <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
        {label}
      </p>
    </motion.div>
  );
}

/**
 * Komponen About.
 * Menampilkan foto workspace/diri, narasi tentang saya, dan statistik angka count-up.
 */
export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            Tentang Saya
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Mengenal Lebih Dekat
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Foto About di sisi kiri */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <img
                src={profileData.aboutImageUrl}
                alt="Aktivitas pengembangan web"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Deskripsi & Statistik di sisi kanan */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <h3 className="text-2xl font-bold leading-snug text-slate-900 dark:text-white sm:text-3xl">
              {profileData.aboutTitle}
            </h3>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {profileData.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Grid Statistik Count-Up */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {profileData.stats.map((stat) => (
                <StatCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
