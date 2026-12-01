## MODIFIED Requirements

### Requirement: Errores de esquema
El validador SHALL tratar como error (código 1): campos obligatorios faltantes o de tipo incorrecto, `id` de charla o de tema duplicados, `tema` que no sea una lista no vacía de ids existentes sin repetidos (en `data/charlas-nuevas.js` también se acepta un id como texto), charla sin partes, `duracion` con formato inválido, `url` no nula que no sea un enlace de video de YouTube, `vistas` no entero ni nulo, `destacada` presente que no sea booleano, `anio` fuera de 2017–año actual, y en la próxima charla `fecha`/`hora` inválidas.

#### Scenario: Tema inexistente
- **WHEN** una charla tiene `tema: ["quimica"]` y no existe ese tema
- **THEN** el validador informa el `id` de la charla y el tema desconocido y termina con código 1

#### Scenario: Tema vacío o repetido
- **WHEN** una charla del catálogo tiene `tema: []` o `tema: ["geologia", "geologia"]`
- **THEN** el validador informa la charla y el campo `tema` como error

#### Scenario: Id duplicado
- **WHEN** dos charlas tienen `id: "c010"`
- **THEN** el validador informa el duplicado y termina con código 1

#### Scenario: Duración mal escrita
- **WHEN** una parte tiene `duracion: "1h10"`
- **THEN** el validador informa la charla, el número de parte y el campo `duracion`

#### Scenario: Destacada mal escrita
- **WHEN** una charla tiene `destacada: "si"`
- **THEN** el validador informa la charla y el campo `destacada` como error

#### Scenario: URL que no es de YouTube
- **WHEN** una parte tiene `url: "https://ejemplo.com/video"`
- **THEN** el validador lo informa como error

### Requirement: Validación de correcciones
El validador SHALL tratar como error en `data/correcciones.js`: una clave que no sea id de charla generada o nueva, un campo desconocido, un valor de tipo incorrecto, un `tema` que no sea un id existente ni una lista no vacía de ids existentes, `confirmados` con marcas desconocidas (las válidas son `titulo`, `disertante`, `vistas`, `partes` y `fecha`), y en `partes` un número de parte inexistente, un campo distinto de `url` o una `url` que no sea `null` ni un video de YouTube. Los avisos de pendientes SHALL calcularse sobre la vista combinada.

#### Scenario: Corrección a una charla que no existe
- **WHEN** `data/correcciones.js` tiene una entrada `c999`
- **THEN** el validador informa en `data/correcciones.js` que la charla `c999` no existe y termina con código 1

#### Scenario: Campo desconocido
- **WHEN** una corrección trae `titlo: "…"`
- **THEN** el validador informa la charla y el campo `titlo` como desconocido y termina con código 1

#### Scenario: Tema inválido en una corrección
- **WHEN** una corrección trae `tema: "quimica"` o `tema: ["geologia", "quimica"]`
- **THEN** el validador informa en `data/correcciones.js` la charla y el tema desconocido y termina con código 1

#### Scenario: Parte inexistente
- **WHEN** una corrección fija `partes: { 3: { url: … } }` en una charla de dos partes
- **THEN** el validador informa la charla y la parte 3 como inexistente

#### Scenario: Pendiente resuelto por corrección
- **WHEN** una charla generada tiene `disertante: "[Disertante]"` y una corrección completa el disertante
- **THEN** el validador ya no muestra ese pendiente ni la marca `disertante` de `revisar`
