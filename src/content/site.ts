import type { Locale } from '../config/site';
import type { HomeSectionLabels } from '../config/navigation';
type SiteContent = {
  skip: string;
  home: string;
  language: string;
  navigation: string;
  footerNavigation: string;
  position: string;
  backToTop: string;
  sections: HomeSectionLabels;
};
export const siteContent = {
  es: {
    skip: 'Saltar al contenido', home: 'LR. — Inicio', language: 'Idioma',
    navigation: 'Navegación principal', footerNavigation: 'Navegación secundaria',
    position: 'Consultor de Tecnología y Soluciones Digitales', backToTop: 'Volver al inicio', sections: { services: 'Servicios', approach: 'Metodología' },
  },
  en: {
    skip: 'Skip to content', home: 'LR. — Home', language: 'Language',
    navigation: 'Main navigation', footerNavigation: 'Footer navigation',
    position: 'Technology & Digital Solutions Consultant', backToTop: 'Back to top', sections: { services: 'Services', approach: 'Approach' },
  },
} satisfies Record<Locale, SiteContent>;
