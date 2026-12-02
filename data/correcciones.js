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
  // c002: el video se subió el jueves 29/10/2026; la charla fue el viernes anterior (autora, 02/12/2026). Disertante según las filminas.
  c002: { titulo: "Reciclado químico de residuos plásticos", disertante: "Elangeni Ana Gilbert", fecha: "23/10/2026" },
  // c003: fecha confirmada por la autora (17/11/2026); disertantes tal como figuran en el archivo del sitio viejo.
  c003: { titulo: "La IH junto a la IA", disertante: "Antonio Álvarez; Adolfo Anunziata; Roberto Lauro y Alberto Salassa", fecha: "09/10/2026" },
  // c004: título, disertante y fecha confirmados por la autora (01/12/2026); figuran en la miniatura del video.
  c004: { titulo: "La rapidez del tiempo", disertante: "Eduardo Serdoch", fecha: "11/09/2026" },
  c005: { titulo: "Módulo Habitacional y de Logística (HALO)", disertante: "Carlos Sisso" },
  c009: { titulo: "Ciencia y tecnología para la defensa en Argentina" },
  c011: { titulo: "Envases desechados de agroquímicos: un aporte desde el Conicet a la solución de un efecto no deseado de la agricultura" },
  c012: { titulo: "Energías limpias: transición energética hacia energías amigables con el medio ambiente" },
  c013: { titulo: "El estudio de impacto ambiental como herramienta de gestión: una mirada" },
  // Fechas: las charlas son los viernes. Si el video o el archivo viejo dan otro día de la semana, se usa el viernes
  // anterior (la charla se grabó antes); si ese viernes ya tiene otra charla, el siguiente (autora, 02/12/2026).
  // c016: 07/05/2025 → 02/05/2025. Con el viernes anterior ocupado según el archivo viejo: c064 22/08/2023 → 25/08/2023
  // (el 18/08 fue c068), c072 29/06/2023 → 30/06/2023 (el 23/06 fue c067) y c103 26/05/2022 → 27/05/2022 (el 20/05 fue c104).
  // c014 y c016: título, disertantes y fecha según la placa del video, confirmados por la autora (02/12/2026);
  // coinciden con el archivo del sitio viejo. En c016, Mario Delhez habla de la obra de su padre, Víctor Delhez.
  c014: { titulo: "Paisaje y arquitectura: obras icónicas de Daniel Ramos Correas en Cuyo", disertante: "Graciela Moretti y Gabriela Santibañez", fecha: "04/07/2025" },
  c016: { titulo: "Diálogo sobre arte: la obra de Víctor Delhez", disertante: "Mario Delhez, con Eduardo Serdoch como moderador", fecha: "02/05/2025" },
  // c018: título, disertante y fecha según la portada del video (autora, 01/12/2026).
  c018: { titulo: "Donde se encuentran la mecánica y la óptica: desafíos actuales de la ingeniería óptica moderna", disertante: "José Piracés", fecha: "30/05/2025" },
  c019: { titulo: "Dios, entre Borges y el papa Francisco", disertante: "Augusto Garrido Huergo", fecha: "16/05/2025" },
  // c020: fecha y disertante según la filmina del video (la subida a YouTube fue un año después); coinciden con el archivo viejo.
  c020: { titulo: "Regresiones y correlaciones espurias en economía", disertante: "Hugo R. Balacco", fecha: "20/09/2024" },
  c021: { titulo: "De las pseudociencias: ¿creer o razonar?", disertante: "Eduardo Serdoch", fecha: "11/04/2025" },
  // c022: el video se subió el 28/05/2025 en una tanda de charlas viejas; la fecha es la del archivo del sitio viejo (autora, 02/12/2026).
  c022: { titulo: "Tierras raras: su relevancia", disertante: "Raúl E. Pía Vargas", fecha: "25/04/2025" },
  // c023: disertante y fecha según la placa del video; coinciden con el archivo del sitio viejo.
  c023: { titulo: "Los dominicos y las guerras por la independencia", disertante: "Carolina Innaco Ivulich", fecha: "18/10/2024" },
  // c024: subida el 27/05/2025; la charla fue en el ciclo 2024 (autora, 02/12/2026; coincide con el archivo viejo).
  c024: { titulo: "Coaching ontológico", disertante: "Guillermo Tello", fecha: "27/09/2024" },
  // c025: las palabras del título de YouTube (las del disertante), solo con formato; disertante y fecha confirmados por la autora (02/12/2026).
  c025: { titulo: "La IA descifró el código genético y accedieron al premio Nobel", disertante: "Alicia Seltzer", fecha: "22/11/2024" },
  c026: { titulo: "Ética en las geociencias y controles en la minería" },
  c028: { titulo: "La evolución del uso de los metales y el desarrollo humano" },
  // c047, c038 y c029: la serie «Panorámica del mundo psíquico» (I, II y III) de Raúl Rivarola; nombre y fechas del archivo del sitio viejo.
  c029: { titulo: "Panorámica del mundo psíquico III: relaciones transaccionales", disertante: "Raúl Rivarola", fecha: "30/08/2024" },
  c030: { titulo: "Sobre el yacimiento de Vaca Muerta" },
  c031: { titulo: "Estudios ambientales: gestión ambiental y permisos" },
  c032: { titulo: "Neuronas: la última frontera de las neurociencias" },
  c034: { titulo: "Eutrofización regional: impacto de los nutrientes en cuerpos de agua y suelos" },
  c037: { titulo: "Investigación aplicada en el uso de la flora nativa y dificultades en su transferencia" },
  c038: { titulo: "Panorámica del mundo psíquico II: los estados del yo" },
  c040: { titulo: "Reseña arqueológica e historia colonial de Mendoza", disertante: "Paola Figueroa", fecha: "03/05/2024" },
  c041: { titulo: "Misiones actuales y futuras a la Luna" },
  c042: { titulo: "La etnobotánica y su relación con la fitomedicina en ambientes urbanos", disertante: "E. Martínez Carretero" },
  // c043: «Barbara» sin tilde, como lo escribe ella (autora, 02/12/2026); el archivo viejo la escribe con tilde.
  c043: { titulo: "Impacto cero: el desafío de producir y consumir alimentos sin pérdidas ni desperdicios", disertante: "Barbara Civit", fecha: "22/03/2024" },
  c044: { titulo: "¿La IA nos traerá mayor felicidad?", disertante: "Alberto Salassa", fecha: "05/04/2024" },
  c047: { unir: ["c047", "c048"], titulo: "Panorámica del mundo psíquico I: niveles de conciencia", disertante: "Raúl Rivarola", fecha: "17/05/2024" },
  // c050: fecha según el archivo del sitio viejo (17/11/2023). Integrantes con los nombres publicados en la prensa
  // (La Nación, Clarín, Infobae, octubre de 2023); la autora pidió nombrarlos (02/12/2026).
  c050: { titulo: "Subcampeones del mundial de robótica en Singapur (FIRST Global Challenge): la historia de GauchoBot y el equipo mendocino de la escuela Tomás Alva Edison", disertante: "Equipo de la escuela Tomás Alva Edison: Sara Lamagrande, Ignacio Moreno, Nicolás Expósito, Gerónimo Herrera, Sebastián Martínez, Martín Perello y Franco Mancini", fecha: "17/11/2023" },
  c051: { unir: ["c051", "c052"], titulo: "De las máquinas a vapor a los trenes eléctricos", fecha: "24/11/2023" },
  // c053: segunda charla de Juan Pablo Cordone sobre Potrerillos (la primera, de 2020, es c168); coincide con el archivo viejo.
  c053: { titulo: "Aprovechamiento integral del río Mendoza: embalse Potrerillos", disertante: "Juan Pablo Cordone", fecha: "08/09/2023" },
  c054: { titulo: "La cuarta revolución industrial y la nanotecnología", disertante: "Francisco J. Ibañez", fecha: "06/10/2023" },
  // c055: el video es «Cuatro problemas…» (Paola Figueroa, 03/11/2023 en el archivo viejo); el cruce le había asignado otra charla.
  c055: { titulo: "Cuatro problemas de la historia económica de Mendoza", disertante: "Paola Figueroa", fecha: "03/11/2023" },
  c056: { unir: ["c056", "c057"], titulo: "Errores numéricos y algunos desastres ocasionados por ellos", disertante: "Victorio Sonzogni", fecha: "29/09/2023" },
  c058: { unir: ["c058", "c059"], titulo: "Inteligencia artificial: oportunidades, amenazas, ética y derecho", disertante: "Adolfo Anunziata", fecha: "20/10/2023" },
  c060: { titulo: "Rol de las mujeres en la minería", disertante: "Marita Ahumada", fecha: "22/09/2023" },
  c061: { unir: ["c061", "c062"] },
  c063: { titulo: "Generación fotovoltaica", disertante: "Alfredo Pérez Raffaelli", fecha: "15/09/2023" },
  c064: { unir: ["c065", "c064"], titulo: "Orden y caos", disertante: "Eduardo Serdoch", fecha: "25/08/2023" },
  c066: { titulo: "La gestión integral del riesgo en Argentina: avances en la reducción del riesgo sísmico", disertante: "Gustavo Palazzo", fecha: "07/07/2023" },
  c067: { titulo: "Mendoza sostenible. Reverdecer la ciudad: la idea de la gran manzana", disertante: "Mabel Chambouleyron", fecha: "23/06/2023" },
  c068: { titulo: "Proyectos espaciales de la Unión Europea", disertante: "Osvaldo Peinado", fecha: "18/08/2023" },
  c069: { titulo: "Historia y futuro del agua subterránea, el gigante oculto" },
  c070: { titulo: "Datación de minerales", disertante: "Pablo Rolando", fecha: "19/05/2023" },
  c071: { titulo: "Sinapsis nerviosa" },
  c072: { titulo: "La criptografía cuántica", disertante: "Ernesto Gandolfo", fecha: "30/06/2023" },
  c074: { titulo: "Elaboración de vinos tintos de calidad superior", disertante: "Salvador J. Biondolillo", fecha: "28/07/2023" },
  c075: { disertante: "Ciro Romero e Ignacio Bosch" },
  c077: { titulo: "Minerales críticos y estratégicos" },
  c078: { titulo: "Seguridad industrial", disertante: "Alfredo Pérez Raffaelli" },
  c079: { titulo: "Inteligencia artificial y construcción: oportunidades y desafíos" },
  // c080: Vi2VE0YvU_0 («Parte 2», no listado) es el mismo video que la parte 1: no se suma (autora, 01/12/2026).
  c080: { titulo: "El agua y los recursos naturales", disertante: "Alejandro Drovandi", fecha: "17/03/2023" },
  // c081: el 10/03/2023 del archivo viejo (el video se subió el 14/04/2023, así que no puede ser del 03/10/2023: día y mes invertidos).
  c081: { titulo: "Bionanotecnología: por qué y para qué", disertante: "Fabio Ariel Guarnieri", fecha: "10/03/2023" },
  c082: { titulo: "Inteligencia artificial: un enfoque moderno" },
  c085: { titulo: "Mesa redonda: el agua en México", disertante: "Agustín Puig Valadés y Raúl Morales Escalante" },
  c086: { titulo: "Precesión: ¿conoce su verdadero signo zodiacal? La astrología, el falso determinismo" },
  c087: { unir: ["c087", "c088"], titulo: "Proyecto QUBIC", disertante: "Beatriz García y otros" },
  c089: { titulo: "Mesa redonda: el agua en Mendoza. Fuentes y usos" },
  c092: { unir: ["c092", "c093"] },
  c094: { titulo: "Conceptos y construcción de tomografías: TAC, PET, perfusión y RMN" },
  c096: { unir: ["c096", "c097"], titulo: "Vacunación sin agujas: la nanotecnología al servicio de las vacunas", disertante: "Ana Sonzogni" },
  c098: { titulo: "Plan cordillerano", disertante: "Alfredo Pérez Raffaelli" },
  c103: { titulo: "New Space: vuelos espaciales privados", fecha: "27/05/2022" },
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
  c140: { titulo: "Explorando un proyecto minero", disertante: "Pablo Rolando", fecha: "14/05/2021" },
  // c144: el video y su descripción confirman a Elena Abraham (el archivo viejo decía Osvaldo Peinado (h)).
  c144: { titulo: "Ordenamiento territorial del piedemonte", disertante: "Elena Abraham" },
  c149: { titulo: "Preparándonos para vivir en Marte", disertante: "Gabriel Caballero" },
  c151: { titulo: "De la corteza de la Tierra al núcleo: geofísica", disertante: "Daniel Guzmán" },
  c153: { titulo: "Teledetección y geología espectral", disertante: "Alejandro Caballero" },
  c154: { titulo: "De Hilbert a Fourier para la física moderna" },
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
  c167: { titulo: "Procesos productivos de la minería metalífera", disertante: "Pablo Rolando", fecha: "04/12/2020" },
  // c168 + c170 + c169: parte 1, parte 2 y debate (videos distintos aunque duren lo mismo; autora, 01/12/2026).
  c168: { unir: ["c168", "c170", "c169"], titulo: "Aprovechamiento integral de Potrerillos (Mendoza)", disertante: "Juan Pablo Cordone", fecha: "16/10/2020" },
  c171: { unir: ["c172", "c171"], titulo: "Trabajando en la industria 4.0" },
  c173: { titulo: "Estados cuánticos", disertante: "Ernesto Gandolfo" },
  c174: { unir: ["c175", "c174"], titulo: "COVID-19: análisis del riesgo y los desafíos para la ingeniería civil", disertante: "Noemí Graciela Maldonado", fecha: "11/09/2020" },
  c178: { titulo: "Borges: patria, música, amor y poesía", disertante: "Alicia Dúo" },
  c179: { unir: ["c180", "c179"], titulo: "Back to the Moon", disertante: "Osvaldo Peinado" },
  c181: { titulo: "Depósitos de litio" },
  c182: { titulo: "Teledetección y geología espectral", disertante: "Alejandro Caballero" },
  c184: { titulo: "Neurociencia y educación" },
  // c187 (charla nueva): fecha confirmada por la autora (02/12/2026).
  c187: { fecha: "06/11/2026" }
};
