## MODIFIED Requirements

### Requirement: Temas con conteo
La portada SHALL listar todos los temas de `data/temas.js`, en su orden, cada uno como tarjeta enlazada a la videoteca filtrada por ese tema, con la cantidad de charlas de la vista combinada que tienen ese tema entre los suyos (una charla con dos temas cuenta en ambos) y una flecha «→» decorativa. La tarjeta SHALL tener fondo celeste suave sin bordes ni subrayado, que se oscurece al pasar el cursor, con texto en contraste AA. La cantidad de temas MUST NOT estar fija en la página.

#### Scenario: Se agrega un tema
- **WHEN** se agrega un noveno tema a `data/temas.js` y se le asignan charlas
- **THEN** la portada muestra nueve temas con sus conteos, sin cambios en el HTML ni en el código

#### Scenario: Charla con dos temas
- **WHEN** una charla tiene `tema: ["geologia", "agua-ambiente"]`
- **THEN** suma uno en el conteo de cada uno de esos temas

#### Scenario: Enlace de un tema
- **WHEN** se activa la tarjeta de un tema
- **THEN** se abre `videoteca.html` con ese tema indicado en la dirección

#### Scenario: Señal de enlace sin color
- **WHEN** se ve una tarjeta de tema sin pasar el cursor
- **THEN** la flecha «→» junto a la cantidad indica que lleva a otra página, y un lector de pantalla no la anuncia
