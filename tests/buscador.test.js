'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const B = require('../js/buscador.js');

const yt = (n) => 'https://www.youtube.com/watch?v=' + String(n).padStart(11, 'a');
const parte = (titulo_original, url, duracion) => ({ titulo_original, url: url === undefined ? yt(1) : url, duracion: duracion || '10:00', vistas: 1 });
function charla(id, extra) {
  return Object.assign({ id, titulo: 'Título ' + id, disertante: '[Disertante]', tema: 'geologia', anio: 2024, partes: [parte('Video ' + id)], revisar: [] }, extra);
}

// ---- 1.1 normalizar y búsqueda ----

test('normalizar: sin tildes, minúsculas, puntuación como espacio y espacios colapsados', () => {
  assert.equal(B.normalizar('  Neurobiología   del DOLOR, ¿no? '), 'neurobiologia del dolor no');
  assert.equal(B.normalizar('Ñandú'), 'nandu');
  assert.equal(B.normalizar(null), '');
});

const seltzer = charla('c145', { titulo: 'Neurobiología del dolor', disertante: 'Alicia Seltzer', tema: 'neurociencia-salud' });
const litio = charla('c181', { titulo: 'Depósitos de litio', disertante: 'Pabla Tognoli' });

test('coincideBusqueda: por título o disertante, sin tildes ni mayúsculas', () => {
  assert.equal(B.coincideBusqueda(seltzer, 'seltzer'), true);
  assert.equal(B.coincideBusqueda(seltzer, 'NEUROBIOLOGIA'), true);
  assert.equal(B.coincideBusqueda(litio, 'depositos'), true);
  assert.equal(B.coincideBusqueda(litio, 'seltzer'), false);
});

test('coincideBusqueda: todas las palabras, en cualquier orden; vacía coincide siempre', () => {
  assert.equal(B.coincideBusqueda(seltzer, 'dolor seltzer'), true);
  assert.equal(B.coincideBusqueda(seltzer, 'dolor litio'), false);
  assert.equal(B.coincideBusqueda(seltzer, ''), true);
  assert.equal(B.coincideBusqueda(seltzer, '   '), true);
  assert.equal(B.coincideBusqueda(seltzer, undefined), true);
});

test('coincideBusqueda: no busca en placeholders y usa el título de YouTube si falta el título', () => {
  const sinTitulo = charla('c050', { titulo: '[Título]', partes: [parte('CONCURSO INTERNACIONAL DE ROBÓTICA')] });
  assert.equal(B.coincideBusqueda(sinTitulo, 'robotica'), true);
  assert.equal(B.coincideBusqueda(sinTitulo, 'disertante'), false);
});

// ---- 1.2 tema ----

test('filtrarPorTema: un tema, o todas con null, vacío o «todos»', () => {
  const lista = [seltzer, litio];
  assert.deepEqual(B.filtrarPorTema(lista, 'geologia').map((c) => c.id), ['c181']);
  assert.deepEqual(B.filtrarPorTema(lista, null).map((c) => c.id), ['c145', 'c181']);
  assert.deepEqual(B.filtrarPorTema(lista, '').map((c) => c.id), ['c145', 'c181']);
  assert.deepEqual(B.filtrarPorTema(lista, 'todos').map((c) => c.id), ['c145', 'c181']);
  assert.deepEqual(B.filtrarPorTema(lista, 'quimica'), []);
});

test('filtrar: tema y búsqueda combinados, sin modificar la lista', () => {
  const otraGeo = charla('c010', { titulo: 'Sales de potasio', disertante: 'Pabla Tognoli' });
  const lista = [seltzer, litio, otraGeo];
  const copia = JSON.parse(JSON.stringify(lista));
  assert.deepEqual(B.filtrar(lista, { tema: 'geologia', busqueda: 'litio' }).map((c) => c.id), ['c181']);
  assert.deepEqual(B.filtrar(lista, { tema: 'geologia', busqueda: 'tognoli' }).map((c) => c.id), ['c181', 'c010']);
  assert.deepEqual(B.filtrar(lista, { busqueda: 'seltzer' }).map((c) => c.id), ['c145']);
  assert.deepEqual(B.filtrar(lista, {}).length, 3);
  assert.deepEqual(lista, copia);
});

// ---- 1.3 orden ----

