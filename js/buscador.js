/*
  Lógica pura de la videoteca (C-04): buscar, filtrar por tema, ordenar, paginar, leer la dirección
  y nombrar las partes de una charla. No toca la página: el dibujo está en js/videoteca.js.

  Funciona como <script> común (define solo window.AAC_buscador; necesita antes js/portada-logica.js)
  y con require() en Node (tests). Sin módulos ES.
*/
(function (global, L) {
  'use strict';

  var POR_PAGINA = 24;
  var RE_DURACION = /^(?:\d+:)?\d{1,2}:\d{2}$/;

  function esObjeto(x) {
    return typeof x === 'object' && x !== null && !Array.isArray(x);
  }

  // Forma para comparar: sin tildes, minúsculas, puntuación como espacio, espacios colapsados.
  function normalizar(texto) {
    if (texto === null || texto === undefined) return '';
    return String(texto)
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Busca en el título visible (o el de YouTube si falta) y en el disertante; nunca en placeholders.
  // Tienen que aparecer todas las palabras escritas, en cualquier orden. Vacía: coincide siempre.
  function coincideBusqueda(charla, texto) {
    var palabras = normalizar(texto).split(' ').filter(Boolean);
    if (palabras.length === 0) return true;
    var donde = ' ' + normalizar([L.tituloVisible(charla), L.disertanteVisible(charla)].filter(Boolean).join(' ')) + ' ';
    return palabras.every(function (p) { return donde.indexOf(p) !== -1; });
  }

  function lista(x) {
    return Array.isArray(x) ? x.filter(esObjeto) : [];
  }

  function filtrarPorTema(charlas, tema) {
    if (!tema || tema === 'todos') return lista(charlas);
    return lista(charlas).filter(function (c) { return L.temasDe(c).indexOf(tema) !== -1; });
  }

  // Chips de la videoteca: «Todos los temas» primero y los temas por su texto visible, en orden alfabético
  // en español sin distinguir tildes ni mayúsculas. El orden se calcula acá, no depende de data/temas.js.
  function opcionesDeChips(temas) {
    var opciones = lista(temas)
      .filter(function (t) { return typeof t.id === 'string'; })
      .map(function (t) { return { id: t.id, etiqueta: L.textoVisible(t.etiqueta) || L.textoVisible(t.nombre) }; })
      .filter(function (o) { return o.etiqueta !== null; });
    opciones.sort(function (a, b) { return a.etiqueta.localeCompare(b.etiqueta, 'es', { sensitivity: 'base' }); });
    return [{ id: null, etiqueta: 'Todos los temas' }].concat(opciones);
  }

  function filtrar(charlas, opciones) {
    var o = esObjeto(opciones) ? opciones : {};
    return filtrarPorTema(charlas, o.tema).filter(function (c) { return coincideBusqueda(c, o.busqueda); });
  }

  // La misma regla que «Últimas charlas» (js/portada-logica.js): un solo criterio de orden en todo el sitio.
  function ordenarPorFecha(charlas, idsNuevas) {
    var todas = lista(charlas);
    return L.ultimasCharlas(todas, todas.length, idsNuevas);
  }

  function paginar(items, visibles) {
    var todos = Array.isArray(items) ? items : [];
    var n = typeof visibles === 'number' && visibles > 0 ? visibles : POR_PAGINA;
    return { visibles: todos.slice(0, n), quedan: Math.max(0, todos.length - n) };
  }

  function textoResultados(visibles, total) {
    var palabra = total === 1 ? 'charla' : 'charlas';
    if (visibles < total) return 'Mostrando ' + visibles + ' de ' + total + ' ' + palabra;
    return 'Mostrando ' + total + ' ' + palabra;
  }

  // "?tema=geologia&charla=c084" -> { tema, charla }, solo con ids que existen.
  function leerDireccion(search, idsTema, idsCharla) {
    var r = { tema: null, charla: null };
    if (typeof search !== 'string' || search === '') return r;
    var params;
    try { params = new URLSearchParams(search.charAt(0) === '?' ? search.slice(1) : search); } catch (e) { return r; }
    var tema = params.get('tema');
    var charla = params.get('charla');
    if (tema && Array.isArray(idsTema) && idsTema.indexOf(tema) !== -1) r.tema = tema;
    if (charla && Array.isArray(idsCharla) && idsCharla.indexOf(charla) !== -1) r.charla = charla;
    return r;
  }

  // { tema, charla } -> "?…&tema=…&charla=…": conserva los demás parámetros de la dirección actual
  // (dentro de WordPress puede haber, por ejemplo, ?page_id=123) y reemplaza solo tema y charla.
  function direccionCon(estado, searchActual) {
    var otros = [];
    if (typeof searchActual === 'string' && searchActual !== '') {
      try {
        new URLSearchParams(searchActual.charAt(0) === '?' ? searchActual.slice(1) : searchActual).forEach(function (valor, clave) {
          if (clave !== 'tema' && clave !== 'charla') otros.push(encodeURIComponent(clave) + '=' + encodeURIComponent(valor));
        });
      } catch (e) { /* dirección ilegible: se arma de cero */ }
    }
    if (esObjeto(estado) && estado.tema) otros.push('tema=' + encodeURIComponent(estado.tema));
    if (esObjeto(estado) && estado.charla) otros.push('charla=' + encodeURIComponent(estado.charla));
    return otros.length ? '?' + otros.join('&') : '';
  }

  // Botones de las partes: [{ texto, url }]. Una sola parte: «Ver charla». Varias: «Parte N»; si el título de
  // YouTube dice «debate» o «preguntas», «Debate» (sin número de parte) o «Parte N y debate» (con número).
  function nombresDePartes(charla) {
    if (!esObjeto(charla) || !Array.isArray(charla.partes)) return [];
    var una = charla.partes.length === 1;
    var botones = [];
    charla.partes.forEach(function (p, i) {
      if (!esObjeto(p)) return;
      var url = L.enlaceSeguro(p.url);
      if (url === null || L.idDeVideo(url) === null) return;
      var original = String(p.titulo_original || '');
      var esDebate = /debate|pregunta/i.test(original);
      var conNumero = /\bparte\b|primera|segunda|tercera|cuarta/i.test(original);
      var nombre;
      if (una) nombre = 'Ver charla';
      else if (esDebate && !conNumero) nombre = 'Debate';
      else nombre = 'Parte ' + (i + 1) + (esDebate ? ' y debate' : '');
      var duracion = typeof p.duracion === 'string' && RE_DURACION.test(p.duracion.trim()) ? p.duracion.trim() : null;
      botones.push({ texto: duracion ? nombre + ' · ' + duracion : nombre, url: url });
    });
    return botones;
  }

  var api = {
    POR_PAGINA: POR_PAGINA,
    normalizar: normalizar,
    coincideBusqueda: coincideBusqueda,
    filtrarPorTema: filtrarPorTema,
    opcionesDeChips: opcionesDeChips,
    filtrar: filtrar,
    ordenarPorFecha: ordenarPorFecha,
    paginar: paginar,
    textoResultados: textoResultados,
    leerDireccion: leerDireccion,
    direccionCon: direccionCon,
    nombresDePartes: nombresDePartes
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  else global.AAC_buscador = api;
})(typeof window !== 'undefined' ? window : this,
   typeof module === 'object' && module.exports ? require('./portada-logica.js') : window.AAC_portada);
