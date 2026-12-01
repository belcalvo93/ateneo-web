# Design: temas desde las playlists (C-04b)

## Context

Las 8 listas de reproducción del canal (foto del 01/12/2026, 302 videos únicos, ninguno en dos listas) coinciden con los 8 temas de `data/temas.js`. La única diferencia de nombre es «Sismos, Infraestructura y Urbanismo» = `ingenieria-sismos`. Con las listas, 172 charlas conservan su tema y 9 cambian (c051, c052, c067, c078, c086, c096, c097, c098, c113; tabla aprobada por la autora el 01/12/2026). 5 charlas no están en ninguna lista (c073, c074, c094, c105, c150) y 2 videos de las listas no están en el catálogo.

## Goals / Non-Goals

- **Goals**: temas desde las listas, reproducible con un comando; `tema` como lista; nada dudoso asignado a ciegas; prioridad catálogo < archivo < correcciones.
- **Non-Goals**: paginación y títulos prolijos (C-04c); renombrar ids; tocar el borrador o YouTube.

## Decisions

### D1. El vínculo tema ↔ lista es el id de la lista en `playlist_url`
El nombre de una lista puede cambiar; su id no. El cruce compara el id de cada lista bajada con el `list=` de `playlist_url`. Una lista sin tema (por ejemplo, una novena lista nueva) **no** crea un tema: va al reporte para que alguien la agregue a `temas.js` con su nombre.

### D2. `tema` es una lista de ids
En `data/charlas.js` siempre es una lista no vacía, sin repetidos, en el orden de `temas.js`. En `correcciones.js` y `charlas-nuevas.js` se acepta también un texto (un tema), y `aplicarCorrecciones` entrega siempre una lista. Una corrección con `tema` reemplaza la lista completa. El filtro de la videoteca incluye una charla si el tema elegido está en su lista. La portada la cuenta en cada uno de sus temas. La ficha muestra las etiquetas de todos sus temas, separadas por « · ».

### D3. Qué tema recibe cada charla al regenerar
1. Si existe la foto de las listas (`scripts/salida/playlists/*.json`), el tema de una charla es la unión de los temas de las listas donde están sus partes con enlace.
2. Si ninguna parte está en una lista, o no hay foto, se conserva el tema del `data/charlas.js` vigente (texto → lista).
3. Si tampoco hay catálogo previo, sale del borrador.

Las charlas cuyas partes están en listas distintas reciben la unión y se informan. Sin la foto, regenerar no pierde la asignación anterior: `scripts/salida/` no se versiona.

### D4. El borrador no se toca
`derivar` busca el tema del borrador primero por `nombre` en `temas.js` y, si no, en una tabla fija con los 8 nombres originales del borrador. Así se puede renombrar un tema en `temas.js` sin romper la derivación.

### D5. Comando `npm run temas`
`scripts/temas-playlists.js`:
1. Baja con `python -m yt_dlp --flat-playlist -J` la lista de listas del canal y cada lista, capturando la salida en UTF-8 desde Node (sin redirección de PowerShell). Reemplaza `scripts/salida/playlists/`.
2. Corre la regeneración (`scripts/derivar-datos.js`).

Con `--sin-bajar` usa la foto guardada y con `--comprobar` no escribe nada. La regeneración escribe `scripts/salida/reporte-temas.md` con estas secciones:
- cambios de tema;
- charlas sin lista;
- videos de las listas fuera del catálogo;
- listas sin tema;
- temas sin lista;
- partes en listas distintas;
- charlas nuevas o correcciones cuyo tema difiere de las listas (solo aviso: esos archivos no los escribe ningún script).

La lógica pura vive en `scripts/lib/playlists.js` y se prueba con `node:test` sin red.

### D6. Datos de este change
- `temas.js`: `playlist_url` de las 8 listas. `ingenieria-sismos` pasa a nombre «Sismos, infraestructura y urbanismo» y etiqueta «Sismos y urbanismo».
- `c187` en `charlas-nuevas.js` (Savone):
  - datos del video: título «Redes neuronales artificiales» (corrige la errata «ARGTIFICIALES»), disertante «Víctor Savone», `tema: "ia-tecnologia"` (según su lista), duración 58:02, 37 vistas, `titulo_original` tal cual;
  - fecha: `anio: 2026` (subido el 13/11/2026), con `revisar: ["fecha"]` hasta que Eduardo confirme la fecha real.
- `Vi2VE0YvU_0` (Drovandi «Parte 2»: no listado, 57:45 contra 57:46 de la parte 1, descripción «Preguntas e intercambio») no se suma: queda en el reporte como posible nueva subida.

## Risks / Trade-offs

- Cambiar el formato de `tema` toca todos los consumidores. Mitigación: un único helper `temasDe(charla)` en el navegador y los tests de integración sobre los datos reales.
- `revisar` admitía solo `titulo`, `disertante`, `vistas` y `partes`, así que hay que agregar `fecha` a las marcas válidas para c187.

## Open Questions

Resueltas por la autora el 01/12/2026: mantener el id `ingenieria-sismos`; aprobados los 9 cambios; las 5 charlas sin lista conservan su tema; Drovandi al reporte; Savone como `c187` con la fecha a revisar.

## UI Mockups

- Design system revision: 3
- Decision: no (project policy; modo `system-only`)
