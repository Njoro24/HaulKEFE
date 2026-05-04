/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1A7A4A',
          dark: '#0D5C36',
          light: '#E8F5EE',
          mid: '#9FE1CB',
          haulke: '#1B5E37',
        },
        accent: {
          DEFAULT: '#F4A020',
          light: '#FFF8EC',
          haulke: '#E8A020',
        },
        dark: '#0D1F17',
        surface: '#F9FAFB',
        muted: '#6B7280',
        faint: '#9CA3AF',
        'off-white': '#F8F7F4',
        'haulke-dark': '#111410',
      },
      fontFamily: {
        heading: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      fontSize: {
        'display': ['48px', { lineHeight: '1.1', fontWeight: '800' }],
        'h2': ['36px', { lineHeight: '1.2', fontWeight: '700' }],
        'h3': ['24px', { lineHeight: '1.3', fontWeight: '700' }],
        'h4': ['18px', { lineHeight: '1.4', fontWeight: '600' }],
      },
      borderRadius: {
        'badge': '4px',
        'btn': '8px',
        'card': '12px',
        'card-lg': '16px',
        'hero': '24px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.10)',
        'focus-green': '0 0 0 3px rgba(26,122,74,0.12)',
        'focus-red': '0 0 0 3px rgba(220,38,38,0.10)',
      },
    },
  },
}
