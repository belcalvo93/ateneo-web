# Proposal: tema como desplegable en la videoteca (C-04g)

## Why

Con el filtro por año (C-04f) como desplegable, la autora pidió que el tema funcione igual (02/12/2026). Los nueve chips de tema ocupaban casi una pantalla en el celular. Dos desplegables iguales, «Tema» y «Año», en una misma fila, son más prolijos y consistentes.

## What Changes

- **BREAKING (spec `videoteca`)**: los chips de tema se reemplazan por un desplegable «Tema», en todos los tamaños:
  - «Todos los temas» primero y los temas en orden alfabético, como hasta ahora;
  - mismo estilo que «Año»: pastilla celeste, azul con un tema elegido, 44 px;
  - `?tema=` y la combinación con año y búsqueda no cambian.
- «Tema» y «Año» van juntos en una fila de filtros, que en el celular se acomoda en dos líneas.
- El enlace a la lista de reproducción del tema elegido se mantiene.
- Esto se aparta de los mockups aprobados, donde había chips; lo pidió la autora.

## Capabilities

### New Capabilities
- (ninguna)

### Modified Capabilities
- `videoteca`: desplegable de tema en lugar de chips.

## Impact

- `videoteca.html`, `js/videoteca.js`, `js/buscador.js` (`opcionesDeChips` pasa a llamarse `opcionesDeTema`), `css/estilos.css` (sin los estilos de chips).
