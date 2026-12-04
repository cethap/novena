#!/usr/bin/env node
// Copies the villancico recordings into public/papel/audio/<id>.mp3, where the paper player looks for them.
// The recordings belong to their authors and are not part of this repository (public/papel/audio is git-ignored):
// run this once on the machine that builds the site, before `npm run build`.
//
//   node scripts/importar-villancicos.mjs <folder with the recordings>
//
// Each song is found by a word of its file name (accents and case ignored). With ffmpeg installed the audio is
// re-encoded to a small mono-compatible MP3; without it, an .mp3 file is copied as it is.
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SONGS = [
  { id: 'nochepaz', match: 'noche de paz' },
  { id: 'tamborilero', match: 'tamborilero' },
  { id: 'nanita', match: 'nanita' },
  { id: 'anton', match: 'anton' },
  { id: 'tutaina', match: 'tutaina' },
  { id: 'pastores', match: 'pastores' },
  { id: 'peces', match: 'peces' },
  { id: 'burrito', match: 'burrito' },
];
const AUDIO = ['.mp3', '.m4a', '.wav', '.ogg', '.flac'];
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'papel', 'audio');

const plain = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const hasFfmpeg = () => spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).status === 0;

/** Write one recording as public/papel/audio/<id>.mp3; returns how it was done, or null when it could not be. */
function importSong(source, target, ffmpeg) {
  if (ffmpeg) {
    const run = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', source, '-vn', '-map_metadata', '-1', '-codec:a', 'libmp3lame', '-b:a', '128k', target], { stdio: 'inherit' });
    return run.status === 0 ? 'ffmpeg' : null;
  }
  if (extname(source).toLowerCase() !== '.mp3') return null;
  copyFileSync(source, target);
  return 'copy';
}

function main() {
  const folder = process.argv[2] && resolve(process.argv[2]);
  if (!folder || !existsSync(folder)) {
    console.error('Usage: node scripts/importar-villancicos.mjs <folder with the recordings>');
    process.exit(2);
  }
  const files = readdirSync(folder).filter((name) => AUDIO.includes(extname(name).toLowerCase()));
  const ffmpeg = hasFfmpeg();
  mkdirSync(OUT, { recursive: true });

  let missing = 0;
  for (const song of SONGS) {
    const file = files.find((name) => plain(name).includes(song.match));
    const how = file ? importSong(join(folder, file), join(OUT, `${song.id}.mp3`), ffmpeg) : null;
    if (!how) missing += 1;
    console.log(`${how ? 'ok     ' : 'MISSING'} ${song.id.padEnd(12)} ${file || `(no file with "${song.match}" in its name)`}`);
  }
  if (missing) {
    console.error(`\n${missing} of ${SONGS.length} recordings were not imported: those villancicos will play without sound.`);
    process.exit(1);
  }
}

main();
