'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { aplicarCorrecciones } = require('../js/aplicar-correcciones.js');

const URL_A = 'https://www.youtube.com/watch?v=AAAAAAAAAAA';
const URL_B = 'https://www.youtube.com/watch?v=BBBBBBBBBBB';
const URL_C = 'https://www.youtube.com/watch?v=CCCCCCCCCCC';

const parte = (url, titulo) => ({ duracion: '10:00', url, vistas: 5, titulo_original: titulo || 'orig' });
const generadas = () => [
  { id: 'c001', titulo: '[Título]', disertante: '[Disertante]', tema: ['geologia'], anio: 2024, partes: [parte(URL_A, 'uno')], revisar: ['titulo', 'disertante', 'vistas'] },
  { id: 'c002', titulo: 'TODO EN MAYUSCULAS', disertante: 'Dra Ana Luna', tema: ['ia-tecnologia'], anio: 2020, partes: [parte(URL_B, 'a'), parte(null, 'b')], revisar: ['titulo', 'partes'] }
];
const clon = (x) => JSON.parse(JSON.stringify(x));
const por = (lista, id) => lista.find((c) => c.id === id);

test('sin correcciones ni nuevas: igual al generado y sin modificarlo', () => {
  const g = generadas();
  const copia = clon(g);
  const r = aplicarCorrecciones(g, {}, []);
  assert.deepEqual(r, copia);
  assert.deepEqual(g, copia);
  assert.notEqual(r[0], g[0]); // objetos nuevos
});

test('tolera correcciones y nuevas ausentes', () => {
  assert.deepEqual(aplicarCorrecciones(generadas()), generadas());
  assert.deepEqual(aplicarCorrecciones(generadas(), null, null), generadas());
});

test('corrige titulo, disertante, tema, anio y destacada sin tocar partes ni titulo_original', () => {
  const r = aplicarCorrecciones(generadas(), {
    c001: { titulo: 'Energía solar', disertante: 'Prof. Juan Pérez', tema: 'agua-ambiente', anio: 2023, destacada: true }
  }, []);
  const c = por(r, 'c001');
  assert.equal(c.titulo, 'Energía solar');
  assert.equal(c.disertante, 'Prof. Juan Pérez');
  assert.deepEqual(c.tema, ['agua-ambiente']);
  assert.equal(c.anio, 2023);
  assert.equal(c.destacada, true);
  assert.deepEqual(c.partes, generadas()[0].partes);
  assert.deepEqual(por(r, 'c002'), generadas()[1]); // las demás no cambian
});

test('otra charla, otros valores: destacada false y solo el campo corregido cambia', () => {
  const r = aplicarCorrecciones(generadas(), { c002: { destacada: false, anio: 2021 } }, []);
  const c = por(r, 'c002');
  assert.equal(c.destacada, false);
  assert.equal(c.anio, 2021);
  assert.equal(c.titulo, 'TODO EN MAYUSCULAS');
});

test('completar disertante con texto real quita esa marca de revisar', () => {
  const r = aplicarCorrecciones(generadas(), { c001: { disertante: 'Prof. Juan Pérez' } }, []);
  assert.deepEqual(por(r, 'c001').revisar, ['titulo', 'vistas']);
});

test('completar titulo con texto real quita su marca; un placeholder entre corchetes no la quita', () => {
  const a = aplicarCorrecciones(generadas(), { c001: { titulo: 'Un título' } }, []);
  assert.deepEqual(por(a, 'c001').revisar, ['disertante', 'vistas']);
  const b = aplicarCorrecciones(generadas(), { c001: { titulo: '[Otro placeholder]', disertante: '  [Disertante]  ' } }, []);
  assert.deepEqual(por(b, 'c001').revisar, ['titulo', 'disertante', 'vistas']);
});

