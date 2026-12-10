# HOCKER AGI — refinamiento visual y comercial · 10-12-2026

**Único repositorio:** `HockerAGI/hocker.agi`  
**Base de release antes del cambio:** `41975ea9f5d8caeca7d6e817b4e4aa37c0547cd3`  
**Guía:** documento de proyecto *Estándar integral para un sitio web de clase mundial* (23 páginas, 130 requisitos, 17-11-2026), aplicado solo en las áreas pertinentes a la web corporativa B2B.  
**Diagnóstico de partida:** `HOCKER_AGI_Auditoria_Visual_Experiencia_2026-12-10.md` (adjuntado al proyecto).

## Alcance realmente implementado

1. **Hero y funnel:** se conserva el titular y el logotipo oficiales; texto más claro sobre marketing, desarrollo, IA y automatización; CTA para conversar y CTA para explorar servicios, con eventos separados `contact_started` y `hero_solution_click`.
2. **Móvil:** la cabecera sigue mostrando la marca original; se elimina solo la repetición de gran tamaño del logo en el hero bajo 980 px, para evitar que el panel inicial de privacidad lo tape. El consentimiento conserva las tres acciones accesibles, sin opción predeterminada a favor de trackers opcionales.
3. **Productos:** presentación de Hocker ONE con su logo auténtico y su estado público; reorganización de los nueve proyectos restantes en tarjetas más compactas. No se agregaron capturas falsas de aplicaciones ni disponibilidad ficticia.
4. **Estados editoriales:** reemplazo de etiquetas visibles `VERIFIED`, `IN_PROGRESS`, `DOCUMENTED` y `TARGET` por expresiones en español. Se conservan códigos técnicos y estados reales en los datos.
5. **Empresa:** jerarquía editorial en dos columnas, diferenciación de servicios vs. productos, método y CTA a los canales de contacto existentes. Contraste de los párrafos sobre fondo claro corregido a `#3F4855` sobre `#F2F4F8` (aprox. 8.4:1).
6. **Casos:** cards con el problema, los aportes que constan en el inventario real de casos y su grado documental; no se inventan métricas, capturas, logos ni citas de clientes. El portafolio del fundador conserva sus funcionalidades y filtros.
7. **Visual-system:** estilos encapsulados en `src/design-system/visual-polish.css` y bajo el esquema de tokens existente, preservando movimiento reducido, teclado y focus-visible.

## Gates comprobados en entorno aislado (candidato, no producción)

- **68/68 pruebas Node** aprobadas, incluidas 6 pruebas específicas del refinamiento.
- Oxlint 0 errores, 0 advertencias; TypeScript y Next build correctos.
- Auditoría de dependencias de desarrollo y producción sin vulnerabilidades altas o críticas detectadas.
- Playwright Chromium: **72 combinaciones** (9 rutas principales × 320/360/390/430/768/1024/1440/1920 px): 0 fallos HTTP, 0 overflow horizontal, 0 H1 incorrectos, 0 imágenes fallidas detectadas y 0 excepciones JS.
- axe-core completo: **46 análisis** (23 URLs × 390/1440 px), 0 violaciones automáticas WCAG 2/2.1/2.2 A-AA detectadas. No sustituye validación manual.
- Selector de objetivos cambia recomendaciones; menú móvil abre/cierra con Escape; consentimiento de «Solo necesarias» ejecutable y sus tres controles ya no se superponen.
- Primera prueba de consentimiento detectó una colisión por especificidad CSS con los botones; se corrigió antes de PR y se volvió a verificar clic real y cuadrículas.
- En 390 px, altura de la home pasó de aproximadamente **12,963** a **12,139 px** y el hero de aproximadamente **859** a **635 px** bajo las condiciones reproducibles de la prueba.
- En desktop 1440, el bloque de productos se vuelve más compacto y exhibe un feature amplio de Hocker ONE, sin claims nuevos.

## Mantener como pendiente, no declarar «perfecto»

- Faltan materiales autorizados y verificables (capturas reales, demo de producto, trabajo de clientes) en las seis entradas de evidencia documentadas sin `media`. No se suplió esta ausencia con imágenes sintéticas.
- No se realizó un test de comprensión comercial con usuarios externos ni una auditoría manual WCAG 2.2 AA en tecnologías asistivas ni Safari/WebKit.
- Las mediciones de Lighthouse anteriores son de laboratorio y no acreditan p75 LCP/INP/CLS de producción.
- `LEADS_WEBHOOK_URL` no está acreditado; se preserva el contacto directo por correo y WhatsApp.
- La revisión jurídica de la identidad y el aviso de privacidad siguen siendo un frente distinto.
- PR #62 de actualización de dependencias debe evaluarse separadamente y permanece intacto.

## Liberación

No publicar sin GitHub Actions exact-head verde, revisiones resueltas, squash merge controlado, CI de `main` y Vercel `READY` correspondientes al nuevo SHA, smoke y verificación de marca/contacto. No modificar otros repositorios.

**Nota:** este archivo registra el estado verificado del candidato. El deployment final y SHA merge deben añadirse al PR después de producción para no forzar otro deployment documental.

