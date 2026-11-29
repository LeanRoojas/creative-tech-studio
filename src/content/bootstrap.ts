import type { Locale } from '../config/site';
type BootstrapContent = { title: string; description: string; navigation: string; skip: string; heading: string; notice: string };
export const bootstrap = {
  es: {
    title: 'Base de desarrollo | WF-P002',
    description: 'Shell de desarrollo del portfolio. Contenido comercial pendiente de aprobación.',
    navigation: 'Idioma', skip: 'Saltar al contenido', heading: 'Base de desarrollo',
    notice: 'WF-P002-002 · Página de desarrollo. El contenido y las secciones del portfolio se implementarán en WF-P002-003, previa autorización.',
  },
  en: {
    title: 'Development baseline | WF-P002',
    description: 'Portfolio development shell. Commercial content pending approval.',
    navigation: 'Language', skip: 'Skip to content', heading: 'Development baseline',
    notice: 'WF-P002-002 · Development page. Portfolio content and sections will be implemented in WF-P002-003, subject to authorization.',
  },
} satisfies Record<Locale, BootstrapContent>;
