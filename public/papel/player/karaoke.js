// The karaoke strip: the line being sung on a paper card, each word filling with colour as it is sung, a small gold
// star hopping from word to word, and the next line waiting under it. A song file gives its lines as
// [start, end, text] or [start, end, text, [second each word starts, ...]]; without word times a line's seconds are
// shared by its words in proportion to their length.
const COUNT_IN = 3.2;             // seconds before a line, after a pause, in which three dots count down
const PAUSE = 5;                  // a gap longer than this is an instrumental stretch
const HOP = 9;                    // how high the star hops between words (px)

const letters = (word) => Math.max(2, word.replace(/[^\p{L}]/gu, '').length);

/** One line -> { t0, t1, text, words: [{ text, t0, t1 }] }. */
function timed([t0, t1, text, starts]) {
  const parts = text.split(/\s+/).filter(Boolean), total = parts.reduce((n, w) => n + letters(w), 0);
  let at = t0;
  const words = parts.map((word, i) => {
    const from = starts ? starts[i] : at, to = starts ? (starts[i + 1] ?? t1) : at + (t1 - t0) * letters(word) / total;
    at = to;
    return { text: word, t0: from, t1: to };
  });
  return { t0, t1, text, words };
}

function wordSpans(line) {
  return line.words.map((w) => {
    const span = document.createElement('span');
    span.className = 'word'; span.textContent = w.text;
    return span;
  });
}
/** The index of the line to show at second t: the one being sung, or the next one while it is counted in. */
function lineAt(lines, t) {
  let i = lines.findIndex((line) => t < line.t1);
  if (i < 0) return -1;
  const gap = lines[i].t0 - (i ? lines[i - 1].t1 : 0);
  return t >= lines[i].t0 - (gap > PAUSE ? COUNT_IN : 1.2) ? i : -1;
}
/** How much of each word is sung at second t (0..1), and where the star stands over the row (px). */
function paint(row, line, t) {
  let x = 0, hop = 0;
  line.words.forEach((w, i) => {
    const el = row.children[i], k = Math.min(1, Math.max(0, (t - w.t0) / (w.t1 - w.t0 || 1)));
    el.style.setProperty('--fill', (k * 100).toFixed(1) + '%');
    if (t >= w.t0) { x = el.offsetLeft + el.offsetWidth * k; hop = Math.sin(Math.PI * k); }
  });
  return { x, hop, top: row.children[0]?.offsetTop || 0 };
}
/** Three dots before a line that follows a pause: they go out one by one, the last as the singing starts. */
function countIn(el, line, t) {
  const left = line.t0 - t;
  el.dataset.left = left > 0 && left <= COUNT_IN ? String(Math.ceil(left / (COUNT_IN / 3))) : '0';
}

/**
 * makeKaraoke(H, song, seconds): draws the strip from the song's clock at every step. It changes the page only when
 * the line changes; inside a line it moves the fill and the star.
 */
export function makeKaraoke(H, song, seconds) {
  const $ = (id) => document.getElementById(id), strip = $('lyrics'), now = $('line-now'), next = $('line-next'), star = $('star'), dots = $('count-in');
  const lines = song.lines.map(timed), st = { shown: -2 };
  const show = (i) => {
    st.shown = i;
    strip.classList.toggle('open', i >= 0);
    if (i < 0) return;
    now.replaceChildren(...wordSpans(lines[i]));
    next.textContent = lines[i + 1] && lines[i + 1].t0 - lines[i].t1 < PAUSE ? lines[i + 1].text : '';
  };
  H.onStep(() => {
    const t = seconds(), i = lineAt(lines, t);
    if (i !== st.shown) show(i);
    if (i < 0) return;
    const at = paint(now, lines[i], t);
    star.style.transform = `translate(${at.x.toFixed(1)}px, ${(at.top - at.hop * HOP).toFixed(1)}px)`;
    star.classList.toggle('on', t >= lines[i].t0 && t <= lines[i].t1);
    countIn(dots, lines[i], t);
  });
  H.onRestart(() => { st.shown = -2; });
}
