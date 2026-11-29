# WF-P002-002 — Evidencia de validación

Fecha: 2026-11-29 (ART). Entrega técnica pendiente de revisión y aprobación del PO.

## Entorno y decisiones

Windows/PowerShell, Git 2.50.1.windows.1, NVM Windows 1.2.2, Node 26.13.1, pnpm 11.22.0; npm 11.20.0 incluido con Node. Dependencias exactas y pnpm-lock.yaml. Node 22.20.0 conservado en NVM.

Preflight: siete documentos leídos (incluido PDF de ocho páginas), ruta inicialmente inexistente, C:/Dev fuera de cualquier árbol Git, GitHub autenticado como LeanRoojas y remoto inexistente según API autenticada. El repo se inicializó en C:/Dev/creative-tech-studio con main. Sin modificación del repositorio central.

El primer intento con Astro 6.4.8 y Node 22.20.0 detectó tres dependencias vulnerables; no se publicó. El PO autorizó instalar y seleccionar la última versión estable de Node. nvm list available identificó 26.13.1; las entradas 27 eran alpha. Se ejecutaron nvm install 26.13.1 y nvm use 26.13.1. Astro actualizado a 7.4.13. A pedido del PO se migró npm a pnpm mediante pnpm import; se retiró package-lock.json tras generar pnpm-lock.yaml. No se actualizó pnpm globalmente.

## Resultados finales

| Comando / comprobación | Resultado | Tiempo |
|---|---|---|
| pnpm install --frozen-lockfile | PASS; 283 paquetes; lockfile sin resolver de nuevo | 9,68 s, cronómetro externo; pnpm reportó 9,1 s |
| pnpm audit --json | PASS; cero vulnerabilidades de todas las severidades | 0,71 s, comando |
| pnpm check | PASS; 0 errores, 0 warnings, 0 hints en ocho archivos | 8,49 s, cronómetro externo |
| pnpm build | PASS; output static, dos páginas | 2,15 s, comando; Astro reportó 423 ms |
| node scripts/verify-build.mjs | PASS; producción servida por HTTP en loopback | 1,01 s, comando |
| git diff --check | PASS | Sin incidencias |

HTTP: / y /en/ devuelven 200, lang es/en correcto, navegación a ambas rutas y salto #main válido; noindex presente. CSS generado de Tailwind y fuentes locales accesibles por HTTP; sin scripts cliente. /lab/, /en/lab/, /journal/ y /solutions/ devuelven 404. Tokens exactos comprobados y Lab apagado. Servidor de preview detenido al terminar, incluso ante fallo. Repetir: pnpm build y node scripts/verify-build.mjs.

Fuentes: Inter y Playfair Display 5.3.0, latin normal 400, OFL-1.1 con textos originales en docs/licenses/. No se publican activos del PDF, datos de contacto ni contenido comercial ficticio.

Revisión previa a publicación: archivos fuente/configuración, README, licencias, lockfile y script de comprobación revisados; búsqueda focalizada de credenciales sin hallazgos. node_modules, dist, .astro y .env excluidos. Identidad Git local LeanRoojas con correo público noreply; Git global intacto.

Se detectó aviso de configuración heredada de pnpm sobre GH_PACKAGES_TOKEN no definido. No bloqueó la instalación desde el registro público ni la auditoría; no se copiaron credenciales al proyecto ni se modificó esa configuración global.

Intentos corregidos: check inicial restringido falló al escribir configuración de Astro; rerun con permisos ampliados y telemetría desactivada pasó. Prueba HTTP inicial apuntaba a la ruta CLI anterior de Astro; se corrigió a bin/astro.mjs y pasó. No se atribuye PASS a esos intentos fallidos. npm ci fue interrumpido por el cambio de gestor; la validación reproducible final es la de pnpm.

## Métricas y alcance

Inicio del preflight repetido 01:53:19 ART; bloqueo anterior confirmado 01:59:01 (5 min 42 s). Reanudación para NVM 02:01:38; validaciones y revisión final terminadas aproximadamente 02:11:15 (9 min 37 s). Duraciones transcurridas incluyen herramientas, aprobaciones y esperas; no equivalen a horas netas de desarrollo. Publicación posterior se informa con SHA y estado Git en la entrega. No hubo despliegue.

NOT RUN por alcance: Lighthouse/WCAG integral, QA responsive final, Docker/Coolify, despliegue, WF-P002-003. No se declara aprobación ni cierre del ticket por parte del agente.

## Publicación autorizada

Destino exclusivo LeanRoojas/creative-tech-studio, PRIVATE, main. Commit inicial solo después de las validaciones anteriores; verificar privacidad antes de push y luego igualdad de SHA local/remoto y working tree limpio. El SHA final y el resultado de estas comprobaciones se informan en la entrega al PO.
