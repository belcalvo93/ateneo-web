# temas-playlists Specification

## Purpose
Cruce de las listas de reproducción del canal (la fuente oficial de los temas desde el 01/12/2026) con los temas y las charlas: foto con `yt-dlp`, asignación del tema de cada charla según sus listas, reporte de lo dudoso y el comando reutilizable `npm run temas`.

## Requirements

### Requirement: Foto de las listas de reproducción
`npm run temas` SHALL bajar con `python -m yt_dlp --flat-playlist -J` la lista de listas de reproducción del canal y los ids de video de cada una, y guardarlas en `scripts/salida/playlists/` (fuera de git), reemplazando la foto anterior. Con `--sin-bajar` MUST usar la foto guardada sin usar internet.

#### Scenario: Agustina suma videos a una lista
- **WHEN** se agrega un video del catálogo a una lista y se corre `npm run temas`
- **THEN** la foto se renueva, `data/charlas.js` se regenera con el tema de esa lista en esa charla y el reporte lo informa como cambio

#### Scenario: Sin internet
- **WHEN** se corre `npm run temas -- --sin-bajar` con una foto guardada
- **THEN** se regenera con esa foto sin llamar a `yt-dlp`

### Requirement: Tema por lista vinculado por id
Cada lista SHALL corresponder al tema cuyo `playlist_url` tiene su id (`list=`). Los temas de una charla MUST ser la unión de los temas de las listas donde están sus partes, sin repetidos y en el orden de `data/temas.js`. Una lista sin tema MUST NOT crear un tema.

#### Scenario: Video en dos listas
- **WHEN** la parte de una charla está en las listas de `geologia` y de `agua-ambiente`
- **THEN** la charla queda con `tema: ["geologia", "agua-ambiente"]`

#### Scenario: Lista nueva sin tema
- **WHEN** el canal tiene una novena lista cuyo id no está en ningún `playlist_url`
- **THEN** ninguna charla recibe un tema nuevo y el reporte la lista como «lista sin tema»

#### Scenario: Lista renombrada
- **WHEN** Agustina cambia el nombre de una lista sin cambiar su id
- **THEN** las charlas conservan el mismo tema

### Requirement: Nada dudoso se asigna a ciegas
Una charla sin ninguna parte en una lista SHALL conservar el tema del `data/charlas.js` vigente. Los videos de las listas que no están en el catálogo ni en `data/charlas-nuevas.js` MUST NOT agregarse solos. Ningún script SHALL escribir `data/correcciones.js` ni `data/charlas-nuevas.js`.

#### Scenario: Charla fuera de las listas
- **WHEN** las partes de `c073` no están en ninguna lista
- **THEN** `c073` conserva su tema y aparece en el reporte como «charla sin lista»

#### Scenario: Video de una lista fuera del catálogo
- **WHEN** una lista tiene un video que no usa ninguna charla
- **THEN** el reporte lo muestra con su título y su lista, y el catálogo no cambia

### Requirement: Reporte de temas
La regeneración con foto de listas SHALL escribir `scripts/salida/reporte-temas.md` con: cambios de tema (id, título, tema anterior → nuevo), charlas sin lista, videos de las listas fuera del catálogo, listas sin tema, temas sin lista, charlas con partes en listas distintas, y charlas nuevas o correcciones cuyo tema difiere del de las listas.

#### Scenario: Corrección que contradice una lista
- **WHEN** `data/correcciones.js` fija `c010: { tema: "geologia" }` y su video está en la lista de `ingenieria-sismos`
- **THEN** la vista combinada muestra `geologia` (la corrección manda) y el reporte avisa la diferencia
