## ADDED Requirements

### Requirement: Paginación numerada
La página SHALL mostrar 24 fichas por página y, si hay más de una página, una navegación «Páginas de resultados» con «‹ Anterior», los números de página (siempre la primera, la última, la actual y sus vecinas, con «…» en los saltos) y «Siguiente ›». La página actual MUST marcarse con `aria-current="page"` y todos los objetivos MUST medir al menos 44 × 44 px.

#### Scenario: Primera página de ocho
- **WHEN** hay 187 resultados y se está en la página 1
- **THEN** se ven 24 fichas y la navegación «‹ Anterior» (deshabilitado), 1 (actual), 2, 3, «…», 8, «Siguiente ›»

#### Scenario: Página del medio
- **WHEN** se está en la página 5 de 10
- **THEN** la navegación muestra 1, «…», 4, 5 (actual), 6, «…», 10

#### Scenario: Salto de una sola página
- **WHEN** se está en la página 4 de 8
- **THEN** la navegación muestra 1, 2, 3, 4 (actual), 5, «…», 8 (el 2 se muestra en lugar de «…»)

#### Scenario: Una sola página
- **WHEN** el resultado tiene 24 charlas o menos
- **THEN** no se muestra la navegación

### Requirement: Paginación compacta en celular
En un ancho angosto (celular), la navegación SHALL mostrarse como «‹ Anterior · Página N de M · Siguiente ›», sin los números, y MUST NOT desbordar el ancho de la pantalla.

#### Scenario: Celular de 375 px
- **WHEN** se ve la videoteca a 375 px de ancho en la página 3 de 8
- **THEN** se lee «‹ Anterior · Página 3 de 8 · Siguiente ›» y la página no tiene desplazamiento horizontal

### Requirement: Cambio de página
Cambiar de página SHALL mostrar las fichas de esa página, actualizar `?pagina=` en la dirección (se puede compartir y «Atrás» vuelve a la anterior) y llevar la vista y el foco al principio de los resultados. Cambiar la búsqueda o el tema MUST volver a la página 1.

#### Scenario: Ir a la página 2
- **WHEN** se activa «2» o «Siguiente ›» desde la página 1
- **THEN** se ven las charlas 25 a 48, la dirección tiene `?pagina=2` y el foco queda en el encabezado de resultados

#### Scenario: Dirección con página
- **WHEN** se abre `videoteca.html?tema=geologia&pagina=2`
- **THEN** se ve la página 2 de geología

#### Scenario: Página fuera de rango
- **WHEN** se abre `videoteca.html?pagina=99` o `?pagina=abc`
- **THEN** se ve la última página o la primera, respectivamente, sin errores

## MODIFIED Requirements

### Requirement: Contador y estado sin resultados
La página SHALL informar qué charlas muestra («Mostrando 25–48 de 187 charlas»; «Mostrando 187 charlas» si entran en una página; singular para una) en una región `aria-live="polite"` que cambia después de que la persona deja de escribir. Sin resultados MUST mostrar un mensaje que diga qué se buscó y un botón para limpiar la búsqueda y el tema.

#### Scenario: Sin resultados
- **WHEN** se busca «xyz» en «Todos los temas»
- **THEN** se lee «No encontramos charlas para «xyz»» y el botón «Ver todas las charlas» limpia la búsqueda

#### Scenario: Rango de la página
- **WHEN** hay 187 resultados y se está en la página 2
- **THEN** el contador dice «Mostrando 25–48 de 187 charlas»

### Requirement: Dirección para compartir
La página SHALL leer `?tema=<id>` para abrir filtrada por ese tema, `?pagina=<n>` para abrir en esa página y `?charla=<id>` para mostrar esa charla destacada arriba, con el foco en su título. Un tema, una página o una charla inválidos MUST ignorarse sin errores.

#### Scenario: Llegar desde la portada
- **WHEN** se abre `videoteca.html?tema=geologia`
- **THEN** el chip de geología está activo y solo se ven charlas de geología

#### Scenario: Charla compartida
- **WHEN** se abre `videoteca.html?charla=c084`
- **THEN** la ficha de «Entrelazamiento cuántico» se muestra destacada antes de la lista

#### Scenario: Dirección con un id inválido
- **WHEN** se abre `videoteca.html?tema=quimica&charla=c999`
- **THEN** se ve la videoteca completa sin errores

## REMOVED Requirements

### Requirement: Ver más charlas
**Reason**: la reemplaza la paginación numerada (pedido de la autora, 01/12/2026).
**Migration**: «Paginación numerada», «Paginación compacta en celular» y «Cambio de página».
