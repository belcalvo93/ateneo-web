# Proposal: temas de la videoteca desde las playlists de YouTube (C-04b)

## Why

Agustina terminó de clasificar los videos del canal en 8 listas de reproducción. Desde el 01/12/2026 esas listas son la fuente oficial de los temas: hoy el tema de cada charla sale del borrador de noviembre y no coincide con las listas en 9 charlas. Hace falta un cruce reproducible para que, cuando Agustina sume videos a sus listas, alcance con volver a correr un comando.

## What Changes

- `data/temas.js`: cada tema queda vinculado a su lista con `playlist_url`. El id `ingenieria-sismos` se mantiene y su nombre visible pasa a «Sismos, infraestructura y urbanismo» (etiqueta corta «Sismos y urbanismo»).
- **BREAKING (formato de datos)**: `tema` de cada charla pasa a ser una **lista** de ids (`["geologia"]`, o más de uno si el video está en varias listas). En `data/correcciones.js` y `data/charlas-nuevas.js` se sigue aceptando un texto (un solo tema) por comodidad de quien edita; la vista combinada siempre entrega una lista.
- El generador (`scripts/derivar-datos.js`) asigna los temas según las listas de reproducción si encuentra la foto de las listas (`scripts/salida/playlists/`), con prioridad catálogo < archivo < correcciones. Una charla sin lista conserva el tema que ya tenía; sin la foto, se conservan los temas del `data/charlas.js` vigente.
- Script nuevo `npm run temas` (`scripts/temas-playlists.js`): baja con `yt-dlp` las listas del canal (opcional con `--sin-bajar`), regenera `data/charlas.js` y escribe `scripts/salida/reporte-temas.md` con lo dudoso: charlas sin lista, videos de las listas que no están en el catálogo, listas sin tema, charlas cuyas partes están en listas distintas y diferencias con las charlas nuevas o las correcciones.
- La videoteca filtra por pertenencia al tema, la ficha muestra todos los temas de la charla y la portada cuenta una charla en cada uno de sus temas.
- Datos: charla nueva `c187` (Víctor Savone, redes neuronales) en `data/charlas-nuevas.js` con los metadatos públicos del video. La «Parte 2» de Drovandi (`Vi2VE0YvU_0`) **no** se suma: va al reporte (ver design).
- El borrador `data/charlas-borrador.json` no se toca: el generador traduce sus nombres de tema originales con una tabla fija.

## Capabilities

### New Capabilities
- `temas-playlists`: cruce de las listas de reproducción del canal con los temas y las charlas (foto con `yt-dlp`, asignación, reporte y comando reutilizable).

### Modified Capabilities
- `catalogo-charlas`: `tema` como lista; temas con `playlist_url`; la derivación traduce los nombres del borrador y los conteos por tema siguen a las listas.
- `enlaces-youtube`: el tema deja de salir siempre del borrador (sale de las listas, con conservación).
- `correcciones-manuales`: `tema` admite texto o lista; la vista combinada entrega lista.
- `validacion-datos`: valida `tema` como lista no vacía de ids existentes, sin repetidos.
- `videoteca`: ficha con todos los temas; el filtro incluye las charlas que tienen ese tema entre los suyos.
- `portada`: el conteo por tema cuenta cada charla en cada uno de sus temas.

## Impact

- Código: `scripts/lib/derivar.js`, `scripts/lib/regenerar.js`, `scripts/lib/validar.js`, `scripts/lib/serializar.js` (si hace falta), nuevo `scripts/lib/playlists.js`, nuevo `scripts/temas-playlists.js`, `scripts/derivar-datos.js`, `js/aplicar-correcciones.js`, `js/buscador.js`, `js/ficha.js`, `js/portada-logica.js`, `js/videoteca.js`, `package.json` (script `temas`).
- Datos: `data/temas.js`, `data/charlas.js` (regenerado), `data/charlas-nuevas.js`, comentarios de `data/correcciones.js`; guías `data/LEEME.md` y `scripts/LEEME.md`.
- Sin dependencias nuevas: `yt-dlp` sigue siendo CLI de desarrollo invocada como `python -m yt_dlp`.
