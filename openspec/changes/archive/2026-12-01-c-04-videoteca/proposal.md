# Proposal

## Why

La videoteca es el corazón del sitio (US-004, US-005) y hoy `videoteca.html` dice «en construcción». Las 186 charlas ya están en los datos con título, disertante, fecha (cuando se conoce), tema y sus partes de YouTube, y la portada ya enlaza a `videoteca.html?tema=<id>`. Falta la página que permita recorrerlas, buscarlas y filtrarlas, y enlazar una charla puntual para compartirla por WhatsApp o Instagram.

## What Changes

- **Página `videoteca.html`** basada en el mockup «Videoteca» (`docs/mockups/videoteca-escritorio.png`), adaptada al design system revisión 3: encabezado azul como el de Quiénes somos, buscador, chips de tema, contador de resultados y la grilla de fichas.
- **Una ficha por charla** con la misma tarjeta de la portada (sin subrayado, se eleva al pasar el cursor): miniatura con la duración, tema, título, disertante y fecha (o año). Debajo, un botón por parte («Parte 1 · 36:10», «Parte 2 · 37:50», «Debate · 29:12»); con una sola parte, un único botón «Ver charla · duración».
- **Chips de tema** generados desde `data/temas.js` (sin fijar la cantidad: hoy 8, pronto 10) más «Todos los temas», con el estilo celeste de las tarjetas de temas, como botones con `aria-pressed`.
- **Buscador** por título o disertante, sin distinguir mayúsculas ni tildes, combinado con el tema.
- **Orden** por fecha, de la más nueva a la más vieja; sin fecha exacta, por año.
- **Direcciones para compartir**: `?tema=<id>` abre la videoteca filtrada; `?charla=<id>` abre con esa charla destacada arriba.
- **Accesibilidad**: contador «Mostrando N charlas» con `aria-live`, mensaje claro sin resultados con acción para limpiar, todo usable con teclado.
- **«Ver más»**: se muestran 24 fichas y un botón agrega las siguientes 24 (ver design D5).
- **Lógica pura con TDD** en `js/buscador.js` (normalizar, buscar, filtrar por tema, ordenar, paginar, leer la dirección y nombrar las partes), separada del dibujo (`js/videoteca.js`).
- Regla de oro: ningún placeholder `[…]` visible; todo bajo `.aac-web` y con `textContent`.

Fuera de este change: los nombres de las 2 categorías nuevas (no se inventan), capítulos de los videos (IN-09), carga de las dudosas del cruce, vista previa al compartir en redes (depende del administrador web, C-06).

## Capabilities

### New Capabilities

- `videoteca`: la página que lista, busca, filtra y enlaza las charlas del catálogo.

### Modified Capabilities

Ninguna. (La tarjeta de charla de `portada` se reutiliza sin cambiar sus requisitos.)

## Impact

- Código: `videoteca.html`, `js/buscador.js` (nuevo, lógica pura), `js/videoteca.js` (nuevo, dibujo), `js/ficha.js` (opción para los botones de partes), `css/estilos.css` (chips, botones de partes, buscador).
- Tests: `tests/buscador.test.js` (nuevo) y una integración con los datos reales.
- Datos: ninguno nuevo. Si un tema trae `playlist_url`, se ofrece el enlace a la lista de YouTube (US-006).
- Docs: `knowledge-base/05` (RN-VI/RN-BU), `CHANGES.md`, guía de uso (`data/LEEME.md`: cómo compartir una charla).
- Nivel de gobierno: MEDIO.
