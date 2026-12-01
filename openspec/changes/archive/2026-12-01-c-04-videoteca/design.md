# Design

## Context

- **Datos**: la vista combinada (`AAC_aplicarCorrecciones(AAC_CHARLAS, AAC_CORRECCIONES, AAC_CHARLAS_NUEVAS, AAC_ARCHIVO_CHARLAS)`) tiene 186 charlas: 82 de una parte, 87 de dos, 14 de tres y 3 de cuatro. 30 partes tienen «debate» o «preguntas» en el título de YouTube. Hoy 127 textos siguen como placeholder; `tituloVisible` cae al título original de YouTube cuando falta el título.
- **Lógica existente** en `js/portada-logica.js` (`AAC_portada`): `tituloVisible`, `disertanteVisible`, `fechaDeCharla`, `miniatura`, `duracionDeCharla`, `enlaceSeguro`, `conteoPorTema`, `ultimasCharlas`. `js/ficha.js` dibuja la tarjeta de charla (hoy toda la tarjeta enlaza a la parte 1).
- **Mockup**: buscador, chips en dos filas, «Mostrando N charlas», grilla de 3 columnas con botones «Parte N · duración» / «Charla · duración». Es anterior al design system rev. 2–3: tiene tarjetas con caja, círculo de «play» y barra negra superior, que ya no se usan.
- `knowledge-base/08` prevé `js/buscador.js` como lógica pura testeada.

## Goals / Non-Goals

**Goals**: encontrar una charla rápido (buscando o por tema), ver todas sus partes en una ficha, compartir una charla o un tema con un enlace, y que sea cómodo para adultos mayores con teclado y lector de pantalla.

**Non-Goals**: capítulos dentro de cada video, reproducir videos dentro del sitio, editar datos desde la página.

## Decisions

### D1. Archivos
- `js/buscador.js` (nuevo, puro, sin DOM, como `<script>` y con `require()`): `normalizar`, `coincideBusqueda`, `filtrarPorTema`, `filtrar` (tema + búsqueda), `ordenarPorFecha`, `paginar`, `leerDireccion` (`?tema`, `?charla`, contra ids válidos), `nombresDePartes`, `textoResultados`.
- `js/videoteca.js` (nuevo): dibujo, eventos, dirección. No decide nada que no esté en `buscador.js`.
- Reutiliza `js/portada-logica.js` y `js/ficha.js`.

### D2. Ficha: misma tarjeta, con botones de partes
`AAC_ficha(charla, { partes: true, ... })`. Para no anidar enlaces, la parte de arriba (miniatura + título) es el enlace extendido a la parte 1, como en la portada, y los botones de partes van **debajo, fuera** de esa zona (no quedan tapados por el enlace extendido). La tarjeta entera se eleva al pasar el cursor, como en la portada.
*Consecuencia*: la parte 1 tiene dos enlaces (título y botón). Es aceptable: el título es la forma rápida de ver la charla y el botón dice cuál parte es.

### D3. Nombres de las partes
- Una sola parte con enlace: «Ver charla · duración».
- Varias: «Parte N · duración» por orden. Si el título de YouTube de la parte dice «debate» o «preguntas» y no trae número de parte, «Debate · duración»; si trae número («Parte 2 y debate»), «Parte 2 y debate · duración».
- Cada botón lleva para lectores de pantalla el título de la charla y el aviso de pestaña nueva (texto oculto, no `aria-label`, para que el texto visible siga siendo el comienzo del nombre accesible).

### D4. Chips
Botones `<button aria-pressed>` dentro de un grupo con nombre («Filtrar por tema»), con la `etiqueta` corta de cada tema (como el mockup). Estilo de las tarjetas de temas: `--aac-celeste`, hover `--aac-celeste-hover`; el activo en `--aac-azul` con texto blanco (8,6:1) y además un ✓ para no depender del color. 44 px de alto. Se acomodan en varias filas (sin desplazamiento horizontal: en el celular las filas son más). Al elegir uno se actualiza `?tema=` con `history.replaceState` (se puede copiar la dirección y compartirla).

