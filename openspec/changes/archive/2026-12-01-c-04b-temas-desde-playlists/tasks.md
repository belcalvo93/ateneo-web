# Tasks

Strict TDD con `node:test` en la lógica (`scripts/lib/playlists.js`, `derivar`, `regenerar`, `validar`, `aplicar-correcciones`, `buscador`, `portada-logica`). Antes de editar interfaz, el piso de calidad de `impeccable`.

## 0. Prerrequisitos

- [x] 0.1 Línea base: `npm test` (310) y `node scripts/validar-datos.js` en verde

## 1. Lógica pura (TDD)

- [x] 1.1 `scripts/lib/playlists.js`: `idDeLista(url)`, `leerListas(jsons)`, `temasPorVideo(listas, temas)` (vínculo por id, listas sin tema, temas sin lista)
- [x] 1.2 `asignarTemas(charlas, mapa, previas)`: unión en orden de `temas.js`, conservación sin lista o sin foto, partes en listas distintas, cambios
- [x] 1.3 `videosFueraDelCatalogo`, diferencias con nuevas y correcciones, y `generarReporteTemas`
- [x] 1.4 `derivar`: tema como lista; nombres originales del borrador (D4)
- [x] 1.5 `regenerar`: listas opcionales, conservación desde `previas`, `compararCatalogos` con listas
- [x] 1.6 `validar`: `tema` como lista (catálogo) o texto/lista (nuevas y correcciones), marca `fecha`
- [x] 1.7 `aplicarCorrecciones`: siempre entrega lista; corrección reemplaza la lista; `fecha` quita la marca `fecha`
- [x] 1.8 `buscador.filtrarPorTema` por pertenencia; `ordenarTemas` alfabético (`localeCompare` es, base) con «Todos» fuera; `portada-logica.conteoPorTema` cuenta cada tema

## 2. Scripts y páginas

- [x] 2.1 `scripts/derivar-datos.js` lee `scripts/salida/playlists/` si existe y escribe `reporte-temas.md`
- [x] 2.2 `scripts/temas-playlists.js` (bajar con yt-dlp, `--sin-bajar`, `--comprobar`) y `npm run temas`
- [x] 2.3 `js/ficha.js` (etiquetas de todos los temas) y `js/videoteca.js` (chips ordenados)

## 3. Datos y guías

- [x] 3.1 `data/temas.js`: `playlist_url` y renombre de `ingenieria-sismos`
- [x] 3.2 `c187` en `data/charlas-nuevas.js`
- [x] 3.3 Regenerar `data/charlas.js` y revisar que cambian exactamente las 9 charlas aprobadas
- [x] 3.4 `data/LEEME.md`, `scripts/LEEME.md` y comentarios de `correcciones.js`/`serializar`

## 4. Verificación

- [x] 4.1 `npm test`, `node scripts/validar-datos.js`, `openspec validate --strict`
- [x] 4.2 Navegador a 1440×900 y 390×844: chips ordenados, filtro, ficha, conteos de la portada, c187
- [x] 4.3 Detector de `impeccable` limpio sobre las páginas servidas
