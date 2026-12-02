# quienes-somos Specification

## Purpose
Define la página institucional del Ateneo: quiénes son, su historia y valores, cómo funcionan y cómo proponer una charla, en un formato breve y fácil de recorrer.

## Requirements

### Requirement: Página propia de Quiénes somos
El sitio SHALL tener una página `quienes-somos.html` con, en este orden: encabezado con la bajada institucional, historia, valores, cómo funcionamos, galería y proponer una charla. La página SHALL ser alcanzable desde el menú principal y desde el botón «Conocé al Ateneo» de la portada.

#### Scenario: Llegada desde el menú
- **WHEN** se activa «Quiénes somos» en el menú de cualquier página
- **THEN** se abre `quienes-somos.html` y ese ítem queda marcado como página actual

#### Scenario: Llegada desde la portada
- **WHEN** se activa «Conocé al Ateneo» en la portada
- **THEN** se abre `quienes-somos.html`

### Requirement: Historia en una línea de tiempo
La página SHALL contar la historia del Ateneo en cuatro hitos ordenados, cada uno con su año visible y un texto corto: el nacimiento en agosto de 2015, la constitución formal en 2016, la consolidación con el respaldo de la UTN FRM y el nombre definitivo (2016–2017), y la actualidad. MUST NOT nombrar personas ni afirmar que el Ateneo nació en 2017.

#### Scenario: Orden de los hitos
- **WHEN** se lee la historia con un lector de pantalla
- **THEN** los cuatro hitos se anuncian como una lista ordenada, del más antiguo al más reciente, con el año antes del texto

#### Scenario: Sin nombres propios
- **WHEN** se revisa el texto de la historia
- **THEN** no aparece el nombre de ningún fundador ni integrante

### Requirement: Cómo funcionamos
La sección «Cómo trabajamos» SHALL resumir, según la Declaración 2026, que las charlas son públicas y de libre acceso, con bases científicas sólidas, presenciales o virtuales; destacar la regla sobre ideologías, violencia, discriminación y publicidad comercial; indicar el día y la hora habituales y la entrada libre, y enlazar a la próxima charla de la portada.

#### Scenario: Modalidad
- **WHEN** se lee «Cómo trabajamos»
- **THEN** el texto dice que las charlas son presenciales o virtuales y no las ubica en el Salón de Actos

#### Scenario: Regla de las actividades
- **WHEN** se lee «Cómo trabajamos»
- **THEN** se ve la regla sobre ideologías políticas, religiosas y étnicas, violencia, discriminación y publicidad comercial

#### Scenario: Enlace a la próxima charla
- **WHEN** se activa «Ver la próxima charla»
- **THEN** se abre la portada en la tarjeta de próxima charla

### Requirement: Galería de fotos preparada
La página SHALL mostrar una galería con las fotos listadas en la configuración del sitio, cada una con su texto alternativo. Si la lista está vacía, la galería MUST NOT mostrarse ni dejar un hueco ni un título suelto.

#### Scenario: Sin fotos confirmadas
- **WHEN** la lista de fotos de la configuración está vacía
- **THEN** la página no muestra la galería ni su título

#### Scenario: Fotos cargadas
- **WHEN** la configuración lista dos fotos con su texto alternativo
- **THEN** la galería muestra esas dos fotos con ese texto alternativo

### Requirement: Proponer una charla
La página SHALL tener una sección identificable por enlace directo con qué enviar para proponer una charla, qué temas se aceptan (según la regla de la Declaración 2026), un enlace para descargar la Declaración de Principios cuando `declaracion_pdf` tiene valor, y un botón «Enviar mi propuesta» que abre un correo al Ateneo. MUST NOT enlazar a `bit.ly` ni mostrar el texto de versiones anteriores de la Declaración.

#### Scenario: Enlace directo a la sección
- **WHEN** se abre `quienes-somos.html#proponer`
- **THEN** la página se muestra en la sección «Proponer una charla»

#### Scenario: Leer la Declaración
- **WHEN** se quiere leer la Declaración completa
- **THEN** el texto completo está en el PDF descargable (la página muestra el resumen fiel, sin desplegar versiones anteriores)

#### Scenario: Enviar una propuesta
- **WHEN** se activa «Enviar mi propuesta»
- **THEN** se abre un correo dirigido al correo de contacto del Ateneo

#### Scenario: Descargar la Declaración
- **WHEN** `declaracion_pdf` tiene `url` y `tamano: "160 KB"`
- **THEN** el enlace dice «Descargar la Declaración de Principios (PDF, 160 KB)» y abre el PDF

### Requirement: Contenido útil sin datos ni JavaScript
La historia, los valores, cómo funcionamos y la sección para proponer una charla SHALL estar escritos en la página, de modo que se lean aunque los archivos de datos no carguen o el navegador no ejecute JavaScript.

#### Scenario: Datos que no cargan
- **WHEN** `data/sitio.js` no carga
- **THEN** la página muestra todo su texto y el botón «Enviar mi propuesta» sigue abriendo un correo al Ateneo

### Requirement: Accesibilidad de la página
La página SHALL cumplir las reglas de accesibilidad del proyecto: texto base de 18 px, contraste AA, un solo `h1` y encabezados en orden, todo control operable con teclado con foco visible, objetivos táctiles de 44 px o más y texto alternativo en las fotos.

#### Scenario: Recorrido con teclado
- **WHEN** se recorre la página con la tecla Tab
- **THEN** se alcanzan en orden lógico los enlaces, el bloque desplegable y los botones, con el foco visible en cada uno

