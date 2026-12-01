/*
  Página «Videoteca» (C-04): dibuja el buscador, los chips de tema, el contador, las fichas y la charla compartida.
  Las decisiones (qué coincide, en qué orden, cuántas mostrar, qué dice la dirección) están en js/buscador.js;
  acá solo se dibuja y se responde a la persona.

  - Chips: un botón por tema de data/temas.js (más «Todos los temas»), con aria-pressed. Elegir uno cambia ?tema=.
  - Buscador: filtra mientras se escribe; el contador (aria-live) se actualiza cuando se deja de escribir.
  - «Ver más charlas» agrega 24 y lleva el foco a la primera nueva.
  - ?charla=<id> muestra esa charla destacada arriba, con el foco en su título.
  - Todo texto con textContent. Si faltan los datos, queda el aviso escrito en el HTML con el canal de YouTube.

  Necesita cargados antes: los datos, js/aplicar-correcciones.js, js/portada-logica.js, js/buscador.js y js/ficha.js.
*/
(function () {
  'use strict';

  var ESPERA_ANUNCIO = 400; // ms después de la última tecla para actualizar el contador (aria-live)
  var L, B;

  function buscar(nombre) {
    return document.querySelector('.aac-web [data-aac="' + nombre + '"]');
  }
  function crear(etiqueta, clase, texto) {
    var nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (texto !== undefined && texto !== null) nodo.textContent = texto;
    return nodo;
  }
  function vaciar(nodo) {
    while (nodo.firstChild) nodo.removeChild(nodo.firstChild);
  }

  function iniciar() {
    L = window.AAC_portada;
    B = window.AAC_buscador;
    var combinar = window.AAC_aplicarCorrecciones;
    var raiz = buscar('videoteca');
    if (!L || !B || !raiz || typeof combinar !== 'function' || typeof window.AAC_ficha !== 'function' ||
        !Array.isArray(window.AAC_CHARLAS) || !Array.isArray(window.AAC_TEMAS)) {
      return; // queda el respaldo del HTML
    }

    var nuevas = Array.isArray(window.AAC_CHARLAS_NUEVAS) ? window.AAC_CHARLAS_NUEVAS : [];
    var charlas = B.ordenarPorFecha(
      combinar(window.AAC_CHARLAS, window.AAC_CORRECCIONES, nuevas, window.AAC_ARCHIVO_CHARLAS),
      nuevas.map(function (c) { return c.id; })
    );
    var temas = window.AAC_TEMAS.filter(function (t) { return t && typeof t.id === 'string'; });
    var etiquetas = {};
    L.conteoPorTema(temas, []).forEach(function (t) { etiquetas[t.id] = t.etiqueta; });

    var direccion = B.leerDireccion(window.location.search,
      temas.map(function (t) { return t.id; }),
      charlas.map(function (c) { return c.id; }));

    var estado = { tema: direccion.tema, busqueda: '', visibles: B.POR_PAGINA, charla: direccion.charla };

    var nodos = {
      buscar: buscar('buscar'),
      chips: buscar('chips'),
      playlist: buscar('playlist'),
      resultados: buscar('resultados'),
      lista: buscar('lista'),
      sinResultados: buscar('sin-resultados'),
      sinResultadosTexto: buscar('sin-resultados-texto'),
      limpiar: buscar('limpiar'),
      verMas: buscar('ver-mas'),
      compartida: buscar('compartida'),
      compartidaFicha: buscar('compartida-ficha'),
      verTodas: buscar('ver-todas'),
      respaldo: buscar('respaldo')
    };

    function ficha(charla) {
      return window.AAC_ficha(charla, { etiquetasDeTema: etiquetas, partes: B.nombresDePartes(charla) });
    }

    function actualizarDireccion() {
      if (!window.history || typeof window.history.replaceState !== 'function') return;
      var nueva = window.location.pathname + B.direccionCon({ tema: estado.tema, charla: estado.charla }, window.location.search) + window.location.hash;
      try { window.history.replaceState(null, '', nueva); } catch (e) { /* algunos anfitriones lo bloquean: no es grave */ }
    }

    // ---- chips ----
    function dibujarChips() {
      vaciar(nodos.chips);
      var opciones = [{ id: null, etiqueta: 'Todos los temas' }].concat(temas.map(function (t) {
        return { id: t.id, etiqueta: L.textoVisible(t.etiqueta) || L.textoVisible(t.nombre) || t.id };
      }));
      opciones.forEach(function (op) {
        var b = crear('button', 'chip', op.etiqueta);
        b.type = 'button';
        b.setAttribute('aria-pressed', String((estado.tema || null) === op.id));
        b.addEventListener('click', function () {
          estado.tema = op.id;
          estado.visibles = B.POR_PAGINA;
          Array.prototype.forEach.call(nodos.chips.children, function (otro) {
            otro.setAttribute('aria-pressed', String(otro === b));
          });
          actualizarDireccion();
          dibujarLista(true);
        });
        nodos.chips.appendChild(b);
      });
    }

    // Enlace a la lista de reproducción del tema elegido, si el tema la tiene.
    function dibujarPlaylist() {
      vaciar(nodos.playlist);
      var tema = temas.filter(function (t) { return t.id === estado.tema; })[0];
      var url = tema ? L.enlaceSeguro(tema.playlist_url) : null;
      if (url) {
        var a = crear('a', 'enlace-alto', 'Ver la lista de este tema en YouTube');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.appendChild(crear('span', 'solo-lectores', ' (se abre en una pestaña nueva)'));
        nodos.playlist.appendChild(a);
      }
      nodos.playlist.hidden = !url;
    }

    // ---- lista ----
    var esperaAnuncio = null;
    function anunciar(texto, enseguida) {
      clearTimeout(esperaAnuncio);
      if (enseguida) nodos.resultados.textContent = texto;
      else esperaAnuncio = setTimeout(function () { nodos.resultados.textContent = texto; }, ESPERA_ANUNCIO);
    }

    function dibujarLista(enseguida, desde) {
      var resultado = B.filtrar(charlas, { tema: estado.tema, busqueda: estado.busqueda });
      var pagina = B.paginar(resultado, estado.visibles);
      var inicio = typeof desde === 'number' ? desde : 0;
      if (inicio === 0) vaciar(nodos.lista);
      var primeraNueva = null;
      pagina.visibles.slice(inicio).forEach(function (charla) {
        var tarjeta = ficha(charla);
        if (!tarjeta) return;
        var li = crear('li');
        li.appendChild(tarjeta);
        nodos.lista.appendChild(li);
        if (!primeraNueva) primeraNueva = tarjeta;
      });

      dibujarPlaylist();
      var hay = resultado.length > 0;
      nodos.sinResultados.hidden = hay;
      if (!hay) {
        var tema = temas.filter(function (t) { return t.id === estado.tema; })[0];
        var busqueda = estado.busqueda.trim();
        nodos.sinResultadosTexto.textContent = 'No encontramos charlas' +
          (busqueda ? ' para «' + busqueda + '»' : '') +
          (tema ? ' en ' + (L.textoVisible(tema.etiqueta) || tema.id) : '') +
          '. Probá con otra palabra o mirá todas las charlas.';
      }
      nodos.verMas.hidden = pagina.quedan === 0;
      if (pagina.quedan > 0) nodos.verMas.textContent = 'Ver más charlas (quedan ' + pagina.quedan + ')';
      anunciar(B.textoResultados(pagina.visibles.length, resultado.length), enseguida);
      return primeraNueva;
    }

    // ---- charla compartida ----
    function dibujarCompartida() {
      var charla = charlas.filter(function (c) { return c.id === estado.charla; })[0];
      vaciar(nodos.compartidaFicha);
      if (!charla) {
        nodos.compartida.hidden = true;
        return null;
      }
      var tarjeta = ficha(charla);
      if (tarjeta) nodos.compartidaFicha.appendChild(tarjeta);
      nodos.compartida.hidden = !tarjeta;
      return tarjeta;
    }

    // ---- eventos ----
    nodos.buscar.addEventListener('input', function () {
      estado.busqueda = nodos.buscar.value;
      estado.visibles = B.POR_PAGINA;
      dibujarLista(false);
    });
    nodos.limpiar.addEventListener('click', function () {
      estado.busqueda = '';
      estado.tema = null;
      estado.visibles = B.POR_PAGINA;
      nodos.buscar.value = '';
      dibujarChips();
      actualizarDireccion();
      dibujarLista(true);
      nodos.buscar.focus();
    });
    nodos.verMas.addEventListener('click', function () {
      var antes = estado.visibles;
      estado.visibles += B.POR_PAGINA;
      var primera = dibujarLista(true, antes);
      var enlace = primera ? primera.querySelector('a') : null;
      if (enlace) enlace.focus();
      else nodos.lista.focus();
    });
    nodos.verTodas.addEventListener('click', function (evento) {
      evento.preventDefault();
      estado.charla = null;
      nodos.compartida.hidden = true;
      actualizarDireccion();
      nodos.buscar.focus();
    });

    // ---- arranque ----
    nodos.respaldo.hidden = true;
    raiz.hidden = false;
    // Si la dirección traía un tema o una charla que no existen, se quitan (la página se ve completa).
    if (B.direccionCon(direccion, window.location.search) !== window.location.search) actualizarDireccion();
    dibujarChips();
    dibujarLista(true);
    var compartida = dibujarCompartida();
    if (compartida) {
      var titulo = compartida.querySelector('.enlace-tarjeta') || compartida.querySelector('h3');
      if (titulo) titulo.focus();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
