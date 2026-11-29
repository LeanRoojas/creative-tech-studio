import type { Locale } from '../config/site';
export type HeroAction = { label: string; href?: string };
type HomeContent = {
  title: string; description: string;
  hero: {
    label: string; titleStart: string; titleEmphasis: string; description: string;
    primaryAction: HeroAction; secondaryAction: HeroAction;
    photoAlt: string; photoCaption: string;
  };
};
export const homeContent = {
  es: {
    title: 'Tecnología centrada en las personas | LR.',
    description: 'Tecnología y soluciones digitales para negocios y profesionales. Problemas reales, claridad, creatividad y acompañamiento.',
    hero: {
      label: 'TECNOLOGÍA CENTRADA EN LAS PERSONAS',
      titleStart: 'La tecnología debería', titleEmphasis: 'simplificar las cosas.',
      description: 'Ayudo a negocios y profesionales a resolver problemas reales, aprovechar la tecnología y construir mejores experiencias digitales. Con claridad, creatividad y acompañamiento.',
      // Add href only when #contact / #work or an approved channel exists.
      primaryAction: { label: 'Hablemos de tu negocio' },
      secondaryAction: { label: 'Conocé mi trabajo' },
      photoAlt: 'Persona de espaldas trabajando con una laptop junto a una ventana.',
      photoCaption: 'Imagen de ambientación. No es un retrato personal.',
    },
  },
  en: {
    title: 'Human-centered technology | LR.',
    description: 'Technology and digital solutions for businesses and professionals. Real problems, clarity, creativity and guidance.',
    hero: {
      label: 'HUMAN-CENTERED TECHNOLOGY',
      titleStart: 'Technology should make', titleEmphasis: 'things simpler.',
      description: 'I help businesses and professionals solve real problems, make the most of technology and build better digital experiences. With clarity, creativity and guidance.',
      primaryAction: { label: "Let's talk about your business" },
      secondaryAction: { label: 'Explore my work' },
      photoAlt: 'A person seen from behind, working on a laptop beside a window.',
      photoCaption: 'An atmospheric image. Not a personal portrait.',
    },
  },
} satisfies Record<Locale, HomeContent>;
export type HeroContent = HomeContent['hero'];