### D5. ¿Todas o «Ver más»? → «Ver más», de a 24
- 186 fichas con miniatura son una página muy larga: para un adulto mayor, el pie y el contacto quedan a más de 60 pantallas en el celular, y el lector de pantalla tiene que recorrer cientos de enlaces.
- Cargar 186 miniaturas pesa aunque sean diferidas (`loading="lazy"`), y Elementor ya carga mucho.
- Con «Ver más» la primera vista es liviana; el buscador y los temas son el camino principal para encontrar algo, y el contador dice cuántas hay en total.
- **24** porque divide justo en 1, 2, 3 y 4 columnas. El botón dice «Ver más charlas (quedan N)»; al activarlo, el foco pasa a la primera ficha nueva (no se pierde el lugar con teclado). Cambiar el tema o la búsqueda vuelve a 24.
*Alternativa descartada*: mostrar todas (más simple, pero pesada y larga). *Alternativa descartada*: paginación numerada (más clics y difícil de entender en el celular).

### D6. Búsqueda
Por título visible o disertante, normalizando como `scripts/lib/normalizar.js` (sin tildes, minúsculas, puntuación como espacio) y buscando cada palabra escrita (todas tienen que aparecer, en cualquier orden: «seltzer dolor» encuentra «Neurobiología del dolor»). El resultado se actualiza mientras se escribe; el contador se anuncia 400 ms después de la última tecla, para no anunciar cada letra. La búsqueda no va a la dirección (solo el tema y la charla).

### D7. Orden
Misma regla que «Últimas charlas»: año descendente; dentro del año, las nuevas sin fecha, luego las fechadas de la más nueva a la más vieja y al final las sin fecha en el orden del catálogo. Se reusa `ultimasCharlas` (con `n` = todas) para no tener dos reglas de orden.

### D8. Charla compartida (`?charla=<id>`)
Se muestra en una sección «Charla compartida» arriba de la lista, con la misma ficha y un enlace «Ver todas las charlas» que quita el parámetro. El foco va a su título al cargar. La lista de abajo sigue con los filtros normales (la charla también puede aparecer en ella).

### D9. Encabezado y estructura
Encabezado azul como el de Quiénes somos (`hero-pagina`), con la bajada «Todas las charlas del Ateneo, de la más nueva a la más vieja. Cada charla reúne sus partes y el debate en una sola ficha.» (el mockup decía «ordenadas por tema»). Buscador con etiqueta visible «Buscar por título o disertante» y ejemplo «Ej.: litio, Seltzer, sismo». Si el tema elegido tiene `playlist_url`, un enlace «Ver la lista de este tema en YouTube».

### D10. Sin JavaScript
El HTML trae el encabezado, una explicación y el enlace al canal de YouTube; los controles se crean con JavaScript (sin JS no hay nada que filtrar).

## Risks / Trade-offs

- **Títulos de YouTube en mayúsculas o sin limpiar** (las charlas aún no corregidas) → se ven tal cual; la regla de oro solo impide los placeholders. Mejora con la carga de correcciones.
- **Rendimiento del filtrado** con 186 charlas: trivial (cálculo en memoria); el dibujo de 24 fichas por vez es liviano.
- **`history.replaceState` dentro de Elementor**: cambia la dirección de la página de la UTN, que es lo buscado (compartible); no recarga.

## Open Questions (resueltas por la autora, 17/11/2026)

1. «Ver más» de a 24 (D5).
2. Una sola parte: «Ver charla · duración».
3. Debates: «Debate · duración» y «Parte N y debate · duración» según el título de YouTube (D3).
4. Chip activo azul con texto blanco y ✓ (D4).
5. Charla compartida destacada arriba, con el foco en su título y la lista completa debajo (D8).

También aprobó el doble enlace a la parte 1 (D2) y que el reporte de dudosas del cruce marque las que ya están confirmadas en `data/correcciones.js` (tarea 4.2).

## UI Mockups

- Design system revision: 3 (aprobada)
- Decision: no (project policy) — 17/11/2026. El mockup aprobado `docs/mockups/videoteca-escritorio.png` es la referencia de estructura; el aspecto sigue la revisión 3.
