# Status

The handover file. Rewrite these lines as you work; do not append to them.
Whoever opens this next may be a different model with no memory of this
session, so "done" has to mean "verified" and "next" has to be a sentence,
not a mood.

**Doing:** nothing open.

**Done and verified:** the whole app — root welcome, home dashboard, the book
restructured **fiel al libro: 9 capítulos** (1 siniestros, 2 principios,
3 convivencia, 4 persona, 5 vulnerables, 6 normas, 7 especiales, 8 eficiente,
9 informaciones con la sección de vehículo eléctrico), 9 quiz banks
(qcap1..qcap9), 6 casos reales, señales, juego de quiz, progreso v2
(`elconductor:progress:v2`, logro "Libro completo" = 9 capítulos),
glosario, proceso, preferencias. All copy says "nueve".
Verified 2026-10-29: `npm run verify` 0 errors / 4 justified warnings, plus a
puppeteer probe (`/tmp/vw-check/nueve.js`, dev server on :8000, navigate from
`/` by clicking — the static server has no SPA fallback): 9 cards on /libro,
no overflow at 320/390, cap2 cover loads, cap6 shows "Cruces ferroviarios",
cap7 does not and shows the viento question, cap9 shows "Conducción de un
vehículo eléctrico", zero non-favicon HTTP errors. Section titles now render
on ChapterScreen (it used to flatMap and drop them).

**Visual audit + fixes, also verified 2026-10-29** (`/tmp/vw-check/audit.js`,
28 screenshots at 1440 and 390, overflow + console/HTTP checks — all green):
1. `ui.js useWide()` read `.valueOf()` on the ARRAY `useState` returns
   (`[value, setter, subscribe]`), so it was always false → every screen drew
   the mobile layout on desktop (padding 16, titles 24, cover 160, hamburger).
   Fixed with `const [isWide] = useState(...); return isWide.valueOf() === true;`
2. HomeScreen `ModuleCard` passed `flexBasis`/`flexGrow` to `Card`, whose own
   width default swallowed them. Fixed with a `Container({ flexBasis, flexGrow,
   child: Card(...) })` wrapper — 2-up at 390, 4-up at 1440, measured.
3. Card has no `box-sizing: border-box` (only Column/Row/Container/Stack set
   it), so `Card({ width: '100%', padding: 16 })` = content-box 100% + 34px →
   overflowed 18px past the viewport at 390. Fix: no `width` on Card; a block
   child stretches to the wrapper and keeps the padding inside. Do NOT add
   `width: '100%'` to a padded Card anywhere.
4. `ui.js` had `const OPTION_TONES = { idle: { bg: colors.card, ... } }` at
   module scope — frozen at import with the boot theme, so answer rows kept
   the boot theme's colors after `toggleTheme` (dark navy cards on a white
   page, dark ink on dark card). Fixed: `optionTone(state)` reads `colors`
   live. Rule: never freeze a theme token in a module-scope const; read it
   inside the widget. (`FAMILY_TONES` in SignalsScreen is exempt: sign* tokens
   are identical in both palettes by design.)
5. ProgressScreen copy: "Racha récord: X" (was "0 de racha récord").

**Señales ilustradas — catálogo completo de 187 placas, verified 2026-10-29:**
the full annex catalogue (Anexo 1, pp. 150-160) is now in the app: 187 sign
plates, one PNG per sign in `assets/signs/<id>.png` (1024×1024, plate on a pure
white background, drawn to the book, not to generic memory). A re-audit of the
annex found the earlier 173-plate inventory was not book-faithful and fixed it:
14 missing plates added (`solo-televia`, `transito-un-sentido`,
`transito-ambos-sentidos`, `transito-peatonal`, `viraje-luz-roja-izquierda`,
`curva-contracurva-cerrada-derecha/izquierda`, `curva-muy-cerrada-derecha/izquierda`,
`pendiente-subida/bajada-camion`, `barreras`, `fin-mediana`,
`zona-espera-motos-buses`) and 28 regenerated (obligación series are white disc
+ red ring + black symbol per the book, not blue; the black-square series is
black squares with white symbols; `peso-maximo-advertencia` is text "10 TON";
`desnivel` yellow with car over bump; `ribera` no water; `cruz-san-andres`
yellow X + "FERROCARRIL" + "2 VÍAS" plaque; `primeros-auxilios` white square +
blue border + red cross; transitoria `peligro` orange inverted triangle +
"PELIGRO" plaque; `desvio` striped plate + orange rect with `<<`; `fin-trabajos`
worker + slash + "FIN TRABAJOS" plaque; `trabajos-en-la-via` stays the only
yellow transitoria). Data model unchanged: `shape`/`face`/`icon` are metadata,
SignWidget renders `Image({ src: 'assets/signs/'+sign.id+'.png' })`, so the
three screens needed no changes beyond the SignalsScreen subtitle (187 placas).
Verified: `npm run verify` 0 errors / 4 pre-existing warnings, pixel audit
`/tmp/vw-check/signpixels.mjs` 187/187 (family color + white corners),
contact sheets `/tmp/vw-check/contactsheet.mjs` eyeballed (5 sheets, all 42 new
or regenerated plates match the book crops in /tmp/sign-sheets), and
`/tmp/vw-check/senales.mjs`: 187/187 images load on /senales in dark and light,
detail + practice render, zero overflow at 390. Raw generations stay in
`vibe_images/sign-*_*.png`.