#### Scenario: Sin desborde en celular
- **WHEN** se abre la página a 390 px de ancho
- **THEN** no hay desplazamiento horizontal y la línea de tiempo y los valores se leen en una sola columna

### Requirement: Video de presentación
La página SHALL tener, antes de la historia, una sección con el video de presentación del Ateneo (`video_presentacion` de `data/sitio.js`, un video de YouTube) como miniatura enlazada, y la cita del origen de «ateneo» (el templo de Palas Atenea) destacada con la fuente de títulos. Mientras `video_presentacion` sea `null`, la sección MUST NOT verse. No se usan el párrafo final lírico ni las imágenes de stock del video.

#### Scenario: Sin video
- **WHEN** `video_presentacion` es `null`
- **THEN** la página no muestra la sección ni la cita, y empieza por la historia

#### Scenario: Con video
- **WHEN** `video_presentacion` es un enlace de YouTube
- **THEN** la sección muestra la cita, la miniatura del video y el enlace «Ver el video de presentación en YouTube»

#### Scenario: Cita destacada accesible
- **WHEN** un lector de pantalla recorre la sección
- **THEN** la cita del origen de «ateneo» se anuncia como cita y su texto es el mismo que se ve

### Requirement: Mesa Organizadora ocultable
La página SHALL mostrar, si `mesa_organizadora.mostrar` es `true`, una sección con el nombre del órgano tomado de `data/sitio.js` y sus integrantes agrupados por cargo, en el orden de los cargos de los datos y, dentro de cada cargo, por apellido (sin distinguir tildes), sin fotos ni datos de contacto, con los nombres insertados como texto. Si es `false` o falta el dato, la sección MUST NOT verse ni quedar en el árbol de accesibilidad.

#### Scenario: Orden alfabético
- **WHEN** la sección se muestra
- **THEN** se ven los 7 integrantes: «Coordinador general»: Raúl Pía; «Secretarios»: Eduardo Serdoch y Luis P. Tittarelli; «Vocales»: Adolfo Anunziata, Luis Blanco, Alberto Salassa y Victorio Sonzogni

#### Scenario: Orden por apellido
- **WHEN** se ordena un cargo con varios integrantes
- **THEN** queda por apellido: Anunziata, Blanco, Salassa y Sonzogni

#### Scenario: Sección oculta
- **WHEN** `mesa_organizadora.mostrar` es `false`
- **THEN** la página no muestra la sección y no queda un título vacío

### Requirement: Sumate al Ateneo
La página SHALL tener un bloque «Sumate al Ateneo» que diga que ser miembro es gratis, no implica obligaciones y se puede cancelar cuando se quiera, con un botón «Sumate al Ateneo» al `formulario_inscripcion` de `data/sitio.js`, con `rel="noopener noreferrer"`. Si la URL falta o no es segura, el botón MUST NOT mostrarse.

#### Scenario: Ir al formulario
- **WHEN** se activa «Sumate al Ateneo» con el mouse o el teclado
- **THEN** se abre el formulario de inscripción vigente

#### Scenario: Sin URL
- **WHEN** `formulario_inscripcion` falta en `data/sitio.js`
- **THEN** el texto del bloque se lee y no hay botón roto

### Requirement: Foto principal junto al título
El encabezado de la página SHALL mostrar junto al título la foto `foto_principal` de `data/sitio.js`, con su texto alternativo, solo si es un archivo del propio sitio. Sin foto, el encabezado MUST verse completo sin hueco.

#### Scenario: Con foto
- **WHEN** `foto_principal` apunta a una foto del sitio
- **THEN** en escritorio la foto se ve a la derecha del título y en celular debajo, con su texto alternativo

#### Scenario: Sin foto principal
- **WHEN** `foto_principal` es `null`
- **THEN** el encabezado muestra solo el título y la bajada

### Requirement: En la radio
La página SHALL tener una sección «En la radio» con las entrevistas de `entrevistas_radio` de `data/sitio.js` (título como enlace `https` con `rel="noopener noreferrer"` y fecha si la hay), solo si la lista tiene al menos una entrevista válida. Con la lista vacía, la sección MUST NOT verse.

#### Scenario: Sin entrevistas
- **WHEN** `entrevistas_radio` es `[]`
- **THEN** la página no muestra la sección «En la radio»

#### Scenario: Con una entrevista
- **WHEN** `entrevistas_radio` tiene `{ titulo, url, fecha: "10/11/2026" }`
- **THEN** la sección muestra el título como enlace y «10 de noviembre de 2026»

### Requirement: Declaración de Principios 2026 en la página
La página SHALL presentar un resumen fiel de la Declaración de Principios 2026, sin agregar contenido que no esté en ella: «Misión y visión» con los dos textos tal cual, y «Objetivos» con los cuatro objetivos (a–d) en una lista. La historia SHALL coincidir con la Declaración (nace en agosto de 2015).

#### Scenario: Misión textual
- **WHEN** se lee «Misión y visión»
- **THEN** la misión dice «Formar y mantener unido a un grupo de personas que compartan el deseo y el placer de aprender, estudiar, intercambiar y divulgar conocimientos científicos, con el más alto nivel que las facultades humanas de este Ateneo puedan alcanzar.»

#### Scenario: Cuatro objetivos
- **WHEN** se lee «Objetivos»
- **THEN** hay una lista de cuatro objetivos, el último «Generar lazos de intercambio con entidades similares, organizaciones, foros, etc.»

#### Scenario: Quién puede participar
- **WHEN** se lee «Sumate al Ateneo»
- **THEN** dice «Toda persona que tenga inquietudes como las contenidas en los objetivos puede ser miembro»
