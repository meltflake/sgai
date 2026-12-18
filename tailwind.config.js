import defaultTheme from 'tailwindcss/defaultTheme';
import colors from 'tailwindcss/colors';
import plugin from 'tailwindcss/plugin';
import typographyPlugin from '@tailwindcss/typography';

// One palette for the whole site (2026-12 redesign). Templates written
// before the redesign use blue, indigo and purple utility classes. These
// maps turn them into ink tones, with the accent on the link shades only,
// so old pages follow the new look without a rewrite of each template.
// debt: replace the legacy colour classes in the templates, then delete
// these maps.
const ink = colors.neutral;
const link = {
  ...ink,
  400: 'var(--aw-color-primary)',
  600: 'var(--aw-color-primary)',
};

export default {
  content: ['./src/**/*.{astro,html,js,jsx,json,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        gray: ink,
        slate: colors.zinc,
        blue: link,
        sky: link,
        indigo: ink,
        violet: ink,
        purple: ink,
        fuchsia: ink,
        primary: 'var(--aw-color-primary)',
        secondary: 'var(--aw-color-secondary)',
        accent: 'var(--aw-color-accent)',
        default: 'var(--aw-color-text-default)',
        muted: 'var(--aw-color-text-muted)',
        // Warm-tinted surface (card / chip / modal bg) and divider tone.
        // Both auto-flip in dark mode via CustomStyles CSS variables.
        surface: 'var(--aw-color-bg-surface)',
        subtle: 'var(--aw-color-border-subtle)',
        page: 'var(--aw-color-bg-page)',
      },
      fontFamily: {
        sans: ['var(--aw-font-sans, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
        serif: ['var(--aw-font-serif, ui-serif)', ...defaultTheme.fontFamily.serif],
        heading: ['var(--aw-font-heading, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
      },

      animation: {
        fade: 'fadeInUp 1s both',
      },

      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(2rem)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    typographyPlugin,
    plugin(({ addVariant }) => {
      addVariant('intersect', '&:not([no-intersect])');
    }),
  ],
  darkMode: 'class',
};
