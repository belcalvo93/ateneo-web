# Tasks

Strict TDD en la lógica (`js/portada-logica.js`, `scripts/lib/validar.js`). Antes de editar interfaz, el piso de calidad de `impeccable`.

## 1. Lógica (TDD)

- [x] 1.1 `recesoVisible(sitio)` y `enReceso(estado, sitio)`
- [x] 1.2 `enlaceDeclaracion(pdf)` (texto con formato y tamaño; compatibilidad con texto suelto)
- [x] 1.3 `mesaPorCargo(mesa)` (orden de cargos de los datos, por apellido dentro de cada cargo)
- [x] 1.4 Validador: `receso`, `declaracion_pdf` y `mesa_organizadora.cargos`

## 2. Datos

- [x] 2.1 `data/sitio.js`: `receso`, `declaracion_pdf` y la Mesa con 7 integrantes por cargo
- [x] 2.2 `archivos/declaracion-de-principios-2026.pdf` (copia del PDF de `docs/fuentes/`)

## 3. Páginas

- [x] 3.1 Portada: tarjeta en receso
- [x] 3.2 Quiénes somos: Misión y visión, Objetivos, Cómo trabajamos, Quién puede participar, PDF y Mesa por cargo; sin valores ni desplegable v2.4

## 4. Documentación

- [x] 4.1 Logo definitivo: knowledge base (DD-18, preguntas abiertas), CHANGES.md, design system
- [x] 4.2 Declaración 2026: knowledge base y guías de datos

## 5. Verificación

- [x] 5.1 `npm test`, validador y `openspec validate --strict`
- [x] 5.2 Navegador a 1440×900 y 375×812: Quiénes somos, PDF y receso en la portada (simulando la fecha)
- [x] 5.3 Detector de `impeccable` limpio
