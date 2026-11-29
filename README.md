# Creative Tech Studio — WF-P002-002

Bootstrap estático de desarrollo, pendiente de revisión del PO. No es la homepage final ni contenido comercial aprobado.

## Entorno y comandos

Windows/PowerShell; Node 26.13.1, pnpm 11.22.0 (npm 11.20.0 incluido con Node) y Git 2.50.1.windows.1. Node registrado en .nvmrc. Se instaló y seleccionó Node mediante NVM Windows 1.2.2 con autorización expresa del PO; Node 22.20.0 se conserva. NVM Windows cambia el Node activo compartido: para volver, ejecutar nvm use 22.20.0. Para este proyecto, nvm use 26.13.1.

- pnpm install --frozen-lockfile: instalación reproducible desde pnpm-lock.yaml.
- pnpm dev: desarrollo local en loopback.
- pnpm check: validación Astro/TypeScript estricta.
- pnpm build: genera dist/ estático.
- pnpm preview: sirve dist/ por HTTP local; Ctrl+C para detener.
- node scripts/verify-build.mjs: verifica el build por HTTP y detiene el servidor automáticamente.

Gestor pnpm 11.22.0 fijado en packageManager a pedido del PO; migrado con pnpm import.

Dependencias directas exactas: Astro 7.4.13, Tailwind CSS y @tailwindcss/vite 4.3.5, TypeScript 5.9.3, @astrojs/check 0.9.12, @fontsource/inter y @fontsource/playfair-display 5.3.0. Dependencias transitivas fijadas por lockfile. TypeScript 5.9.3 satisface los peers de astro check (5/6); TypeScript 7 no los satisface. Tailwind usa su plugin Vite, sin integración legacy. Astro output static, TS strict y sin framework cliente.

## Estructura

- src/config/site.ts: locales ES/EN y Creative Lab deshabilitado.
- src/content/bootstrap.ts: textos explícitos de desarrollo tipados por idioma.
- src/layouts/BaseLayout.astro: documento, metadatos noindex y navegación nativa.
- src/components/BootstrapPage.astro: shell compartido.
- src/pages/index.astro y src/pages/en/index.astro: únicas rutas.
- src/styles/global.css: tokens Organic Technology exactos y estilos mínimos.
- docs/: licencias de fuentes y evidencia de validación.

ES principal en / y EN en /en/. Navegación equivalente sin JavaScript cliente. Sin anclas a secciones inexistentes, canonical, sitemap ni dominio público ficticio. noindex, nofollow para laboratorio.

## Fuentes y licencias

Inter y Playfair Display reales, autoalojadas vía Fontsource, latin normal peso 400 únicamente (incluye ES/EN). Sin peticiones a Google Fonts en runtime. SIL Open Font License 1.1; textos originales en docs/licenses/. Procedencia npm @fontsource/inter y @fontsource/playfair-display 5.3.0; upstream https://github.com/rsms/inter y https://github.com/clauseggers/Playfair. Sin imágenes ni activos del PDF.

Tokens aprobados: Ivory #F5F1E8, Sand #CBC3B3, Green #48594C, Terracotta #C17C5D, Black #202522. Terracotta reservado como acento, sin texto pequeño sobre Ivory.

## Límites y pendientes

Lab apagado y sin rutas, enlaces ni assets publicados. Su funcionalidad corresponde a 003. Sin backend, BD, CMS, auth, analytics, SPA, casos, servicios completos, contacto ni datos privados. Sin Docker, Coolify, infraestructura, despliegue o CI. Documentos privados de contexto excluidos del repositorio.

WF-P002-003 requiere autorización propia: homepage V06, secciones y contenido aprobado. QA integral responsive, Lighthouse y WCAG corresponde a 005; este bootstrap no declara esos resultados. Sin nombre o logo definitivo ni material comercial inventado.

Documentación técnica: https://docs.astro.build/en/install-and-setup/ y https://docs.astro.build/en/guides/styling/#tailwind. Versiones y engines consultados mediante npm view.

Ver docs/validation.md para resultados, decisiones y tiempos. Ticket pendiente de aprobación del PO; no iniciar el siguiente automáticamente.
