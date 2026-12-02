## ADDED Requirements

### Requirement: Receso configurable
`data/sitio.js` SHALL tener `receso` con `activo` (booleano), `titulo` y `texto`, para avisar en la portada que las charlas están en receso, sin tocar código.

#### Scenario: Valor inicial
- **WHEN** se crea `receso` en este change
- **THEN** tiene `activo: true`, `titulo: "Receso de verano"` y el texto «Las charlas vuelven en marzo de 2027, después de la Vendimia. Mientras tanto, mirá las charlas anteriores en la videoteca.»

#### Scenario: Desactivar el receso
- **WHEN** quien edita pone `activo: false`
- **THEN** la portada vuelve a mostrar la tarjeta de la próxima charla como siempre

## MODIFIED Requirements

### Requirement: Mesa Organizadora en la configuración
`data/sitio.js` SHALL tener `mesa_organizadora` con `mostrar` (booleano), `nombre` (del órgano) y `cargos`. `cargos` es una lista de `{ cargo, integrantes }`, en el orden en que se muestran, e `integrantes` es una lista de `{ nombre, apellido }`, sin fotos, correos ni teléfonos. Con `mostrar: false` la sección no se muestra.

#### Scenario: Valor inicial
- **WHEN** se actualiza `mesa_organizadora` en este change
- **THEN** tiene `nombre: "Mesa Organizadora"`, `mostrar: true` y los 7 integrantes en tres cargos: Coordinador general (Raúl Pía), Secretarios (Luis P. Tittarelli y Eduardo Serdoch) y Vocales (Adolfo Anunziata, Alberto Salassa, Victorio Sonzogni y Luis Blanco)

#### Scenario: Integrante con dato de más
- **WHEN** un integrante trae un campo `correo`
- **THEN** el validador lo informa como campo desconocido y termina con código 1

### Requirement: PDF de la Declaración
`data/sitio.js` SHALL tener `declaracion_pdf` con `{ url, tamano }` del PDF de la Declaración de Principios que se ofrece para descargar (la `url` puede ser una ruta local o la URL de la biblioteca de medios de WordPress), o `null` si no se ofrece ninguno.

#### Scenario: Sin PDF
- **WHEN** `declaracion_pdf` es `null`
- **THEN** la página no muestra el botón de descarga

#### Scenario: PDF en Elementor
- **WHEN** se cambia `url` por la del PDF subido a la biblioteca de medios
- **THEN** el enlace apunta a esa URL sin cambiar el código
