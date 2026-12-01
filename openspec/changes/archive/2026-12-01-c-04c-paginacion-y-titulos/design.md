# Design: paginación numerada y títulos prolijos (C-04c)

## Context

La videoteca (C-04) muestra 24 fichas y un botón «Ver más charlas» que suma de a 24 (`B.paginar(lista, visibles)` en `js/buscador.js`, `estado.visibles` en `js/videoteca.js`). Con 187 charlas son 8 páginas. Los títulos visibles salen de `titulo` (vista combinada) o, si es un placeholder, del `titulo_original` de YouTube.

## Goals / Non-Goals

- **Goals**: paginación numerada, accesible y compartible; versión compacta en celular; títulos revisados por la autora, cargados como correcciones.
- **Non-Goals**: cambiar los títulos en YouTube; corregir títulos de forma automática (ni por diccionario ni por reglas); paginar la portada.

## Decisions

### D1. Lógica pura de páginas en `js/buscador.js` (TDD)
- `paginaDe(lista, pagina)` → `{ visibles, pagina, totalPaginas, desde, hasta, total }`, con la página acotada a 1…total (una página fuera de rango muestra la última; un valor inválido, la 1).
- `numerosDePagina(actual, total)` → lista estilo Mercado Libre: siempre la primera y la última, la actual y sus vecinas, y `'…'` donde hay un salto de 2 o más. Ejemplos: `1 2 3 … 8` (actual 1 o 2), `1 … 4 5 6 … 8` (actual 5), `1 … 6 7 8` (actual 8). Hasta 7 páginas, todas.
- `textoResultados` pasa a rango: «Mostrando 25–48 de 187 charlas», «Mostrando 187 charlas» si entran en una página, y singular para una.
- `leerDireccion` y `direccionCon` suman `pagina` (solo se escribe si es mayor que 1).

### D2. Marcado
- `<nav class="paginacion" aria-label="Páginas de resultados">` después de la lista, oculto si hay una sola página.
- Enlaces reales `<a href="?…&pagina=N">`: funcionan con clic medio y se pueden copiar. El JavaScript intercepta el clic, dibuja la página y usa `history.pushState`, así «Atrás» del navegador vuelve a la página anterior (con `popstate`).
- La actual es `<span aria-current="page">`. «‹ Anterior» y «Siguiente ›» se muestran deshabilitados (`aria-disabled`, sin enlace) en los extremos, para que la barra no salte.
- `…` es texto decorativo (`aria-hidden`).
- Celular (contenedor angosto): se ocultan los números y se ve «Página 3 de 8» entre «‹ Anterior» y «Siguiente ›». Se hace con CSS (`@container` o media query sobre `.aac-web`); los dos marcados existen y el oculto no recibe foco.
- Todos los objetivos ≥ 44 × 44 px; estilo con tokens (azul activo como los chips, contorno para el resto).

### D3. Foco y vista
Al cambiar de página, `scrollIntoView` instantáneo al contador de resultados (el suave se cortaba al cargar las miniaturas de la página nueva; verificado en el navegador) y foco en el contador (`tabindex="-1"`). Así un lector de pantalla oye «Mostrando 25–48 de 187 charlas». Cambiar la búsqueda o el tema vuelve a la página 1 sin mover el foco del control que se está usando.

### D4. Títulos prolijos: propuesta manual, revisión, corrección
- Para cada charla de la vista combinada, propongo a mano el título:
  - forma de oración y tildes;
  - nombres propios y siglas bien escritos (Mendoza, Darwin, IA, ADN);
  - sin «Parte N», «Debate» ni el nombre del disertante si ya está en `disertante`.
- La tabla queda en `scripts/salida/titulos-sugeridos.md` (fuera de git, porque es material de trabajo):
  - columnas `id | título actual | título sugerido`;
  - ⚠ con el motivo cuando hay dudas (por ejemplo, un nombre propio que no puedo confirmar o un título ambiguo);
  - sin fila para las charlas cuyo título ya está bien.
- La autora revisa. Lo aprobado se carga en `data/correcciones.js` como `titulo` (se suma a lo que ya haya en esa charla). Esa corrección manda sobre el catálogo y el archivo, y quita la marca `titulo` de `revisar`.
- Nada inventado: si el título de YouTube no dice de qué trata la charla, no se inventa; queda ⚠.

### D5. Unión de charlas partidas por corrección
- **Forma**: `c051: { unir: ["c051", "c052"] }` en `data/correcciones.js`. La clave es el id que queda (el más bajo del grupo) y la lista dice el orden de las partes: todas las de cada charla, en ese orden. Así se resuelven los grupos en que la parte 1 tiene el id más alto (c128 + c129 → `unir: ["c129", "c128"]` bajo la clave `c128`).
- **En `aplicarCorrecciones`**: la unión va después del archivo cruzado y antes de las demás correcciones de la charla que queda. Por eso un `titulo` o `disertante` corregido manda, y `partes: { N: … }` se numera sobre la ficha ya unida.
- **Datos faltantes**: si a la charla que queda le falta un dato (placeholder en `titulo`/`disertante`, sin `fecha`), se completa con el de la primera absorbida que lo tenga. `tema` es la unión de los temas, y `destacada` se mantiene si alguna lo era.
- **Charlas absorbidas**: salen de la vista combinada. `aplicarCorrecciones` expone la tabla `{ idViejo: idQueQueda }`, que la videoteca usa para que `?charla=c052` muestre la ficha c051.
- **Validador**: es error que un id de `unir` no exista, que la clave no sea el id más bajo del grupo o no esté en su lista, que una charla aparezca en dos uniones, o que se corrija una charla absorbida.
- **Reordenar partes dentro de una charla** (grupo 17, c115): es otra necesidad. Si la autora aprueba ese grupo, se agrega `orden_partes: [2, 1]`, que se aplica antes de unir. Queda como decisión abierta.

## Risks / Trade-offs

- `pushState` en la página de Elementor: si el anfitrión lo bloquea, la paginación sigue funcionando sin historial (try/catch, como hoy con `replaceState`).
- La tabla de títulos es larga (≈180 filas): se revisa por tandas si la autora lo prefiere.

## Open Questions

- Unión de los grupos dudosos 16 a 18 de `charlas-a-unir.md` y, si se aprueba el 17, el campo `orden_partes`.

- Ninguna para la paginación (la autora la definió el 01/12/2026). Los títulos dudosos se resuelven en la revisión de la tabla.

## UI Mockups

- Design system revision: 3
- Decision: no (project policy; modo `system-only`)
