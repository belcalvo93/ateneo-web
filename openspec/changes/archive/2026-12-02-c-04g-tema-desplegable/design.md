# Design: tema como desplegable (C-04g)

## Decisions

- **D1.** Un `<select>` nativo con `<label>` «Tema», igual al de «Año» (C-04f). Comparten la clase `.filtro` y su estilo (pastilla, flecha CSS, `.activo` azul), dentro de un contenedor `.filtros`.
- **D2.** Las opciones salen de `B.opcionesDeTema(temas)`, que es la misma función que ordenaba los chips, renombrada. Mantiene «Todos los temas» primero y el orden alfabético en español.
- **D3.** Cambiar el tema filtra, vuelve a la página 1, actualiza `?tema=` y la lista de reproducción. «Ver todas las charlas» y «Atrás» lo actualizan.
- **D4.** Se quitan los estilos y el marcado de chips de la videoteca. La portada no usa chips (tiene tarjetas de tema), así que no cambia.

## Risks / Trade-offs

- En escritorio ya no se ven todos los temas de un vistazo; la portada los sigue mostrando como tarjetas.

## UI Mockups

- Design system revision: 3
- Decision: no (project policy; modo `system-only`). Se aparta del mockup de la videoteca en los chips, por pedido de la autora (02/12/2026).
