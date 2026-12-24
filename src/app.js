import { PATTERNS, INKS, HALF, SIDE, read, pack, unpack } from './pattern.js';
import { N, match } from './weave.js';
import { viewer } from './view.js';

const $ = (id) => document.getElementById(id), cv = $('cloth'), calm = matchMedia('(prefers-reduced-motion: reduce)'), ease = (t) => t * t * (3 - 2 * t);
let view = null, cells = read(PATTERNS.Elephants), mine = unpack(location.hash.slice(1)), drawn = !!mine, dx = 0, dy = 0, unit = 4, home = [0, 0], far = [90, -40], k = 1, anim = 0, shifts = null, pending = 0, touched = false;
const slip = () => +$('slip').value / 10, dye = () => $('dye').value;

function size() {
  const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return; k = Math.min(devicePixelRatio || 1, 2.5); cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k);
  const wide = r.width > 1100 || (r.height < 420 && r.width > r.height * 1.6), say = document.querySelector('.say').getBoundingClientRect(), edge = wide ? say.right - r.left : 0, top = wide ? 0 : say.bottom - r.top, W = r.width - edge, H = r.height - top, s = Math.min(W * (wide ? 0.76 : 0.84), H * 0.84), left = wide ? r.width - s * 1.07 - Math.min(40, r.width * 0.03) : (r.width - s) / 2;
  unit = s / N * k; const t = +$('apart').value / 100, was = far; home = [Math.round(left * k), Math.round((top + H / 2 - s / 2) * k)]; far = wide ? [-Math.max(12, Math.min(N * 0.34, (left - edge) * k / unit - 10)), N * 0.38] : [N * 0.46, N * 0.3]; if ((dx || dy) && was[0] !== far[0]) [dx, dy] = far.map((v) => v * t);
  cv.style.maskImage = wide ? `linear-gradient(to right, transparent ${edge - 24}px, #000 ${edge + 8}px)` : `linear-gradient(to bottom, transparent ${top - 14}px, #000 ${top + 4}px)`; paint(); // threads never cross the words
}
function paint() { if (!pending) pending = requestAnimationFrame(() => { pending = 0; now(); }); }
function now() { if (view) view.draw({ cells, unit, home, dx, dy, slip: slip(), dye: dye(), shifts }); if (!shifts) tell(); }
let known = '', count = null; const put = (id, name, v) => { if ($(id).getAttribute(name) !== v) $(id).setAttribute(name, v); };
function tell(loud) {
  const x = Math.round(dx), y = Math.round(dy), key = [x, y, slip(), dye(), cells].join(); if (key !== known) { known = key; count = match(cells, { dx: x, dy: y, slip: slip(), dye: dye() }); }
  const m = count, pc = Math.floor(m.share * 100), s = !m.all ? 'The two sheets do not touch.' : m.share === 1 ? 'Every crossing matches.' : dye() !== 'both' ? `One sheet is plain. Only ${pc}% match.` : !x && !y ? `${pc}% of the crossings match. The rest are slipped threads.` : `${pc}% of the crossings match.`;
  if ($('state').textContent !== s) $('state').textContent = s; put('apart', 'aria-valuetext', `${Math.round(+$('apart').value)}% apart, ${pc}% match`); put('slip', 'aria-valuetext', `up to ${slip()} threads`); if (loud) $('heard').textContent = s;
}
/** Runs f with the time spent on screen, so nothing is missed in a hidden tab. */
function play(f) { let past = 0, last = 0; const step = (t) => { past += last ? Math.min(50, t - last) : 0; last = t; anim = requestAnimationFrame(step); f(past); }; anim = requestAnimationFrame(step); }
function halt() { cancelAnimationFrame(anim); anim = 0; if (shifts) { shifts = null; $('weave').textContent = 'Weave it'; } }
function place(t) { [dx, dy] = far.map((v) => v * t); $('apart').value = t * 100; paint(); }
/** Slide the sheets together. */
function meet(ms, wait = 0) { halt(); const from = [dx, dy]; play((past) => { const f = Math.max(0, Math.min(1, (past - wait) / ms)), e = 1 - ease(f); dx = from[0] * e; dy = from[1] * e; $('apart').value = Math.hypot(dx, dy) / Math.hypot(...far) * 100; if (f === 1) { halt(); dx = dy = 0; } now(); if (f === 1) tell(true); }); }
/** Weave: one sideways thread at a time, from each side in turn, top to bottom. */
function weave() {
  if (shifts) { halt(); paint(); tell(true); return; } halt(); dx = dy = 0; $('apart').value = 0; if (calm.matches) { paint(); tell(true); return; }
  shifts = new Float32Array(N).fill(1e4); $('weave').textContent = 'Finish'; $('heard').textContent = 'Weaving.'; const each = 38, fly = 420;
  play((e) => { for (let j = 0; j < N; j++) { const f = Math.max(0, Math.min(1, (e - j * each) / fly)); shifts[j] = f ? (1 - f) ** 3 * N * 2.2 * (j % 2 ? 1 : -1) : 1e4; } const done = Math.max(0, Math.min(N, Math.floor((e - fly) / each) + 1)); if (done >= N) { halt(); now(); tell(true); return; } $('state').textContent = `${done} of ${N} threads woven.`; now(); });
}
function choose(name) { cells = name === 'Yours' ? mine : read(PATTERNS[name]); $('which').value = name; if (!drawn) { art = [...cells]; sketch(); } paint(); if (!shifts) tell(true); }

