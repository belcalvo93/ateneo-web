/*
  CHARLAS NUEVAS — se editan a mano. Acá van las charlas que NO están en el catálogo generado (data/charlas.js).

  Cada charla tiene el mismo formato que en data/charlas.js. Usá ids que sigan al último del catálogo
  (c187, c188…); no pueden repetirse. Ejemplo (sacale los comentarios para usarlo; separá las charlas con comas):

  window.AAC_CHARLAS_NUEVAS = [
    {
      "id": "c187",
      "titulo": "Título de la charla",
      "disertante": "Dra Ana Pérez",
      "tema": "geologia",
      "anio": 2026,
      "partes": [
        { "duracion": "1:02:30", "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX", "vistas": null, "titulo_original": "Título de la charla - Dra Ana Pérez" }
      ],
      "revisar": []
    }
  ];

  Después de editar, comprobá que no se rompió nada:  node scripts/validar-datos.js
*/
window.AAC_CHARLAS_NUEVAS = [
  // c187: video subido a YouTube el 13/11/2026 (no estaba en la foto del canal del 06/11). Título sin la errata
  // «ARGTIFICIALES» del video; disertante según el título y la descripción del video. La fecha real de la charla
  // falta confirmarla (por eso "revisar": ["fecha"]); cuando se sepa, va en data/correcciones.js:  c187: { fecha: "dd/mm/aaaa" }
  {
    "id": "c187",
    "titulo": "Redes neuronales artificiales",
    "disertante": "Víctor Savone",
    "tema": "ia-tecnologia",
    "anio": 2026,
    "partes": [
      { "duracion": "58:02", "url": "https://www.youtube.com/watch?v=2yrRXvk3lYo", "vistas": 37, "titulo_original": "REDES NEURONALES ARGTIFICIALES: ING.  VICTOR SAVONE" }
    ],
    "revisar": ["fecha"]
  }
];