test('ordenarPorFecha: fecha real de la más nueva a la más vieja; sin fecha, por año y después', () => {
  const lista = [
    charla('a', { anio: 2026 }),
    charla('b', { anio: 2026, fecha: '25/09/2026' }),
    charla('c', { anio: 2025, fecha: '28/11/2025' }),
    charla('d', { anio: 2026, fecha: '09/10/2026' }),
    charla('e', { anio: 2021 })
  ];
  assert.deepEqual(B.ordenarPorFecha(lista).map((c) => c.id), ['d', 'b', 'a', 'c', 'e']);
});

test('ordenarPorFecha: a igual año, las nuevas sin fecha van primero', () => {
  const lista = [charla('c1', { anio: 2026 }), charla('n1', { anio: 2026 }), charla('c2', { anio: 2026, fecha: '01/03/2026' })];
  assert.deepEqual(B.ordenarPorFecha(lista, ['n1']).map((c) => c.id), ['n1', 'c2', 'c1']);
});

// ---- 1.4 paginar y contador ----

test('paginaDe: 24 por página, con rango y total de páginas', () => {
  const lista = Array.from({ length: 50 }, (_, i) => i);
  assert.deepEqual(B.paginaDe(lista, 1), { visibles: lista.slice(0, 24), pagina: 1, totalPaginas: 3, desde: 1, hasta: 24, total: 50 });
  assert.deepEqual(B.paginaDe(lista, 3), { visibles: lista.slice(48), pagina: 3, totalPaginas: 3, desde: 49, hasta: 50, total: 50 });
  assert.deepEqual(B.paginaDe([], 1), { visibles: [], pagina: 1, totalPaginas: 1, desde: 0, hasta: 0, total: 0 });
});

test('paginaDe: una página fuera de rango muestra la última; una inválida, la primera', () => {
  const lista = Array.from({ length: 50 }, (_, i) => i);
  assert.equal(B.paginaDe(lista, 99).pagina, 3);
  for (const mala of [0, -2, 1.5, NaN, null, undefined, 'abc']) assert.equal(B.paginaDe(lista, mala).pagina, 1, String(mala));
});

test('numerosDePagina: hasta 7 páginas, todas', () => {
  assert.deepEqual(B.numerosDePagina(1, 1), [1]);
  assert.deepEqual(B.numerosDePagina(4, 7), [1, 2, 3, 4, 5, 6, 7]);
});

test('numerosDePagina: estilo Mercado Libre (primera, última, actual y vecinas, «…» en los saltos)', () => {
  assert.deepEqual(B.numerosDePagina(1, 8), [1, 2, 3, '…', 8]);
  assert.deepEqual(B.numerosDePagina(2, 8), [1, 2, 3, '…', 8]);
  assert.deepEqual(B.numerosDePagina(5, 10), [1, '…', 4, 5, 6, '…', 10]);
  assert.deepEqual(B.numerosDePagina(8, 8), [1, '…', 6, 7, 8]);
  // si el salto es de una sola página, se muestra el número en lugar de «…»
  assert.deepEqual(B.numerosDePagina(4, 8), [1, 2, 3, 4, 5, '…', 8]);
  assert.deepEqual(B.numerosDePagina(6, 8), [1, '…', 5, 6, 7, 8]);
});

test('textoResultados: rango de la página, todas si entran en una, singular', () => {
  const lista = (n) => Array.from({ length: n }, (_, i) => i);
  assert.equal(B.textoResultados(B.paginaDe(lista(187), 2)), 'Mostrando 25–48 de 187 charlas');
  assert.equal(B.textoResultados(B.paginaDe(lista(187), 8)), 'Mostrando 169–187 de 187 charlas');
  assert.equal(B.textoResultados(B.paginaDe(lista(20), 1)), 'Mostrando 20 charlas');
  assert.equal(B.textoResultados(B.paginaDe(lista(1), 1)), 'Mostrando 1 charla');
  assert.equal(B.textoResultados(B.paginaDe([], 1)), 'Mostrando 0 charlas');
});

