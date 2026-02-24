/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palet warna utama aplikasi
        primary: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c7d7fd',
          300: '#a5bcfb',
          400: '#8098f8',
          500: '#6172f3',
          600: '#4a51e8',
          700: '#3d3fcf',
          800: '#3335a8',
          900: '#2e3285',
          950: '#1c1e52',
        },
        // Warna aksen untuk highlight
        accent: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea6c0a',
        },
        // Warna untuk setiap status lamaran
        status: {
          submitted:  { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
          review:     { bg: '#fefce8', text: '#a16207', border: '#fde68a' },
          interview:  { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
          offer:      { bg: '#fdf4ff', text: '#7e22ce', border: '#e9d5ff' },
          rejected:   { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
          withdrawn:  { bg: '#f9fafb', text: '#4b5563', border: '#e5e7eb' },
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0,0,0,0.05), 0 1px 2px -1px rgba(0,0,0,0.05)',
        'card-hover': '0 4px 6px -1px rgba(0,0,0,0.08), 0 2px 4px -2px rgba(0,0,0,0.06)',
        'modal': '0 20px 60px -10px rgba(0,0,0,0.2)',
      }
    },
  },
  plugins: [],
}
