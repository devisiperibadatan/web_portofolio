import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiBriefcase, FiBookOpen } from 'react-icons/fi';
import { experienceData } from '../data/experience';

/**
 * Komponen Experience.
 * Timeline vertikal dengan garis tengah yang "tergambar" mengikuti posisi scroll,
 * serta kartu pengalaman & pendidikan yang muncul bergantian dari kiri dan kanan.
 */
export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  // Mengubah progres scroll menjadi skala vertikal garis timeline (0 -> 1)
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            Perjalanan Karier
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Pengalaman & Pendidikan
          </h2>
        </motion.div>

        {/* Kontainer Timeline */}
        <div ref={containerRef} className="relative mt-16">
          {/* Garis latar belakang statis */}
          <div
            className="absolute top-0 bottom-0 left-5 w-[2px] bg-slate-200 dark:bg-slate-800 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {/* Garis gradient aktif yang tergambar mengikuti scroll */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute top-0 bottom-0 left-5 w-[2px] origin-top bg-accent-gradient md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {experienceData.map((item, index) => {
              const isLeft = index % 2 === 0;
              const Icon = item.type === 'work' ? FiBriefcase : FiBookOpen;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Titik Ikon pada Garis Timeline */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="absolute top-2 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-light-bg bg-accent-gradient text-white shadow-md dark:border-dark-bg md:left-1/2"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.div>

                  {/* Kartu Timeline (bergantian kiri dan kanan di layar desktop) */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    whileHover={{ y: -4 }}
                    className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div className="glass-card rounded-2xl p-6 transition-shadow hover:shadow-xl hover:shadow-indigo-500/10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                          {item.period}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {item.location}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400">
                        {item.organization}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((hl) => (
                          <span
                            key={hl}
                            className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {hl}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
