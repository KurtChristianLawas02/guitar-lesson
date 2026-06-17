/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        guitar: {
          50: '#f9f5f0',
          100: '#f3ebe2',
          200: '#e8d4c8',
          300: '#dcbdae',
          400: '#d1a694',
          500: '#c68f7a',
          600: '#a86e57',
          700: '#8a5a45',
          800: '#6c4633',
          900: '#4e3221',
        },
        dark: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        }
      }
    },
  },
  plugins: [],
}
