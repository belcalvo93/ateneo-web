## MODIFIED Requirements

### Requirement: Archivo de correcciones por id de charla
`data/correcciones.js` SHALL definir `window.AAC_CORRECCIONES`: un objeto cuyas claves son ids de charla (`c001`…) y cuyos valores admiten `titulo`, `disertante`, `tema` (un id de tema entre comillas o una lista de ids), `anio`, `fecha` (`dd/mm/aaaa`), `destacada`, `confirmados` (marcas de `revisar` ya confirmadas) y `partes` (`{ número de parte en el orden final: { url } }`, con `url` de YouTube o `null`). Las correcciones MUST NOT indexarse por título ni por id de video, y ningún script SHALL escribir este archivo. En la vista combinada, `tema` SHALL ser siempre una lista y una corrección de `tema` reemplaza la lista completa.

#### Scenario: Estado inicial
- **WHEN** se crea el archivo en este change
- **THEN** `window.AAC_CORRECCIONES` es un objeto vacío y el archivo explica con comentarios y un ejemplo comentado cómo escribir una corrección

#### Scenario: Enlace resuelto a mano
- **WHEN** quien edita escribe `c124: { partes: { 2: { url: "https://www.youtube.com/watch?v=<id>" } } }`
- **THEN** en la vista combinada la parte 2 de `c124` tiene ese enlace, sin importar el título del video ni el enlace generado

#### Scenario: Fecha confirmada a mano
- **WHEN** quien edita escribe `c084: { fecha: "11/11/2022" }`
- **THEN** en la vista combinada `c084` tiene esa fecha y `anio: 2022`, y si tenía la marca `fecha` en `revisar`, se quita

#### Scenario: Tema escrito como texto
- **WHEN** quien edita escribe `c010: { tema: "geologia" }`
- **THEN** en la vista combinada `c010` tiene `tema: ["geologia"]`
