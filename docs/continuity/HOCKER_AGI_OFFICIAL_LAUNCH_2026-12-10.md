# HOCKER AGI — Publicación comercial y reconciliación de ramas

**Fecha de corte:** 10 de diciembre de 2026. **Repositorio exclusivo:** `HockerAGI/hocker.agi`.

## Base y alcance

- `main` previo: `d52ef4ff5ee1e9d1cb4aea702554017c42569862`, deployment productivo `dpl_D3s3fLxaD6eqMwV6DPjjU5BQqeeF` `READY`.
- El cambio comercial elimina del contenido público terminología de desarrollo, QA, política interna y textos justificativos, pero conserva información veraz del estado de los productos y avisos legales necesarios.
- `PR #62` depende de `sharp 0.35.6`, `@types/node ^24.19.4`, `@types/react ^19.3.3` y `oxlint 1.96.0`; se evaluó en conjunto sobre `main` actual, manteniendo el lockfile revisado. No se fusiona el PR antiguo sobre un árbol atrasado.
- No se tocaron otros repositorios, activos maestros de marca, API del formulario ni configuraciones de Vercel. Sin datos o casos inventados.

## Inventario de ramas y decisiones

Al inicio se encontraron **18 refs** incluyendo `main` y **17 refs de trabajo**. Cada rama se contrastó contra `main` por punta, ancestry y cambios efectivos desde el merge-base; **no basta que una rama sea antigua ni que no sea ancestro tras un squash**.

| Rama histórica | Categoría revisada | Tratamiento |
|---|---|---|
| `chore/dependency-refresh-20260804` | Paquetes de agosto, reemplazados por auditorías actuales | Archivar y retirar ref |
| `chore/dependency-refresh-validation-20260804` | CI temporal experimental sin vigencia | Archivar y retirar ref |
| `chore/final-hocker-agi-continuity-20261117` | Continuidad ya reflejada en documentación | Archivar y retirar ref |
| `codex/remove-duplicate-tree-20260730` | Árbol antiguo duplicado, con workflow obsoleto | Archivar y retirar ref |
| `dependabot/github_actions/actions/setup-node-7.1.0` | Actualización ya revisada/presente en `main` | Archivar y retirar ref |
| `dependabot/npm_and_yarn/other-compatible-b8557c9dda` | Actualización aún útil de cuatro dependencias | Incorporar en candidato consolidado; cerrar #62 como reemplazado, archivar y retirar ref |
| `feat/hocker-agi-premium-ux-20261210` | Árbol idéntico al squash de #63 | Archivar y retirar ref |
| `fix/ci-react-hooks-20260804` | Revisiones antiguas React Hooks/CI ya cubiertas por reglas actuales | Archivar y retirar ref |
| `fix/commercial-site-overhaul-20260804` | Arquitectura comercial antigua, incompatible con TRIAD actual | Archivar y retirar ref |
| `fix/hocker-agi-a11y-final-20261117` | Pruebas y correcciones de accesibilidad absorbidas/reemplazadas | Archivar y retirar ref |
| `fix/lead-form-external-navigation-20260811` | Fallback del formulario ya sustituido por flujo seguro | Archivar y retirar ref |
| `fix/legal-identity-9` | Correcciones legales históricas; `main` actual distingue marca de entidad jurídica no acreditada | Archivar y retirar ref, sin restaurar identidad no comprobada |
| `fix/public-surface-security-20260905` | Revisión de superficie pública y seguridad; controles actuales probados y más recientes | Archivar y retirar ref, sin traer implementaciones antiguas |
| `fix/standard2026-contact-and-headings-20261119` | PR #60 integrado mediante squash | Archivar y retirar ref |
| `fix/transparent-brand-logo-20261117` | PR #57 integrado mediante squash; activos oficiales intactos | Archivar y retirar ref |
| `hardening/production-readiness-20260807` | Controles SCA, CODEOWNERS y seguridad actuales más recientes | Archivar y retirar ref |
| `validation/hocker-agi-eslint16-fix-base-20260811` | Exploración de ESLint antigua; sustituida por Oxlint | Archivar y retirar ref |

## Preservación demostrable del historial

Se creó un **commit de archivo con 18 padres** `743d73d6eb5dfefb6d35ad7a23d252ca76c45aaf`, publicado como rama `archive/hocker-agi-legacy-20261210`. Su tree SHA es `43aaaba9ac1e24f77399cf615c716a4705fa898a`: **idéntico** al de `main` antes del lanzamiento. Los 17 tips de ramas históricas son ancestros de ese commit y se validaron uno por uno con `git merge-base --is-ancestor`.

**No fusionar nunca esta rama de archivo en `main`**: existe exclusivamente como anclaje de preservación de historial. El archivo no modifica producción ni restaura archivos obsoletos. El borrado efectivo de refs se consigna únicamente tras confirmación de GitHub.

## Pruebas de lanzamiento

- `npm ci`, `npm test` (incluyendo cobertura de mensaje comercial, seguridad de contacto y estado veraz de productos).
- Oxlint estricto, TypeScript, Next build, auditorías de dependencias dev/prod.
- Playwright en 8 anchos de 320 a 1920 px; axe-core en 23 rutas y dos viewports.
- Antes del merge: validar SHA exacto, revisión de PRs y conflictos; después del merge: CI de `main`, Vercel READY, smoke de contacto/legal/sitemap/brand.
- Verificaciones manuales Safari/lectores de pantalla y métricas de campo permanecen fuera de certificación automatizada.

**Reglas de verdad:** no hay CRM activo; contactar por correo/WhatsApp es el canal público funcional. Productos no disponibles no se describen como lanzados; se permiten estados naturales como «En desarrollo» o «En diseño». Los avisos legales/consentimiento permanecen visibles.

## Estado final

Actualizar en el PR de lanzamiento con SHA final, Vercel deployment, CI post-merge y resultado real del retiro de ramas para no producir otro deployment documental.

