# Proposal: Declaración de Principios 2026, Mesa Organizadora por cargo, logo definitivo y receso de verano (C-04e)

## Why

Eduardo Serdoch mandó información nueva el 01/12/2026:
- la Declaración de Principios reescrita (`docs/fuentes/declaracion-de-principios-2026.pdf`), que reemplaza la de 2020 y la v2.4 que hoy muestra «Quiénes somos»;
- la Mesa Organizadora actualizada, con sus cargos (son 7: se suma Victorio Sonzogni);
- la confirmación de que el logo «AAC» es el definitivo;
- el receso de verano: el viernes 04/12/2026 es la última charla del año y vuelven en la segunda semana de marzo de 2027, después de la Vendimia (sin fecha exacta todavía).

## What Changes

- **Quiénes somos**:
  - Se reemplazan «Nuestros valores» y el desplegable con la v2.4 por un resumen fiel de la Declaración 2026: Misión y Visión textuales, los 4 Objetivos en lista, «Cómo trabajamos» (charlas públicas y de libre acceso, con bases científicas sólidas, presenciales o virtuales, más la regla: sin ideologías políticas, religiosas ni étnicas, ni temas asociados a violencia o discriminación, y sin publicidad comercial) y «Quién puede participar» (cita textual).
  - La historia de agosto de 2015 ya coincide y se conserva.
  - Enlace para descargar el PDF con formato y tamaño en el texto («PDF, 160 KB»).
- **`data/sitio.js`**:
  - `declaracion_pdf` pasa a `{ url, tamano }`; la URL es configurable, porque en Elementor el PDF va a estar en la biblioteca de medios de WordPress.
  - `mesa_organizadora` pasa a grupos por cargo (Coordinador general, Secretarios, Vocales).
  - Nuevo `receso` (`activo`, `titulo`, `texto`).
- **Portada**: con `receso.activo`, cuando la última charla ya terminó o no hay una próxima con fecha, la tarjeta muestra el aviso de receso y un enlace a la videoteca, en lugar del contador y del botón de Zoom. Lógica pura con TDD; sin placeholders visibles.
- **Logo**: se cierra como definitivo en la knowledge base, en CHANGES.md y en el design system.
- La Declaración de 2020 queda en `docs/fuentes/` como fuente histórica.

## Capabilities

### New Capabilities
- (ninguna)

### Modified Capabilities
- `quienes-somos`: Declaración 2026 resumida (reemplaza valores y desplegable v2.4), PDF descargable, Mesa por cargo.
- `configuracion-sitio`: `declaracion_pdf` con tamaño, Mesa por cargos, `receso`.
- `portada`: aviso de receso en la tarjeta de la próxima charla.
- `validacion-datos`: validación de los campos nuevos.

## Impact

- `quienes-somos.html`, `js/quienes-somos.js`, `js/portada.js`, `js/portada-logica.js`, `scripts/lib/validar.js`, `css/estilos.css`, `data/sitio.js`, `archivos/declaracion-de-principios-2026.pdf` (nuevo), guías y knowledge base.
