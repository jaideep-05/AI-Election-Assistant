/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        election: {
          dark: "#0a0a16",
          darker: "#05050b",
          light: "#f8fafc",
          primary: "#6366f1", // Indigo
          secondary: "#a855f7", // Purple/Violet
          accent: "#06b6d4", // Cyan
          gold: "#f59e0b", // Gold
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.8', boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)' },
          '50%': { opacity: '1', boxShadow: '0 0 30px rgba(168, 85, 247, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}
