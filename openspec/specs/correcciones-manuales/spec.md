# correcciones-manuales Specification

## Purpose

Separa lo que corrigen o agregan las personas de lo que genera la máquina, para que regenerar el catálogo (cuando cambia el canal de YouTube) nunca pierda trabajo manual y para que quien edita vea sus cambios en el sitio sin correr ningún comando.

## Requirements

### Requirement: Archivo de correcciones por id de charla
`data/correcciones.js` SHALL definir `window.AAC_CORRECCIONES`: claves = ids de charla (`c001`…); valores con `titulo`, `disertante`, `tema` (id o lista de ids), `anio`, `fecha` (`dd/mm/aaaa`), `destacada`, `confirmados` (marcas de `revisar` confirmadas) y `partes` (`{ número de parte: { url } }`). MUST NOT indexarse por título ni por id de video, y ningún script SHALL escribir este archivo. En la vista combinada `tema` SHALL ser una lista; una corrección de `tema` la reemplaza.

#### Scenario: Estado inicial
- **WHEN** se crea el archivo en este change
- **THEN** `window.AAC_CORRECCIONES` es un objeto vacío y el archivo explica con comentarios y un ejemplo comentado cómo escribir una corrección

#### Scenario: Enlace resuelto a mano
- **WHEN** quien edita escribe `c124: { partes: { 2: { url: "https://www.youtube.com/watch?v=<id>" } } }`
- **THEN** en la vista combinada la parte 2 de `c124` tiene ese enlace, sin importar el título del video ni el enlace generado

#### Scenario: Fecha confirmada a mano
- **WHEN** quien edita escribe `c084: { fecha: "11/11/2022" }`
- **THEN** en la vista combinada `c084` tiene esa fecha y `anio: 2022`, y si tenía la marca `fecha` en `revisar`, se quita

#### Scenario: Tema escrito como texto
- **WHEN** quien edita escribe `c010: { tema: "geologia" }`
- **THEN** en la vista combinada `c010` tiene `tema: ["geologia"]`

### Requirement: Catálogo generado
`data/charlas.js` SHALL ser salida generada por `scripts/derivar-datos.js`, con un comentario de cabecera que diga «ARCHIVO GENERADO», que no se edita a mano, la fecha de la foto del canal y la cantidad de videos de esa foto, y dónde van las correcciones y las charlas nuevas.

#### Scenario: Cabecera del generado
- **WHEN** se regenera `data/charlas.js` con una foto del canal de 310 videos tomada el 06/11/2026
- **THEN** la cabecera dice que es un archivo generado, menciona `data/correcciones.js` y `data/charlas-nuevas.js` e informa «06/11/2026» y «310 videos»

### Requirement: Charlas nuevas a mano
`data/charlas-nuevas.js` SHALL definir `window.AAC_CHARLAS_NUEVAS` como una lista de charlas con el mismo esquema que las de `data/charlas.js`, editada a mano, para agregar charlas que no están en el catálogo generado. Sus ids MUST NOT repetir ids del catálogo generado.

#### Scenario: Charla nueva
- **WHEN** quien edita agrega una charla `c187` completa a `data/charlas-nuevas.js`
- **THEN** la vista combinada tiene 187 charlas y `c187` aparece al final

#### Scenario: Id repetido
- **WHEN** una charla nueva usa el id `c010`, que ya existe en el generado
- **THEN** el validador informa el id repetido como error en `data/charlas-nuevas.js`

### Requirement: Vista combinada en el navegador
`js/aplicar-correcciones.js` SHALL proveer una función pura `aplicarCorrecciones(generadas, correcciones, nuevas, archivo)` que devuelve las generadas, seguidas de las nuevas, con el archivo cruzado y luego las correcciones aplicados por id (lo manual gana), sin modificar sus argumentos; con `fecha`, `anio` sale de la fecha. MUST funcionar como `<script>` común y con `require()` en Node. Lo que no corresponda SHALL ignorarse sin lanzar errores.

#### Scenario: Sin correcciones
- **WHEN** se aplica con correcciones vacías y sin charlas nuevas
- **THEN** el resultado es igual al catálogo generado y el generado no cambia

#### Scenario: Corrección de campos
- **WHEN** una corrección de `c010` trae `titulo`, `disertante`, `tema`, `anio` y `destacada`
- **THEN** la charla `c010` de la vista combinada tiene esos valores y el resto de sus campos (partes, `titulo_original`) sigue igual

#### Scenario: Cargado como script
- **WHEN** se ejecuta el archivo en un contexto con solo un objeto `window`
- **THEN** define `window.AAC_aplicarCorrecciones` y ninguna otra variable

