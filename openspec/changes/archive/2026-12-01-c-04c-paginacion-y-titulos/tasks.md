# Tasks

Strict TDD en `js/buscador.js`. Antes de editar interfaz, el piso de calidad de `impeccable`. Los títulos se aplican solo después de la revisión de la autora.

## 0. Prerrequisitos

- [x] 0.1 Tabla de revisión `scripts/salida/titulos-sugeridos.md` (id | título actual | título sugerido, ⚠ en los dudosos)
- [x] 0.2 Propuesta de unión `scripts/salida/charlas-a-unir.md` (15 seguras, 3 dudosas) y tabla de títulos con disertantes, c055, c123 y c144
- [x] 0.3 Revisión de las dos tablas por la autora (bloquea los grupos 3 y 5)
- [x] 0.4 Línea base: `npm test` y `node scripts/validar-datos.js` en verde

## 1. Lógica pura (TDD, `js/buscador.js`)

- [x] 1.1 `paginaDe(lista, pagina)` con página acotada (inválida → 1, mayor → última)
- [x] 1.2 `numerosDePagina(actual, total)` estilo Mercado Libre (primera, última, actual ± 1, «…»; hasta 7, todas)
- [x] 1.3 `textoResultados` por rango («Mostrando 25–48 de 187 charlas»)
- [x] 1.4 `leerDireccion` / `direccionCon` con `pagina` (solo se escribe si es mayor que 1)

## 2. Página

- [x] 2.1 `videoteca.html`: `<nav class="paginacion">` en lugar del botón «Ver más charlas»
- [x] 2.2 `js/videoteca.js`: dibujar la navegación con enlaces reales, `pushState` + `popstate`, foco y vista al principio de los resultados, página 1 al cambiar búsqueda o tema
- [x] 2.3 `css/estilos.css`: paginación con tokens, ≥ 44 px, versión compacta en celular sin desborde

## 3. Títulos (después de la revisión)

- [x] 3.1 Cargar en `data/correcciones.js` solo los títulos aprobados
- [x] 3.2 `node scripts/validar-datos.js` sin errores y menos marcas `titulo` en `revisar`

## 5. Unión de charlas (TDD, después de la revisión)

- [x] 5.1 `aplicarCorrecciones`: `unir` (orden de partes, datos faltantes, temas, absorbidas fuera) y tabla de redirección
- [x] 5.2 `validar`: errores de `unir` (id inexistente, clave que no es la más baja, charla en dos uniones, corrección a una absorbida)
- [x] 5.3 Videoteca y portada: `?charla=` de un id absorbido muestra la ficha unida
- [x] 5.4 Cargar en `data/correcciones.js` solo los grupos aprobados (y `orden_partes` si se aprueba el grupo 17)

## 4. Verificación

- [x] 4.1 `npm test`, `openspec validate --strict`
- [x] 4.2 Navegador a 1440×900 y 375×812: páginas 1, 5 y 8, «Atrás», `?pagina=`, teclado, foco visible, sin desborde
- [x] 4.3 Detector de `impeccable` limpio sobre las páginas servidas
