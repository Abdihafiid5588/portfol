/**** Tailwind Config ****/
module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bgDeep: '#071028',
        surfaceDeep: '#0b1a2b',
        neon: '#00f5ff',
        accent: '#ff6b6b',
        muted: '#94a3b8',
      },
      fontFamily: {
        heading: ['Poppins', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
        code: ['Fira Code', 'ui-monospace', 'SFMono-Regular'],
      },
      boxShadow: {
        neon: '0 0 20px rgba(0,245,255,0.25)',
      },
      backgroundImage: {
        hero: 'linear-gradient(135deg,#001122 0%, #071028 40%, #0b1a2b 100%)',
      }
    },
  },
  plugins: [],
};