test('confirmados quita las marcas listadas y deja el título como está', () => {
  const r = aplicarCorrecciones(generadas(), { c002: { confirmados: ['titulo'] } }, []);
  assert.deepEqual(por(r, 'c002').revisar, ['partes']);
  assert.equal(por(r, 'c002').titulo, 'TODO EN MAYUSCULAS');
  const r2 = aplicarCorrecciones(generadas(), { c002: { confirmados: ['titulo', 'partes'] } }, []);
  assert.deepEqual(por(r2, 'c002').revisar, []);
});

test('enlace manual por id de charla y número de parte (también null para anular)', () => {
  const r = aplicarCorrecciones(generadas(), { c002: { partes: { 2: { url: URL_C }, 1: { url: null } } } }, []);
  assert.deepEqual(por(r, 'c002').partes.map((p) => p.url), [null, URL_C]);
  assert.equal(por(r, 'c002').partes[1].vistas, 5);
  assert.equal(por(r, 'c002').partes[1].titulo_original, 'b');
  const r2 = aplicarCorrecciones(generadas(), { c001: { partes: { 1: { url: URL_B } } } }, []);
  assert.deepEqual(por(r2, 'c001').partes.map((p) => p.url), [URL_B]);
});

test('charlas nuevas van al final y también reciben correcciones', () => {
  const nueva = { id: 'c187', titulo: 'Nueva', disertante: 'Dr Ana', tema: 'geologia', anio: 2026, partes: [parte(URL_C)], revisar: [] };
  const r = aplicarCorrecciones(generadas(), { c187: { titulo: 'Nueva corregida' } }, [nueva]);
  assert.deepEqual(r.map((c) => c.id), ['c001', 'c002', 'c187']);
  assert.equal(por(r, 'c187').titulo, 'Nueva corregida');
  assert.equal(nueva.titulo, 'Nueva');
  const dos = aplicarCorrecciones(generadas(), {}, [nueva, { ...nueva, id: 'c188' }]);
  assert.deepEqual(dos.map((c) => c.id), ['c001', 'c002', 'c187', 'c188']);
});

test('correcciones mal escritas se ignoran sin lanzar errores', () => {
  const malas = {
    c999: { titulo: 'No existe' },
    c001: { titlo: 'error de tipeo', anio: '2023', destacada: 'si', partes: { 7: { url: URL_A }, x: { url: URL_A }, 1: { enlace: URL_A } }, confirmados: 'titulo' },
    c002: 'texto'
  };
  const r = aplicarCorrecciones(generadas(), malas, []);
  assert.deepEqual(r, generadas());
  assert.equal(JSON.stringify(r).includes('No existe'), false);
});

test('se carga como <script> común: define solo window.AAC_aplicarCorrecciones', () => {
  const codigo = fs.readFileSync(path.join(__dirname, '..', 'js', 'aplicar-correcciones.js'), 'utf8');
  const contexto = { window: {} };
  vm.runInNewContext(codigo, contexto);
  assert.deepEqual(Object.keys(contexto.window), ['AAC_aplicarCorrecciones']);
  assert.deepEqual(Object.keys(contexto), ['window']);
  const r = contexto.window.AAC_aplicarCorrecciones(generadas(), { c001: { titulo: 'X' } }, []);
  assert.equal(r[0].titulo, 'X');
  assert.doesNotMatch(codigo, /^\s*(import|export)\s/m);
});

// ---- archivo cruzado del sitio viejo (C-02b) ----

test('archivo cruzado: fecha, disertante y título, y anio sale de la fecha', () => {
  const g = generadas();
  const archivo = { c001: { fecha: '25/09/2026', disertante: 'José María Amoretti', titulo: 'Pinceladas' } };
  const r = aplicarCorrecciones(g, {}, [], archivo);
  const c = por(r, 'c001');
  assert.equal(c.fecha, '25/09/2026');
  assert.equal(c.anio, 2026);
  assert.equal(c.disertante, 'José María Amoretti');
  assert.equal(c.titulo, 'Pinceladas');
  assert.deepEqual(c.revisar, ['vistas']);
  assert.deepEqual(g, generadas()); // no modifica los argumentos
  assert.deepEqual(archivo.c001, { fecha: '25/09/2026', disertante: 'José María Amoretti', titulo: 'Pinceladas' });
});

