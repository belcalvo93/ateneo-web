# Proposal: filtro por año en la videoteca (C-04f)

## Why

Con 168 charlas desde 2020, la autora quiere poder ver las charlas de un año (por ejemplo, las del ciclo 2023), además de filtrarlas por tema y buscarlas.

## What Changes

- **Desplegable «Año»** en la videoteca, debajo de los chips de tema:
  - opciones «Todos los años» (por defecto) y los años con charlas, del más nuevo al más viejo, calculados de los datos (sin fijarlos en el código);
  - estilo similar a los chips: celeste, pastilla, 44 px.
- El año se combina con el tema y la búsqueda, queda en la dirección (`?anio=2023`), vuelve a la página 1 y se limpia con «Ver todas las charlas».
- El año de una charla es el de su fecha exacta; si no la tiene, el año aproximado.
- Aparte, se genera un resumen de títulos, disertantes y fechas para Agustina (`docs/resumen-charlas.md`).

## Capabilities

### New Capabilities
- (ninguna)

### Modified Capabilities
- `videoteca`: filtro por año combinado con tema y búsqueda; `?anio=` en la dirección.

## Impact

- `js/buscador.js` (TDD), `js/videoteca.js`, `videoteca.html`, `css/estilos.css`.
