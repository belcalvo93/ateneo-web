/*
  CORRECCIONES A MANO — este archivo SÍ se edita a mano y ningún script lo escribe ni lo pisa.

  El catálogo (data/charlas.js) es un archivo GENERADO: no se toca. Todo lo que una persona corrige o confirma
  va acá, anotado por el id de la charla (c001, c002…). El sitio junta las dos cosas en el navegador, así que al
  guardar este archivo el cambio se ve sin correr ningún comando.

  Qué se puede corregir en cada charla (todos los campos son opcionales):
    titulo       "Texto"          título real de la charla
    disertante   "Texto"          nombre de quien disertó
    tema         "geologia"       id de un tema de data/temas.js, o una lista ["geologia", "agua-ambiente"];
                                  reemplaza los temas que salen de las listas de reproducción
    anio         2023             año real, número sin comillas (si ponés fecha, no hace falta)
    fecha        "11/11/2022"     fecha exacta, DD/MM/AAAA; el año sale de acá
    destacada    true             fija la charla como destacada en la portada
    confirmados  ["titulo"]       marcas de "revisar" que ya revisaste y están bien tal como están
                                  (se puede confirmar: titulo, disertante, vistas, partes)
    partes       { 2: { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" } }
                                  enlace de una parte. El número es el de «Parte N» que ve el público.
                                  Con url: null se deja la parte sin enlace.

  Si completás titulo o disertante con un texto real, la marca correspondiente de "revisar" se borra sola.
  Las charlas nuevas (que no están en el catálogo) se agregan en data/charlas-nuevas.js.
  Después de editar, comprobá que no se rompió nada:  node scripts/validar-datos.js

  Ejemplo (sacale las // para usarlo; las claves son ids reales de charlas, sin comillas):

  window.AAC_CORRECCIONES = {
    c002: { confirmados: ["titulo"] },                      // el título en mayúsculas está bien así
    c010: { titulo: "…", disertante: "…", tema: "geologia", anio: 2023, destacada: true },
    c124: { partes: { 2: { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" } } }
  };
*/
window.AAC_CORRECCIONES = {
  // Charlas que salen en la portada (últimas y más vistas). Título y disertante tomados del título
  // del video en YouTube, solo ordenando mayúsculas y tildes. Los disertantes van sin títulos (Dr., Ing., Lic.),
  // salvo que el Ateneo pida uno para una eminencia: ese caso se escribe acá, a mano.
  // c001 y c181: el disertante y la fecha salen del archivo del sitio viejo (data/archivo-charlas.js).
  c001: { titulo: "Pinceladas sanmartinianas" },
  c002: { titulo: "Reciclado químico de residuos plásticos" },
  // c003: fecha confirmada por la autora (17/11/2026); disertantes tal como figuran en el archivo del sitio viejo.
  c003: { titulo: "La IH junto a la IA", disertante: "Antonio Álvarez; Adolfo Anunziata; Roberto Lauro y Alberto Salassa", fecha: "09/10/2026" },
  // c136 y c165: las dos charlas de Luis López sobre uranio, confirmadas por la autora (17/11/2026).
  c136: { titulo: "Los Recursos de Uranio para Generación Nucleoeléctrica en Argentina", fecha: "25/06/2021" },
  c165: { titulo: "Situación mundial de los recursos de uranio y la generación nucleoeléctrica", disertante: "Luis López", fecha: "28/08/2020" },
  c181: { titulo: "Depósitos de litio" },
  c182: { titulo: "Teledetección y geología espectral", disertante: "Alejandro Caballero" }
};
