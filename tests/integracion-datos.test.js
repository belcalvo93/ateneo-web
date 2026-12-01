'use strict';
// Integración: borrador real -> derivación en memoria -> validador, y los data/*.js versionados.
// No usa red ni yt-dlp ni node_modules.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { cargarArchivoDeDatos } = require('../scripts/lib/cargar-datos.js');
const { derivar } = require('../scripts/lib/derivar.js');
const { validar } = require('../scripts/lib/validar.js');

const raiz = path.join(__dirname, '..');
const borrador = JSON.parse(fs.readFileSync(path.join(raiz, 'data', 'charlas-borrador.json'), 'utf8'));
const clon = (x) => JSON.parse(JSON.stringify(x)); // los datos vienen de otro contexto de vm
const temas = clon(cargarArchivoDeDatos(path.join(raiz, 'data', 'temas.js'), 'AAC_TEMAS'));
const proxima = clon(cargarArchivoDeDatos(path.join(raiz, 'data', 'proxima-charla.js'), 'AAC_PROXIMA_CHARLA'));
const versionadas = clon(cargarArchivoDeDatos(path.join(raiz, 'data', 'charlas.js'), 'AAC_CHARLAS'));

// Conteos del borrador (derivación sin listas ni catálogo previo) y del catálogo versionado, con los temas de las
// listas de reproducción (C-04b, 01/12/2026: 9 charlas cambiaron de tema).
const PORTEMA_LISTAS = { geologia: 34, 'ia-tecnologia': 27, 'agua-ambiente': 26, 'neurociencia-salud': 27, 'historia-cultura': 21, 'espacio-astronomia': 18, 'fisica-matematica': 17, 'ingenieria-sismos': 16 };
const PORTEMA = { geologia: 35, 'ia-tecnologia': 30, 'agua-ambiente': 27, 'neurociencia-salud': 26, 'historia-cultura': 19, 'espacio-astronomia': 17, 'fisica-matematica': 17, 'ingenieria-sismos': 15 };

function conteoPorTema(charlas) {
  const n = {};
  for (const c of charlas) for (const t of c.tema) n[t] = (n[t] || 0) + 1;
  return n;
}
const titulosOriginales = (charlas) => charlas.flatMap((c) => c.partes.map((p) => p.titulo_original)).sort();
const duraciones = (charlas) => charlas.flatMap((c) => c.partes.map((p) => c.id + '|' + p.titulo_original + '|' + p.duracion)).sort();

test('derivación real: 186 charlas, 310 partes y conteos por tema', () => {
  const charlas = derivar(borrador, temas);
  assert.equal(charlas.length, 186);
  assert.equal(charlas.reduce((n, c) => n + c.partes.length, 0), 310);
  assert.deepEqual(conteoPorTema(charlas), PORTEMA);
  assert.deepEqual(charlas.map((c) => c.id), borrador.charlas.map((c) => c.id));
});

test('derivación real: no se pierde ningún título original, duración ni año', () => {
  const charlas = derivar(borrador, temas);
  const origen = borrador.charlas.flatMap((c) => c.videos.map((v) => c.id + '|' + v.titulo_original + '|' + v.duracion)).sort();
  assert.deepEqual(duraciones(charlas), origen);
  assert.deepEqual(charlas.map((c) => c.anio), borrador.charlas.map((c) => c.anio_aprox));
});

test('derivación real sin cruce: pasa el validador sin errores y las 310 partes quedan sin url', () => {
  const charlas = derivar(borrador, temas);
  const r = validar({ temas, charlas, proxima });
  assert.deepEqual(r.errores, []);
  assert.equal(r.resumen.partesSinUrl, 310);
  assert.equal(r.fallo, false);
  assert.ok(r.resumen.charlasConRevisar > 0);
});

test('derivación real: los disertantes automáticos son pocos y ninguno lleva título profesional', () => {
  const charlas = derivar(borrador, temas);
  const auto = charlas.filter((c) => c.disertante !== '[Disertante]');
  assert.ok(auto.length >= 25 && auto.length <= 40, 'charlas con disertante automático: ' + auto.length);
  // Sin títulos (Ateneo, 17/11/2026): un título para una eminencia se carga a mano en data/correcciones.js.
  for (const c of auto) assert.doesNotMatch(c.disertante, /^(?:dr|dra|ing|lic|prof|profa|arq|mg|mgter|bioq|geol|geól)\.?\s/i, c.id);
});

