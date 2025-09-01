module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 15%, 95%)',
        text: 'hsl(220, 15%, 10%)',
        accent: 'hsl(170, 80%, 50%)',
        primary: 'hsl(220, 80%, 50%)',
        surface: 'hsl(220, 15%, 100%)',
        muted: 'hsl(220, 15%, 60%)',
      },
      spacing: {
        sm: '4px',
        md: '8px',
        lg: '16px',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
      },
      boxShadow: {
        card: '0 2px 8px hsla(220, 15%, 10%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 200ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { transform: 'translateY(10px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
