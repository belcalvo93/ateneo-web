#!/usr/bin/env node
'use strict';

// Temas de la videoteca desde las listas de reproducción del canal (C-04b). Uso:  npm run temas
//
//   1. Baja con yt-dlp la lista de listas del canal y los ids de video de cada una (solo datos públicos,
//      sin descargar videos) y las guarda en scripts/salida/playlists/ (fuera de git), reemplazando la foto anterior.
//   2. Regenera data/charlas.js con scripts/derivar-datos.js: el tema de cada charla sale de sus listas y
//      lo dudoso queda en scripts/salida/reporte-temas.md.
//
//   npm run temas -- --sin-bajar    usa la foto guardada (no usa internet)
//   npm run temas -- --comprobar    muestra qué cambiaría, sin escribir data/charlas.js
//
// yt-dlp es una herramienta externa de desarrollo (se invoca como `python -m yt_dlp`; ver scripts/LEEME.md).
// La salida se captura desde Node en UTF-8, así no se rompen las tildes como con la redirección de PowerShell.

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const CANAL_LISTAS = 'https://www.youtube.com/@ateneoamigosdelasciencias/playlists';
const args = process.argv.slice(2);
const salida = path.join(__dirname, 'salida');
const carpeta = path.join(salida, 'playlists');

function ytdlp(url) {
  const texto = execFileSync('python', ['-m', 'yt_dlp', '--flat-playlist', '-J', url], {
    encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'inherit']
  });
  return JSON.parse(texto);
}

function bajarListas() {
  console.log('Bajando la lista de listas del canal…');
  const canal = ytdlp(CANAL_LISTAS);
  const ids = (canal.entries || []).map((e) => e && e.id).filter((id) => typeof id === 'string' && /^[\w-]+$/.test(id));
  if (ids.length === 0) throw new Error('el canal no devolvió ninguna lista de reproducción');
  const nuevas = ids.map((id) => {
    const lista = ytdlp('https://www.youtube.com/playlist?list=' + id);
    console.log('  ' + lista.title + ': ' + (lista.entries || []).length + ' videos');
    return lista;
  });
  // Recién con todo bajado se reemplaza la foto anterior: si algo falla a mitad de camino, queda la vieja.
  fs.mkdirSync(salida, { recursive: true });
  fs.rmSync(carpeta, { recursive: true, force: true });
  fs.mkdirSync(carpeta);
  for (const l of nuevas) fs.writeFileSync(path.join(carpeta, l.id + '.json'), JSON.stringify(l));
  fs.writeFileSync(path.join(salida, 'playlists.json'), JSON.stringify(canal));
}

try {
  if (!args.includes('--sin-bajar')) bajarListas();
  else if (!fs.existsSync(carpeta)) throw new Error('no hay foto guardada en ' + carpeta + '; corré  npm run temas  sin --sin-bajar');
} catch (error) {
  console.error('No se pudieron bajar las listas: ' + error.message);
  process.exit(1);
}

// La regeneración informa sus propios errores; acá solo se devuelve su código de salida.
const extra = args.includes('--comprobar') ? ['--comprobar'] : [];
const r = require('node:child_process').spawnSync(process.execPath, [path.join(__dirname, 'derivar-datos.js'), ...extra], { stdio: 'inherit' });
process.exit(r.status === null ? 1 : r.status);