test('data/*.js versionados: mismas charlas y partes que el borrador y pasan el validador normal', () => {
  assert.equal(versionadas.length, 186);
  assert.equal(versionadas.reduce((n, c) => n + c.partes.length, 0), 310);
  assert.deepEqual(conteoPorTema(versionadas), PORTEMA_LISTAS);
  assert.deepEqual(titulosOriginales(versionadas), borrador.charlas.flatMap((c) => c.videos.map((v) => v.titulo_original)).sort());
  const r = validar({ temas, charlas: versionadas, proxima });
  assert.deepEqual(r.errores, []);
  assert.equal(r.fallo, false);
});

test('data/temas.js: 8 temas con ids únicos, cada uno con su lista de reproducción, y todos los del borrador se encuentran', () => {
  const { idDeLista } = require('../scripts/lib/playlists.js');
  assert.equal(temas.length, 8);
  assert.equal(new Set(temas.map((t) => t.id)).size, 8);
  const listas = temas.map((t) => idDeLista(t.playlist_url));
  assert.ok(listas.every(Boolean), 'todos los temas tienen playlist_url');
  assert.equal(new Set(listas).size, 8);
  assert.equal(temas.find((t) => t.id === 'ingenieria-sismos').nombre, 'Sismos, infraestructura y urbanismo');
  const ids = new Set(derivar(borrador, temas).flatMap((c) => c.tema));
  assert.equal(ids.size, 8);
});

test('data/correcciones.js y data/charlas-nuevas.js: cargan bien, no tocan el catálogo generado y la vista combinada es válida', () => {
  const { aplicarCorrecciones } = require('../js/aplicar-correcciones.js');
  const correcciones = clon(cargarArchivoDeDatos(path.join(raiz, 'data', 'correcciones.js'), 'AAC_CORRECCIONES'));
  const nuevas = clon(cargarArchivoDeDatos(path.join(raiz, 'data', 'charlas-nuevas.js'), 'AAC_CHARLAS_NUEVAS'));
  assert.deepEqual(nuevas.map((c) => [c.id, c.revisar]), [['c187', ['fecha']]]);
  // Sin correcciones ni nuevas, la vista combinada es el catálogo generado tal cual.
  assert.deepEqual(aplicarCorrecciones(versionadas, {}, []), versionadas);
  // Con las correcciones reales: mismas charlas y mismos ids; cada corrección de texto se ve en la vista.
  const antes = JSON.stringify(versionadas);
  const combinada = aplicarCorrecciones(versionadas, correcciones, nuevas);
  assert.equal(JSON.stringify(versionadas), antes);
  // Las charlas partidas que se unieron (unir) desaparecen como fichas propias y redirigen a la que queda.
  const { redireccionesDeUniones } = require('../js/aplicar-correcciones.js');
  const absorbidas = redireccionesDeUniones(correcciones);
  assert.equal(Object.keys(absorbidas).length, 19);
  assert.deepEqual(combinada.map((c) => c.id), versionadas.map((c) => c.id).filter((id) => !(id in absorbidas)).concat(['c187']));
  assert.deepEqual(combinada.find((c) => c.id === 'c187').tema, ['ia-tecnologia']);
  for (const id of Object.keys(correcciones)) {
    const charla = combinada.find((c) => c.id === id);
    assert.ok(charla, 'corrección a una charla que no existe: ' + id);
    for (const campo of ['titulo', 'disertante']) {
      if (campo in correcciones[id]) assert.equal(charla[campo], correcciones[id][campo]);
    }
  }
  const r = validar({ temas, charlas: versionadas, correcciones, nuevas, proxima });
  assert.deepEqual(r.errores, []);
  assert.equal(r.resumen.charlas, 168); // 186 del catálogo + c187 - 19 unidas a otra charla
});

test('data/charlas.js generado: tiene la marca ARCHIVO GENERADO con fecha y cantidad de videos de la foto', () => {
  const texto = fs.readFileSync(path.join(raiz, 'data', 'charlas.js'), 'utf8');
  assert.match(texto, /ARCHIVO GENERADO/);
  assert.match(texto, /\d{2}\/\d{2}\/\d{4} \(\d+ videos\)/);
  assert.equal((texto.match(/AÑO APROXIMADO/g) || []).length, 1);
});
