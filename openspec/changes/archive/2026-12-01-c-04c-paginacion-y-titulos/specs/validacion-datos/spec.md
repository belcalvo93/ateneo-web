## ADDED Requirements

### Requirement: Validación de uniones
El validador SHALL tratar como error en `data/correcciones.js`: un `unir` que no sea una lista de ids existentes, sin repetidos, que incluya la clave; una clave que no sea el id más bajo de su lista; una charla que aparezca en dos uniones; y una corrección a una charla absorbida por otra.

#### Scenario: Clave que no es la más baja
- **WHEN** `data/correcciones.js` tiene `c052: { unir: ["c051", "c052"] }`
- **THEN** el validador informa en `c052` el campo `unir` como error y termina con código 1

#### Scenario: Corrección a una absorbida
- **WHEN** se une c052 en c051 y además hay `c052: { titulo: "…" }`
- **THEN** el validador informa que `c052` fue unida a `c051` y que la corrección va en `c051`
