## ADDED Requirements

### Requirement: Títulos prolijos revisados
Los títulos que se muestran en la web SHALL poder escribirse prolijos (forma de oración, tildes, nombres propios y siglas correctos, sin «Parte N» ni el nombre del disertante) solo mediante `titulo` en `data/correcciones.js`, después de que la autora apruebe cada uno en una tabla de revisión. Ningún script MUST corregir títulos de forma automática, y los títulos de YouTube MUST NOT cambiarse.

#### Scenario: Título aprobado
- **WHEN** la autora aprueba «Los dominicos y las guerras por la independencia» para una charla
- **THEN** `data/correcciones.js` tiene esa charla con ese `titulo`, y la web lo muestra así aunque en YouTube siga en mayúsculas

#### Scenario: Título dudoso
- **WHEN** un título sugerido tiene ⚠ y la autora no lo aprueba
- **THEN** no se carga ninguna corrección para esa charla

### Requirement: Unión de charlas partidas
Una corrección SHALL poder unir en una sola charla las fichas de una misma charla partida, con `unir: [ids en el orden de sus partes]` bajo el id más bajo del grupo. En la vista combinada la charla que queda MUST tener todas las partes en ese orden, completar los datos que le falten con los de las absorbidas y tener la unión de sus temas; las absorbidas MUST NOT aparecer como fichas propias.

#### Scenario: Pareja simple
- **WHEN** `data/correcciones.js` tiene `c051: { unir: ["c051", "c052"] }`
- **THEN** la vista combinada tiene `c051` con la parte de c051 y después la de c052, y no tiene `c052`

#### Scenario: La parte 1 tiene el id más alto
- **WHEN** `data/correcciones.js` tiene `c128: { unir: ["c129", "c128"] }`
- **THEN** la ficha `c128` muestra primero la parte de c129 y después la de c128

#### Scenario: Dato que falta
- **WHEN** se une c179 (sin fecha ni disertante) con c180 (19/06/2020, Osvaldo Peinado)
- **THEN** la ficha `c179` tiene fecha 19/06/2020 y disertante Osvaldo Peinado

### Requirement: Ids absorbidos siguen funcionando
Un enlace `?charla=<id absorbido>` SHALL mostrar la ficha unida, sin errores.

#### Scenario: Enlace viejo
- **WHEN** se abre `videoteca.html?charla=c052` después de unir c052 en c051
- **THEN** se muestra destacada la ficha de c051
