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
                                  (se puede confirmar: titulo, disertante, vistas, partes, fecha)
    partes       { 2: { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" } }
    unir         ["c051", "c052"] une una charla partida en varias fichas: va en el id más bajo y lista
                                  los ids en el orden de sus partes; los ids absorbidos ya no se corrigen
                                  aparte y sus enlaces (?charla=) llevan a la ficha unida
    orden_partes [2, 1]           reordena las partes de la charla (se aplica antes de unir)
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
  // Títulos prolijos (forma de oración, tildes, nombres propios y siglas; sin «parte N» ni el disertante en el título),
  // disertantes, fechas y uniones de charlas partidas: revisados y aprobados por la autora (C-04c, 01/12/2026).
  // Los disertantes van sin títulos (Dr., Ing., Lic.), salvo que el Ateneo pida uno para una eminencia.
  // unir: [ids en el orden de sus partes], bajo el id más bajo del grupo; los ids absorbidos siguen funcionando con ?charla=.
  // c001 y c181: el disertante y la fecha salen del archivo del sitio viejo (data/archivo-charlas.js).
  c001: { titulo: "Pinceladas sanmartinianas" },
  c002: { titulo: "Reciclado químico de residuos plásticos" },
  // c003: fecha confirmada por la autora (17/11/2026); disertantes tal como figuran en el archivo del sitio viejo.
  c003: { titulo: "La IH junto a la IA", disertante: "Antonio Álvarez; Adolfo Anunziata; Roberto Lauro y Alberto Salassa", fecha: "09/10/2026" },
  // c004: título, disertante y fecha confirmados por la autora (01/12/2026); figuran en la miniatura del video.
  c004: { titulo: "La rapidez del tiempo", disertante: "Eduardo Serdoch", fecha: "11/09/2026" },
  c005: { titulo: "Módulo Habitacional y de Logística (HALO)", disertante: "Carlos Sisso" },
  c009: { titulo: "Ciencia y tecnología para la defensa en Argentina" },
  c011: { titulo: "Envases desechados de agroquímicos: un aporte desde el Conicet a la solución de un efecto no deseado de la agricultura" },
  c012: { titulo: "Energías limpias: transición energética hacia energías amigables con el medio ambiente" },
  c013: { titulo: "El estudio de impacto ambiental como herramienta de gestión: una mirada" },
  c014: { titulo: "Arquitectura patrimonial de Mendoza" },
  c016: { titulo: "Recordando la obra de Víctor Delhez" },
  // c018: título, disertante y fecha según la portada del video (autora, 01/12/2026).
  c018: { titulo: "Donde se encuentran la mecánica y la óptica: desafíos actuales de la ingeniería óptica moderna", disertante: "José Piracés", fecha: "30/05/2025" },
  c019: { titulo: "Dios, entre Borges y el papa Francisco" },
  c020: { titulo: "Regresiones y correlaciones espurias en economía", disertante: "Hugo Balacco" },
  c021: { titulo: "De las pseudociencias" },
  c022: { titulo: "Tierras raras: su relevancia" },
  c023: { titulo: "Los dominicos y las guerras por la independencia" },
  c024: { titulo: "Coaching ontológico" },
  c026: { titulo: "Ética en las geociencias y controles en la minería" },
  c028: { titulo: "La evolución del uso de los metales y el desarrollo humano" },
  c029: { titulo: "Panorámica del mundo psíquico III: relaciones transaccionales" },
  c030: { titulo: "Sobre el yacimiento de Vaca Muerta" },
  c031: { titulo: "Estudios ambientales: gestión ambiental y permisos" },
  c032: { titulo: "Neuronas: la última frontera de las neurociencias" },
  c034: { titulo: "Eutrofización regional: impacto de los nutrientes en cuerpos de agua y suelos" },
  c037: { titulo: "Investigación aplicada en el uso de la flora nativa y dificultades en su transferencia" },
  c038: { titulo: "Panorama del psiquismo II: los estados del yo" },
  c040: { titulo: "Reseña arqueológica e historia colonial de Mendoza" },
  c041: { titulo: "Misiones actuales y futuras a la Luna" },
  c042: { titulo: "La etnobotánica y su relación con la fitomedicina en ambientes urbanos" },
  c043: { titulo: "Impacto cero: el desafío de producir y consumir alimentos sin pérdidas ni desperdicios" },
  c044: { titulo: "¿La IA nos traerá mayor felicidad?" },
  c047: { unir: ["c047", "c048"], titulo: "Panorama del psiquismo I: niveles de conciencia" },
  c050: { titulo: "Concurso internacional de robótica en Singapur: alumnos de la escuela Tomás A. Edison, subcampeones" },
  c051: { unir: ["c051", "c052"], titulo: "De las máquinas a vapor a los trenes eléctricos", fecha: "24/11/2023" },
  c053: { titulo: "Aprovechamiento integral del río Mendoza: embalse Potrerillos" },
  c054: { titulo: "La cuarta revolución industrial y la nanotecnología" },
  // c055: el video es «Cuatro problemas…» (Paola Figueroa, 03/11/2023 en el archivo viejo); el cruce le había asignado otra charla.
  c055: { titulo: "Cuatro problemas de la historia económica de Mendoza", disertante: "Paola Figueroa", fecha: "03/11/2023" },
  c056: { unir: ["c056", "c057"], titulo: "Errores numéricos y algunos desastres ocasionados por ellos" },
  c058: { unir: ["c058", "c059"], titulo: "Inteligencia artificial: oportunidades, amenazas, ética y derecho", disertante: "Adolfo Anunziata" },
  c060: { titulo: "Rol de las mujeres en la minería" },
  c061: { unir: ["c061", "c062"] },
  c063: { titulo: "Generación fotovoltaica" },
  c064: { unir: ["c065", "c064"], titulo: "Orden y caos", disertante: "Eduardo Serdoch" },
  c066: { titulo: "La gestión integral del riesgo en Argentina: avances en la reducción del riesgo sísmico" },
  c067: { titulo: "Mendoza sostenible. Reverdecer la ciudad: la idea de la gran manzana" },
  c068: { titulo: "Proyectos espaciales de la Unión Europea" },
  c069: { titulo: "Historia y futuro del agua subterránea, el gigante oculto" },
  c070: { titulo: "Datación de minerales" },
  c072: { titulo: "La criptografía cuántica" },
  c074: { titulo: "Elaboración de vinos tintos de calidad superior" },
  c077: { titulo: "Minerales críticos y estratégicos" },
  c078: { titulo: "Seguridad industrial" },
  c079: { titulo: "Inteligencia artificial y construcción: oportunidades y desafíos" },
  // c080: Vi2VE0YvU_0 («Parte 2», no listado) es el mismo video que la parte 1: no se suma (autora, 01/12/2026).
  c080: { titulo: "El agua y los recursos naturales", disertante: "Alejandro Drovandi", fecha: "17/03/2023" },
  c081: { titulo: "Bionanotecnología: por qué y para qué" },
  c082: { titulo: "Inteligencia artificial: un enfoque moderno" },
  c085: { titulo: "Mesa redonda: el agua en México", disertante: "Agustín Puig Valadés y Raúl Morales Escalante" },
  c086: { titulo: "Precesión: ¿conoce su verdadero signo zodiacal? La astrología, el falso determinismo" },
  c087: { unir: ["c087", "c088"], titulo: "Proyecto QUBIC", disertante: "Beatriz García y otros" },
  c089: { titulo: "Mesa redonda: el agua en Mendoza. Fuentes y usos" },
  c092: { unir: ["c092", "c093"] },
  c094: { titulo: "Conceptos y construcción de tomografías: TAC, PET, perfusión y RMN" },
  c096: { unir: ["c096", "c097"], titulo: "Vacunación sin agujas: la nanotecnología al servicio de las vacunas", disertante: "Ana Sonzogni" },
  c098: { titulo: "Plan cordillerano", disertante: "Alfredo Pérez Raffaelli" },
  c103: { titulo: "New Space: vuelos espaciales privados" },
  c104: { unir: ["c104", "c105"], titulo: "El general Gerónimo Espejo y su libro «Paso de los Andes»", disertante: "Alba Acevedo" },
  c109: { titulo: "El futuro de las redes III: 4G, 5G... y 6G" },
  c110: { unir: ["c110", "c111"], titulo: "Nuestros amigos los miedos", disertante: "Gabriel Castellá" },
  c112: { titulo: "¿Cómo aprendemos? Los sesgos cognitivos" },
  c113: { titulo: "Comentarios de Carlos Darwin sobre su visita a la Argentina entre 1832 y 1835" },
  // c115: «1 de 3» estaba segunda; orden_partes la pone primera antes de unir el debate (c116).
  c115: { unir: ["c115", "c116"], orden_partes: [2, 1], titulo: "Soluciones para la tecnología: mecánica computacional", disertante: "Norberto Nigro" },
  c117: { titulo: "Efecto Doppler y ley de Hubble" },
  c119: { titulo: "Ecología, cambio climático y gestión de residuos" },
  c123: { titulo: "Georg Cantor y los infinitos en matemática" },
  c124: { titulo: "Energía: pasado, presente y futuro" },
  c128: { unir: ["c129", "c128"], titulo: "Meteorología" },
  c133: { titulo: "Equilibrio: la ingeniería civil en una hora" },
  c134: { titulo: "Bitcoin, criptomonedas y blockchain" },
  // c136 y c165: las dos charlas de Luis López sobre uranio, confirmadas por la autora (17/11/2026).
  c136: { titulo: "Los recursos de uranio para generación nucleoeléctrica en Argentina", fecha: "25/06/2021" },
  c137: { unir: ["c138", "c137"], titulo: "Bosques urbanos en ciudades sustentables" },
  c140: { titulo: "Explorando un proyecto minero" },
  // c144: el video y su descripción confirman a Elena Abraham (el archivo viejo decía Osvaldo Peinado (h)).
  c144: { titulo: "Ordenamiento territorial del piedemonte", disertante: "Elena Abraham" },
  c149: { titulo: "Preparándonos para vivir en Marte", disertante: "Gabriel Caballero" },
  c151: { titulo: "De la corteza de la Tierra al núcleo: geofísica" },
  c153: { titulo: "Teledetección y geología espectral", disertante: "Alejandro Caballero" },
  c155: { titulo: "Construcciones sismorresistentes", disertante: "Carlos D. Frau" },
  c156: { titulo: "La neurociencia va a la escuela", disertante: "Adolfo Anunziata" },
  c157: { titulo: "El riesgo sísmico en escuelas según la perspectiva internacional" },
  c159: { titulo: "El desafío de la protección sísmica y la entropía de las políticas de Estado" },
  c161: { titulo: "Fuentes renovables de energía: geotermia" },
  c162: { titulo: "El rol del físico médico como profesional" },
  c163: { titulo: "Mecánica computacional" },
  c164: { titulo: "Estructuras sismorresistentes", disertante: "Victorio Sonzogni" },
  c165: { titulo: "Situación mundial de los recursos de uranio y la generación nucleoeléctrica", disertante: "Luis López", fecha: "28/08/2020" },
  // c166: el debate pasa a ser la última parte.
  c166: { orden_partes: [2, 3, 4, 1], titulo: "Neurociencia", disertante: "Alicia Seltzer" },
  c167: { titulo: "Procesos productivos de la minería metalífera" },
  // c168 + c170 + c169: parte 1, parte 2 y debate (videos distintos aunque duren lo mismo; autora, 01/12/2026).
  c168: { unir: ["c168", "c170", "c169"], titulo: "Aprovechamiento integral de Potrerillos (Mendoza)", disertante: "Juan Pablo Cordone", fecha: "16/10/2020" },
  c171: { unir: ["c172", "c171"], titulo: "Trabajando en la industria 4.0" },
  c173: { titulo: "Estados cuánticos", disertante: "Ernesto Gandolfo" },
  c174: { unir: ["c175", "c174"], titulo: "COVID-19: análisis del riesgo y los desafíos para la ingeniería civil" },
  c178: { titulo: "Borges: patria, música, amor y poesía" },
  c179: { unir: ["c180", "c179"], titulo: "Back to the Moon", disertante: "Osvaldo Peinado" },
  c181: { titulo: "Depósitos de litio" },
  c182: { titulo: "Teledetección y geología espectral", disertante: "Alejandro Caballero" }
};