test('leerDireccion y direccionCon: ?pagina= (solo se escribe si es mayor que 1)', () => {
  assert.deepEqual(B.leerDireccion('?tema=geologia&pagina=2', ['geologia'], []), { tema: 'geologia', charla: null, pagina: 2, anio: null });
  assert.equal(B.leerDireccion('?pagina=abc', [], []).pagina, 1);
  assert.equal(B.leerDireccion('?pagina=0', [], []).pagina, 1);
  assert.equal(B.leerDireccion('?pagina=99', [], []).pagina, 99); // se acota al dibujar (paginaDe)
  assert.equal(B.direccionCon({ tema: 'geologia', pagina: 2 }), '?tema=geologia&pagina=2');
  assert.equal(B.direccionCon({ tema: 'geologia', pagina: 1 }), '?tema=geologia');
  assert.equal(B.direccionCon({ pagina: 3 }, '?page_id=7&pagina=2'), '?page_id=7&pagina=3');
});

test('leerDireccion: el id de una charla unida a otra lleva a la que queda', () => {
  assert.equal(B.leerDireccion('?charla=c052', [], ['c051'], { c052: 'c051' }).charla, 'c051');
  assert.equal(B.leerDireccion('?charla=c052', [], ['c051']).charla, null);
});

// ---- 1.5 dirección ----

test('leerDireccion: tema y charla válidos, inválidos ignorados', () => {
  const temas = ['geologia', 'ia-tecnologia'];
  const charlas = ['c084', 'c181'];
  assert.deepEqual(B.leerDireccion('?tema=geologia', temas, charlas), { tema: 'geologia', charla: null, pagina: 1, anio: null });
  assert.deepEqual(B.leerDireccion('?charla=c084', temas, charlas), { tema: null, charla: 'c084', pagina: 1, anio: null });
  assert.deepEqual(B.leerDireccion('?tema=quimica&charla=c999', temas, charlas), { tema: null, charla: null, pagina: 1, anio: null });
  assert.deepEqual(B.leerDireccion('tema=ia-tecnologia&charla=c181', temas, charlas), { tema: 'ia-tecnologia', charla: 'c181', pagina: 1, anio: null });
  assert.deepEqual(B.leerDireccion('?tema=ia%2Dtecnologia', temas, charlas), { tema: 'ia-tecnologia', charla: null, pagina: 1, anio: null });
  assert.deepEqual(B.leerDireccion('', temas, charlas), { tema: null, charla: null, pagina: 1, anio: null });
  assert.deepEqual(B.leerDireccion(undefined, temas, charlas), { tema: null, charla: null, pagina: 1, anio: null });
});

test('direccionCon: arma ?tema= y ?charla= y quita los vacíos', () => {
  assert.equal(B.direccionCon({ tema: 'geologia' }), '?tema=geologia');
  assert.equal(B.direccionCon({ tema: null, charla: 'c084', pagina: 1, anio: null }), '?charla=c084');
  assert.equal(B.direccionCon({}), '');
});

test('direccionCon: conserva los otros parámetros de la dirección (WordPress) y reemplaza tema y charla', () => {
  assert.equal(B.direccionCon({ tema: 'geologia' }, '?page_id=123'), '?page_id=123&tema=geologia');
  assert.equal(B.direccionCon({ tema: null }, '?page_id=123&tema=geologia&charla=c084'), '?page_id=123');
  assert.equal(B.direccionCon({ charla: 'c084' }, '?tema=quimica&x=1'), '?x=1&charla=c084');
});

// ---- 1.6 nombres de las partes ----

test('nombresDePartes: una sola parte -> «Ver charla · duración»', () => {
  assert.deepEqual(B.nombresDePartes(charla('x', { partes: [parte('Algo', yt(5), '31:40')] })), [{ texto: 'Ver charla · 31:40', url: yt(5) }]);
});

test('nombresDePartes: varias partes, «Debate» y «Parte N y debate» según el título de YouTube', () => {
  const c = charla('c165', { partes: [
    parte('Parte 1 Situación mundial de los recursos de uranio  Luis López', yt(1), '1:20:03'),
    parte('DEBATE   Situación mundial de los depósitos de uranio Luis López', yt(2), '29:12')
  ] });
  assert.deepEqual(B.nombresDePartes(c).map((p) => p.texto), ['Parte 1 · 1:20:03', 'Debate · 29:12']);
  const d = charla('c131', { partes: [
    parte('ONDAS GRAVITACIONALES  ROBERTO LAURO 20 08 2021 PARTE 1', yt(3), '58:45'),
    parte('ONDAS GRAVITACIONALES  ROBERTO LAURO 20 08 2021 PARTE 2 Y DEBATE', yt(4), '13:55')
  ] });
  assert.deepEqual(B.nombresDePartes(d).map((p) => p.texto), ['Parte 1 · 58:45', 'Parte 2 y debate · 13:55']);
  const e = charla('c114', { partes: [parte('ROTACIONES PARTE 1', yt(5), '1:00:00'), parte('ROTACIONES PARTE 2 PREGUNTAS', yt(6), '20:00'), parte('ROTACIONES TRES', yt(7), '5:00')] });
  assert.deepEqual(B.nombresDePartes(e).map((p) => p.texto), ['Parte 1 · 1:00:00', 'Parte 2 y debate · 20:00', 'Parte 3 · 5:00']);
});

