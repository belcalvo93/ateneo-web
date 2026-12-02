## ADDED Requirements

### Requirement: Filtro por año
La videoteca SHALL tener un desplegable «Año» con «Todos los años» primero y los años que tienen charlas, del más nuevo al más viejo, calculados de los datos. El año de una charla es el de su fecha exacta o, si no la tiene, su año aproximado. El filtro MUST combinarse con el tema y la búsqueda, volver a la página 1 y quedar en la dirección como `?anio=`. El control SHALL tener estilo de pastilla similar a los chips, al menos 44 px de alto y etiqueta visible.

#### Scenario: Elegir un año
- **WHEN** se elige «2023» en el desplegable
- **THEN** solo se ven charlas de 2023, la dirección tiene `?anio=2023` y se está en la página 1

#### Scenario: Año, tema y búsqueda
- **WHEN** se elige «2023», el chip «Geología, minería y energía» y se busca «Rolando»
- **THEN** solo aparecen las charlas de geología de 2023 de Pablo Rolando

#### Scenario: Dirección con año
- **WHEN** se abre `videoteca.html?anio=2021`
- **THEN** el desplegable muestra «2021» y la lista solo tiene charlas de 2021

#### Scenario: Año inexistente
- **WHEN** se abre `videoteca.html?anio=1999`
- **THEN** se ve «Todos los años» sin errores

#### Scenario: Limpiar
- **WHEN** no hay resultados y se activa «Ver todas las charlas»
- **THEN** se limpian la búsqueda, el tema y el año
