## MODIFIED Requirements

### Requirement: Estructura estable al regenerar
Al regenerar `data/charlas.js`, los ids de charla, la agrupación de partes, su orden, `titulo_original`, `duracion`, `anio`, `titulo` y `disertante` SHALL salir del borrador (`data/charlas-borrador.json`) y MUST NOT cambiar por cambios en el canal (títulos, orden, videos nuevos o borrados). El `tema` SHALL salir de las listas de reproducción cuando hay foto de listas y, si no, conservarse del catálogo vigente (ver `temas-playlists`). Una parte se identifica por id de charla y número de parte en el orden final.

#### Scenario: El canal cambia de títulos y orden
- **WHEN** la foto del canal tiene los mismos videos con otros títulos y en otro orden
- **THEN** el catálogo regenerado tiene las mismas charlas, con los mismos ids, partes y orden

#### Scenario: Regenerar sin foto de listas
- **WHEN** se regenera sin `scripts/salida/playlists/`
- **THEN** cada charla conserva el tema que tenía en el `data/charlas.js` vigente
