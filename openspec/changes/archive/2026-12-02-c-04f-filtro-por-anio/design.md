# Design: filtro por año (C-04f)

## Context

La videoteca filtra por tema (chips) y por texto, y pagina de a 24 (`js/buscador.js`, `js/videoteca.js`). Cada charla tiene `fecha` («dd/mm/aaaa»), salvo 17 que solo tienen `anio` aproximado.

## Decisions

### D1. Lógica pura en `js/buscador.js` (TDD)
- `anioDe(charla)` → el año de `fecha` o, si no hay, `anio`; null si no hay ninguno.
- `aniosDisponibles(charlas)` → los años sin repetir, del más nuevo al más viejo.
- `filtrar(charlas, { tema, busqueda, anio })` → suma el filtro por año (null = todos).
- `leerDireccion(search, idsTema, idsCharla, alias, anios)` lee `?anio=` solo si es uno de los años disponibles; `direccionCon` lo escribe después de `tema`.

### D2. Control
Un `<select>` nativo, por accesibilidad y por el teclado del celular, con su `<label>` «Año»:
- opción «Todos los años» primero, después los años;
- estilo de pastilla celeste como los chips, con `appearance: none` y una flecha hecha con CSS;
- activo (con un año elegido), azul con texto blanco, como el chip activo;
- mínimo 44 px de alto y foco visible.

Cambiarlo filtra sin recargar, vuelve a la página 1 y actualiza la dirección (`replaceState`, como los chips). El mensaje de «sin resultados» nombra el año, y «Ver todas las charlas» también limpia el año.

### D3. Charlas sin fecha exacta
Usan el año aproximado del catálogo. Al completar sus fechas (quedan 17), se ubican solas en su año.

## Risks / Trade-offs
- Un `<select>` nativo muestra la lista con el estilo del sistema operativo; se acepta por accesibilidad.

## UI Mockups

- Design system revision: 3
- Decision: no (project policy; modo `system-only`)
