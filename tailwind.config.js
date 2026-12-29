/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        papel: '#faf6ee',  // ejemplo: poné tus colores reales
        tinta: '#2b2b2b',
        oro: '#b8913b',
        lavanda: '#E6E6FA',   // ajusta al tono que prefieras
        violeta: '#6f03af',   // ajusta al tono que prefieras
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        body: ['system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}