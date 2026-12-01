# Proposal: «Saltar al contenido» solo con el teclado (C-04d)

## Why

Al usar «↑ Subir», el foco queda en «Saltar al contenido», y ese enlace se muestra con cualquier foco (`:focus`). Por eso queda visible arriba de la página aunque nadie esté usando el teclado. La autora no quiere que aparezca siempre (01/12/2026).

## What Changes

- «Subir» lleva el foco al principio de la sección del Ateneo (`#inicio`, con `tabindex="-1"` y sin contorno), no a «Saltar al contenido». El siguiente Tab llega a «Saltar al contenido», como al abrir la página.
- «Saltar al contenido» se muestra solo con foco de teclado (`:focus-visible`).

## Capabilities

### New Capabilities
- (ninguna)

### Modified Capabilities
- `navegacion-compartida`: a dónde va el foco al usar «Subir».

## Impact

- `js/marco.js`, `css/estilos.css`. Sin dependencias nuevas.
