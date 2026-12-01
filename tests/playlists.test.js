'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../scripts/lib/playlists.js');

const V = (id) => id.padEnd(11, '_'); // ids de video de 11 caracteres, como en YouTube
const URL_ = (id) => 'https://www.youtube.com/watch?v=' + V(id);
const LISTA = (id) => 'https://www.youtube.com/playlist?list=' + id;
const TEMAS = [
  { id: 'geologia', nombre: 'Geología', playlist_url: LISTA('PLgeo') },
  { id: 'agua', nombre: 'Agua', playlist_url: LISTA('PLagua') },
  { id: 'historia', nombre: 'Historia', playlist_url: null }
];
// Forma de la salida de `yt-dlp --flat-playlist -J` de una lista
const json = (id, title, ids) => ({ id, title, entries: ids.map((v) => ({ id: V(v), title: 'Video ' + v })) });
const charla = (id, tema, videos) => ({ id, titulo: 'Charla ' + id, disertante: '[Disertante]', tema, anio: 2024, partes: videos.map((v) => ({ duracion: '10:00', url: v ? URL_(v) : null, vistas: 1, titulo_original: 'Video ' + v })), revisar: [] });

// ---- idDeLista ----

test('idDeLista: saca el id de list= y devuelve null si no hay', () => {
  assert.equal(P.idDeLista(LISTA('PLabc')), 'PLabc');
  assert.equal(P.idDeLista('https://www.youtube.com/watch?v=x&list=PLxyz&index=2'), 'PLxyz');
  assert.equal(P.idDeLista(null), null);
  assert.equal(P.idDeLista('https://www.youtube.com/@canal'), null);
});

// ---- leerListas ----

test('leerListas: normaliza la salida de yt-dlp y descarta ids repetidos dentro de una lista', () => {
  const r = P.leerListas([json('PLgeo', 'Geología y más', ['a1', 'a2', 'a1'])]);
  assert.deepEqual(r, [{ id: 'PLgeo', titulo: 'Geología y más', videos: [V('a1'), V('a2')], titulos: { [V('a1')]: 'Video a1', [V('a2')]: 'Video a2' } }]);
});

test('leerListas: ignora entradas sin id y objetos que no son listas', () => {
  const r = P.leerListas([{ id: 'PLx', title: 'X', entries: [{ title: 'sin id' }, null, { id: 'b1' }] }, null, { title: 'sin entries' }]);
  assert.deepEqual(r.map((l) => [l.id, l.videos]), [['PLx', ['b1']]]);
});

// ---- temasPorVideo ----

test('temasPorVideo: vincula por id de lista (no por nombre) y ordena por temas.js', () => {
  const listas = P.leerListas([json('PLagua', 'Otro nombre', ['v1', 'v2']), json('PLgeo', 'Geo', ['v2', 'v3'])]);
  const m = P.temasPorVideo(listas, TEMAS);
  assert.deepEqual(m.porVideo.get(V('v1')), ['agua']);
  assert.deepEqual(m.porVideo.get(V('v2')), ['geologia', 'agua']);
  assert.deepEqual(m.porVideo.get(V('v3')), ['geologia']);
  assert.deepEqual(m.listasSinTema, []);
  assert.deepEqual(m.temasSinLista, ['historia']);
});

test('temasPorVideo: una lista sin tema no crea temas y se informa', () => {
  const m = P.temasPorVideo(P.leerListas([json('PLnueva', 'Química', ['q1'])]), TEMAS);
  assert.equal(m.porVideo.has(V('q1')), false);
  assert.deepEqual(m.listasSinTema.map((l) => [l.id, l.titulo, l.videos.length]), [['PLnueva', 'Química', 1]]);
  assert.deepEqual(m.temasSinLista, ['geologia', 'agua', 'historia']);
});

// ---- asignarTemas ----

const MAPA = () => P.temasPorVideo(P.leerListas([json('PLgeo', 'G', ['g1', 'x1']), json('PLagua', 'A', ['a1', 'x1'])]), TEMAS);

test('asignarTemas: el tema sale de la lista de sus partes y se informan los cambios', () => {
  const r = P.asignarTemas([charla('c1', ['agua'], ['g1']), charla('c2', ['agua'], ['a1'])], MAPA());
  assert.deepEqual(r.charlas.map((c) => c.tema), [['geologia'], ['agua']]);
  assert.deepEqual(r.cambios, [{ charla: 'c1', titulo: 'Charla c1', antes: ['agua'], despues: ['geologia'] }]);
});

test('asignarTemas: unión de las listas de todas las partes, en orden de temas.js, e informa partes en listas distintas', () => {
  const r = P.asignarTemas([charla('c1', ['historia'], ['a1', 'g1']), charla('c2', ['historia'], ['x1'])], MAPA());
  assert.deepEqual(r.charlas.map((c) => c.tema), [['geologia', 'agua'], ['geologia', 'agua']]);
  assert.deepEqual(r.partesEnListasDistintas.map((x) => x.charla), ['c1']);
});

