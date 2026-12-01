/*
  TEMAS DEL ATENEO — lista única de temas del sitio.
  Son los 8 temas de las listas de reproducción del canal, que arma Agustina (fuente oficial desde el 01/12/2026).
  El tema de cada charla sale de la lista donde está su video: lo calcula  npm run temas  (ver scripts/LEEME.md).

  Cómo editar:
  - "id": identificador interno (minúsculas y guiones). NO lo cambies si ya hay charlas que lo usan.
  - "nombre": nombre completo del tema.
  - "etiqueta": texto corto que se ve en los botones de filtro.
  - "playlist_url": enlace a la lista de reproducción del tema en YouTube. Es lo que vincula el tema con su lista
    (por el id que va después de list=): si Agustina crea una lista nueva, se agrega un tema con su enlace.
  - "gancho": OPCIONAL. Una frase corta y curiosa que invite a mirar el tema (por ejemplo, una pregunta).
    Va entre comillas; con null (sin comillas) no se muestra nada. Hoy ningún tema tiene gancho.
  Los botones de filtro de la videoteca se ordenan solos alfabéticamente; el orden de esta lista es el de la portada.
*/
window.AAC_TEMAS = [
  { id: "geologia", nombre: "Geología, minería y energía", etiqueta: "Geología, minería y energía", playlist_url: "https://www.youtube.com/playlist?list=PLMGMEUSbOHMA", gancho: null },
  { id: "ia-tecnologia", nombre: "Inteligencia artificial y tecnología", etiqueta: "IA y tecnología", playlist_url: "https://www.youtube.com/playlist?list=PLJgeGllj2UF8", gancho: null },
  { id: "agua-ambiente", nombre: "Agua, ambiente y sostenibilidad", etiqueta: "Agua y ambiente", playlist_url: "https://www.youtube.com/playlist?list=PLPLPMvph5tPQ", gancho: null },
  { id: "neurociencia-salud", nombre: "Neurociencia, salud y psicología", etiqueta: "Neurociencia y salud", playlist_url: "https://www.youtube.com/playlist?list=PLEhD0coEXKvs", gancho: null },
  { id: "historia-cultura", nombre: "Historia, cultura y humanidades", etiqueta: "Historia y cultura", playlist_url: "https://www.youtube.com/playlist?list=PLLLm7FA01eEM", gancho: null },
  { id: "espacio-astronomia", nombre: "Espacio y astronomía", etiqueta: "Espacio y astronomía", playlist_url: "https://www.youtube.com/playlist?list=PLKlyl93KFkgo", gancho: null },
  { id: "fisica-matematica", nombre: "Física y matemática", etiqueta: "Física y matemática", playlist_url: "https://www.youtube.com/playlist?list=PLGqHTXPtysFE", gancho: null },
  { id: "ingenieria-sismos", nombre: "Sismos, infraestructura y urbanismo", etiqueta: "Sismos y urbanismo", playlist_url: "https://www.youtube.com/playlist?list=PLbN4wGU4B2v4", gancho: null }
];
