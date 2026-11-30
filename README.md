# Creative Tech Studio

WF-P002-003.A, A.1 y B aprobados e integrados. WF-P002-003.C y C.1 amplían la composición con desafíos, servicios, metodología, autonomía digital y fotografía contextual; cuentan con aprobación visual/funcional del PO, revisión técnica favorable y autorización de integración conjunta.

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
- src/content/site.ts y home.ts: textos compartidos y de homepage, tipados por idioma.
- src/content/business.ts: contenido ES/EN de desafíos, servicios, pasos y autonomía, con cantidades comprobadas por tipos.
- src/layouts/BaseLayout.astro: documento, metadatos noindex y navegación nativa.
- src/components/HomePage.astro: composición única consumida por ES/EN.
- src/components/{Header,Navigation,LanguageSwitcher,Hero,Footer}.astro: estructura del producto.
- src/components/{ChallengeList,Services,ServiceCard,Approach,ProcessSteps,DigitalEmpowerment}.astro: composición comercial de C.
- src/config/navigation.ts: destinos disponibles services/approach e identificadores futuros reservados, sin publicar secciones ausentes. Genera fragmentos para homepage y destinos /#… o /en/#… para otras páginas.
- src/assets/editorial-workspace.jpg: fotografía de ambientación local; procedencia en docs/WF-P002-003B.md.
- src/pages/index.astro y src/pages/en/index.astro: únicas rutas de producción.
- src/styles/global.css: paleta Organic Technology, roles semánticos, tipografía y fundamentos de layout.
- src/components/{Button,Container,Section,SectionHeading}.astro: componentes base tipados.
- src/dev/DesignSystem.astro: Playground registrado por astro.config.mjs exclusivamente en desarrollo.
- docs/: licencias de fuentes y evidencia de validación.

ES principal en / y EN en /en/. Navegación equivalente sin JavaScript cliente. Sin anclas a secciones inexistentes, canonical, sitemap ni dominio público ficticio. noindex, nofollow para laboratorio.

## Fuentes y licencias

Inter normal 400 y Playfair Display normal/cursiva 400 reales, autoalojadas vía Fontsource, latin (incluye ES/EN). Sin peticiones a Google Fonts en runtime. SIL Open Font License 1.1; textos originales en docs/licenses/. Procedencia npm @fontsource/inter y @fontsource/playfair-display 5.3.0; upstream https://github.com/rsms/inter y https://github.com/clauseggers/Playfair. Sin imágenes ni activos del PDF.

Tokens aprobados: Ivory #F5F1E8, Sand #CBC3B3, Green #48594C, Terracotta #C17C5D, Black #202522. Terracotta reservado como acento, sin texto pequeño sobre Ivory.

## Límites y pendientes

Lab apagado y sin rutas, enlaces ni assets publicados. Su funcionalidad corresponde a 003. Sin backend, BD, CMS, auth, analytics, SPA, casos, contacto ni datos privados. Sin Docker, Coolify, infraestructura, despliegue o CI. Documentos privados de contexto excluidos del repositorio.

El orden actual es Header, Hero, Your Challenges, Services, Approach (incluye Digital Empowerment), Footer. Header y Footer ofrecen únicamente Servicios/Metodología o Services/Approach. No existen aún #contact o #work: los CTA del Hero siguen preparados en contenido y ocultos. La navegación se distribuye en líneas sin desplegable ni JavaScript cliente. Las tarjetas de servicios son informativas y la línea creativa se identifica como capacidad en desarrollo. Las siguientes secciones e iteraciones requieren autorización propia del PO. QA integral, Lighthouse y WCAG corresponde a 005; este incremento no declara esos resultados. Sin nombre o logo definitivo ni datos de contacto inventados.

Documentación técnica: https://docs.astro.build/en/install-and-setup/ y https://docs.astro.build/en/guides/styling/#tailwind. Versiones y engines consultados mediante npm view.

Ver docs/validation.md para el bootstrap, docs/WF-P002-003A.md para los fundamentos, docs/WF-P002-003B.md para Layout/Hero y docs/WF-P002-003C.md para Business & Services.

## Design Playground (solo desarrollo)

En PowerShell usar el ejecutable `.cmd` si la política de ejecución bloquea `pnpm.ps1`:

```powershell
$env:ASTRO_TELEMETRY_DISABLED = '1'
pnpm.cmd dev
```

Abrir http://127.0.0.1:4321/dev/design-system/ (confirmar el puerto que imprime Astro si está ocupado). Detener con Ctrl+C. La variable evita que la telemetría intente escribir configuración fuera del proyecto; solo afecta esta sesión.

La ruta se inyecta únicamente con `command === 'dev'`; el archivo vive fuera de `src/pages`. El build y preview no la registran. `node scripts/verify-build.mjs` verifica su ausencia física y HTTP 404, además de las comprobaciones previas. No hay enlaces desde las páginas públicas.

Button usa `href` para enlaces, sin opción disabled; sin `href` produce un botón nativo (`type="button"` por defecto, admite submit/reset). Variantes primary, secondary y text. Section ofrece tonos light/sand/dark y espaciado normal/compact; Container, anchos wide/reading; SectionHeading, h1/h2/h3 con etiqueta y descripción opcionales. Los colores de acción y foco se adaptan a la superficie. Las utilidades Tailwind `bg-background`, `text-foreground`, `bg-primary`, `text-primary-foreground`, `border-border` y `outline-focus` usan los mismos roles.

El Playground muestra reset y envío GET nativos: este último recarga la muestra local y no guarda datos. No incorpora scripts propios ni frameworks; el servidor de desarrollo añade sus herramientas habituales de Astro/Vite.
