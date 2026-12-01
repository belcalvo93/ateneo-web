'use strict';

// Cruce de las listas de reproducción del canal con los temas y las charlas (C-04b, temas-playlists).
// Funciones puras: no leen ni escriben archivos ni usan internet. Nunca crean temas ni charlas.


const esObjeto = (x) => typeof x === 'object' && x !== null && !Array.isArray(x);
const RE_LISTA = /[?&]list=([\w-]+)/;
const RE_ID_VIDEO = /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/)([\w-]{11})/;

// Id de video de un enlace de YouTube; null si no es un enlace de video (igual que en regenerar.js).
function idDeVideo(url) {
  if (typeof url !== 'string') return null;
  const m = RE_ID_VIDEO.exec(url);
  return m ? m[1] : null;
}

// Id de una lista de reproducción a partir de su enlace (…?list=ID); null si no tiene.
function idDeLista(url) {
  if (typeof url !== 'string') return null;
  const m = RE_LISTA.exec(url);
  return m ? m[1] : null;
}

// Lista de temas de una charla: siempre una lista (un texto suelto pasa a lista de uno).
function temasDe(tema) {
  if (typeof tema === 'string') return [tema];
  return Array.isArray(tema) ? tema.filter((t) => typeof t === 'string') : [];
}

// Normaliza la salida de `yt-dlp --flat-playlist -J` de cada lista: [{ id, titulo, videos, titulos }].
function leerListas(jsons) {
  const listas = [];
  for (const j of Array.isArray(jsons) ? jsons : []) {
    if (!esObjeto(j) || typeof j.id !== 'string' || !Array.isArray(j.entries)) continue;
    const videos = [];
    const titulos = {};
    for (const e of j.entries) {
      if (!esObjeto(e) || typeof e.id !== 'string' || e.id in titulos) continue;
      videos.push(e.id);
      titulos[e.id] = typeof e.title === 'string' ? e.title : '';
    }
    listas.push({ id: j.id, titulo: typeof j.title === 'string' ? j.title : j.id, videos, titulos });
  }
  return listas;
}

// Mapa video -> ids de tema (en el orden de temas.js), vinculando cada lista por el id de su playlist_url.
function temasPorVideo(listas, temas) {
  const temaDeLista = new Map();
  for (const t of temas) {
    const id = idDeLista(t.playlist_url);
    if (id) temaDeLista.set(id, t.id);
  }
  const orden = new Map(temas.map((t, i) => [t.id, i]));
  const porVideo = new Map();
  const listasSinTema = [];
  const conLista = new Set();
  for (const l of listas) {
    const tema = temaDeLista.get(l.id);
    if (!tema) {
      listasSinTema.push(l);
      continue;
    }
    conLista.add(tema);
    for (const v of l.videos) {
      const ts = porVideo.get(v) || [];
      if (!ts.includes(tema)) ts.push(tema);
      porVideo.set(v, ts);
    }
  }
  for (const ts of porVideo.values()) ts.sort((a, b) => orden.get(a) - orden.get(b));
  return { porVideo, listasSinTema, temasSinLista: temas.filter((t) => !conLista.has(t.id)).map((t) => t.id), orden };
}

const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

// Temas que dan las listas para una charla: unión de las de sus partes con enlace ([] si ninguna está).
function temasDeListas(charla, mapa) {
  const porParte = (Array.isArray(charla.partes) ? charla.partes : [])
    .map((p) => idDeVideo(esObjeto(p) ? p.url : null))
    .filter(Boolean)
    .map((v) => mapa.porVideo.get(v) || []);
  const union = [...new Set(porParte.flat())].sort((a, b) => mapa.orden.get(a) - mapa.orden.get(b));
  const distintas = new Set(porParte.map((ts) => ts.join('+'))).size > 1;
  return { temas: union, distintas };
}

// Asigna a cada charla los temas de sus listas. Sin ninguna parte en una lista, conserva el tema que tenía.
// No modifica la entrada. Devuelve { charlas, cambios, sinLista, partesEnListasDistintas }.
function asignarTemas(charlas, mapa) {
  const cambios = [];
  const sinLista = [];
  const partesEnListasDistintas = [];
  const salida = charlas.map((c) => {
    const antes = temasDe(c.tema);
    const { temas, distintas } = temasDeListas(c, mapa);
    const copia = JSON.parse(JSON.stringify(c));
    if (temas.length === 0) {
      sinLista.push({ charla: c.id, titulo: c.titulo, tema: antes });
      copia.tema = antes;
      return copia;
    }
    if (distintas) partesEnListasDistintas.push({ charla: c.id, titulo: c.titulo, tema: temas });
    if (!igual(antes, temas)) cambios.push({ charla: c.id, titulo: c.titulo, antes, despues: temas });
    copia.tema = temas;
    return copia;
  });
  return { charlas: salida, cambios, sinLista, partesEnListasDistintas };
}