for (const p in PATTERNS) $('which').add(new Option(p)); if (mine) { $('which').add(new Option('Yours')); }
$('apart').oninput = () => { halt(); touched = true; place(+$('apart').value / 100); }; $('slip').oninput = () => paint(); $('apart').onchange = $('slip').onchange = () => tell(true);
$('dye').onchange = () => { now(); if (!shifts) tell(true); }; $('which').onchange = () => { choose($('which').value); }; $('weave').onclick = () => { touched = true; weave(); };
let grab = null, maybe = null; const take = (e, x, y) => { halt(); touched = true; maybe = null; grab = [x, y, dx, dy]; cv.setPointerCapture(e.pointerId); };
cv.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') maybe = [e.clientX, e.clientY]; else take(e, e.clientX, e.clientY); }); // a finger that only scrolls past, or taps, changes nothing
cv.addEventListener('pointermove', (e) => { if (maybe && Math.abs(e.clientX - maybe[0]) > 8) take(e, e.clientX, e.clientY); if (!grab) return; dx = grab[2] + (e.clientX - grab[0]) * k / unit; dy = grab[3] + (e.clientY - grab[1]) * k / unit; $('apart').value = Math.hypot(dx, dy) / Math.hypot(...far) * 100; paint(); });
const drop = () => { maybe = null; if (!grab) return; grab = null; if (Math.hypot(dx, dy) < 5) { dx = dy = 0; $('apart').value = 0; } else { dx = Math.round(dx); dy = Math.round(dy); } now(); tell(true); }; cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop);

