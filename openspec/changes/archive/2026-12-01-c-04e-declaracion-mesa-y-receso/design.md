# Design: Declaración 2026, Mesa por cargo, logo y receso (C-04e)

## Context

«Quiénes somos» muestra cuatro valores y la Declaración v2.4 completa en un `<details>`. La Mesa se lista por apellido, sin cargos, y `declaracion_pdf` es una ruta o null. La tarjeta de la próxima charla tiene estados `sin-fecha`, `faltan`, `hoy`, `pronto`, `en-vivo` y `terminada` (`L.estadoProxima`).

## Goals / Non-Goals

- **Goals**: texto oficial 2026 sin inventar; PDF descargable y configurable; Mesa por cargo; receso configurable sin tocar código.
- **Non-Goals**: la fecha de vuelta (todavía no existe); cargar la charla del 04/12 (la página no está publicada).

## Decisions

### D1. Contenido de «Quiénes somos» (solo texto de la Declaración 2026)
- Historia: el hito de 2015 ya coincide con la Declaración (agosto de 2015, amigos ingenieros y médicos, miércoles, libros, Relatividad, Cuántica y Astronomía). Se conserva.
- «Misión y visión»: dos bloques textuales. «Objetivos»: los 4 (a–d) textuales, en lista.
- «Cómo trabajamos» reemplaza «Cómo funcionamos». Se resumen las actividades a y b y el ámbito físico: charlas y exposiciones públicas y de libre acceso, a cargo de miembros e invitados, con bases científicas sólidas o avances probados de desarrollos tecnológicos, presenciales o virtuales. La «Particularidad de importancia» va casi textual, como regla destacada. Se conserva el párrafo práctico ya aprobado (viernes 18 hs, entrada libre) y los botones.
- «Quién puede participar»: la cita textual va en «Sumate al Ateneo», en lugar de la paráfrasis actual.
- Se quitan «Nuestros valores» (su contenido venía de la v2.4) y el desplegable v2.4. En «Proponer una charla», «Qué temas se aceptan» sigue la regla 2026 y el PDF reemplaza al desplegable.

### D2. PDF configurable
- `declaracion_pdf: { url, tamano }` (o null). El texto del enlace es «Descargar la Declaración de Principios (PDF, 160 KB)», y el formato sale de la extensión (`.pdf` → PDF).
- Se acepta también un texto suelto (la URL), por compatibilidad: así el enlace no muestra el tamaño.
- Archivo local: `archivos/declaracion-de-principios-2026.pdf` (copia del de `docs/fuentes/`). En Elementor se cambia `url` por la de la biblioteca de medios.
- Lógica pura `L.enlaceDeclaracion(pdf)` → `{ url, texto }` o null.

### D3. Mesa por cargo
- `mesa_organizadora: { mostrar, nombre, cargos: [{ cargo: "Coordinador general", integrantes: [{ nombre, apellido }] }, …] }`.
- El orden de los cargos es el de los datos; dentro de cada cargo, por apellido.
- `L.mesaPorCargo(m)` → `[{ cargo, nombres }]`, sin cargos vacíos.
- Se dibuja con un `h3` por cargo y la lista de nombres.

### D4. Receso
- `sitio.receso: { activo, titulo, texto }`.
- `L.recesoVisible(sitio)` → `{ titulo, texto }` solo con `activo: true` y textos reales (no placeholders); si no, null.
- `L.enReceso(estado, sitio)` es true si hay receso visible y el estado es `sin-fecha` o `terminada`. Con una próxima charla con fecha futura, gana la charla.
- La tarjeta en receso muestra:
  - la etiqueta «Receso», el título y el texto;
  - el botón «Ver la videoteca» (principal) y el aviso por WhatsApp.
- No muestra el contador, «Cuándo», Zoom ni Calendar.
- Valor inicial: `activo: true`, título «Receso de verano», texto de la autora.

### D5. Logo
DD-18 pasa a «confirmado por la Mesa Organizadora (01/12/2026)». Se quita de las preguntas abiertas, de los pendientes de CHANGES.md y de la lista de insumos de C-06.

## Risks / Trade-offs

- Quitar «Nuestros valores» cambia una sección aprobada; su contenido queda cubierto por la Declaración 2026 («Cómo trabajamos» y la regla).

## UI Mockups

- Design system revision: 3
- Decision: no (project policy; modo `system-only`)
