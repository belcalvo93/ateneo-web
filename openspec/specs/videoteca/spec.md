# videoteca Specification

## Purpose
Página de la videoteca: buscar las charlas grabadas por título o disertante (sin distinguir mayúsculas ni tildes), filtrarlas por tema y por año con desplegables, paginarlas y compartir un enlace a un tema o a una charla, sin frameworks y bajo el prefijo `.aac-web`.

## Requirements

### Requirement: Página de la videoteca
`videoteca.html` SHALL mostrar, bajo `.aac-web`, un encabezado con el título «Videoteca» y una bajada, el buscador, los desplegables «Tema» y «Año», el contador de resultados y una ficha por charla de la vista combinada. Sin JavaScript o si los datos no cargan, MUST mostrar un mensaje con el enlace al canal de YouTube.

#### Scenario: Página con datos
- **WHEN** se abre `videoteca.html` con los datos cargados
- **THEN** se ven el buscador, «Todos los temas» y «Todos los años» elegidos, el contador y las fichas

#### Scenario: Datos que no cargan
- **WHEN** `data/charlas.js` no carga
- **THEN** la página dice que no se pudieron cargar las charlas y ofrece el canal de YouTube

### Requirement: Ficha de charla en la videoteca
Cada ficha SHALL usar la tarjeta de charla del sitio (sin subrayado, se eleva al pasar el cursor) con miniatura y duración total, el o los temas (etiquetas separadas por « · »), título, disertante y fecha (o año si no hay fecha exacta), y debajo un botón por parte con su nombre y duración. Con una sola parte, un único botón «Ver charla». Los botones MUST indicar a los lectores de pantalla de qué charla son y que abren YouTube en una pestaña nueva.

#### Scenario: Charla en dos partes y debate
- **WHEN** una charla tiene tres partes y la última es el debate
- **THEN** la ficha muestra «Parte 1 · duración», «Parte 2 · duración» y «Debate · duración»

#### Scenario: Charla de una parte
- **WHEN** una charla tiene una sola parte
- **THEN** la ficha muestra un único botón «Ver charla · duración»

#### Scenario: Parte sin enlace
- **WHEN** una parte tiene `url: null`
- **THEN** esa parte no tiene botón y la ficha no muestra enlaces rotos

#### Scenario: Sin placeholders
- **WHEN** una charla tiene `disertante: "[Disertante]"`
- **THEN** la ficha no muestra la línea del disertante ni ningún texto entre corchetes

#### Scenario: Charla con dos temas
- **WHEN** una charla tiene `tema: ["geologia", "agua-ambiente"]`
- **THEN** la ficha muestra «Geología, minería y energía · Agua y ambiente»

### Requirement: Búsqueda por título o disertante
El buscador SHALL filtrar por título o disertante sin distinguir mayúsculas ni tildes, combinado con el tema elegido. Un buscador vacío MUST mostrar todas las charlas del tema.

#### Scenario: Sin tildes ni mayúsculas
- **WHEN** se escribe «seltzer» o «NEUROBIOLOGIA»
- **THEN** aparecen las charlas de Alicia Seltzer o «Neurobiología del dolor»

#### Scenario: Búsqueda y tema
- **WHEN** se elige «Geología» y se busca «litio»
- **THEN** solo aparecen charlas de geología cuyo título o disertante contiene «litio»

### Requirement: Orden de las charlas
Las fichas SHALL ordenarse por fecha de la más nueva a la más vieja; las que no tienen fecha exacta, por año, y dentro del mismo año después de las que tienen fecha.

#### Scenario: Fecha y año
- **WHEN** hay charlas del 09/10/2026, del 25/09/2026 y una de 2026 sin fecha
- **THEN** aparecen en ese orden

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
- **THEN** el desplegable «Tema» muestra «Geología, minería y energía» y solo se ven charlas de geología

#### Scenario: Charla compartida
- **WHEN** se abre `videoteca.html?charla=c084`
- **THEN** la ficha de «Entrelazamiento cuántico» se muestra destacada antes de la lista

#### Scenario: Dirección con un id inválido
- **WHEN** se abre `videoteca.html?tema=quimica&charla=c999`
- **THEN** se ve la videoteca completa sin errores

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