// drawing
const gr = $('grid'), g = gr.getContext('2d'), Z = 20; let ink = 'y', art = [...(mine || cells)], at = [3, 3], pen = false, soft = null; const past = [];
function mark() { past.push(art.join('')); if (past.length > 60) past.shift(); drawn = true; $('undo').disabled = false; }
function sketch() { for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) { g.fillStyle = INKS[art[y * HALF + (x < HALF ? x : SIDE - 1 - x)]][1]; g.fillRect(x * Z, y * Z, Z - 1, Z - 1); } g.fillStyle = '#f2b01e'; g.fillRect(HALF * Z - 1.5, 0, 2, SIDE * Z); if (document.activeElement === gr && gr.matches(':focus-visible')) { g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(at[0] * Z + 1, at[1] * Z + 1, Z - 3, Z - 3); } }
function dab(x, y) { if (x < 0 || y < 0 || x >= SIDE || y >= SIDE) return; art[y * HALF + (x < HALF ? x : SIDE - 1 - x)] = ink; keep(); sketch(); }
function keep() { mine = art.join(''); if (![...$('which').options].some((o) => o.value === 'Yours')) $('which').add(new Option('Yours')); if ($('which').value === 'Yours') { cells = mine; paint(); } }
const cell = (e) => { const r = gr.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * SIDE), Math.floor((e.clientY - r.top) / r.height * SIDE)]; };
const line = (e) => { const [x, y] = cell(e), n = Math.max(Math.abs(x - at[0]), Math.abs(y - at[1])); for (let i = 1; i <= n; i++) dab(Math.round(at[0] + (x - at[0]) * i / n), Math.round(at[1] + (y - at[1]) * i / n)); at = [x, y]; };
const start = (e, c) => { soft = null; pen = true; gr.setPointerCapture(e.pointerId); mark(); at = c; dab(...at); };
gr.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') soft = [e.clientX, cell(e)]; else start(e, cell(e)); }); // a finger paints on a tap, or once it moves sideways; up and down still scrolls
gr.addEventListener('pointermove', (e) => { if (soft && Math.abs(e.clientX - soft[0]) > 6) start(e, soft[1]); if (pen) line(e); });
gr.addEventListener('pointerup', (e) => { if (soft) start(e, soft[1]); }); for (const t of ['pointerup', 'pointercancel']) gr.addEventListener(t, () => { pen = false; soft = null; });
gr.addEventListener('keydown', (e) => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { at = at.map((v, i) => Math.max(0, Math.min(SIDE - 1, v + m[i]))); $('note').textContent = `Column ${at[0] + 1}, row ${at[1] + 1}, ${INKS[art[at[1] * HALF + (at[0] < HALF ? at[0] : SIDE - 1 - at[0])]][0].toLowerCase()}.`; } else if (e.key === ' ' || e.key === 'Enter') { mark(); dab(...at); $('note').textContent = `Painted ${INKS[ink][0].toLowerCase()}.`; } else return; e.preventDefault(); sketch(); }); gr.addEventListener('focus', sketch); gr.addEventListener('blur', sketch);
function inks() { $('inks').replaceChildren(...Object.entries(INKS).map(([c, [name, hex]]) => { const b = document.createElement('button'), i = document.createElement('i'); i.style.background = hex; b.append(i, name); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', c === ink); b.tabIndex = c === ink ? 0 : -1; b.onclick = () => { ink = c; inks(); $('inks').querySelector('[aria-checked=true]').focus(); }; return b; })); }
$('inks').addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const c = Object.keys(INKS); ink = c[(c.indexOf(ink) + d + c.length) % c.length]; inks(); $('inks').querySelector('[aria-checked=true]').focus(); });
$('undo').onclick = () => { if (!past.length) return; art = [...past.pop()]; $('undo').disabled = !past.length; keep(); sketch(); };
$('blank').onclick = () => { mark(); art.fill('r'); keep(); sketch(); };
$('mine').onclick = () => { drawn = true; keep(); choose('Yours'); touched = true; halt(); const io = new IntersectionObserver((e) => { if (e[0].intersectionRatio > 0.75) { io.disconnect(); if (!shifts) weave(); } }, { threshold: [0.76, 0.9] }); io.observe($('view')); $('stage').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); };
const lost = () => { if (location.hash.length > 1 && !unpack(location.hash.slice(1))) $('lead').textContent = 'I could not read the pattern in that link, so here is one of mine. Drag one sheet across the other.'; };
addEventListener('hashchange', () => { const m = unpack(location.hash.slice(1)); if (!m) return lost(); drawn = true; art = [...m]; keep(); sketch(); choose('Yours'); }); lost();
$('link').onclick = async () => { keep(); history.replaceState(null, '', `#${pack(mine)}`); try { await navigator.clipboard.writeText(location.href); $('note').textContent = 'Link copied. It holds your pattern.'; } catch { $('note').textContent = 'I could not copy it. Your pattern is in the address bar.'; } };

inks(); sketch(); if (mine) cells = mine; $('which').value = mine ? 'Yours' : 'Elephants';
try { view = viewer(cv); view.back = paint; } catch (e) { console.error(e); $('lead').textContent = 'This needs WebGL 2, which this browser does not have. The picture shows what you would see.'; const im = new Image(); im.src = 'media/still.png'; im.alt = 'Black elephants on red cloth, in solid colour.'; im.className = 'still'; cv.replaceWith(im); document.querySelector('.desk').hidden = $('mine').hidden = true; }
if (view) { size(); if (calm.matches) place(0); else { place(1); size(); meet(4200, 1100); } new ResizeObserver(size).observe(cv); } document.fonts.ready.then(() => { if (view) size(); });
