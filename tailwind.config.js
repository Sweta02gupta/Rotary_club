/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // adjust this path based on your project structure
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#3b82f6', // or your preferred shade of blue
        'secondary': '#eab308',// or your preferred shade of yellow
      },
      padding: {
        '1': '1rem 2rem', // custom padding of 1rem

      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'], // custom font family Poppins
      },
    },
  },
  plugins: [],
};