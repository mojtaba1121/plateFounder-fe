/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      borderRadius: {
        md: 'var(--r-md)',
        lg: 'var(--r-lg)',
        '2xl': 'var(--r-2xl)'
      }
    }
  },
  plugins: []
};
