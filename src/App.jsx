import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import Preloader from './components/Preloader';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * Komponen utama aplikasi Portofolio.
 * - Menggunakan MotionConfig reducedMotion="user" agar otomatis menghormati preferensi aksesibilitas sistem.
 * - Mengintegrasikan hook useTheme() untuk transisi warna Light/Dark di seluruh halaman.
 */
export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-light-bg text-light-text transition-colors duration-500 dark:bg-dark-bg dark:text-dark-text">
        {/* Elemen global: Preloader, Scroll Progress Bar, dan Custom Cursor */}
        <Preloader />
        <ScrollProgress />
        <CustomCursor />

        {/* Navigasi Utama */}
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />

        {/* Konten Utama */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
