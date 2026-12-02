/*
  Página «Quiénes somos». Lo que sale de los datos (data/sitio.js):
  - foto_principal           → la foto junto al título (sin foto, no se muestra).
  - fotos                    → la galería (vacía, no se muestra).
  - mesa_organizadora           → la sección de la Mesa, solo con mostrar: true; por cargo y, dentro de cada uno, por apellido.
  - formulario_inscripcion   → el botón «Sumate al Ateneo» (sin enlace seguro, no se muestra).
  - declaracion_pdf          → el enlace «Descargar la Declaración de Principios (PDF, tamaño)» (null, no se muestra).
  - entrevistas_radio        → la sección «En la radio» (vacía, no se muestra).
  - video_presentacion       → la sección del video de presentación con la cita de Palas Atenea (null, no se muestra).
  El resto (el nombre, historia, valores, cómo funcionamos, proponer una charla) está escrito en el HTML.

  Todo texto se inserta con textContent; las imágenes solo pueden ser archivos del propio sitio.
  Necesita cargados antes: data/sitio.js y js/portada-logica.js. Sin módulos ES.
*/
(function () {
  'use strict';

  var L;

  function buscar(nombre) {
    return document.querySelector('.aac-web [data-aac="' + nombre + '"]');
  }
  function vaciar(nodo) {
    while (nodo.firstChild) nodo.removeChild(nodo.firstChild);
  }
  function esObjeto(x) {
    return typeof x === 'object' && x !== null && !Array.isArray(x);
  }
  // Solo archivos del propio sitio: nada de enlaces externos ni esquemas raros.
  function rutaLocal(x) {
    var limpio = L.textoVisible(x);
    return limpio !== null && !/^[a-z][a-z0-9+.-]*:|^\/\//i.test(limpio) ? limpio : null;
  }
  function imagen(foto, perezosa) {
    if (!esObjeto(foto)) return null;
    var archivo = rutaLocal(foto.archivo);
    var alt = L.textoVisible(foto.alt);
    if (archivo === null || alt === null) return null;
    var img = document.createElement('img');
    img.src = archivo;
    img.alt = alt;
    if (perezosa) img.loading = 'lazy';
    return img;
  }
  function boton(clase, href, texto) {
    var a = document.createElement('a');
    a.className = 'btn ' + clase;
    a.href = href;
    a.textContent = texto;
    return a;
  }

  function fotoPrincipal(sitio) {
    var figura = buscar('foto-principal');
    if (!figura) return;
    vaciar(figura);
    var img = imagen(sitio.foto_principal, false);
    if (img) figura.appendChild(img);
    figura.hidden = img === null;
  }

  function galeria(sitio) {
    var contenedor = buscar('galeria');
    if (!contenedor) return;
    var seccion = contenedor.closest('section');
    vaciar(contenedor);
    (Array.isArray(sitio.fotos) ? sitio.fotos : []).forEach(function (foto) {
      var img = imagen(foto, true);
      if (img) contenedor.appendChild(img);
    });
    if (seccion) seccion.hidden = contenedor.children.length === 0;
  }

  // Mesa Organizadora agrupada por cargo (C-04e): un subtítulo por cargo y sus integrantes por apellido.
  function mesa(sitio) {
    var seccion = buscar('mesa');
    var contenedor = buscar('mesa-cargos');
    if (!seccion || !contenedor) return;
    var m = sitio.mesa_organizadora;
    var cargos = L.mesaPorCargo(m);
    var nombreOrgano = esObjeto(m) ? L.textoVisible(m.nombre) : null;
    vaciar(contenedor);
    if (cargos.length === 0 || nombreOrgano === null) {
      seccion.hidden = true;
      return;
    }
    buscar('mesa-nombre').textContent = nombreOrgano;
    buscar('mesa-intro').textContent = 'La ' + nombreOrgano + ' está integrada por:';
    cargos.forEach(function (c) {
      var grupo = document.createElement('div');
      grupo.className = 'mesa-cargo';
      var titulo = document.createElement('h3');
      titulo.textContent = c.cargo;
      grupo.appendChild(titulo);
      var lista = document.createElement('ul');
      lista.className = 'mesa';
      c.nombres.forEach(function (n) {
        var li = document.createElement('li');
        li.textContent = n;
        lista.appendChild(li);
      });
      grupo.appendChild(lista);
      contenedor.appendChild(grupo);
    });
    seccion.hidden = false;
  }

  function sumate(sitio) {
    var fila = buscar('sumate');
    if (!fila) return;
    vaciar(fila);
    var url = L.enlaceSeguro(sitio.formulario_inscripcion);
    if (url !== null) {
      var a = boton('btn-rojo', url, 'Sumate al Ateneo');
      a.rel = 'noopener noreferrer';
      fila.appendChild(a);
    }
    fila.hidden = url === null;
  }

  // Enlace al PDF de la Declaración (C-04e): en la sección de la Declaración y en «Proponer una charla»,
  // con el formato y el tamaño en el texto. La URL sale de data/sitio.js (en Elementor, la biblioteca de medios).
  function declaracionPdf(sitio) {
    var enlace = L.enlaceDeclaracion(sitio.declaracion_pdf);
    var lugar = buscar('lugar-pdf');
    var fila = buscar('acciones-propuesta');
    Array.prototype.forEach.call(document.querySelectorAll('.aac-web [data-aac="declaracion-pdf"]'), function (viejo) { viejo.remove(); });
    if (lugar) lugar.hidden = enlace === null;
    if (enlace === null) return;
    [lugar, fila].forEach(function (destino) {
      if (!destino) return;
      var a = boton('btn-contorno', enlace.url, enlace.texto);
      a.setAttribute('data-aac', 'declaracion-pdf');
      if (/^https?:/i.test(enlace.url)) a.rel = 'noopener noreferrer';
      destino.appendChild(a);
    });
  }

  function video(sitio) {
    var seccion = buscar('video');
    var enlace = buscar('video-enlace');
    var marco = buscar('video-miniatura');
    if (!seccion || !enlace || !marco) return;
    vaciar(marco);
    var v = L.videoDePresentacion(sitio.video_presentacion);
    if (v === null) {
      seccion.hidden = true;
      return;
    }
    enlace.href = v.url;
    var img = document.createElement('img');
    img.src = v.miniatura;
    img.alt = ''; // decorativa: el enlace dice «Ver el video de presentación en YouTube»
    img.width = 480;
    img.height = 360;
    img.loading = 'lazy';
    marco.appendChild(img);
    seccion.hidden = false;
  }

  function radio(sitio) {
    var seccion = buscar('radio');
    var lista = buscar('radio-lista');
    if (!seccion || !lista) return;
    vaciar(lista);
    L.entrevistasVisibles(sitio.entrevistas_radio).forEach(function (e) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = e.url;
      a.rel = 'noopener noreferrer';
      a.textContent = e.titulo;
      li.appendChild(a);
      if (e.fecha) li.appendChild(document.createTextNode(' · ' + e.fecha));
      lista.appendChild(li);
    });
    seccion.hidden = lista.children.length === 0;
  }

  function iniciar() {
    L = window.AAC_portada;
    var sitio = window.AAC_SITIO;
    if (!L || !esObjeto(sitio)) return;
    fotoPrincipal(sitio);
    galeria(sitio);
    mesa(sitio);
    video(sitio);
    radio(sitio);
    sumate(sitio);
    declaracionPdf(sitio);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