test('nombresDePartes: partes sin enlace se omiten sin renumerar; sin duración, solo el nombre', () => {
  const c = charla('x', { partes: [parte('A parte 1', null), parte('A parte 2', yt(2), 'mal')] });
  assert.deepEqual(B.nombresDePartes(c), [{ texto: 'Parte 2', url: yt(2) }]);
  assert.deepEqual(B.nombresDePartes(charla('y', { partes: [parte('A', 'javascript:alert(1)')] })), []);
  assert.deepEqual(B.nombresDePartes(null), []);
});

// ---- 1.7 integración con los datos reales ----

test('integración: la videoteca con los datos reales no muestra placeholders y ordena por fecha', () => {
  const { cargarArchivoDeDatos } = require('../scripts/lib/cargar-datos.js');
  const { aplicarCorrecciones } = require('../js/aplicar-correcciones.js');
  const L = require('../js/portada-logica.js');
  const raiz = path.join(__dirname, '..', 'data');
  const cargar = (a, v) => JSON.parse(JSON.stringify(cargarArchivoDeDatos(path.join(raiz, a), v)));
  const temas = cargar('temas.js', 'AAC_TEMAS');
  const nuevas = cargar('charlas-nuevas.js', 'AAC_CHARLAS_NUEVAS');
  const charlas = aplicarCorrecciones(cargar('charlas.js', 'AAC_CHARLAS'), cargar('correcciones.js', 'AAC_CORRECCIONES'), nuevas,
    cargar('archivo-charlas.js', 'AAC_ARCHIVO_CHARLAS'));
  const ordenadas = B.ordenarPorFecha(charlas, nuevas.map((c) => c.id));
  assert.equal(ordenadas.length, charlas.length);
  for (const c of ordenadas) {
    const textos = [L.tituloVisible(c), L.disertanteVisible(c), L.fechaDeCharla(c)].concat(B.nombresDePartes(c).map((p) => p.texto));
    for (const t of textos.filter(Boolean)) assert.doesNotMatch(t, /[[\]]/, c.id + ': ' + t);
    assert.ok(L.tituloVisible(c), c.id + ' sin título visible');
    assert.ok(B.nombresDePartes(c).length > 0, c.id + ' sin botones');
  }
  const clave = (c) => (c.fecha ? c.fecha.slice(6) + c.fecha.slice(3, 5) + c.fecha.slice(0, 2) : null);
  const fechadas = ordenadas.filter((c) => c.fecha);
  for (let i = 1; i < fechadas.length; i++) assert.ok(clave(fechadas[i - 1]) >= clave(fechadas[i]), fechadas[i].id);
  for (const t of temas) assert.ok(B.filtrarPorTema(charlas, t.id).length > 0, 'tema sin charlas: ' + t.id);
  assert.equal(B.filtrar(charlas, { busqueda: 'seltzer' }).every((c) => /seltzer/i.test(c.disertante + ' ' + L.tituloVisible(c))), true);
});

// ---- C-04b: varios temas por charla y chips en orden alfabético ----

test('filtrarPorTema: incluye las charlas que tienen el tema entre los suyos (lista o texto)', () => {
  const doble = charla('c200', { tema: ['agua-ambiente', 'geologia'] });
  const texto = charla('c201', { tema: 'agua-ambiente' });
  assert.deepEqual(B.filtrarPorTema([seltzer, litio, doble, texto], 'geologia').map((c) => c.id), ['c181', 'c200']);
  assert.deepEqual(B.filtrarPorTema([seltzer, litio, doble, texto], 'agua-ambiente').map((c) => c.id), ['c200', 'c201']);
});