test('asignarTemas: sin ninguna parte en una lista conserva el tema y la informa; no modifica la entrada', () => {
  const entrada = [charla('c1', ['historia'], ['zz', null])];
  const copia = JSON.parse(JSON.stringify(entrada));
  const r = P.asignarTemas(entrada, MAPA());
  assert.deepEqual(r.charlas[0].tema, ['historia']);
  assert.deepEqual(r.sinLista.map((x) => x.charla), ['c1']);
  assert.deepEqual(r.cambios, []);
  assert.deepEqual(entrada, copia);
});

test('asignarTemas: un tema escrito como texto se pasa a lista al conservarlo', () => {
  const r = P.asignarTemas([charla('c1', 'historia', ['zz'])], MAPA());
  assert.deepEqual(r.charlas[0].tema, ['historia']);
});

// ---- videosFueraDelCatalogo ----

test('videosFueraDelCatalogo: lista los videos de las listas que no usa ninguna charla del catálogo ni nueva', () => {
  const listas = P.leerListas([json('PLgeo', 'G', ['g1', 'n1', 'f1'])]);
  const r = P.videosFueraDelCatalogo(listas, [charla('c1', ['geologia'], ['g1'])], [charla('c187', 'geologia', ['n1'])]);
  assert.deepEqual(r, [{ video: V('f1'), titulo: 'Video f1', listas: ['G'] }]);
});

// ---- diferenciasManuales ----

test('diferenciasManuales: avisa nuevas y correcciones cuyo tema no coincide con las listas', () => {
  const mapa = MAPA();
  const nuevas = [charla('c187', 'agua', ['g1']), charla('c188', ['geologia'], ['g1']), charla('c189', 'agua', ['zz'])];
  const catalogo = [charla('c1', ['geologia'], ['g1']), charla('c2', ['agua'], ['a1'])];
  const correcciones = { c1: { tema: 'agua' }, c2: { tema: ['agua'] }, c3: { titulo: 'x' } };
  const r = P.diferenciasManuales(catalogo, nuevas, correcciones, mapa);
  assert.deepEqual(r, [
    { charla: 'c187', archivo: 'data/charlas-nuevas.js', manual: ['agua'], listas: ['geologia'] },
    { charla: 'c1', archivo: 'data/correcciones.js', manual: ['agua'], listas: ['geologia'] }
  ]);
});

// ---- generarReporteTemas ----

test('generarReporteTemas: arma las secciones con conteo y "(ninguna)" si están vacías', () => {
  const md = P.generarReporteTemas({
    listas: [{ id: 'PLgeo', titulo: 'G', videos: ['g1'] }],
    cambios: [{ charla: 'c1', titulo: 'Charla c1', antes: ['agua'], despues: ['geologia'] }],
    sinLista: [{ charla: 'c9', titulo: 'Nueve', tema: ['historia'] }],
    fuera: [], listasSinTema: [], temasSinLista: ['historia'], partesEnListasDistintas: [], manuales: []
  });
  assert.match(md, /^# Reporte de temas/);
  assert.match(md, /## Cambios de tema \(1\)\n\n- c1 · Charla c1 · agua → geologia/);
  assert.match(md, /## Charlas sin lista \(1\)\n\n- c9 · Nueve · conserva historia/);
  assert.match(md, /## Videos de las listas fuera del catálogo \(0\)\n\n\(ninguna\)/);
  assert.match(md, /## Temas sin lista \(1\)\n\n- historia/);
});

// ---- duplicados confirmados (C-04c) ----

test('videosFueraDelCatalogo: un duplicado confirmado no se lista como fuera del catálogo', () => {
  const listas = P.leerListas([json('PLgeo', 'G', ['g1', 'f1', 'd1'])]);
  const r = P.videosFueraDelCatalogo(listas, [charla('c1', ['geologia'], ['g1'])], [], { [V('d1')]: { de: V('g1') } });
  assert.deepEqual(r.map((x) => x.video), [V('f1')]);
});

test('generarReporteTemas: lista los duplicados confirmados aparte', () => {
  const md = P.generarReporteTemas({
    listas: [], cambios: [], sinLista: [], fuera: [], listasSinTema: [], temasSinLista: [], partesEnListasDistintas: [], manuales: [],
    duplicados: [{ video: 'Vi2VE0YvU_0', de: 'uENlo4ECGUM', nota: 'repetido, no listado' }]
  });
  assert.match(md, /## Duplicados confirmados \(1\)\n\n- Vi2VE0YvU_0 · duplicado confirmado de uENlo4ECGUM \(repetido, no listado\): no se suma/);
});
