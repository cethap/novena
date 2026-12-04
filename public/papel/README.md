# Novena de papel

Esta carpeta es la parte de cartón de la novena: el pesebre donde se cantan los villancicos y el taller donde se
«imprimen» las láminas de los personajes. Es estática: Vite la copia tal cual a `dist/papel/` y la aplicación la abre
dentro de un `iframe`.

| Carpeta o archivo | Qué es |
| --- | --- |
| `index.html`, `player.css`, `player/` | Reproductor de villancicos: recorre el pesebre al ritmo de la canción y muestra la letra como karaoke. |
| `songs/<id>.json` | Una canción: título, duración, recorrido de la cámara y cada verso con el tiempo de sus palabras. |
| `audio/<id>.mp3` | La grabación de cada canción. **No está en el repositorio** (ver «Grabaciones»). |
| `retratos.html`, `retratos/` | Taller de láminas: los muñecos de cartón de la Virgen, San José, el Niño, los ángeles y los niños. |
| `retratos/*.jpg` | Las láminas ya impresas que usa la aplicación en la edición de papel. |
| `world/` | El pesebre de papel (Belén, Nazaret, el camino, los pastores), traído del proyecto del video. |
| `player/fish.js` | Los peces de papel que nadan y saltan en el estanque del oasis («Los peces en el río»). |
| `player/transport.js` | El reloj de la canción y sus controles. Dentro de la aplicación usa el audio que esta le presta (`window.__papelAudio`, ver `src/components/villancicos/songAudio.js`), ya activado por el toque que eligió el villancico, para empezar sin un segundo toque. |
| `harness.js`, `lib/` | El kit de papercraft, sin modificar (ver `NOTICE.md`). |

## Reproductor

`/papel/index.html?v=<id>` con `<id>` igual a `nochepaz`, `tamborilero`, `nanita`, `anton`, `tutaina`, `pastores`,
`peces` o `burrito`. Si falta la grabación, la escena y la letra avanzan en silencio y el reproductor lo avisa.

Three.js se carga desde un CDN (jsDelivr), así que el reproductor necesita conexión a Internet la primera vez.

## Grabaciones

Las grabaciones de los villancicos pertenecen a sus autores y por eso no se guardan en el repositorio
(`public/papel/audio/` está en `.gitignore`). Antes de construir o desplegar el sitio hay que importarlas desde una
carpeta local:

```bash
node scripts/importar-villancicos.mjs <carpeta con las grabaciones>
```

El script reconoce cada canción por una palabra del nombre del archivo y, si `ffmpeg` está instalado, la convierte a
MP3 de 128 kbps. Publicar esas grabaciones en un sitio abierto requiere tener derecho a hacerlo.

Los tiempos de la letra de cada `songs/<id>.json` corresponden a una grabación concreta: si se cambia la grabación,
hay que volver a sincronizar la letra.

## Láminas

`/papel/retratos.html?r=<id>` muestra una lámina en vivo; `<id>` es `virgen`, `san-jose`, `nino`, `familia`,
`gozos`, `villancicos` u `oracion`. Los muñecos se describen en `retratos/scenes.js` y se arman con las piezas de
`retratos/parts.js` (cabeza, pelo, manto, túnica, brazos) y `retratos/props.js` (aureola, vara de azucenas, vela,
tambor, cuna).

Para volver a imprimir una lámina después de cambiar un muñeco, se captura la página a su tamaño (1080×1350 las
verticales, 1600×1000 o 1600×900 las horizontales) con el script de captura del kit y se guarda como JPG en
`retratos/<id>.jpg`:

```bash
python <kit>/scripts/capture.py public/papel <id>:overview --page "retratos.html?r=<id>" --out <carpeta> --size 1080x1350
```

La aplicación toma las láminas de `src/data/ediciones.js`, donde también están las imágenes de la edición de dulce.
