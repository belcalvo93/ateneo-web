## MODIFIED Requirements

### Requirement: Lista única y configurable de temas
`data/temas.js` SHALL definir la lista de temas como única fuente, con `id` (único, en minúsculas y guiones, sin acentos), `nombre` (completo), `etiqueta` (corta) y `playlist_url` (enlace a la lista de reproducción del tema en YouTube, o `null` mientras no exista). Las listas de reproducción del canal SHALL ser la fuente oficial de los temas: cada tema con lista tiene su `playlist_url`.

#### Scenario: Ocho temas iniciales
- **WHEN** se lee `window.AAC_TEMAS`
- **THEN** hay 8 temas, cada uno con el `playlist_url` de su lista, y `ingenieria-sismos` se llama «Sismos, infraestructura y urbanismo»

#### Scenario: Cambio de temas tras la reunión
- **WHEN** el Ateneo renombra un tema o cambia su etiqueta
- **THEN** alcanza con editar `data/temas.js` y ninguna charla necesita cambios mientras el `id` se mantenga

### Requirement: Esquema de charla
Cada charla de `window.AAC_CHARLAS` SHALL tener `id` (único, `c001`…), `titulo`, `disertante`, `tema` (lista no vacía de `id` de temas existentes, sin repetidos), `anio` (entero, aproximado), `partes` (1 o más) y `revisar` (lista de nombres de campos dudosos, vacía si no hay dudas), y opcionalmente `destacada` (booleano `true` para fijar a mano una charla como destacada en la portada; si falta se entiende `false`).

#### Scenario: Charla completa
- **WHEN** se lee cualquier charla
- **THEN** tiene `id`, `titulo`, `disertante`, `tema`, `anio`, `partes` y `revisar`, y `tema` es una lista

#### Scenario: Charla con dos temas
- **WHEN** una charla está en dos listas de reproducción
- **THEN** su `tema` tiene los dos ids, en el orden de `data/temas.js`

### Requirement: Derivación reproducible y sin pérdida desde el borrador
`data/charlas.js` SHALL poder regenerarse con un comando desde `data/charlas-borrador.json`, que se conserva sin cambios como origen, y es un archivo generado que no se edita a mano (ver `correcciones-manuales`). El resultado MUST preservar las 186 charlas con sus `id`, las 310 partes, sus duraciones, `titulo_original` y `anio`. El tema del borrador SHALL traducirse a id por el `nombre` de `data/temas.js` o, si se renombró, por los nombres originales del borrador; el tema final sigue las listas de reproducción (ver `temas-playlists`).

#### Scenario: Conteos preservados
- **WHEN** se ejecuta la derivación sobre el borrador actual sin foto de listas ni catálogo previo
- **THEN** el catálogo tiene 186 charlas y 310 partes, y por tema 35 (Geología), 30 (IA), 27 (Agua), 26 (Neurociencia), 19 (Historia), 17 (Espacio), 17 (Física) y 15 (Sismos)

#### Scenario: Tema renombrado
- **WHEN** `ingenieria-sismos` se llama «Sismos, infraestructura y urbanismo» y el borrador dice «Ingeniería, sismos e infraestructura»
- **THEN** la derivación asigna `ingenieria-sismos` sin errores

#### Scenario: Determinismo
- **WHEN** se ejecuta la derivación dos veces sobre el mismo borrador
- **THEN** los dos archivos generados son idénticos

#### Scenario: URLs ya cruzadas
- **WHEN** se ejecuta la derivación con los enlaces confirmados del cruce con YouTube
- **THEN** cada parte confirmada recibe su `url` y las demás quedan en `null`
