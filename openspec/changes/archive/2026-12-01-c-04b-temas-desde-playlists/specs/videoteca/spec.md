## MODIFIED Requirements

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
La página SHALL generar un chip por tema de `data/temas.js`, sin fijar la cantidad, ordenados alfabéticamente por su texto visible con `localeCompare` en español sin distinguir tildes ni mayúsculas, más «Todos los temas» siempre primero y fuera de ese orden, como botones con `aria-pressed` y el estilo celeste de las tarjetas de temas. El orden MUST calcularse en el código, no depender del orden de `data/temas.js`. Activar un chip filtra las fichas (una charla aparece si el tema elegido está entre los suyos) y actualiza `?tema=` en la dirección sin recargar.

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
