# videoteca Specification

## Purpose
Página de la videoteca: buscar las charlas grabadas por título o disertante (sin distinguir mayúsculas ni tildes), filtrarlas por tema con chips, paginarlas y compartir un enlace a un tema o a una charla, sin frameworks y bajo el prefijo `.aac-web`.

## Requirements

### Requirement: Página de la videoteca
`videoteca.html` SHALL mostrar, bajo `.aac-web`, un encabezado con el título «Videoteca» y una bajada, el buscador, los chips de tema, el contador de resultados y una ficha por charla de la vista combinada (catálogo, charlas nuevas, archivo cruzado y correcciones). Sin JavaScript o si los datos no cargan, MUST mostrar un mensaje con el enlace al canal de YouTube.

#### Scenario: Página con datos
- **WHEN** se abre `videoteca.html` con los datos cargados
- **THEN** se ven el buscador, «Todos los temas» activo, el contador y las fichas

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

### Requirement: Chips de tema
La página SHALL generar un chip por tema de `data/temas.js`, sin fijar la cantidad, en orden alfabético por su texto visible (español, sin distinguir tildes ni mayúsculas) calculado en el código, con «Todos los temas» siempre primero, como botones con `aria-pressed` y estilo celeste. Activar un chip filtra las fichas (una charla aparece si el tema está entre los suyos) y actualiza `?tema=` sin recargar.

#### Scenario: Diez temas
- **WHEN** `data/temas.js` tiene 10 temas
- **THEN** se ven 11 chips sin cambios en el HTML ni en el código

#### Scenario: Orden alfabético
- **WHEN** los temas tienen las etiquetas «IA y tecnología», «Agua y ambiente» y «Espacio y astronomía»
- **THEN** los chips quedan «Todos los temas», «Agua y ambiente», «Espacio y astronomía», «IA y tecnología»

#### Scenario: Tildes y mayúsculas no alteran el orden
- **WHEN** hay temas con etiquetas «Óptica» y «nubes» y «Mar»
- **THEN** el orden es «Mar», «nubes», «Óptica»

#### Scenario: Elegir un tema con el teclado
- **WHEN** se llega con Tab al chip «Geología, minería y energía» y se presiona Enter
- **THEN** ese chip queda con `aria-pressed="true"`, los demás en `false`, y solo se ven charlas que tienen geología entre sus temas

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
La página SHALL informar cuántas charlas encontró («Mostrando 186 charlas», o «Mostrando 24 de 186 charlas» mientras quedan por ver; singular para una) en una región `aria-live="polite"` que cambia después de que la persona deja de escribir. Sin resultados MUST mostrar un mensaje que diga qué se buscó y un botón para limpiar la búsqueda y el tema.

#### Scenario: Sin resultados
- **WHEN** se busca «xyz» en «Todos los temas»
- **THEN** se lee «No encontramos charlas para «xyz»» y el botón «Ver todas las charlas» limpia la búsqueda

### Requirement: Dirección para compartir
La página SHALL leer `?tema=<id>` para abrir filtrada por ese tema y `?charla=<id>` para mostrar esa charla destacada arriba, con el foco en su título. Un tema o una charla inexistentes MUST ignorarse sin errores.

#### Scenario: Llegar desde la portada
- **WHEN** se abre `videoteca.html?tema=geologia`
- **THEN** el chip de geología está activo y solo se ven charlas de geología

#### Scenario: Charla compartida
- **WHEN** se abre `videoteca.html?charla=c084`
- **THEN** la ficha de «Entrelazamiento cuántico» se muestra destacada antes de la lista

#### Scenario: Dirección con un id inválido
- **WHEN** se abre `videoteca.html?tema=quimica&charla=c999`
- **THEN** se ve la videoteca completa sin errores

### Requirement: Ver más charlas
La página SHALL mostrar las primeras 24 fichas del resultado y un botón «Ver más charlas» que agrega las siguientes 24 y lleva el foco a la primera ficha nueva. Cambiar la búsqueda o el tema MUST volver a las primeras 24.

#### Scenario: Ver más
- **WHEN** hay 186 resultados y se activa «Ver más charlas»
- **THEN** se ven 48 fichas, el foco queda en la ficha 25 y el contador dice «Mostrando 48 de 186 charlas»
