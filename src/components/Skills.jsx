import { motion } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiFramer,
  SiNodedotjs,
  SiMysql,
  SiPhp,
  SiPython,
  SiLaravel,
  SiGo,
  SiCplusplus,
  SiSharp,
  SiOpenjdk,
  SiRust,
  SiFigma,
  SiGit,
  SiVite,
  SiMacos,
  SiLinux,
  SiUbuntu,
} from 'react-icons/si';
import { FaWindows } from 'react-icons/fa6';
import { skillsData, techMarquee } from '../data/skills';

// Pemetaan nama ikon ke komponen ikon dari react-icons
const iconMap = {
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  framer: SiFramer,
  node: SiNodedotjs,
  mysql: SiMysql,
  php: SiPhp,
  python: SiPython,
  laravel: SiLaravel,
  go: SiGo,
  cplusplus: SiCplusplus,
  csharp: SiSharp,
  java: SiOpenjdk,
  rust: SiRust,
  figma: SiFigma,
  git: SiGit,
  vite: SiVite,
  windows: FaWindows,
  macos: SiMacos,
  linux: SiLinux,
  ubuntu: SiUbuntu,
};

/**
 * Komponen Skills.
 * - Menampilkan kartu keahlian dengan progress bar yang terisi dari 0% ke target saat masuk viewport.
 * - Menyertakan Marquee horizontal otomatis untuk logo teknologi.
 */
export default function Skills() {
  // Gandakan array marquee agar animasi loop berjalan mulus tanpa putus
  const duplicatedMarquee = [...techMarquee, ...techMarquee];

  return (
    <section id="skills" className="relative overflow-hidden py-20 sm:py-28">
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
            Keahlian & Teknologi
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Tech Stack Andalan
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Kombinasi teknologi modern yang saya gunakan untuk merancang dan membangun produk digital
            berkualitas tinggi.
          </p>
        </motion.div>

        {/* Grid Kartu Skill dengan Progress Bar Beranimasi */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillsData.map((skill, index) => {
            const Icon = iconMap[skill.iconKey] || SiReact;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -6 }}
                className="glass-card group rounded-2xl p-5 transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-500/15"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${skill.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {skill.category}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {skill.name}
                </h3>

                {/* Label & Bar Persentase */}
                <div className="mt-3">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>Penguasaan</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 1, delay: 0.15 + index * 0.05, ease: 'easeOut' }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Marquee Otomatis Logo Teknologi */}
        <div className="mt-16">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Ekosistem & Tools Sehari-hari
          </p>
          <div className="relative flex overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
              {duplicatedMarquee.map((item, idx) => {
                const Icon = iconMap[item.iconKey] || SiReact;
                return (
                  <div
                    key={`${item.name}-${idx}`}
                    className="glass-card flex items-center gap-3 rounded-2xl px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200"
                  >
                    <Icon className="h-5 w-5 text-indigo-500 dark:text-cyan-400" />
                    <span>{item.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
