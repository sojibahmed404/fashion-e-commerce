export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#f9f6f0',
        accent: '#b08b4f',
        charcoal: '#1b1b1b',
        mist: '#f2f2f2',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
};
