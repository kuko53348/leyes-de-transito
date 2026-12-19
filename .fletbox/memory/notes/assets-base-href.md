# Rutas anidadas y assets relativos: el `<base href="./">`

**What:** `index.html` lleva `<base href="./">`. Sin él, cualquier `Image({ src:
'assets/...' })` en una ruta de dos segmentos (`/libro/cap1`, `/casos/caso-a`,
`/jugar/rapida`) resuelve contra el directorio de la ruta (`/libro/assets/...`)
y devuelve 404 — porque el router de flet-box hace `history.pushState` a rutas
sin barra final, y la resolución relativa del navegador usa el último segmento
como archivo. Las rutas de un segmento (`/libro`, `/casos`) resuelven contra
`/` y por eso el bug solo muerde en las pantallas de detalle.

**Why:** los 404 reales aparecieron al conectar las portadas de capítulo en
`/libro/:id` (2026-10-29); los casos lo tenían latente desde antes.

**How to apply:** todo asset (imágenes, íconos, fuentes) se escribe relativo a
la raíz (`assets/...`, `src/assets/...`) y confía en el `<base>`. No quitar el
`<base>` ni "arreglar" una ruta poniéndole `/` delante a mano: el build nativo
sirve la app desde la raíz del webview y el `<base href="./">` sigue valiendo.
Si el router de flet-box algún día añade barra final en el pushState, el
`<base>` deja de ser necesario — tema de fix upstream, no de esta app.

**Updated:** 2026-10-29.
