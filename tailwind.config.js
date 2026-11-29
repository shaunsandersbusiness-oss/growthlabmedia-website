/** Compiled at build time (the site used to load Tailwind in the visitor's browser, which is slow). */
export default {
  content: ['./index.html', './*.tsx', './components/**/*.tsx', './pages/**/*.tsx', './content/**/*.ts'],
  theme: {
    extend: {
      colors: { brand: { black: '#0a0a0a', dark: '#171717', purple: '#7c3aed', purpleLight: '#8b5cf6', silver: '#94a3b8', white: '#ffffff' } },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom right, #000000 0%, #1a1a1a 50%, #2e1065 100%)',
        metallic: 'linear-gradient(135deg, #e2e8f0 0%, #94a3b8 50%, #e2e8f0 100%)',
      },
    },
  },
};
