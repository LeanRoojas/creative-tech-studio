// Stable IDs reserved for sections when their content is implemented.
// This list does not publish links or create empty destinations.
export const sectionIds = ['services', 'work', 'approach', 'about', 'experience', 'contact'] as const;
export type SectionId = typeof sectionIds[number];
export type NavigationItem = { label: string; href: string };
