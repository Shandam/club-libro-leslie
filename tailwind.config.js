/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        papel: '#faf6ee',  
        tinta: '#2b2b2b',
        oro:   '#b8913b',
        lavanda: '#E6E6FA',   
        violeta: '#6f03af',              
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        body: ['system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}