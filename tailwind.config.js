/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F2A47',
        ink: '#1B1F24',
        muted: '#5B6573',
        amber: '#F5A623',
        whatsapp: '#25D366',
        mist: '#F7F9FC'
      },
      fontFamily: { cairo: ['Cairo', 'sans-serif'] },
      boxShadow: { soft: '0 12px 35px rgba(15, 42, 71, .08)' }
    }
  },
  plugins: []
}
