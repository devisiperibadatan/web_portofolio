import { useEffect, useState } from 'react';

/**
 * Custom hook Scroll Spy untuk mendeteksi section mana yang sedang aktif di viewport.
 * Digunakan oleh Navbar untuk menyorot menu navigasi yang sesuai.
 *
 * @param {string[]} sectionIds - Daftar ID section secara berurutan
 * @param {number} offset - Jarak kompensasi tinggi navbar dalam piksel
 * @returns {string} ID section yang sedang aktif
 */
export function useScrollSpy(sectionIds, offset = 140) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      // Telusuri section dari bawah ke atas agar section terdalam yang sudah dilewati terpilih
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const element = document.getElementById(sectionIds[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveId(sectionIds[i]);
          return;
        }
      }

      setActiveId(sectionIds[0] || 'home');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}
