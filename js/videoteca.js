/*
  Página «Videoteca» (C-04): dibuja el buscador, los desplegables de tema y año, el contador, las fichas y la charla compartida.
  Las decisiones (qué coincide, en qué orden, cuántas mostrar, qué dice la dirección) están en js/buscador.js;
  acá solo se dibuja y se responde a la persona.

  - Tema (C-04g): desplegable con «Todos los temas» y los temas de data/temas.js en orden alfabético. Cambia ?tema=.
  - Buscador: filtra mientras se escribe; el contador (aria-live) se actualiza cuando se deja de escribir.
  - Paginación numerada (C-04c): 24 por página, «‹ Anterior», números con «…» y «Siguiente ›» (en celular,
    «Página N de M»). La página queda en ?pagina= (pushState: «Atrás» vuelve a la anterior); al cambiar de página,
    la vista y el foco van al contador de resultados.
  - Año (C-04f): desplegable «Todos los años» y los años con charlas; se combina con tema y búsqueda y queda en ?anio=.
  - ?charla=<id> muestra esa charla destacada arriba, con el foco en su título. El id de una charla unida a otra
    (data/correcciones.js, unir) lleva a la ficha unida.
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

    var alias = typeof combinar.redirecciones === 'function' ? combinar.redirecciones(window.AAC_CORRECCIONES) : null;
    function leer() {
      return B.leerDireccion(window.location.search,
        temas.map(function (t) { return t.id; }),
        charlas.map(function (c) { return c.id; }), alias, anios);
    }
    var anios = B.aniosDisponibles(charlas); // del más nuevo al más viejo, salen de los datos
    var direccion = leer();

    var estado = { tema: direccion.tema, busqueda: '', pagina: direccion.pagina, charla: direccion.charla, anio: direccion.anio };

    var nodos = {
      buscar: buscar('buscar'),
      tema: buscar('tema'),
      anio: buscar('anio'),
      playlist: buscar('playlist'),
      resultados: buscar('resultados'),
      lista: buscar('lista'),
      sinResultados: buscar('sin-resultados'),
      sinResultadosTexto: buscar('sin-resultados-texto'),
      limpiar: buscar('limpiar'),
      paginacion: buscar('paginacion'),
      compartida: buscar('compartida'),
      compartidaFicha: buscar('compartida-ficha'),
      verTodas: buscar('ver-todas'),
      respaldo: buscar('respaldo')
    };

    function ficha(charla) {
      return window.AAC_ficha(charla, { etiquetasDeTema: etiquetas, partes: B.nombresDePartes(charla) });
    }

    function direccionDe(pagina) {
      return window.location.pathname + B.direccionCon({ tema: estado.tema, anio: estado.anio, pagina: pagina, charla: estado.charla }, window.location.search);
    }
    // empujar: una entrada nueva en el historial (cambio de página); si no, se reemplaza la actual.
    function actualizarDireccion(empujar) {
      if (!window.history || typeof window.history.replaceState !== 'function') return;
      var nueva = direccionDe(estado.pagina) + window.location.hash;
      if (nueva === window.location.pathname + window.location.search + window.location.hash) return;
      try {
        if (empujar) window.history.pushState(null, '', nueva);
        else window.history.replaceState(null, '', nueva);
      } catch (e) { /* algunos anfitriones lo bloquean: no es grave */ }
    }

    // ---- tema (C-04g): desplegable con «Todos los temas» primero y los temas en orden alfabético ----
    function dibujarTema() {
      vaciar(nodos.tema);
      B.opcionesDeTema(temas).forEach(function (op) {
        var o = crear('option', '', op.etiqueta);
        o.value = op.id || '';
        nodos.tema.appendChild(o);
      });
      nodos.tema.value = estado.tema || '';
      nodos.tema.classList.toggle('activo', !!estado.tema);
    }
    nodos.tema.addEventListener('change', function () {
      estado.tema = nodos.tema.value || null;
      estado.pagina = 1;
      nodos.tema.classList.toggle('activo', !!estado.tema);
      actualizarDireccion();
      dibujarLista(true);
    });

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

    // ---- paginación ----
    function irAPagina(n) {
      estado.pagina = n;
      actualizarDireccion(true);
      dibujarLista(true);
      irAResultados();
    }
    // Salto instantáneo (no suave): un desplazamiento largo se cortaba al cargar las miniaturas de la página nueva.
    function irAResultados() {
      nodos.resultados.scrollIntoView({ block: 'start' });
      nodos.resultados.focus({ preventScroll: true });
    }
    // Un enlace real (se puede abrir en otra pestaña o copiar); con un clic común se dibuja sin recargar.
    function enlaceDePagina(n, texto, clase, etiqueta) {
      var a = crear('a', 'pag ' + clase, texto);
      a.href = direccionDe(n);
      if (etiqueta) a.setAttribute('aria-label', etiqueta);
      a.addEventListener('click', function (evento) {
        if (evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
        evento.preventDefault();
        irAPagina(n);
      });
      return a;
    }
    function extremo(n, activo, texto, etiqueta) {
      if (activo) return enlaceDePagina(n, texto, 'pag-extremo', etiqueta);
      var s = crear('span', 'pag pag-extremo', texto);
      s.setAttribute('aria-disabled', 'true');
      return s;
    }
    function dibujarPaginacion(info) {
      vaciar(nodos.paginacion);
      nodos.paginacion.hidden = info.totalPaginas <= 1;
      if (info.totalPaginas <= 1) return;
      var ul = crear('ul', 'paginacion-lista');
      var agregar = function (nodo, clase) {
        var li = crear('li', clase || '');
        li.appendChild(nodo);
        ul.appendChild(li);
      };
      agregar(extremo(info.pagina - 1, info.pagina > 1, '‹ Anterior', 'Página anterior'));
      B.numerosDePagina(info.pagina, info.totalPaginas).forEach(function (n) {
        if (n === '…') {
          var salto = crear('span', 'pag-salto', '…');
          salto.setAttribute('aria-hidden', 'true');
          agregar(salto, 'pag-item-numero');
        } else if (n === info.pagina) {
          var actual = crear('span', 'pag pag-numero', String(n));
          actual.setAttribute('aria-current', 'page');
          actual.setAttribute('aria-label', 'Página ' + n + ', la actual');
          agregar(actual, 'pag-item-numero');
        } else {
          agregar(enlaceDePagina(n, String(n), 'pag-numero', 'Página ' + n), 'pag-item-numero');
        }
      });
      agregar(crear('span', 'pag-resumen', 'Página ' + info.pagina + ' de ' + info.totalPaginas), 'pag-item-resumen');
      agregar(extremo(info.pagina + 1, info.pagina < info.totalPaginas, 'Siguiente ›', 'Página siguiente'));
      nodos.paginacion.appendChild(ul);
    }

    function dibujarLista(enseguida) {
      var resultado = B.filtrar(charlas, { tema: estado.tema, busqueda: estado.busqueda, anio: estado.anio });
      var pagina = B.paginaDe(resultado, estado.pagina);
      estado.pagina = pagina.pagina; // acotada a las páginas que hay
      vaciar(nodos.lista);
      pagina.visibles.forEach(function (charla) {
        var tarjeta = ficha(charla);
        if (!tarjeta) return;
        var li = crear('li');
        li.appendChild(tarjeta);
        nodos.lista.appendChild(li);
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
          (estado.anio ? ' de ' + estado.anio : '') +
          '. Probá con otra palabra o mirá todas las charlas.';
      }
      dibujarPaginacion(pagina);
      anunciar(B.textoResultados(pagina), enseguida);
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
      estado.pagina = 1;
      actualizarDireccion(false);
      dibujarLista(false);
    });
    nodos.limpiar.addEventListener('click', function () {
      estado.busqueda = '';
      estado.tema = null;
      estado.anio = null;
      estado.pagina = 1;
      nodos.buscar.value = '';
      dibujarTema();
      dibujarAnio();
      actualizarDireccion();
      dibujarLista(true);
      nodos.buscar.focus();
    });
    // «Atrás» y «Adelante» del navegador: se vuelve a leer la dirección y se dibuja sin recargar.
    window.addEventListener('popstate', function () {
      var d = leer();
      estado.tema = d.tema;
      estado.pagina = d.pagina;
      estado.charla = d.charla;
      estado.anio = d.anio;
      dibujarTema();
      dibujarAnio();
      dibujarLista(true);
      dibujarCompartida();
    });
    nodos.verTodas.addEventListener('click', function (evento) {
      evento.preventDefault();
      estado.charla = null;
      nodos.compartida.hidden = true;
      actualizarDireccion();
      nodos.buscar.focus();
    });

    // ---- año (C-04f): desplegable con «Todos los años» y los años con charlas ----
    function dibujarAnio() {
      vaciar(nodos.anio);
      [{ valor: '', texto: 'Todos los años' }].concat(anios.map(function (a) { return { valor: String(a), texto: String(a) }; }))
        .forEach(function (op) {
          var o = crear('option', '', op.texto);
          o.value = op.valor;
          nodos.anio.appendChild(o);
        });
      nodos.anio.value = estado.anio ? String(estado.anio) : '';
      nodos.anio.classList.toggle('activo', !!estado.anio);
    }
    nodos.anio.addEventListener('change', function () {
      estado.anio = nodos.anio.value ? Number(nodos.anio.value) : null;
      estado.pagina = 1;
      nodos.anio.classList.toggle('activo', !!estado.anio);
      actualizarDireccion(false);
      dibujarLista(true);
    });

    // ---- arranque ----
    nodos.respaldo.hidden = true;
    raiz.hidden = false;
    nodos.resultados.setAttribute('tabindex', '-1'); // destino del foco al cambiar de página
    dibujarTema();
    dibujarAnio();
    dibujarLista(true);
    // Si la dirección traía un tema, una página o una charla que no existen (o un id unido a otro), se corrige.
    actualizarDireccion(false);
    var compartida = dibujarCompartida();
    if (compartida) {
      var titulo = compartida.querySelector('.enlace-tarjeta') || compartida.querySelector('h3');
      if (titulo) titulo.focus();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
