/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tmt: {
          blue: '#1D4ED8',
          'blue-hover': '#1E40AF',
          'blue-light': '#EFF6FF',
          red: '#DC2626',
          'red-hover': '#B91C1C',
          'red-light': '#FEF2F2',
          navy: '#0B192C',
          'navy-light': '#132642',
          'navy-dark': '#06101E',
          dark: '#1F2937',
          muted: '#4B5563',
          subtle: '#F7F8FA',
          border: '#E5E7EB',
          'border-dark': '#1E3A8A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
