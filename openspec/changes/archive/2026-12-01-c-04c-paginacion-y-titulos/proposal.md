# Proposal: paginación numerada, títulos prolijos y charlas unidas (C-04c)

## Why

Con 187 charlas, el botón «Ver más charlas (quedan 162)» alarga la página sin fin y no permite volver a un punto ni compartirlo. La autora pidió una paginación numerada, como la de Mercado Libre. Además, muchos títulos se ven como los escribió YouTube: en mayúsculas, sin tildes, con «PARTE 1» o con el nombre del disertante repetido. La autora quiere que en la web se vean prolijos, sin tocar YouTube.

## What Changes

- **Paginación** (reemplaza «Ver más charlas», **BREAKING** para la spec `videoteca`):
  - 24 charlas por página, con «‹ Anterior», números de página con «…» y «Siguiente ›».
  - En celular, versión compacta: «‹ Anterior · Página 3 de 8 · Siguiente ›».
  - La página queda en la dirección (`?pagina=3`, se puede compartir), y al cambiar de página el foco y la vista van al principio de los resultados.
  - Objetivos de al menos 44 px. Cambiar la búsqueda o el tema vuelve a la página 1.
- **Títulos prolijos**:
  - Se arma una tabla de revisión en `scripts/salida/titulos-sugeridos.md` (`id | título actual | título sugerido`, con ⚠ en los dudosos), con cada título propuesto a mano: forma de oración, tildes, nombres propios y siglas bien escritos, sin «(parte N)» ni el nombre del disertante. El disertante se carga aparte (`disertante`) y se muestra debajo del título; la tabla tiene una columna para eso.
  - **No se aplica nada hasta que la autora la revise.** Lo aprobado va a `data/correcciones.js` como `titulo`; YouTube no se toca.

- **Charlas partidas**:
  - Una misma charla que hoy aparece en dos o tres fichas (por ejemplo c051 y c052) se une con una corrección `unir`.
  - Se conserva el id más bajo, las partes quedan como botones de la misma ficha y los ids absorbidos siguen funcionando con `?charla=`.
  - La propuesta está en `scripts/salida/charlas-a-unir.md` (15 seguras, 3 dudosas). **No se une nada hasta que la autora la apruebe.**
- **Datos que salieron al revisar**: c055 pasa a «Cuatro problemas de la historia económica de Mendoza» (Paola Figueroa, 03/11/2023), c144 a Elena Abraham, c123 a Georg Cantor, y los disertantes que hoy están dentro del título se cargan aparte. Todo por correcciones, después de la revisión.

## Capabilities

### New Capabilities
- (ninguna)

### Modified Capabilities
- `videoteca`: paginación numerada en lugar de «Ver más charlas»; contador por rango; `?pagina=` en la dirección.
- `correcciones-manuales`: títulos prolijos (solo por corrección revisada) y unión de charlas partidas (`unir`).
- `validacion-datos`: valida las uniones.

## Impact

- Código: `js/buscador.js` (lógica pura de páginas, TDD), `js/aplicar-correcciones.js` (unión, TDD), `scripts/lib/validar.js`, `js/videoteca.js`, `videoteca.html`, `css/estilos.css` (bajo `.aac-web`, con tokens).
- Datos: `data/correcciones.js` (solo títulos aprobados, después de la revisión).
- Sin dependencias nuevas.
