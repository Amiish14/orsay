import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        navy: {
          50: '#EEF3F8',
          100: '#D6E0ED',
          200: '#B6C6DD',
          300: '#8EA7C8',
          400: '#4E78A6',
          500: '#0B3D6B',
          600: '#0A355D',
          700: '#082A4B',
          800: '#06223D',
          900: '#051B31',
        },
        gold: {
          50: '#FBF5E1',
          100: '#F5EAB8',
          200: '#EDD98A',
          300: '#E3C864',
          400: '#D9B94A',
          500: '#C9A227',
          600: '#A88620',
          700: '#8F721A',
          800: '#715913',
          900: '#52400D',
        },
        graphite: {
          50: '#F8FAFC',
          100: '#F2F4F7',
          200: '#E4E7EC',
          300: '#D0D5DD',
          400: '#98A2B3',
          500: '#475467',
          600: '#344054',
          700: '#1D2939',
          800: '#101828',
          900: '#0B111B',
        },
        success: '#12B76A',
        warning: '#F79009',
        danger: '#D92D20',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.75rem', { lineHeight: '1rem' }],
      },
      letterSpacing: {
        display: '-0.02em',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        'card-sm': '0 1px 2px rgba(16,24,40,.05)',
        'card-md': '0 4px 8px rgba(16,24,40,.08)',
        'card-lg': '0 12px 24px rgba(16,24,40,.12)',
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)',
        'navy-gradient':
          'linear-gradient(135deg, #051B31 0%, #082A4B 40%, #0B3D6B 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('tailwindcss-animate')],
}

export default config
