## ADDED Requirements

### Requirement: Desplegable de tema
La videoteca SHALL tener un desplegable «Tema» con «Todos los temas» primero y los temas de `data/temas.js` en orden alfabético (calculado en el código), con el mismo estilo que «Año», al menos 44 px de alto y etiqueta visible. Elegir un tema filtra las fichas que lo tienen entre los suyos, vuelve a la página 1 y actualiza `?tema=` sin recargar.

#### Scenario: Diez temas
- **WHEN** `data/temas.js` tiene 10 temas
- **THEN** el desplegable tiene 11 opciones sin cambios en el HTML ni en el código

#### Scenario: Orden alfabético
- **WHEN** los temas tienen las etiquetas «IA y tecnología», «Agua y ambiente» y «Espacio y astronomía»
- **THEN** las opciones quedan «Todos los temas», «Agua y ambiente», «Espacio y astronomía», «IA y tecnología»

#### Scenario: Elegir un tema con el teclado
- **WHEN** se llega con Tab al desplegable «Tema» y se elige «Geología, minería y energía» con las flechas
- **THEN** solo se ven charlas que tienen geología entre sus temas y la dirección tiene `?tema=geologia`

## MODIFIED Requirements

### Requirement: Página de la videoteca
`videoteca.html` SHALL mostrar, bajo `.aac-web`, un encabezado con el título «Videoteca» y una bajada, el buscador, los desplegables «Tema» y «Año», el contador de resultados y una ficha por charla de la vista combinada. Sin JavaScript o si los datos no cargan, MUST mostrar un mensaje con el enlace al canal de YouTube.

#### Scenario: Página con datos
- **WHEN** se abre `videoteca.html` con los datos cargados
- **THEN** se ven el buscador, «Todos los temas» y «Todos los años» elegidos, el contador y las fichas

#### Scenario: Datos que no cargan
- **WHEN** `data/charlas.js` no carga
- **THEN** la página dice que no se pudieron cargar las charlas y ofrece el canal de YouTube

### Requirement: Dirección para compartir
La página SHALL leer `?tema=<id>` para abrir filtrada por ese tema, `?pagina=<n>` para abrir en esa página y `?charla=<id>` para mostrar esa charla destacada arriba, con el foco en su título. Un tema, una página o una charla inválidos MUST ignorarse sin errores.

#### Scenario: Llegar desde la portada
- **WHEN** se abre `videoteca.html?tema=geologia`
- **THEN** el desplegable «Tema» muestra «Geología, minería y energía» y solo se ven charlas de geología

#### Scenario: Charla compartida
- **WHEN** se abre `videoteca.html?charla=c084`
- **THEN** la ficha de «Entrelazamiento cuántico» se muestra destacada antes de la lista

#### Scenario: Dirección con un id inválido
- **WHEN** se abre `videoteca.html?tema=quimica&charla=c999`
- **THEN** se ve la videoteca completa sin errores

### Requirement: Filtro por año
La videoteca SHALL tener un desplegable «Año» con «Todos los años» primero y los años que tienen charlas, del más nuevo al más viejo, calculados de los datos. El año de una charla es el de su fecha exacta o, si no la tiene, su año aproximado. El filtro MUST combinarse con el tema y la búsqueda, volver a la página 1 y quedar en la dirección como `?anio=`. El control SHALL tener el mismo estilo que «Tema», al menos 44 px de alto y etiqueta visible.

#### Scenario: Elegir un año
- **WHEN** se elige «2023» en el desplegable
- **THEN** solo se ven charlas de 2023, la dirección tiene `?anio=2023` y se está en la página 1

#### Scenario: Año, tema y búsqueda
- **WHEN** se elige «2023», el tema «Geología, minería y energía» y se busca «Rolando»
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

## REMOVED Requirements

### Requirement: Chips de tema
**Reason**: la autora pidió que el tema sea un desplegable como el del año (02/12/2026).
**Migration**: ver «Desplegable de tema».