#### Scenario: Corrección mal escrita en el navegador
- **WHEN** una corrección apunta a `c999` (inexistente) o trae un campo `titlo`
- **THEN** la función no lanza errores y la vista combinada no incluye ese dato

#### Scenario: Archivo cruzado y corrección a la vez
- **WHEN** el archivo cruzado trae `disertante: "José María Amoretti"` para `c001` y la corrección trae `disertante: "J. M. Amoretti"`
- **THEN** la vista combinada muestra el disertante de la corrección y la fecha del archivo cruzado

#### Scenario: Sin archivo cruzado
- **WHEN** se llama sin el cuarto argumento (o `data/archivo-charlas.js` no carga)
- **THEN** el resultado es el mismo que antes de este change

### Requirement: Las correcciones limpian `revisar`
En la vista combinada, una corrección que completa `titulo` o `disertante` con texto que no sea un placeholder entre corchetes SHALL quitar esa marca de `revisar`; cada valor de `confirmados` SHALL quitar la marca del mismo nombre. Un placeholder entre corchetes no quita la marca.

#### Scenario: Disertante completado
- **WHEN** `c001` tiene `revisar: ["titulo", "disertante"]` y la corrección trae `disertante: "Prof. Juan Pérez"`
- **THEN** en la vista combinada `revisar` es `["titulo"]`

#### Scenario: Título en mayúsculas confirmado
- **WHEN** `c002` tiene `revisar: ["titulo"]` y la corrección trae `confirmados: ["titulo"]`
- **THEN** en la vista combinada `revisar` es `[]` y el título no cambia

### Requirement: Regenerar no pierde correcciones
La regeneración de `data/charlas.js` SHALL leer `data/correcciones.js` y `data/charlas-nuevas.js` solo para reservar los videos que usan y para el reporte, y MUST NOT escribirlos ni copiar en el generado títulos, disertantes, temas, años o `destacada` corregidos.

#### Scenario: Corrección que sobrevive
- **WHEN** hay una corrección de `titulo` para `c001` y se regenera `data/charlas.js`
- **THEN** `data/correcciones.js` queda byte a byte igual y la vista combinada sigue mostrando el título corregido

### Requirement: Títulos prolijos revisados
Los títulos que se muestran en la web SHALL poder escribirse prolijos (forma de oración, tildes, nombres propios y siglas correctos, sin «Parte N» ni el nombre del disertante) solo mediante `titulo` en `data/correcciones.js`, después de que la autora apruebe cada uno en una tabla de revisión. Ningún script MUST corregir títulos de forma automática, y los títulos de YouTube MUST NOT cambiarse.

#### Scenario: Título aprobado
- **WHEN** la autora aprueba «Los dominicos y las guerras por la independencia» para una charla
- **THEN** `data/correcciones.js` tiene esa charla con ese `titulo`, y la web lo muestra así aunque en YouTube siga en mayúsculas

#### Scenario: Título dudoso
- **WHEN** un título sugerido tiene ⚠ y la autora no lo aprueba
- **THEN** no se carga ninguna corrección para esa charla

### Requirement: Unión de charlas partidas
Una corrección SHALL poder unir en una sola charla las fichas de una misma charla partida, con `unir: [ids en el orden de sus partes]` bajo el id más bajo del grupo. En la vista combinada la charla que queda MUST tener todas las partes en ese orden, completar los datos que le falten con los de las absorbidas y tener la unión de sus temas; las absorbidas MUST NOT aparecer como fichas propias.

#### Scenario: Pareja simple
- **WHEN** `data/correcciones.js` tiene `c051: { unir: ["c051", "c052"] }`
- **THEN** la vista combinada tiene `c051` con la parte de c051 y después la de c052, y no tiene `c052`

#### Scenario: La parte 1 tiene el id más alto
- **WHEN** `data/correcciones.js` tiene `c128: { unir: ["c129", "c128"] }`
- **THEN** la ficha `c128` muestra primero la parte de c129 y después la de c128

#### Scenario: Dato que falta
- **WHEN** se une c179 (sin fecha ni disertante) con c180 (19/06/2020, Osvaldo Peinado)
- **THEN** la ficha `c179` tiene fecha 19/06/2020 y disertante Osvaldo Peinado

### Requirement: Ids absorbidos siguen funcionando
Un enlace `?charla=<id absorbido>` SHALL mostrar la ficha unida, sin errores.

#### Scenario: Enlace viejo
- **WHEN** se abre `videoteca.html?charla=c052` después de unir c052 en c051
- **THEN** se muestra destacada la ficha de c051