test('opcionesDeTema: «Todos los temas» primero y el resto por etiqueta, alfabético en español', () => {
  const temas = [
    { id: 'ia', nombre: 'Inteligencia artificial', etiqueta: 'IA y tecnología' },
    { id: 'agua', nombre: 'Agua', etiqueta: 'Agua y ambiente' },
    { id: 'espacio', nombre: 'Espacio', etiqueta: 'Espacio y astronomía' }
  ];
  assert.deepEqual(B.opcionesDeTema(temas), [
    { id: null, etiqueta: 'Todos los temas' },
    { id: 'agua', etiqueta: 'Agua y ambiente' },
    { id: 'espacio', etiqueta: 'Espacio y astronomía' },
    { id: 'ia', etiqueta: 'IA y tecnología' }
  ]);
});

test('opcionesDeTema: tildes y mayúsculas no alteran el orden; sin etiqueta usa el nombre; ignora inválidos', () => {
  const temas = [
    { id: 'optica', nombre: 'Óptica', etiqueta: 'Óptica' },
    { id: 'nubes', nombre: 'nubes', etiqueta: null },
    { id: 'mar', nombre: 'Mar', etiqueta: 'Mar' },
    { id: 'malo', nombre: '[Tema]', etiqueta: '[Tema]' },
    null
  ];
  assert.deepEqual(B.opcionesDeTema(temas).map((o) => o.etiqueta), ['Todos los temas', 'Mar', 'nubes', 'Óptica']);
  assert.deepEqual(B.opcionesDeTema(null), [{ id: null, etiqueta: 'Todos los temas' }]);
});

// ---- C-04f: filtro por año ----

test('anioDe: el año de la fecha exacta; si no hay, el aproximado; null si no hay ninguno', () => {
  assert.equal(B.anioDe(charla('c1', { fecha: '20/09/2024', anio: 2025 })), 2024);
  assert.equal(B.anioDe(charla('c2', { anio: 2021 })), 2021);
  assert.equal(B.anioDe({ id: 'c3' }), null);
  assert.equal(B.anioDe(null), null);
});

test('aniosDisponibles: sin repetir, del más nuevo al más viejo', () => {
  const lista = [charla('a', { anio: 2021 }), charla('b', { fecha: '05/04/2024' }), charla('c', { anio: 2024 }), charla('d', { anio: 2023 }), { id: 'x' }];
  assert.deepEqual(B.aniosDisponibles(lista), [2024, 2023, 2021]);
  assert.deepEqual(B.aniosDisponibles(null), []);
});

test('filtrar: el año se combina con el tema y la búsqueda; null es todos', () => {
  const lista = [
    charla('c1', { titulo: 'Datación de minerales', disertante: 'Pablo Rolando', fecha: '19/05/2023' }),
    charla('c2', { titulo: 'Explorando un proyecto minero', disertante: 'Pablo Rolando', fecha: '14/05/2021' }),
    charla('c3', { titulo: 'Criptografía', disertante: 'Ernesto Gandolfo', tema: ['fisica'], fecha: '30/06/2023' })
  ];
  assert.deepEqual(B.filtrar(lista, { anio: 2023 }).map((c) => c.id), ['c1', 'c3']);
  assert.deepEqual(B.filtrar(lista, { anio: 2023, tema: 'geologia', busqueda: 'rolando' }).map((c) => c.id), ['c1']);
  assert.deepEqual(B.filtrar(lista, { anio: null, busqueda: 'rolando' }).map((c) => c.id), ['c1', 'c2']);
  assert.deepEqual(B.filtrar(lista, { anio: 1999 }), []);
});

test('leerDireccion y direccionCon: ?anio= solo si es un año disponible; se escribe después del tema', () => {
  assert.equal(B.leerDireccion('?anio=2023', [], [], null, [2024, 2023]).anio, 2023);
  assert.equal(B.leerDireccion('?anio=1999', [], [], null, [2024, 2023]).anio, null);
  assert.equal(B.leerDireccion('?anio=abc', [], [], null, [2023]).anio, null);
  assert.equal(B.leerDireccion('', [], []).anio, null);
  assert.equal(B.direccionCon({ tema: 'geologia', anio: 2023, pagina: 2 }), '?tema=geologia&anio=2023&pagina=2');
  assert.equal(B.direccionCon({ anio: null }, '?page_id=7&anio=2021'), '?page_id=7');
});
