/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-base':    '#F2EDE3',
        'bg-surface': '#FAFAF8',
        'bg-hover':   '#E8E3D8',
        primary:      '#111110',
        secondary:    '#4A4A44',
        muted:        '#9A9A94',
        'diff-add':   '#2D7A3A',
        'diff-remove':'#C0392B',
        // Semantic aliases kept for backwards compat with existing JSX
        accent:       '#111110',
        'accent-light': '#E8E3D8',
        ink:          '#111110',
        body:         '#4A4A44',
        border:       'rgba(0,0,0,0.08)',
        surface:      '#FAFAF8',
        surface2:     '#E8E3D8',
        teal:         '#2D7A3A',
        'teal-light': '#dcf0dc',
        success:      '#2D7A3A',
        'success-light': '#dcf0dc',
        warning:      '#7a5200',
        'warning-light': '#fff3d6',
        danger:       '#C0392B',
        'danger-light': '#fde8e5',
      },
      fontFamily: {
        sans:    ['"Inter"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
        display: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.08)',
        focus: '0 0 0 2px rgba(17,17,16,0.12)',
      },
    },
  },
  plugins: [],
}
