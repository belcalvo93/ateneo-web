/*
  Vista combinada del catálogo de charlas: charlas generadas + charlas nuevas, con las correcciones a mano aplicadas.

  Uso en la página:  AAC_aplicarCorrecciones(AAC_CHARLAS, AAC_CORRECCIONES, AAC_CHARLAS_NUEVAS, AAC_ARCHIVO_CHARLAS)
  Prioridad: catálogo generado < archivo cruzado del sitio viejo < correcciones a mano. Con "fecha", el año sale de ella
  (y se quita la marca "fecha" de revisar). "tema" sale siempre como lista de ids (un texto pasa a lista de uno).
  No modifica sus argumentos. Si una corrección está mal escrita (charla inexistente, campo desconocido,
  tipo equivocado) la ignora sin romper la página; el validador (node scripts/validar-datos.js) la informa.

  Funciona como <script> común (define solo window.AAC_aplicarCorrecciones, se puede pegar en línea en
  Elementor) y con require() en Node (tests y validador). Sin módulos ES.
*/
(function (global) {
  'use strict';

  var CAMPOS_TEXTO = ['titulo', 'disertante'];

  function clonar(x) {
    return JSON.parse(JSON.stringify(x));
  }
  function esObjeto(x) {
    return typeof x === 'object' && x !== null && !Array.isArray(x);
  }
  function esTextoNoVacio(x) {
    return typeof x === 'string' && x.trim() !== '';
  }
  function esPlaceholder(x) {
    return typeof x === 'string' && /^\s*\[.*\]\s*$/.test(x);
  }
  function quitarMarca(charla, marca) {
    if (Array.isArray(charla.revisar)) {
      charla.revisar = charla.revisar.filter(function (m) { return m !== marca; });
    }
  }

  // "dd/mm/aaaa" de una fecha que existe en el calendario -> año; si no, null.
  function anioDeFecha(fecha) {
    if (typeof fecha !== 'string') return null;
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(fecha);
    if (!m) return null;
    var dia = Number(m[1]);
    var mes = Number(m[2]);
    var anio = Number(m[3]);
    var d = new Date(Date.UTC(anio, mes - 1, dia));
    if (d.getUTCFullYear() !== anio || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) return null;
    return anio;
  }

  function aplicarFecha(charla, fecha) {
    var anio = anioDeFecha(fecha);
    if (anio === null) return;
    charla.fecha = fecha;
    charla.anio = anio;
    quitarMarca(charla, 'fecha');
  }

  // Tema como lista de ids: un texto suelto pasa a lista de uno; null si no es un tema usable.
  function comoListaDeTemas(tema) {
    if (esTextoNoVacio(tema)) return [tema];
    if (!Array.isArray(tema) || tema.length === 0) return null;
    for (var i = 0; i < tema.length; i++) if (!esTextoNoVacio(tema[i])) return null;
    return tema.slice();
  }

  function aplicarUna(charla, corr) {
    var i;
    for (i = 0; i < CAMPOS_TEXTO.length; i++) {
      var campo = CAMPOS_TEXTO[i];
      if (esTextoNoVacio(corr[campo])) {
        charla[campo] = corr[campo];
        if ((campo === 'titulo' || campo === 'disertante') && !esPlaceholder(corr[campo])) quitarMarca(charla, campo);
      }
    }
    var temas = comoListaDeTemas(corr.tema);
    if (temas) charla.tema = temas; // la corrección reemplaza la lista completa
    if (typeof corr.anio === 'number' && Number.isInteger(corr.anio)) charla.anio = corr.anio;
    aplicarFecha(charla, corr.fecha); // si hay fecha, el año sale de ella
    if (typeof corr.destacada === 'boolean') charla.destacada = corr.destacada;
    if (Array.isArray(corr.confirmados)) {
      for (i = 0; i < corr.confirmados.length; i++) {
        if (typeof corr.confirmados[i] === 'string') quitarMarca(charla, corr.confirmados[i]);
      }
    }
    if (esObjeto(corr.partes) && Array.isArray(charla.partes)) {
      Object.keys(corr.partes).forEach(function (clave) {
        var n = Number(clave);
        var cambio = corr.partes[clave];
        var parte = Number.isInteger(n) ? charla.partes[n - 1] : undefined;
        if (!esObjeto(parte) || !esObjeto(cambio)) return;
        if (cambio.url === null || typeof cambio.url === 'string') parte.url = cambio.url;
      });
    }
  }

  // Del archivo cruzado (data/archivo-charlas.js) solo se toman fecha, disertante y titulo.
  function delArchivo(dato) {
    var r = {};
    if (esTextoNoVacio(dato.disertante)) r.disertante = dato.disertante;
    if (esTextoNoVacio(dato.titulo)) r.titulo = dato.titulo;
    if (typeof dato.fecha === 'string') r.fecha = dato.fecha;
    return r;
  }

  function aplicarPorId(lista, cambios, transformar) {
    if (!esObjeto(cambios)) return;
    Object.keys(cambios).forEach(function (id) {
      var cambio = cambios[id];
      if (!esObjeto(cambio)) return;
      for (var i = 0; i < lista.length; i++) {
        if (esObjeto(lista[i]) && lista[i].id === id) {
          aplicarUna(lista[i], transformar ? transformar(cambio) : cambio);
          return;
        }
      }
    });
  }

  // ---- charlas partidas (C-04c): orden_partes y unir ----

  // orden_partes: [2, 1, …] es una permutación de 1…N sobre las partes de la charla; si no lo es, se ignora.
  function aplicarOrdenPartes(charla, orden) {
    if (!Array.isArray(orden) || !Array.isArray(charla.partes) || orden.length !== charla.partes.length) return;
    var vistos = {};
    for (var i = 0; i < orden.length; i++) {
      var n = orden[i];
      if (!Number.isInteger(n) || n < 1 || n > orden.length || vistos[n]) return;
      vistos[n] = true;
    }
    var partes = charla.partes;
    charla.partes = orden.map(function (k) { return partes[k - 1]; });
  }

  // Una unión es válida en su forma si es una lista de ids (texto), sin repetidos, que incluye la clave.
  function unionValida(clave, unir) {
    if (!Array.isArray(unir) || unir.length < 2 || unir.indexOf(clave) === -1) return false;
    for (var i = 0; i < unir.length; i++) {
      if (!esTextoNoVacio(unir[i]) || unir.indexOf(unir[i]) !== i) return false;
    }
    return true;
  }

  // { idAbsorbido: idQueQueda }, para que los enlaces viejos (?charla=) lleven a la ficha unida.
  function redireccionesDeUniones(correcciones) {
    var r = {};
    if (!esObjeto(correcciones)) return r;
    Object.keys(correcciones).forEach(function (clave) {
      var corr = correcciones[clave];
      if (!esObjeto(corr) || !unionValida(clave, corr.unir)) return;
      corr.unir.forEach(function (id) { if (id !== clave) r[id] = clave; });
    });
    return r;
  }

  function sumarTemas(destino, otra) {
    var temas = (comoListaDeTemas(destino.tema) || []).slice();
    (comoListaDeTemas(otra.tema) || []).forEach(function (t) { if (temas.indexOf(t) === -1) temas.push(t); });
    destino.tema = temas;
  }

  // Junta en la charla `clave` las partes de las charlas de `unir`, en ese orden, y completa lo que le falte.
  function unirCharlas(lista, clave, unir) {
    var porId = {};
    lista.forEach(function (c) { if (esObjeto(c)) porId[c.id] = c; });
    for (var i = 0; i < unir.length; i++) if (!porId[unir[i]]) return lista;
    var queda = porId[clave];
    var partes = [];
    unir.forEach(function (id) { partes = partes.concat(Array.isArray(porId[id].partes) ? porId[id].partes : []); });
    unir.forEach(function (id) {
      if (id === clave) return;
      var otra = porId[id];
      ['titulo', 'disertante'].forEach(function (campo) {
        if ((!esTextoNoVacio(queda[campo]) || esPlaceholder(queda[campo])) && esTextoNoVacio(otra[campo]) && !esPlaceholder(otra[campo])) {
          queda[campo] = otra[campo];
          quitarMarca(queda, campo);
        }
      });
      if (anioDeFecha(queda.fecha) === null && anioDeFecha(otra.fecha) !== null) aplicarFecha(queda, otra.fecha);
      sumarTemas(queda, otra);
      if (otra.destacada === true) queda.destacada = true;
    });
    queda.partes = partes;
    return lista.filter(function (c) { return !esObjeto(c) || c.id === clave || unir.indexOf(c.id) === -1; });
  }

  // Prioridad: catálogo generado < archivo cruzado < correcciones a mano. orden_partes y las uniones van después del
  // archivo y antes de las demás correcciones, que se aplican sobre la ficha ya unida.
  function aplicarCorrecciones(generadas, correcciones, nuevas, archivo) {
    var lista = (Array.isArray(generadas) ? clonar(generadas) : []).concat(Array.isArray(nuevas) ? clonar(nuevas) : []);
    aplicarPorId(lista, archivo, delArchivo);
    if (esObjeto(correcciones)) {
      Object.keys(correcciones).forEach(function (id) {
        var corr = correcciones[id];
        if (!esObjeto(corr) || !('orden_partes' in corr)) return;
        lista.forEach(function (c) { if (esObjeto(c) && c.id === id) aplicarOrdenPartes(c, corr.orden_partes); });
      });
      Object.keys(correcciones).forEach(function (id) {
        var corr = correcciones[id];
        if (esObjeto(corr) && unionValida(id, corr.unir)) lista = unirCharlas(lista, id, corr.unir);
      });
    }
    aplicarPorId(lista, correcciones);
    for (var i = 0; i < lista.length; i++) {
      if (esObjeto(lista[i]) && !Array.isArray(lista[i].tema)) lista[i].tema = comoListaDeTemas(lista[i].tema) || [];
    }
    return lista;
  }

  // Una sola global: la tabla de redirecciones va como propiedad de la función (AAC_aplicarCorrecciones.redirecciones).
  aplicarCorrecciones.redirecciones = redireccionesDeUniones;
  if (typeof module === 'object' && module.exports) {
    module.exports = { aplicarCorrecciones: aplicarCorrecciones, redireccionesDeUniones: redireccionesDeUniones };
  } else {
    global.AAC_aplicarCorrecciones = aplicarCorrecciones;
  }
})(typeof window !== 'undefined' ? window : this);
