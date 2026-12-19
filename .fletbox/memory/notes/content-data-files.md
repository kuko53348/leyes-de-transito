# Contenido del curso: capítulos, casos y quiz

**What:** El contenido teórico (Libro para la Conducción, CONASET 2026) vive como
datos planos, sin UI, en `src/data/chapters/capN.js` (export `capN`), `src/data/cases/casos-X.js`
(export `casosX`) y `src/data/quiz/qcapN.js` (export `quizCapN`). Son **9 capítulos**,
numerados y titulados como el libro: 1 Los siniestros de tránsito · 2 Los principios
de la conducción · 3 Convivencia Vial · 4 La persona en el tránsito · 5 Las y los
usuarios vulnerables · 6 Normas de circulación · 7 Conducción en circunstancias
especiales · 8 Conducción eficiente · 9 Informaciones importantes (incluye la sección
"Conducción de un vehículo eléctrico", p. 147 del libro). `src/data/index.js` es el
barrel: `chapters` en orden 1..9, `quizBanks` por id y `allQuestions`.
Esquema por capítulo: `sections:[{title, blocks}]` con bloques
`p`/`lead`/`list`/`fact`/`tip`, 8 preguntas con `why` que empieza "En la vida real: ",
quiz = esas 8 + 2 situacionales de dificultad 3. Cada capítulo lleva
`image: 'assets/chapters/capN.png'` (portada ilustrada, estilo Ghibli) y cada caso
`image: 'assets/cases/caso-X.png'`.

**Why:** El contenido se escribe desde el texto extraído del PDF CONASET
(`/tmp/libro_conduccion.txt`), con regla estricta: toda cifra, sanción o norma debe salir
del libro; si no está, se omite o se explica cualitativamente. El usuario pidió
explícitamente ser fiel a la estructura de 9 capítulos del libro.

**How to apply:** Al agregar o mover contenido, replicar el esquema y actualizar
el barrel. Los `title` de cada sección SÍ se renderizan en `ChapterScreen` (un bug
los descartaba con `flatMap` hasta 2026-10-29); si un título de sección no aparece
en pantalla, sospechar de esa pantalla, no de los datos. Registrar los archivos
nuevos aquí y actualizar `notes/current-status.md`.