// Videos de las listas que no usa ninguna charla del catálogo ni de las nuevas (sin los duplicados confirmados).
function videosFueraDelCatalogo(listas, catalogo, nuevas, duplicados) {
  const usados = new Set(Object.keys(esObjeto(duplicados) ? duplicados : {}));
  for (const c of [...(catalogo || []), ...(nuevas || [])]) {
    for (const p of esObjeto(c) && Array.isArray(c.partes) ? c.partes : []) {
      const v = idDeVideo(esObjeto(p) ? p.url : null);
      if (v) usados.add(v);
    }
  }
  const fuera = new Map();
  for (const l of listas) {
    for (const v of l.videos) {
      if (usados.has(v)) continue;
      if (!fuera.has(v)) fuera.set(v, { video: v, titulo: l.titulos ? l.titulos[v] : '', listas: [] });
      fuera.get(v).listas.push(l.titulo);
    }
  }
  return [...fuera.values()];
}

// Charlas nuevas y correcciones cuyo tema no coincide con el de las listas (solo aviso: esos archivos son a mano).
function diferenciasManuales(catalogo, nuevas, correcciones, mapa) {
  const r = [];
  for (const c of Array.isArray(nuevas) ? nuevas : []) {
    if (!esObjeto(c)) continue;
    const { temas } = temasDeListas(c, mapa);
    const manual = temasDe(c.tema);
    if (temas.length > 0 && !igual(manual, temas)) r.push({ charla: c.id, archivo: 'data/charlas-nuevas.js', manual, listas: temas });
  }
  const porId = new Map((catalogo || []).map((c) => [c.id, c]));
  for (const [id, corr] of Object.entries(esObjeto(correcciones) ? correcciones : {})) {
    if (!esObjeto(corr) || !('tema' in corr) || !porId.has(id)) continue;
    const { temas } = temasDeListas(porId.get(id), mapa);
    const manual = temasDe(corr.tema);
    if (temas.length > 0 && !igual(manual, temas)) r.push({ charla: id, archivo: 'data/correcciones.js', manual, listas: temas });
  }
  return r;
}

// Reporte en markdown (scripts/salida/reporte-temas.md).
function generarReporteTemas(info) {
  const L = ['# Reporte de temas (listas de reproducción)', ''];
  L.push('Lo que sigue informa cómo quedaron los temas según las listas de Agustina. Nada dudoso se asignó solo:', 'las charlas sin lista conservan su tema y los videos fuera del catálogo no se agregan.', '');
  L.push('- Listas leídas: ' + info.listas.length + ' (' + info.listas.reduce((n, l) => n + l.videos.length, 0) + ' videos)', '');
  const seccion = (titulo, items, linea) => {
    L.push('## ' + titulo + ' (' + items.length + ')', '');
    if (items.length === 0) L.push('(ninguna)');
    for (const it of items) L.push(linea(it));
    L.push('');
  };
  const lista = (ts) => ts.join(' + ');
  seccion('Cambios de tema', info.cambios, (c) => '- ' + c.charla + ' · ' + c.titulo + ' · ' + lista(c.antes) + ' → ' + lista(c.despues));
  seccion('Charlas sin lista', info.sinLista, (c) => '- ' + c.charla + ' · ' + c.titulo + ' · conserva ' + lista(c.tema) + ' (pedir que se agregue a una lista)');
  seccion('Videos de las listas fuera del catálogo', info.fuera, (v) => '- ' + v.video + ' · «' + v.titulo + '» · ' + v.listas.join(', ') + ' (si es una charla nueva, va en data/charlas-nuevas.js)');
  seccion('Listas sin tema', info.listasSinTema, (l) => '- ' + l.id + ' · «' + l.titulo + '» · ' + l.videos.length + ' videos (agregar el tema en data/temas.js con su playlist_url)');
  seccion('Temas sin lista', info.temasSinLista, (t) => '- ' + t);
  seccion('Charlas con partes en listas distintas', info.partesEnListasDistintas, (c) => '- ' + c.charla + ' · ' + c.titulo + ' · queda con ' + lista(c.tema));
  seccion('Duplicados confirmados', info.duplicados || [], (d) => '- ' + d.video + ' · duplicado confirmado de ' + d.de + (d.nota ? ' (' + d.nota + ')' : '') + ': no se suma');
  seccion('Temas a mano que difieren de las listas', info.manuales, (d) => '- ' + d.charla + ' · ' + d.archivo + ' dice ' + lista(d.manual) + ', las listas dicen ' + lista(d.listas) + ' (manda el archivo a mano)');
  return L.join('\n').replace(/\n+$/, '\n');
}

module.exports = { idDeLista, temasDe, leerListas, temasPorVideo, asignarTemas, videosFueraDelCatalogo, diferenciasManuales, generarReporteTemas };
