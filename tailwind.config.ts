import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        quran: ['var(--font-quran)', 'Amiri Quran', 'serif'],
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        player: 'var(--shadow-player)',
      },
      colors: {
        ground: 'var(--ground)',
        surface: 'var(--surface)',
        ink: {
          DEFAULT: 'var(--ink)',
          muted: 'var(--ink-muted)',
        },
        line: 'var(--line)',
        surah: 'var(--surah)',
        player: {
          DEFAULT: 'var(--player)',
          ink: 'var(--player-ink)',
          muted: 'var(--player-muted)',
          line: 'var(--player-line)',
          error: 'var(--player-error)',
        },
      },
    },
  },
  plugins: [],
};
export default config;
