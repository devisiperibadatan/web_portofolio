import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram, FiDribbble, FiArrowUp } from 'react-icons/fi';
import { profileData } from '../data/profile';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
  dribbble: FiDribbble,
};

/**
 * Komponen Footer.
 * Menampilkan hak cipta, tautan media sosial, dan tombol kembali ke atas.
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white/50 py-10 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {profileData.brandName}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {profileData.name}. Dibuat dengan React, Tailwind CSS &
            Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {profileData.socials.map((social) => {
            const Icon = socialIcons[social.icon] || FiGithub;
            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                whileHover={{ y: -3, scale: 1.1 }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            );
          })}

          {/* Tombol Kembali ke Atas */}
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-xl bg-accent-gradient text-white shadow-md shadow-indigo-500/20"
          >
            <FiArrowUp className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