**Home fix + brand assets, verified 2026-10-29:** (1) The module cards on
/ showed a painted rectangle behind each card: the layout-only `Container`
wrapper in `HomeScreen.js` `ModuleCard` defaults to `bgColor: colors.surface`
(Container always paints surface), which peeked out around/behind the rounded
`Card` (surface ≠ card in light, and square corners show against the page in
dark). Fixed with `bgColor: 'transparent'` on the wrapper — layout-only
wrappers must be transparent, never surface. Probe `/tmp/vw-check/homefix.mjs`
confirms rgba(0,0,0,0) on the wrappers, "0 de 187 dominadas", zero overflow
at 390 and 1440 in both themes. (2) New brand assets: `assets/logo.png`
(1024², flat navy rounded square, yellow steering wheel + white dashed road +
car silhouette — replaces the flet-box placeholder, which is backed up in
`vibe_images/logo-placeholder-fletbox.png`) and `assets/splash.png`
(1024×1792, navy, wheel mark + "El Conductor" + "CHILE" + tagline). The splash
is wired into `manifest.json` via the `splash_screens` member (src
`./assets/splash.png`, sizes 1024x1792); the manifest also now carries the
brand name "El Conductor Chile" / short "El Conductor" and a real description.

**Build sin imágenes, arreglado y verificado 2026-10-29:** `npm run build`
(`flet-box createBundle www`) copia `src/assets` y solo lo declarado en
`update.assets`; las imágenes de la app estaban en `assets/` de la raíz sin
declarar, así que `www/` salía con `"assets": []` y el APK de 6 MB sin placas.
Fix de configuración: `"assets": ["assets/**/*.png"]` en
`fletbox.config.json` (sin el PDF). Build nuevo: 206 archivos copiados,
`www/assets/signs` = 187, y probe `/tmp/vw-check/buildcheck.mjs` sobre `www/`
servido en :8010: logo 1/1, portadas 9/9, placas 187/187, cero requests
fallidos. `app-debug.apk` pasó a 128 MB con las imágenes dentro; el
`conductor.apk` de la raíz es el build anterior y no las tiene.

**Imágenes a WebP, verificado 2026-10-29:** `flet-box images` (cwebp de
Homebrew) convirtió el catálogo con presupuesto por archivo: placas 512 px /
20 KB, portadas 720 px / 80 KB, casos 960 px / 100 KB, hero 1024 px / 200 KB,
splash 1600 / 200 KB. `assets/` pasó de 114 MB a 4.5 MB (placas 2.3 MB,
portadas 696 KB, casos 784 KB, hero 178 KB, splash 33 KB) y el bundle de `www/`
declara 206 archivos por 4 MB. Se queda `assets/logo.png` porque los scripts de
íconos nativos lo leen. El código apunta a `.webp` (SignWidget, cap1-9, casos,
hero, splash del manifest) y `fletbox.config.json` declara png + webp. Maestros:
los PNG con gemelo byte-idéntico en `vibe_images/` se borraron; los 42 sin gemelo
y `splash.png` están en `vibe_images/masters-png/`. Verificado: `npm run verify`
verde, probe en :8000 y en `www/` (187/187 placas, 9/9 portadas, hero, cero
requests fallidos) y auditoría de píxeles 187/187 sobre los WebP.

**Not done / half-done:** nothing known.

**Next:** nothing pending. When the user next asks, re-run `npm run verify`
plus `/tmp/vw-check/audit.js` (or a fresh probe) before claiming done.

**Blocked:** none.

**Updated:** 2026-10-29 · imágenes a WebP (`flet-box images`): `assets/` 114 MB → 4.5 MB, placas 187/187 verificadas; bundle con 4 MB de assets.
