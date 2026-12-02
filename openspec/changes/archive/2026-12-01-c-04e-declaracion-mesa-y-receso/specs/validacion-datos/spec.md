## ADDED Requirements

### Requirement: Validación del receso, la Declaración y la Mesa por cargo
El validador SHALL tratar como error: `receso` que no sea `{ activo, titulo, texto }` con `activo` booleano y textos no vacíos; `declaracion_pdf` que no sea `null`, un texto, ni `{ url, tamano }` con `url` no vacía; y en `mesa_organizadora`, `cargos` que no sea una lista de `{ cargo, integrantes }` con integrantes `{ nombre, apellido }`. Un `receso` activo con un placeholder en el texto SHALL ser un aviso.

#### Scenario: Receso mal escrito
- **WHEN** `receso.activo` es `"si"`
- **THEN** el validador informa `receso` y el campo `activo` como error y termina con código 1

#### Scenario: Cargo sin integrantes
- **WHEN** un cargo de la Mesa no tiene `integrantes`
- **THEN** el validador informa ese cargo como error
