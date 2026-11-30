import { site, type Locale } from './site';
// Stable IDs reserved for sections when their content is implemented.
// This list does not publish links or create empty destinations.
export const sectionIds = ['services', 'work', 'approach', 'about', 'experience', 'contact'] as const;
export type SectionId = typeof sectionIds[number];
export type NavigationItem = { label: string; href: string };
export const availableHomeSections = ['services', 'approach'] as const satisfies readonly SectionId[];
export type HomeSectionLabels = Record<typeof availableHomeSections[number], string>;
// Other pages link to the homepage explicitly; fragments are only used on home.
export function getHomeNavigation(locale: Locale, labels: HomeSectionLabels, scope: 'home' | 'page' = 'page'): NavigationItem[] {
  const prefix = scope === 'home' ? '' : site.locales[locale].path;
  return availableHomeSections.map(id => ({ label: labels[id], href: `${prefix}#${id}` }));
}
