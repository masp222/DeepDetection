/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        'radial-fade': 'radial-gradient(1200px 600px at 80% -10%, rgba(59,130,246,0.15), transparent 70%)',
      },
    },
  },
  plugins: [],
};
