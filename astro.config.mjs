import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  output: 'static', trailingSlash: 'always',
  i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: false } },
  integrations: [{
    name: 'local-design-playground',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') {
          injectRoute({ pattern: '/dev/design-system/', entrypoint: './src/dev/DesignSystem.astro' });
        }
      },
    },
  }],
  vite: { plugins: [tailwindcss()] },
});
