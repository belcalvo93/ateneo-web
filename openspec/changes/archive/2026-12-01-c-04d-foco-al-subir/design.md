# Design: «Saltar al contenido» solo con el teclado (C-04d)

## Context

`js/marco.js` enfoca `.saltar` al usar «Subir», y `css/estilos.css` muestra `.saltar` con `:focus`.

## Goals / Non-Goals

- **Goals**: que «Saltar al contenido» no aparezca si nadie usa el teclado; que quien usa el teclado siga teniendo el foco arriba al subir.
- **Non-Goals**: cambiar el botón «Subir».

## Decisions

- **D1.** El foco va a `.aac-web` (`#inicio`), con `tabindex="-1"` puesto por el script y `outline: none` solo para ese contenedor: es un punto de llegada, no un control. El siguiente Tab llega a «Saltar al contenido».
- **D2.** `.saltar:focus-visible` (en lugar de `:focus`) lo muestra. Con el teclado se sigue viendo; con un clic o un foco puesto por script después de usar el mouse, no.

## Risks / Trade-offs

- Un lector de pantalla anuncia la región al recibir el foco. Es aceptable: es el principio de la sección.

## UI Mockups

- Design system revision: 3
- Decision: no (project policy; modo `system-only`)
