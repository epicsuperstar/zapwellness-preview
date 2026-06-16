/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Zap warm wellness palette
        'zap': {
          'bg': '#f5efe6',        // Primary background (cream)
          'surface': '#ebe4d6',   // Card/subsection background (soft beige)
          'text': '#1a1612',      // Primary text (deep charcoal)
          'text-secondary': '#5a4d40', // Secondary text (warm brown)
          'text-faint': '#9a8a78',     // Faint text (soft taupe)
          'action': '#ff4d3d',    // Coral for CTAs (urgency)
          'trust': '#7a8b78',     // Sage green (wellness/trust)
          'divider': 'rgba(26,22,18,0.10)', // Subtle borders
        },
      },
      fontFamily: {
        'display': ['"Bricolage Grotesque"', 'sans-serif'], // Headlines
        'body': ['"Inter"', 'sans-serif'], // Body text
        'mono': ['"Space Grotesk"', 'monospace'], // Numbers
      },
      fontSize: {
        'h1': ['56px', { lineHeight: '1.1' }],
        'h2': ['36px', { lineHeight: '1.2' }],
        'h3': ['24px', { lineHeight: '1.3' }],
        'body': ['16px', { lineHeight: '1.5' }],
        'sm': ['14px', { lineHeight: '1.5' }],
      },
      spacing: {
        // 4px base unit
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '32px',
        '4xl': '40px',
      },
      boxShadow: {
        'zap': '0 6px 24px rgba(26,22,18,0.06)',
      },
      borderRadius: {
        'full-round': '999px', // Fully rounded buttons
      },
    },
  },
  plugins: [],
}
