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

  // Desplegable de tema de la videoteca: «Todos los temas» primero y los temas por su texto visible, en orden alfabético
  // en español sin distinguir tildes ni mayúsculas. El orden se calcula acá, no depende de data/temas.js.
  function opcionesDeTema(temas) {
    var opciones = lista(temas)
      .filter(function (t) { return typeof t.id === 'string'; })
      .map(function (t) { return { id: t.id, etiqueta: L.textoVisible(t.etiqueta) || L.textoVisible(t.nombre) }; })
      .filter(function (o) { return o.etiqueta !== null; });
    opciones.sort(function (a, b) { return a.etiqueta.localeCompare(b.etiqueta, 'es', { sensitivity: 'base' }); });
    return [{ id: null, etiqueta: 'Todos los temas' }].concat(opciones);
  }

  // ---- año (C-04f) ----

  // Año de la charla: el de su fecha exacta ("dd/mm/aaaa") o, si no tiene, el aproximado (anio); null si no hay.
  function anioDe(charla) {
    if (!esObjeto(charla)) return null;
    var m = typeof charla.fecha === 'string' ? /^\d{2}\/\d{2}\/(\d{4})$/.exec(charla.fecha) : null;
    if (m) return Number(m[1]);
    return Number.isInteger(charla.anio) ? charla.anio : null;
  }

  // Años con charlas, sin repetir, del más nuevo al más viejo (salen de los datos, no se fijan en el código).
  function aniosDisponibles(charlas) {
    var anios = [];
    lista(charlas).forEach(function (c) {
      var a = anioDe(c);
      if (a !== null && anios.indexOf(a) === -1) anios.push(a);
    });
    return anios.sort(function (x, y) { return y - x; });
  }

  function filtrar(charlas, opciones) {
    var o = esObjeto(opciones) ? opciones : {};
    var anio = Number.isInteger(o.anio) ? o.anio : null;
    return filtrarPorTema(charlas, o.tema).filter(function (c) {
      return (anio === null || anioDe(c) === anio) && coincideBusqueda(c, o.busqueda);
    });
  }

  // La misma regla que «Últimas charlas» (js/portada-logica.js): un solo criterio de orden en todo el sitio.
  function ordenarPorFecha(charlas, idsNuevas) {
    var todas = lista(charlas);
    return L.ultimasCharlas(todas, todas.length, idsNuevas);
  }

  // ---- paginación numerada (C-04c) ----

  // Número de página válido (entero ≥ 1) o 1.
  function numeroDePagina(x) {
    var n = typeof x === 'string' && /^\d+$/.test(x) ? Number(x) : x;
    return Number.isInteger(n) && n >= 1 ? n : 1;
  }

  // Las charlas de una página (POR_PAGINA por página), con la página acotada a 1…total y el rango que muestra.
  function paginaDe(charlas, pagina) {
    var todas = Array.isArray(charlas) ? charlas : [];
    var totalPaginas = Math.max(1, Math.ceil(todas.length / POR_PAGINA));
    var actual = Math.min(numeroDePagina(pagina), totalPaginas);
    var inicio = (actual - 1) * POR_PAGINA;
    var visibles = todas.slice(inicio, inicio + POR_PAGINA);
    return {
      visibles: visibles, pagina: actual, totalPaginas: totalPaginas,
      desde: visibles.length ? inicio + 1 : 0, hasta: inicio + visibles.length, total: todas.length
    };
  }

  // Números de página estilo Mercado Libre: la primera, la última, la actual y sus vecinas (tres seguidas en los
  // extremos) y «…» en los saltos; si el salto es de una sola página, se muestra ese número. Hasta 7, todas.
  function numerosDePagina(actual, total) {
    var t = Math.max(1, numeroDePagina(total));
    var a = Math.min(numeroDePagina(actual), t);
    var i;
    var lista = [];
    if (t <= 7) {
      for (i = 1; i <= t; i++) lista.push(i);
      return lista;
    }
    var desde = Math.max(1, Math.min(a - 1, t - 2));
    var hasta = Math.min(t, Math.max(a + 1, 3));
    var marcadas = [1, t];
    for (i = desde; i <= hasta; i++) marcadas.push(i);
    marcadas = marcadas.filter(function (n, k) { return marcadas.indexOf(n) === k; }).sort(function (x, y) { return x - y; });
    marcadas.forEach(function (n, k) {
      var anterior = marcadas[k - 1];
      if (k > 0 && n - anterior === 2) lista.push(n - 1);
      else if (k > 0 && n - anterior > 2) lista.push('…');
      lista.push(n);
    });
    return lista;
  }

  // «Mostrando 25–48 de 187 charlas»; si entran en una página, «Mostrando 187 charlas» (singular para una).
  function textoResultados(info) {
    var total = esObjeto(info) && Number.isInteger(info.total) ? info.total : 0;
    var palabra = total === 1 ? 'charla' : 'charlas';
    if (esObjeto(info) && info.totalPaginas > 1) return 'Mostrando ' + info.desde + '–' + info.hasta + ' de ' + total + ' ' + palabra;
    return 'Mostrando ' + total + ' ' + palabra;
  }

  // "?tema=geologia&pagina=2&charla=c084" -> { tema, charla, pagina }, solo con ids que existen. `alias` lleva
  // el id de una charla unida a otra (data/correcciones.js, unir) al id de la que queda.
  function leerDireccion(search, idsTema, idsCharla, alias, anios) {
    var r = { tema: null, charla: null, pagina: 1, anio: null };
    if (typeof search !== 'string' || search === '') return r;
    var params;
    try { params = new URLSearchParams(search.charAt(0) === '?' ? search.slice(1) : search); } catch (e) { return r; }
    var tema = params.get('tema');
    var charla = params.get('charla');
    if (charla && esObjeto(alias) && typeof alias[charla] === 'string') charla = alias[charla];
    if (tema && Array.isArray(idsTema) && idsTema.indexOf(tema) !== -1) r.tema = tema;
    if (charla && Array.isArray(idsCharla) && idsCharla.indexOf(charla) !== -1) r.charla = charla;
    r.pagina = numeroDePagina(params.get('pagina'));
    var anio = params.get('anio');
    if (anio && /^\d{4}$/.test(anio) && Array.isArray(anios) && anios.indexOf(Number(anio)) !== -1) r.anio = Number(anio);
    return r;
  }

  // { tema, charla } -> "?…&tema=…&charla=…": conserva los demás parámetros de la dirección actual
  // (dentro de WordPress puede haber, por ejemplo, ?page_id=123) y reemplaza solo tema y charla.
  function direccionCon(estado, searchActual) {
    var otros = [];
    if (typeof searchActual === 'string' && searchActual !== '') {
      try {
        new URLSearchParams(searchActual.charAt(0) === '?' ? searchActual.slice(1) : searchActual).forEach(function (valor, clave) {
          if (['tema', 'charla', 'pagina', 'anio'].indexOf(clave) === -1) otros.push(encodeURIComponent(clave) + '=' + encodeURIComponent(valor));
        });
      } catch (e) { /* dirección ilegible: se arma de cero */ }
    }
    if (esObjeto(estado) && estado.tema) otros.push('tema=' + encodeURIComponent(estado.tema));
    if (esObjeto(estado) && Number.isInteger(estado.anio)) otros.push('anio=' + estado.anio);
    if (esObjeto(estado) && Number.isInteger(estado.pagina) && estado.pagina > 1) otros.push('pagina=' + estado.pagina);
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
    opcionesDeTema: opcionesDeTema,
    filtrar: filtrar,
    anioDe: anioDe,
    aniosDisponibles: aniosDisponibles,
    ordenarPorFecha: ordenarPorFecha,
    paginaDe: paginaDe,
    numerosDePagina: numerosDePagina,
    textoResultados: textoResultados,
    leerDireccion: leerDireccion,
    direccionCon: direccionCon,
    nombresDePartes: nombresDePartes
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  else global.AAC_buscador = api;
})(typeof window !== 'undefined' ? window : this,
   typeof module === 'object' && module.exports ? require('./portada-logica.js') : window.AAC_portada);
