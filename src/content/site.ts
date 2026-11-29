import type { Locale } from '../config/site';
import type { NavigationItem } from '../config/navigation';
type SiteContent = {
  skip: string;
  home: string;
  language: string;
  navigation: string;
  footerNavigation: string;
  position: string;
  backToTop: string;
  links: readonly NavigationItem[];
};
export const siteContent = {
  es: {
    skip: 'Saltar al contenido', home: 'LR. — Inicio', language: 'Idioma',
    navigation: 'Navegación principal', footerNavigation: 'Navegación secundaria',
    position: 'Consultor de Tecnología y Soluciones Digitales', backToTop: 'Volver al inicio', links: [],
  },
  en: {
    skip: 'Skip to content', home: 'LR. — Home', language: 'Language',
    navigation: 'Main navigation', footerNavigation: 'Footer navigation',
    position: 'Technology & Digital Solutions Consultant', backToTop: 'Back to top', links: [],
  },
} satisfies Record<Locale, SiteContent>;
