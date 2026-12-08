import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiDribbble,
  FiArrowDownRight,
  FiDownload,
} from 'react-icons/fi';
import { profileData } from '../data/profile';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
  dribbble: FiDribbble,
};

/**
 * Komponen Hero.
 * - Background canvas partikel interaktif ringan + blob gradient dengan efek parallax.
 * - Teks muncul bertahap (stagger) + efek mengetik TypeAnimation.
 * - Tombol aksi dengan efek hover & ikon sosial media interaktif.
 * - Foto profil dengan animasi floating naik-turun & cahaya glow gradient.
 */
export default function Hero() {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Parallax ringan untuk elemen dekoratif background saat scroll
  const { scrollY } = useScroll();
  const blobY1 = useTransform(scrollY, [0, 600], [0, 110]);
  const blobY2 = useTransform(scrollY, [0, 600], [0, -80]);

  // Canvas partikel sederhana yang responsif dan ringan
  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particleCount = window.innerWidth < 768 ? 22 : 45;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.8,
      dx: (Math.random() - 0.5) * 0.45,
      dy: (Math.random() - 0.5) * 0.45,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains('dark');
      ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.35)' : 'rgba(79, 70, 229, 0.2)';

      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion]);

  // Variasi animasi stagger untuk teks Hero
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Canvas partikel latar belakang */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full"
        aria-hidden="true"
      />

      {/* Blob dekoratif dengan efek parallax */}
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : blobY1 }}
        className="pointer-events-none absolute -top-24 -left-24 -z-10 h-80 w-80 rounded-full bg-indigo-500/20 blur-[100px] dark:bg-indigo-500/25"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : blobY2 }}
        className="pointer-events-none absolute right-0 bottom-10 -z-10 h-96 w-96 rounded-full bg-cyan-400/20 blur-[110px] dark:bg-cyan-500/20"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Kolom Kiri: Sapaan, Nama, Efek Mengetik, Deskripsi & CTA */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-indigo-600 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            {profileData.contact.availability}
          </motion.span>

          <motion.p
            variants={itemVariants}
            className="mt-5 text-base font-medium text-slate-600 dark:text-slate-300 sm:text-lg"
          >
            {profileData.greeting}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="mt-1 break-words text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
          >
            {profileData.name}
          </motion.h1>

          {/* Efek Mengetik Profesi */}
          <motion.div
            variants={itemVariants}
            className="mt-3 flex min-h-[2.5rem] items-center text-xl font-bold sm:text-2xl lg:text-3xl"
          >
            <span className="text-gradient">
              <TypeAnimation
                sequence={profileData.roles}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            {profileData.heroDescription}
          </motion.p>

          {/* Tombol Aksi (CTA) */}
          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-shadow hover:shadow-xl hover:shadow-indigo-500/40"
            >
              Lihat Proyek
              <FiArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>

            <motion.a
              href={profileData.cvUrl}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-sm transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <FiDownload className="h-4 w-4" />
              Download CV
            </motion.a>
          </motion.div>

          {/* Ikon Sosial Media */}
          <motion.div variants={itemVariants} className="mt-8 flex items-center gap-3">
            {profileData.socials.map((social) => {
              const Icon = socialIcons[social.icon] || FiGithub;
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  whileHover={{ y: -4, rotate: 6, scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Kolom Kanan: Foto Profil dengan Efek Floating & Glow Gradient */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.25 }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [-10, 10, -10],
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative"
          >
            {/* Cahaya glow gradient di belakang foto */}
            <div
              className="absolute -inset-4 rounded-full bg-accent-gradient opacity-30 blur-2xl dark:opacity-45"
              aria-hidden="true"
            />
            <div className="relative h-64 w-64 overflow-hidden rounded-3xl border-2 border-white/60 bg-slate-200 p-1.5 shadow-2xl dark:border-slate-700/80 dark:bg-slate-800 sm:h-80 sm:w-80">
              <img
                src={profileData.avatarUrl}
                alt={`Foto profil ${profileData.name}`}
                className="h-full w-full rounded-[20px] object-cover object-top"
              />
            </div>

            {/* Badge mengambang kecil */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [4, -4, 4] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card absolute -bottom-4 left-2 rounded-2xl px-4 py-2.5 text-xs font-bold text-slate-800 dark:text-white sm:-left-4"
            >
              ⚡ Full-Stack & ERM Developer
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
