# Tasks

Strict TDD en `js/buscador.js`. Antes de cada edición de interfaz, el piso de calidad de `impeccable`. Sin commits hasta que la autora lo pida.

## 0. Prerrequisitos

- [x] 0.1 Anotar las respuestas de la autora a las Open Questions en `design.md`
- [x] 0.2 Línea base: `npm test` (292) y `node scripts/validar-datos.js` en verde

## 1. Lógica pura (TDD, `js/buscador.js`)

- [x] 1.1 `normalizar` (tildes, mayúsculas, puntuación, espacios) y `coincideBusqueda(charla, texto)` por título visible o disertante, todas las palabras en cualquier orden; búsqueda vacía coincide siempre. Verificar: tests en verde
- [x] 1.2 `filtrarPorTema` (null/«todos» = todas) y `filtrar(charlas, { tema, busqueda })` combinado. Verificar: tests en verde
- [x] 1.3 `ordenarPorFecha` (reusa `ultimasCharlas`): fecha, año, nuevas sin fecha, catálogo. Verificar: tests en verde
- [x] 1.4 `paginar(lista, visibles)` y `textoResultados(visibles, total)` («Mostrando 1 charla», «Mostrando 24 de 186 charlas», «Mostrando 186 charlas»). Verificar: tests en verde
- [x] 1.5 `leerDireccion(search, idsTema, idsCharla)` (`?tema`, `?charla`, ids inválidos ignorados, codificación). Verificar: tests en verde
- [x] 1.6 `nombresDePartes(charla)` (D3: «Ver charla», «Parte N», «Debate», «Parte N y debate», partes sin enlace omitidas). Verificar: tests en verde
- [x] 1.7 Integración con los datos reales: ninguna ficha con corchetes, todos los temas con chips, orden por fecha consistente. Verificar: `npm test` en verde

## 2. Página

- [x] 2.1 `videoteca.html`: encabezado, texto de respaldo sin JavaScript, contenedores marcados y scripts de datos (incluido `archivo-charlas.js`)
- [x] 2.2 `js/ficha.js`: opción `partes` con los botones debajo de la zona enlazada (D2, D3), texto oculto para lectores de pantalla
- [x] 2.3 `js/videoteca.js`: buscador, chips con `aria-pressed`, contador `aria-live` con espera, sin resultados con «Ver todas las charlas», «Ver más charlas (quedan N)» con foco, `?tema`/`?charla` y `replaceState`, enlace a la playlist del tema si existe, mensaje si no cargan los datos
- [x] 2.4 Estilos en `css/estilos.css` bajo `.aac-web` y solo con variables del design system (chips, activo con ✓, buscador, botones de partes, charla compartida)

## 3. Verificación

- [x] 3.1 Navegador a 1440×900 y 390×844: tema desde la portada, búsqueda con y sin tildes, sin resultados, «Ver más», `?charla=c084`, teclado completo (Tab, Enter, Espacio) y foco visible
- [x] 3.2 Detector de `impeccable` limpio en la videoteca (y portada sin regresiones) a 1440×900 y 390×844
- [x] 3.3 `npm test`, validador y `openspec validate c-04-videoteca --strict`

## Notas del apply (17/11/2026)

- `direccionCon` conserva los demás parámetros de la dirección: dentro de WordPress la página puede tener `?page_id=…`, que no se puede perder al elegir un tema (test agregado).
- Al cargar, los `?tema`/`?charla` inexistentes se quitan de la dirección.
- Arreglo general de espaciado: `.seccion + .seccion` no contaba las secciones ocultas (la charla compartida aquí y el video en Quiénes somos dejaban el contenido pegado al encabezado). Ahora es `.seccion:not([hidden]) + .seccion`, con la misma especificidad en la regla de las bandas.
- Verificado en el navegador: 24 de 186, «Ver más» (foco en la ficha 25), chips con Enter y Espacio, búsqueda con y sin tildes, sin resultados y «Ver todas las charlas», `?tema=`, `?charla=c084` (foco en el título), ids inválidos, botones de partes clicables por encima del enlace extendido, 390 px sin desplazamiento horizontal. Detector de `impeccable` limpio en las tres páginas a 1440×900 y 390×844.

## 4. Cierre

- [x] 4.2 Reporte del cruce (`scripts/salida/cruce-archivo.md`): marcar las dudosas y sin par cuya charla candidata ya tiene `fecha` confirmada en `data/correcciones.js` (TDD en `generarReporte`), pedido de la autora
- [x] 4.1 `knowledge-base/05` (RN-VI-05 actualizado y orden), `data/LEEME.md` (cómo compartir una charla o un tema) y `CHANGES.md`