test('archivo cruzado: la corrección manual gana, y la fecha del archivo se mantiene', () => {
  const r = aplicarCorrecciones(generadas(), { c001: { disertante: 'J. M. Amoretti' } }, [],
    { c001: { fecha: '25/09/2026', disertante: 'José María Amoretti' } });
  const c = por(r, 'c001');
  assert.equal(c.disertante, 'J. M. Amoretti');
  assert.equal(c.fecha, '25/09/2026');
});

test('fecha en una corrección: anio sale de la fecha aunque el archivo diga otra', () => {
  const r = aplicarCorrecciones(generadas(), { c002: { fecha: '11/11/2022' } }, [], { c002: { fecha: '03/03/2021' } });
  const c = por(r, 'c002');
  assert.equal(c.fecha, '11/11/2022');
  assert.equal(c.anio, 2022);
});

test('fecha mal escrita: se ignora sin romper', () => {
  const r = aplicarCorrecciones(generadas(), { c002: { fecha: '31/02/2023' } }, [], { c001: { fecha: 'mañana' }, c999: { fecha: '01/01/2020' } });
  assert.equal(por(r, 'c002').fecha, undefined);
  assert.equal(por(r, 'c002').anio, 2020);
  assert.equal(por(r, 'c001').fecha, undefined);
});

test('sin archivo cruzado: igual que antes', () => {
  assert.deepEqual(aplicarCorrecciones(generadas(), {}, [], undefined), aplicarCorrecciones(generadas(), {}, []));
});

// ---- tema como lista y marca fecha (C-04b) ----

test('tema: la vista combinada siempre entrega una lista; una corrección reemplaza la lista completa', () => {
  const g = generadas();
  g[1].tema = 'ia-tecnologia'; // catálogo viejo con texto
  const nueva = { id: 'c187', titulo: 'Nueva', disertante: 'Dr Ana', tema: 'geologia', anio: 2026, partes: [parte(URL_C)], revisar: [] };
  const r = aplicarCorrecciones(g, { c001: { tema: ['agua-ambiente', 'geologia'] } }, [nueva]);
  assert.deepEqual(r.map((c) => c.tema), [['agua-ambiente', 'geologia'], ['ia-tecnologia'], ['geologia']]);
});

test('tema: una lista vacía o con valores que no son texto en una corrección se ignora', () => {
  const r = aplicarCorrecciones(generadas(), { c001: { tema: [] }, c002: { tema: [5] } }, []);
  assert.deepEqual(r.map((c) => c.tema), [['geologia'], ['ia-tecnologia']]);
});

test('fecha: una fecha válida (corrección o archivo) quita la marca fecha de revisar', () => {
  const nueva = { id: 'c187', titulo: 'Nueva', disertante: 'Dr Ana', tema: 'geologia', anio: 2026, partes: [parte(URL_C)], revisar: ['fecha'] };
  const r1 = aplicarCorrecciones([], { c187: { fecha: '13/11/2026' } }, [nueva]);
  assert.deepEqual(r1[0].revisar, []);
  const r2 = aplicarCorrecciones([], {}, [nueva], { c187: { fecha: '31/02/2026' } });
  assert.deepEqual(r2[0].revisar, ['fecha']); // fecha inválida: la marca queda
});

// ---- unión de charlas partidas y orden de partes (C-04c) ----

const { redireccionesDeUniones } = require('../js/aplicar-correcciones.js');
const URL_D = 'https://www.youtube.com/watch?v=DDDDDDDDDDD';
const partida = () => [
  { id: 'c010', titulo: 'Sismos', disertante: '[Disertante]', tema: ['geologia'], anio: 2024, partes: [parte(URL_A, 'p1')], revisar: ['disertante'] },
  { id: 'c011', titulo: '[Título]', disertante: 'Ana Luna', tema: ['agua'], anio: 2023, fecha: '05/06/2023', partes: [parte(URL_B, 'p2')], revisar: ['titulo'], destacada: true },
  { id: 'c012', titulo: 'Otra', disertante: 'X', tema: ['geologia'], anio: 2020, partes: [parte(URL_C, 'q1'), parte(URL_D, 'q2')], revisar: [] }
];

