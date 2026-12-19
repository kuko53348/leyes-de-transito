# Build: las imágenes de `assets/` no viajan solas

`flet-box createBundle` copia `src/assets/` (íconos + fuentes) y los archivos que
`fletbox.config.json` declare en `update.assets`; nada más. Las imágenes de esta
app viven en `assets/` de la raíz, así que `npm run build` producía un `www/`
que arrancaba sin una sola imagen (y `www/config.json` con `"assets": []`).

**Why:** 2026-10-29, "cuando compilo la app no se ven las imágenes". El APK
debug de ese momento pesaba 6 MB y no tenía ninguna placa.

**How to apply:** la corrección es de configuración, no de framework:
`"update": { "assets": ["assets/**/*.png", "assets/**/*.webp"] }` en
`fletbox.config.json` (el PDF del libro queda fuera: es fuente, no se sirve).
Desde 2026-10-29 las imágenes del catálogo son WebP (ver current-status) y los
maestros PNG que no tenían gemelo están en `vibe_images/masters-png/`. Tras
cambiar la config, `npm run build` y verificar
`ls www/assets/signs | wc -l` = 187 antes de `cap sync` / gradle.
