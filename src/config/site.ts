export const site = {
  defaultLocale: 'es',
  locales: { es: { label: 'Español', path: '/' }, en: { label: 'English', path: '/en/' } },
  creativeLab: { enabled: false },
} as const;
export type Locale = keyof typeof site.locales;
