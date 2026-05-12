/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        oswald: ['Oswald','sans-serif'],
        inter: ['Inter','sans-serif'],
      },
      colors: {
        navy:   '#0F172A',
        slate:  '#334155',
        blue:   '#0369A1',
        accent: '#2563EB',
        muted:  '#64748B',
        surface:'#F8FAFC',
        card:   '#FFFFFF',
        border: '#E2E8F0',
      },
    },
  },
  plugins: [],
}
