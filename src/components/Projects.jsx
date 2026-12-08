import { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { FiExternalLink, FiGithub, FiX, FiCheckCircle, FiEye } from 'react-icons/fi';
import { projectsData, projectCategories } from '../data/projects';

/**
 * Sub-komponen ProjectTiltCard.
 * Kartu proyek dengan efek 3D tilt yang mengikuti posisi mouse secara halus.
 */
function ProjectTiltCard({ project, onSelect }) {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.35 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ y: -6 }}
        className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl transition-shadow duration-300 hover:shadow-2xl hover:shadow-indigo-500/20"
      >
        {/* Thumbnail Gambar Proyek */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-800">
          <img
            src={project.image}
            alt={`Pratinjau proyek ${project.title}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60" />

          {/* Badge Kategori */}
          <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900 backdrop-blur-md dark:bg-slate-900/85 dark:text-cyan-300">
            {project.category}
          </span>

          {/* Tombol cepat buka modal detail (selalu terlihat di mobile, muncul saat hover di desktop) */}
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Lihat detail ${project.title}`}
            className="absolute right-3.5 bottom-3.5 flex items-center gap-1.5 rounded-xl bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-900 opacity-100 shadow-md backdrop-blur-md transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-indigo-600 hover:text-white dark:bg-slate-900/90 dark:text-white"
          >
            <FiEye className="h-3.5 w-3.5" />
            Detail
          </button>
        </div>

        {/* Konten Kartu */}
        <div className="flex flex-1 flex-col p-6">
          <h3
            onClick={() => onSelect(project)}
            className="cursor-pointer text-lg font-bold text-slate-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-cyan-400"
          >
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.shortDesc}
          </p>

          {/* Tag Teknologi */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Tombol Demo & GitHub */}
          <div className="mt-5 flex items-center gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-800">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-accent-gradient px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <FiExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              <FiGithub className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

/**
 * Komponen Projects.
 * - Filter kategori beranimasi dengan pill layoutId.
 * - Grid kartu 3D tilt.
 * - Modal detail proyek dengan AnimatePresence.
 */
export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'Semua'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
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
            Portofolio Karya
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Proyek Pilihan
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Beberapa karya terbaik yang menggabungkan kode bersih, performa optimal, dan animasi
            antarmuka yang memanjakan mata.
          </p>
        </motion.div>

        {/* Tab Filter Kategori Beranimasi */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {projectCategories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-accent-gradient shadow-md shadow-indigo-500/25"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        {/* Grid Kartu Proyek */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectTiltCard
                key={project.id}
                project={project}
                onSelect={setActiveProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal Detail Proyek */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 24 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8"
            >
              {/* Tombol Tutup Modal */}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Tutup modal"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <FiX className="h-5 w-5" />
              </button>

              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="aspect-[16/9] w-full rounded-2xl object-cover"
              />

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                  {activeProject.category}
                </span>
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3
                id="modal-project-title"
                className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white"
              >
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {activeProject.fullDesc}
              </p>

              {/* Daftar Fitur Utama */}
              <div className="mt-5">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Fitur Utama:</h4>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent-gradient px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25"
                >
                  <FiExternalLink className="h-4 w-4" />
                  Kunjungi Live Demo
                </a>
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-500 dark:border-slate-700 dark:text-slate-200"
                >
                  <FiGithub className="h-4 w-4" />
                  Lihat Source Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
