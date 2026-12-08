/** @type {import('tailwindcss').Config} */
export default {
  // Mengaktifkan mode gelap berbasis class 'dark' pada elemen <html>
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // Palet warna khusus untuk tema terang & gelap agar konsisten
        light: {
          bg: '#f8fafc',
          surface: '#ffffff',
          text: '#0f172a',
          muted: '#475569',
        },
        dark: {
          bg: '#060913',
          surface: '#0f172a',
          text: '#f8fafc',
          muted: '#94a3b8',
        },
      },
      animation: {
        // Animasi marquee tak terbatas untuk deretan logo teknologi
        marquee: 'marquee 28s linear infinite',
        'marquee-reverse': 'marqueeReverse 28s linear infinite',
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
};
