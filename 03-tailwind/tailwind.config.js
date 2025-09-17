
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class', 
  theme: {
    extend: {
    
      colors: {
        surface: 'var(--color-surface)',
        background: 'var(--color-bg)',
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        border: 'var(--color-border)',
        primary: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-hover)',
          text: 'var(--color-primary-text)',
        },
        tag: {
          new: 'var(--color-tag-new-bg)',
          promo: 'var(--color-tag-promo-bg)',
          text: 'var(--color-tag-text)',
        },
        rating: 'var(--color-rating)',
        skeleton: 'var(--color-skeleton)',
      },
      borderRadius: { 'DEFAULT': 'var(--radius)' },
      boxShadow: {
        'sm': 'var(--shadow-sm)',
        'md': 'var(--shadow-md)',
        'lg': 'var(--shadow-lg)',
      },
      transitionDuration: { 'DEFAULT': 'var(--transition-duration)' },
    },
  },
  plugins: [
    require('@tailwindcss/line-clamp'),
  ],
}