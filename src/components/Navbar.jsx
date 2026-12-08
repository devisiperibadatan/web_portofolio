import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { profileData } from '../data/profile';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const sectionIds = navLinks.map((item) => item.id);

/**
 * Komponen Navbar.
 * - Sticky dengan efek glass/blur.
 * - Menyembunyikan diri saat scroll ke bawah dan muncul kembali saat scroll ke atas.
 * - Menu aktif otomatis ter-highlight menggunakan useScrollSpy + animasi layoutId.
 * - Menu mobile slide-in dengan animasi stagger.
 */
export default function Navbar({ isDark, toggleTheme }) {
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSection = useScrollSpy(sectionIds);
  const { scrollY } = useScroll();

  // Deteksi arah scroll untuk menyembunyikan/menampilkan navbar
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsScrolled(latest > 24);

    if (latest > previous && latest > 150 && !mobileOpen) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
  });

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: '-100%' },
      }}
      animate={isHidden ? 'hidden' : 'visible'}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-dark-bg/80 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/70 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Logo / Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-gradient text-sm font-bold text-white shadow-md shadow-indigo-500/25">
            {profileData.initials}
          </span>
          <span className="text-slate-900 dark:text-white">{profileData.brandName}</span>
        </a>

        {/* Menu Desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-indigo-600 dark:text-cyan-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {/* Indikator aktif yang berpindah halus antar menu */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-indigo-500/10 dark:bg-cyan-400/10"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Tombol Tema & Hamburger Mobile */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 md:hidden"
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menu Mobile Slide-in dengan animasi stagger */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-dark-bg/95 md:hidden"
          >
            <motion.ul
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.05 } },
                closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
              }}
              className="flex flex-col gap-1 px-4 py-4"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.li
                    key={link.id}
                    variants={{
                      open: { opacity: 1, x: 0 },
                      closed: { opacity: 0, x: -16 },
                    }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={handleLinkClick}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-indigo-500/10 text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-400'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