test('unir: la charla que queda suma las partes en el orden de la lista y las absorbidas desaparecen', () => {
  const r = aplicarCorrecciones(partida(), { c010: { unir: ['c010', 'c011'] } }, []);
  assert.deepEqual(r.map((c) => c.id), ['c010', 'c012']);
  assert.deepEqual(r[0].partes.map((p) => p.titulo_original), ['p1', 'p2']);
});

test('unir: el orden de la lista manda aunque la parte 1 tenga el id más alto', () => {
  const r = aplicarCorrecciones(partida(), { c010: { unir: ['c011', 'c010'] } }, []);
  assert.deepEqual(r[0].partes.map((p) => p.titulo_original), ['p2', 'p1']);
});

test('unir: completa lo que falta con la absorbida (disertante, fecha), une temas y destacada, sin pisar lo que ya tiene', () => {
  const c = aplicarCorrecciones(partida(), { c010: { unir: ['c010', 'c011'] } }, [])[0];
  assert.equal(c.titulo, 'Sismos');
  assert.equal(c.disertante, 'Ana Luna');
  assert.equal(c.fecha, '05/06/2023');
  assert.equal(c.anio, 2023);
  assert.deepEqual(c.tema, ['geologia', 'agua']);
  assert.equal(c.destacada, true);
  assert.deepEqual(c.revisar, []); // disertante completado; la marca titulo de la absorbida no aplica (la que queda tiene título)
});

test('unir: las demás correcciones de la que queda se aplican sobre la ficha ya unida (partes numeradas de nuevo)', () => {
  const r = aplicarCorrecciones(partida(), { c010: { unir: ['c010', 'c011'], titulo: 'Sismos en Mendoza', partes: { 2: { url: URL_D } } } }, []);
  assert.equal(r[0].titulo, 'Sismos en Mendoza');
  assert.equal(r[0].partes[1].url, URL_D);
});

test('unir: una unión inválida (id inexistente o sin la clave) se ignora sin romper', () => {
  assert.deepEqual(aplicarCorrecciones(partida(), { c010: { unir: ['c010', 'c999'] } }, []).map((c) => c.id), ['c010', 'c011', 'c012']);
  assert.deepEqual(aplicarCorrecciones(partida(), { c010: { unir: ['c011', 'c012'] } }, []).map((c) => c.id), ['c010', 'c011', 'c012']);
});

test('orden_partes: reordena las partes de la charla (y se aplica antes de unir)', () => {
  const r1 = aplicarCorrecciones(partida(), { c012: { orden_partes: [2, 1] } }, []);
  assert.deepEqual(r1[2].partes.map((p) => p.titulo_original), ['q2', 'q1']);
  const r2 = aplicarCorrecciones(partida(), { c010: { unir: ['c010', 'c012'] }, c012: { orden_partes: [2, 1] } }, []);
  assert.deepEqual(r2[0].partes.map((p) => p.titulo_original), ['p1', 'q2', 'q1']);
  const r3 = aplicarCorrecciones(partida(), { c012: { orden_partes: [1, 1] } }, []); // no es una permutación: se ignora
  assert.deepEqual(r3[2].partes.map((p) => p.titulo_original), ['q1', 'q2']);
});

test('redireccionesDeUniones: id absorbido → id que queda, solo de uniones válidas', () => {
  assert.deepEqual(redireccionesDeUniones({ c010: { unir: ['c011', 'c010'] }, c020: { unir: ['c020'] }, c030: { unir: 'c031' } }), { c011: 'c010' });
  assert.deepEqual(redireccionesDeUniones(null), {});
});
