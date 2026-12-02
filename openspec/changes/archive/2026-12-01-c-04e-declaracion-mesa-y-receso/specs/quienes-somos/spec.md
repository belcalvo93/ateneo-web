## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: Cómo funcionamos
La página SHALL tener una sección «Cómo trabajamos». Esa sección explica, según la Declaración 2026, que las charlas y exposiciones son públicas y de libre acceso, a cargo de miembros e invitados, con bases científicas sólidas o avances probados de desarrollos tecnológicos, y que se hacen de forma presencial o virtual. SHALL destacar la regla de que no se tratan temas de ideologías políticas, religiosas ni étnicas, ni asociados con violencia o discriminación, ni se admite publicidad comercial. Además, SHALL indicar el día y la hora habituales, que la entrada es libre y gratuita, y enlazar a la próxima charla de la portada.

#### Scenario: Modalidad
- **WHEN** se lee «Cómo trabajamos»
- **THEN** el texto dice que las charlas son presenciales o virtuales y no las ubica en el Salón de Actos

#### Scenario: Regla de las actividades
- **WHEN** se lee «Cómo trabajamos»
- **THEN** se ve la regla sobre ideologías políticas, religiosas y étnicas, violencia, discriminación y publicidad comercial

#### Scenario: Enlace a la próxima charla
- **WHEN** se activa «Ver la próxima charla»
- **THEN** se abre la portada en la tarjeta de próxima charla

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

## REMOVED Requirements

### Requirement: Valores del Ateneo
**Reason**: los cuatro valores venían de la Declaración v2.4; la Declaración 2026 los reemplaza (Misión, Visión, Objetivos y Cómo trabajamos).
**Migration**: ver «Declaración de Principios 2026 en la página» y «Cómo funcionamos».
