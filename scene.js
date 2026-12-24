// Pixel-art bar. Everything is drawn on one low-resolution canvas that CSS scales up with hard edges.
// Scene.set(points, max, animate) slides the drink; one point is one foot, and one foot is 6 counter pixels.
const Scene = (() => {
const cv = document.getElementById('cv'), X = cv.getContext('2d');
const RW = 350, RH = 170, FT = 6;               // room width and height, pixels per foot
const INK = '#17102b';
let W = 0, H = 0, S = 3, C = 0;                 // canvas size, scale, counter line
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };
const rnd = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
const pick = (r, a) => a[Math.floor(r() * a.length)];
const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h) };
const box = (g, x, y, w, h, c, o = INK) => { R(g, x, y, w, h, o); R(g, x + 1, y + 1, w - 2, h - 2, c) };
const disc = (g, cx, cy, r, c) => { for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y + r * .8)); R(g, cx - w, cy + y, w * 2 + 1, 1, c) } };
const dots = (g, x, y, w, h, c, step = 2) => { g.fillStyle = c; for (let j = 0; j < h; j++) for (let i = (j % 2) * (step >> 1); i < w; i += step) g.fillRect(x + i, y + j, 1, 1) };

/* 3x5 lettering for signs in the scene */
const F = { 0:'757557',1:'262227',2:'71747',3:'71317',4:'55711',5:'74717',6:'74757',7:'71122',8:'75757',9:'75717',A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',I:'72227',K:'55655',L:'44447',G:'34553',N:'65555',O:'75557',P:'75744',R:'65655',S:'34216',T:'72222',Y:'55222',' ':'00000' };
F[0] = '75557'; F[1] = '26227';
const word = (g, s, x, y, c, k = 1) => { for (const ch of String(s)) { [...(F[ch] || F[' '])].forEach((d, j) => { for (let b = 0; b < 3; b++) if (d >> (2 - b) & 1) R(g, x + b * k, y + j * k, k, k, c) }); x += 4 * k } };

/* ---- drinks you can pick ---- */
const PAL = { o: INK, g: '#cfe6f2', w: '#ffffff', E: INK, f: '#fff3d6', G: '#8fb83a', k: '#d9ef9a', r: '#e2304a', d: '#e8b070', i: '#e9f6fb', p: '#ff6f91', y: '#ffd166', t: '#b5703c', T: '#7a4424' };
const DRINKS = {
 martini: { name: 'Martini', L: '#bfe6dc', l: '#8fc9c0', m: ['...............r.','..............d..','ooooooooooooodooo','oggwgggggggGdGggo','oLLLLLLLGGrGGLLLo','.oLLLLLLGGGGGLLo.','..oLLLELLLELLLo..','...oLLELLLELLo...','....oLLEEELLo....','.....olllllo.....','......olllo......','.......olo.......','........g........','........g........','........g........','....ooogggooo....','...ooooooooooo...'] },
 pint: { name: 'Pint', L: '#f2a93b', l: '#d07f1f', m: ['..fffffffff..','.fffffffffff.','offfffffffffo','ofLLfLLLLfLLo','oLwLLLLLLLLLo','oLwLLLLLLLLLo','oLwLELLLELLLo','oLwLELLLELLLo','oLLLLLLLLLLLo','oLLLLEEELLLLo','oLLLLLLLLLLLo','oLLLLLLLLLLLo','.oLLLLLLLLLo.','.olllllllllo.','.olllllllllo.','.ooooooooooo.'] },
 marg: { name: 'Margarita', L: '#c9e265', l: '#9dbf3c', m: ['.............GG..','............GkkG.','.wwwwwwwwwwwwkkG.','oLLLLLLLLLLLLGGo.','oLLLLLLLLLLLLLLo.','oLLLLELLLELLLLLo.','oLLLLELLLELLLLLo.','.oLLLLEEELLLLLo..','...ollllllllo....','....ollllllo.....','.....ollllo......','......ollo.......','.......gg........','.......gg........','.......gg........','....oooggooo.....','...oooooooooo....'] },
 fashioned: { name: 'Old Fashioned', L: '#d9762b', l: '#a94f1a', m: ['...........rr..','...........rr..','o..iiiii..d...o','o..iwiii.dd...o','oLLiwiiiLddLLLo','oLLiiiiiLLLLLLo','oLLLELLLLELLLLo','oLLLELLLLELLLLo','oLLLLEEEELLLLLo','oLLLLLLLLLLLLLo','olllllllllllllo','ogggggggggggggo','ooooooooooooooo'] },
 tiki: { name: 'Mai Tai', L: '#ff9d5c', l: '#e2304a', m: ['.......pp....','.....pppppp..','....yyppyypp.','.......d.....','..G....d..GG.','.GGGG..d.GG..','oLLLLLLLLLLLo','ottttttttttto','otTTTtttTTTto','otEEEtttEEEto','otwEwtttwEwto','ottttTTTtttto','otoooooooooto','otowowowowoto','otoooooooooto','ottttttttttto','.ottttttttto.','.ooooooooooo.'] }
};
const spriteOf = id => { const d = DRINKS[id], c = mk(d.m[0].length, d.m.length), g = c.getContext('2d'); d.m.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') R(g, x, y, 1, 1, ch === 'L' ? d.L : ch === 'l' ? d.l : PAL[ch]) })); return c };
const sprites = Object.fromEntries(Object.keys(DRINKS).map(k => [k, spriteOf(k)]));
let drink = 'martini';

/* ---- furniture ---- */
const GLASS = ['#3f8f5a','#2f6d8f','#a8432f','#d9a441','#7c3f86','#dfe9ee','#4f3324','#c2557a','#6fae9b'];
function bottle(g, x, y, r) { const c = pick(r, GLASS), h = 9 + Math.floor(r() * 5), w = 5 + Math.floor(r() * 2), n = 4 + Math.floor(r() * 3);
  R(g, x, y - h, w, h, c); R(g, x + 1, y - h - 1, w - 2, 1, c); R(g, x + (w >> 1) - 1, y - h - n, 2, n, c); R(g, x + (w >> 1) - 1, y - h - n - 1, 2, 2, pick(r, ['#f3d68a','#e2304a','#f4f0e6','#222'])); R(g, x + 1, y - h + 3, w - 2, 4, pick(r, ['#f7eed6','#f3d68a','#fff'])); R(g, x, y - h, 1, h, '#ffffff55'); return w }
function shelf(g, x, y, w, r, wood = '#8a5230') { for (let i = x + 3; i < x + w - 8;) i += bottle(g, i, y, r) + 2 + Math.floor(r() * 2); R(g, x, y, w, 3, wood); R(g, x, y, w, 1, '#ffffff40'); R(g, x, y + 3, w, 1, INK) }
function backbar(g, x, r, wood, back) { box(g, x, 72, 124, 98, wood); R(g, x + 5, 78, 114, 92, back); dots(g, x + 5, 78, 114, 30, '#ffffff14'); shelf(g, x + 5, 101, 114, r, wood); shelf(g, x + 5, 126, 114, r, wood); shelf(g, x + 5, 151, 114, r, wood); R(g, x - 3, 69, 130, 5, wood); R(g, x - 3, 69, 130, 1, '#ffffff50') }
function frame(g, x, y, w, h, c, a) { box(g, x, y, w, h, '#c99a45'); box(g, x + 2, y + 2, w - 4, h - 4, c); a && a(x + 3, y + 3) }
function barrel(g, x, y) { const cx = x + 16, cy = y + 13; disc(g, cx, cy, 15, INK); disc(g, cx, cy, 14, '#5d6270'); disc(g, cx, cy, 12, '#a5652f'); for (let k = -8; k <= 8; k += 4) { const h = Math.floor(Math.sqrt(144 - k * k)); R(g, cx + k, cy - h, 1, h * 2, '#6d3a19') } R(g, cx - 9, cy - 1, 19, 3, '#c98545'); disc(g, cx, cy + 7, 2, '#e2b15c') }
function post(g, c, hi) { R(g, 0, 0, 7, RH, c); R(g, 1, 0, 1, RH, hi); R(g, 7, 0, 1, RH, INK); R(g, RW - 1, 0, 1, RH, INK) }

/* ---- the seven rooms ---- */
const ROOMS = [
 ['Dive bar', (g, r) => { R(g, 0, 0, RW, RH, '#6b3036'); for (let y = 0; y < RH; y += 6) { R(g, 0, y, RW, 1, '#4b2029'); for (let x = (y / 6 % 2) * 6; x < RW; x += 12) { R(g, x, y, 1, 6, '#4b2029'); if (r() < .22) R(g, x + 1, y + 1, 11, 5, pick(r, ['#7d3b3d','#5c2830','#8a4540'])) } }
   backbar(g, 113, r, '#5a3420', '#2a1723');
   box(g, 38, 78, 46, 34, '#241433'); R(g, 47, 86, 16, 20, '#ffc14d'); R(g, 45, 84, 20, 5, '#fff3d6'); R(g, 63, 90, 5, 2, '#ffc14d'); R(g, 66, 90, 2, 10, '#ffc14d'); R(g, 63, 98, 5, 2, '#ffc14d'); word(g, 'BEER', 52, 113, '#ff6f91', 1);
   disc(g, 285, 90, 15, INK); disc(g, 285, 90, 13, '#e9d7ae'); disc(g, 285, 90, 10, '#2f7a4f'); disc(g, 285, 90, 8, '#e9d7ae'); disc(g, 285, 90, 3, '#d3203c'); R(g, 288, 85, 9, 1, '#fff');
   box(g, 262, 116, 44, 54, '#a8432f'); box(g, 267, 121, 34, 16, '#ffd166'); R(g, 270, 124, 28, 3, '#ff6f91'); R(g, 270, 130, 28, 3, '#54c6c2'); for (let i = 0; i < 5; i++) R(g, 269 + i * 7, 141, 4, 29, i % 2 ? '#ffd166' : '#54c6c2'); post(g, '#4a2a1d', '#7a4a30') }],
 ['Corner pub', (g, r) => { R(g, 0, 0, RW, RH, '#24564a'); for (let x = 0; x < RW; x += 10) { R(g, x, 0, 4, RH, '#2b6555'); R(g, x + 6, 0, 1, RH, '#1d483e') } R(g, 0, 122, RW, 48, '#6b3d22'); R(g, 0, 120, RW, 3, '#96603a'); for (let x = 4; x < RW; x += 26) { box(g, x, 128, 20, 40, '#7a4829', '#4a2816') }
   backbar(g, 113, r, '#7a4326', '#2c1b16');
   box(g, 28, 74, 60, 44, '#e2c38a'); R(g, 31, 77, 54, 38, '#1d2c4f'); for (let i = 0; i < 26; i++) R(g, 31 + r() * 53, 77 + r() * 34, 1, 3, '#7d9cc9'); R(g, 57, 77, 2, 38, '#e2c38a'); R(g, 31, 95, 54, 2, '#e2c38a'); disc(g, 74, 85, 4, '#ffe9b0');
   frame(g, 258, 74, 34, 28, '#c8dcc0', (x, y) => { R(g, x, y + 13, 28, 9, '#5f9150'); R(g, x + 6, y + 8, 12, 6, '#fff'); R(g, x + 16, y + 6, 5, 5, INK); R(g, x + 8, y + 14, 2, 4, INK); R(g, x + 15, y + 14, 2, 4, INK) });
   frame(g, 302, 80, 22, 26, '#93445a', (x, y) => { R(g, x + 5, y + 4, 6, 7, '#f0c9a0'); R(g, x + 3, y + 11, 10, 9, INK); R(g, x + 4, y + 2, 8, 3, INK) });
   box(g, 262, 130, 60, 40, '#8d8f98'); box(g, 270, 138, 44, 32, '#20131b'); R(g, 278, 158, 28, 4, '#6d3a19'); [[280,148,10],[287,142,16],[295,147,11]].forEach(([x, y, h]) => { R(g, x, y, 6, h, '#ff8a3c'); R(g, x + 2, y + 5, 2, h - 5, '#ffe17a') }); post(g, '#4e2c1a', '#8a5636') }],
 ['Tiki hut', (g, r) => { for (let x = 0; x < RW; x += 7) { R(g, x, 0, 7, RH, '#c8954a'); R(g, x + 1, 0, 2, RH, '#e2b768'); R(g, x + 6, 0, 1, RH, '#7f5524'); for (let y = (x * 5) % 31; y < RH; y += 31) R(g, x, y, 7, 2, '#8f632c') }
   backbar(g, 113, r, '#8a5a2a', '#1f5a55'); for (let x = 106; x < 244; x += 3) R(g, x, 60 + r() * 5, 3, 13 + r() * 7, pick(r, ['#d9b25f','#b98c3e','#e8c97c']));
   for (const [x, c] of [[34, '#7a3b20'], [292, '#4a2c4d']]) { box(g, x, 76, 28, 48, c); R(g, x + 4, 84, 20, 3, '#ffd166'); box(g, x + 4, 89, 8, 8, '#fff'); box(g, x + 16, 89, 8, 8, '#fff'); R(g, x + 7, 92, 2, 3, INK); R(g, x + 19, 92, 2, 3, INK); R(g, x + 12, 93, 4, 12, '#ff8a3c'); box(g, x + 4, 108, 20, 9, '#e2304a'); for (let i = 0; i < 4; i++) R(g, x + 6 + i * 5, 109, 2, 3, '#fff'); R(g, x + 6, 71, 16, 6, '#54a857') }
   for (const [x, d] of [[72, 1], [280, -1]]) for (let i = 0; i < 5; i++) for (let j = 0; j < 26; j++) R(g, x + d * j, 70 + i * 6 + Math.abs(j - 10) * (i - 1) * .4, 2, 3, i % 2 ? '#2f8a4c' : '#46a85d');
   R(g, 262, 118, 3, 52, '#6d3a19'); R(g, 259, 110, 9, 9, '#8f632c'); R(g, 260, 102, 7, 8, '#ff8a3c'); R(g, 262, 99, 3, 9, '#ffe17a'); post(g, '#6d4520', '#b98c3e') }],
 ['Wine cellar', (g, r) => { R(g, 0, 0, RW, RH, '#4a4a5e'); for (let y = 0; y < RH; y += 10) for (let x = (y / 10 % 2) * -9; x < RW; x += 18) { R(g, x, y, 17, 9, pick(r, ['#5b5b71','#54546a','#636379','#4f4f64'])); R(g, x, y, 17, 1, '#7b7b92') }
   for (const x of [22, 254]) { disc(g, x + 38, 104, 38, '#7f7f96'); disc(g, x + 38, 104, 33, '#1d1a2c'); R(g, x, 104, 77, 66, '#7f7f96'); R(g, x + 5, 104, 67, 66, '#1d1a2c'); barrel(g, x + 5, 140); barrel(g, x + 39, 140); barrel(g, x + 22, 112) }
   box(g, 113, 70, 124, 100, '#5e3820'); for (let y = 0; y < 6; y++) for (let x = 0; x < 9; x++) { box(g, 117 + x * 13, 74 + y * 15, 12, 13, '#24151a', '#3d2314'); if (r() < .82) { disc(g, 123 + x * 13, 81 + y * 15, 4, pick(r, ['#2f5d3f','#3c2a55','#6b2036'])); R(g, 122 + x * 13, 80 + y * 15, 3, 3, pick(r, ['#d3203c','#e2b15c','#b9c3cf'])) } } post(g, '#3a3a4c', '#6e6e86') }],
 ['Speakeasy', (g, r) => { R(g, 0, 0, RW, RH, '#143d4d'); for (let y = 8; y < RH; y += 20) for (let x = (y / 20 | 0) % 2 * 14; x < RW + 14; x += 28) for (let k = 0; k < 3; k++) for (let a = 0; a <= 14; a++) { const t = Math.PI * a / 14, q = 12 - k * 4; R(g, x + Math.cos(t) * q, y + 12 - Math.sin(t) * q, 1, 1, k ? '#2c6b78' : '#c99a45') }
   backbar(g, 113, r, '#2b1a24', '#6f7f86'); R(g, 113, 72, 124, 2, '#e2b15c'); for (const x of [113, 235]) R(g, x, 72, 2, 98, '#e2b15c');
   box(g, 22, 70, 72, 100, '#4b2a1c'); for (let s = 0; s < 4; s++) { R(g, 26, 74 + s * 25, 64, 21, '#23131a'); for (let x = 27; x < 86;) { const w = 3 + Math.floor(r() * 3), h = 13 + Math.floor(r() * 7); R(g, x, 95 + s * 25 - h, w, h, pick(r, ['#a8432f','#2f6d8f','#d9a441','#3f8f5a','#7c3f86','#e9d7ae'])); R(g, x, 98 + s * 25 - h, w, 1, '#ffffff66'); x += w } } 
   box(g, 268, 72, 44, 98, '#5a1f33'); box(g, 280, 84, 20, 9, '#120c1c'); R(g, 284, 87, 3, 3, '#fff'); R(g, 293, 87, 3, 3, '#fff'); R(g, 272, 100, 36, 1, '#e2b15c'); R(g, 272, 160, 36, 1, '#e2b15c'); disc(g, 303, 128, 2, '#e2b15c'); post(g, '#0e2a36', '#e2b15c') }],
 ['Karaoke lounge', (g, r) => { R(g, 0, 0, RW, RH, '#46206b'); dots(g, 0, 0, RW, 90, '#5c2d86', 3); for (let y = 118; y < RH; y += 13) for (let x = 8; x < RW; x += 13) box(g, x, y, 12, 12, pick(r, ['#e8435a','#54c6c2','#ffd166','#8f4bd0','#ff8a3c','#5a2d86']), '#2b1244');
   for (const [a, c] of [[-46, '#ff6f9133'], [-14, '#54c6c233'], [20, '#ffd16633'], [48, '#ff6f9133']]) for (let j = 0; j < 90; j++) R(g, 62 + a * j / 60, 80 + j, 4 + j / 4, 1, c);
   R(g, 61, 0, 1, 66, '#cfd6e6'); disc(g, 61, 79, 13, '#8d97b5'); for (let y = -11; y < 12; y += 4) for (let x = -11; x < 12; x += 4) if (x * x + y * y < 140) R(g, 60 + x, 78 + y, 3, 3, pick(r, ['#fff','#cfe6f2','#ff9db4','#aab4d4','#ffe9b0']));
   backbar(g, 113, r, '#7a2a72', '#261040'); 
   for (const x of [252, 312]) { box(g, x, 116, 28, 54, '#1d1430'); disc(g, x + 14, 127, 8, '#3a2f55'); disc(g, x + 14, 127, 3, '#8d97b5'); disc(g, x + 14, 147, 10, '#3a2f55'); disc(g, x + 14, 147, 4, '#8d97b5') }
   box(g, 262, 82, 68, 32, '#0f2036'); word(g, 'SING IT', 268, 87, '#54c6c2', 2); R(g, 268, 102, 38, 3, '#ff6f91'); R(g, 268, 108, 26, 2, '#fff'); post(g, '#2b1244', '#b15ad9') }],
 ['Rooftop', (g, r) => { ['#1b1746','#2a1f5c','#43276e','#6b3079','#9c3f78','#cf5a6c','#f08a5d'].forEach((c, i) => { R(g, 0, i * 24, RW, 26, c); if (i) dots(g, 0, i * 24 - 4, RW, 4, c) }); for (let i = 0; i < 50; i++) R(g, r() * RW, r() * 80, 1, 1, '#ffe9b0'); disc(g, 70, 82, 13, '#ffe9b0'); disc(g, 65, 79, 3, '#e8c98a'); disc(g, 75, 87, 2, '#e8c98a');
   for (const [c, w, b, n] of [['#4a2a66', 22, 60, '#7d4a7e'], ['#2a1a47', 30, 38, '#ffd166']]) for (let x = 0; x < RW;) { const ww = w + Math.floor(r() * 12), h = b + Math.floor(r() * 26); R(g, x, RH - h, ww, h, c); if (r() < .4) R(g, x + ww / 2, RH - h - 8, 1, 8, c); for (let y = RH - h + 3; y < RH; y += 5) for (let k = x + 3; k < x + ww - 3; k += 5) if (r() < .45) R(g, k, y, 2, 2, n); x += ww + 1 }
   R(g, 120, 88, 110, 38, INK); R(g, 122, 90, 106, 34, '#2a1230'); word(g, 'LAST', 129, 92, '#ff6f91', 3); word(g, 'CALL', 175, 106, '#ffd166', 3); R(g, 132, 126, 3, 44, INK); R(g, 215, 126, 3, 44, INK);
   for (let x = 0; x < RW; x++) { const y = 62 + Math.abs(Math.sin(x / 40)) * -7 + 6; R(g, x, y, 1, 1, INK); if (x % 13 === 6) { R(g, x - 1, y + 1, 3, 4, pick(r, ['#ffe17a','#ff9d5c','#ff6f91','#54c6c2'])) } } }]
];
const rooms = ROOMS.map(([, f], i) => { const c = mk(RW, RH), g = c.getContext('2d'); f(g, rnd(77 + i)); if (i < 6 && i !== 5) for (const x of [100, 244]) { R(g, x, 0, 1, 58, INK); R(g, x - 3, 56, 7, 3, '#e2b15c'); R(g, x - 6, 59, 13, 4, '#d9793a'); R(g, x - 4, 63, 9, 2, '#fff3b8'); for (let j = 0; j < 44; j++) dots(g, x - 5 - (j >> 1), 65 + j, 11 + (j >> 1) * 2, 1, j < 18 ? '#ffe9a04d' : '#ffe9a02b') } return c });

/* ---- regulars across the bar ---- */
const SKIN = [['#f3c9a0','#d99f73'],['#c98a5a','#a56a3d'],['#8a5535','#6a3d24'],['#e6b080','#c48755'],['#5f3a26','#472a1b']], HAIR = ['#2a1a1a','#6b3a1f','#d9a441','#a8432f','#b9bccb','#3b2a5c','#e86a9a'], SHIRT = ['#e8435a','#2f8a8f','#ffd166','#5a4bb0','#f4f0e6','#ff8a3c','#3f8f5a'];
const folk = {};
function person(i) { if (folk[i]) return folk[i]; const r = rnd(500 + i * 13), p = { s: pick(r, SKIN), h: pick(r, HAIR), c: pick(r, SHIRT), t: Math.floor(r() * 5), a: r() < .3, b: r() < .3, d: pick(r, ['#f2a93b','#e2304a','#c9e265','#54c6c2']), o: Math.floor(r() * 26), q: r() * 9 }; return folk[i] = p }
function drawPerson(i, x, y, look, t, hop) { const p = person(i), bob = Math.sin(t * 1.6 + p.q) > .5 ? 1 : 0; y += bob - (hop ? Math.abs(Math.sin(t * 9 + p.q)) * 6 | 0 : 0);
  R(X, x - 13, y - 15, 26, 16, INK); R(X, x - 12, y - 14, 24, 15, p.c); R(X, x - 12, y - 14, 3, 15, '#00000030'); R(X, x - 3, y - 17, 6, 5, p.s[1]);
  if (p.a) { R(X, x - 2, y - 13, 4, 13, '#ffffff70') } else R(X, x - 1, y - 12, 2, 12, '#00000026');
  R(X, x - 8, y - 33, 16, 18, INK); R(X, x - 7, y - 32, 14, 16, p.s[0]); R(X, x - 7, y - 19, 14, 3, p.s[1]);
  if (p.t === 0) { R(X, x - 8, y - 34, 16, 6, p.h) } else if (p.t === 1) { R(X, x - 9, y - 35, 18, 7, p.h); R(X, x - 10, y - 32, 4, 18, p.h); R(X, x + 6, y - 32, 4, 18, p.h) } else if (p.t === 2) { R(X, x - 10, y - 38, 20, 10, p.h); R(X, x - 11, y - 34, 4, 9, p.h); R(X, x + 7, y - 34, 4, 9, p.h) } else if (p.t === 3) { R(X, x - 8, y - 36, 16, 7, p.c === '#f4f0e6' ? '#a8432f' : '#f4f0e6'); R(X, x - 11, y - 30, 22, 2, INK) } else { R(X, x - 8, y - 34, 16, 5, p.h); R(X, x - 3, y - 39, 7, 6, p.h) }
  const e = look < -14 ? -1 : look > 14 ? 1 : 0, blink = (t * .7 + p.q) % 3 < .1;
  for (const k of [-4, 2]) { R(X, x + k - 1, y - 27, 4, blink ? 1 : 4, '#fff'); if (!blink) R(X, x + k + (e > 0 ? 1 : e < 0 ? -1 : 0), y - 26, 2, 3, INK) }
  if (p.b && p.t !== 1) { R(X, x - 7, y - 21, 14, 5, p.h); R(X, x - 2, y - 20, 4, 1, INK) } else R(X, x - 2, y - 20, hop ? 5 : 4, hop ? 3 : 1, hop ? '#8f1f36' : '#7a3340');
  R(X, x + 11, y - 12, 8, 13, INK); R(X, x + 12, y - 11, 6, 11, '#d9ecf3'); R(X, x + 12, y - 7, 6, 7, p.d); R(X, x + 9, y - 6, 5, 4, p.s[0]) }

/* ---- things on the counter ---- */
function clutter(i, x, y) { const r = rnd(900 + i * 7); switch (Math.floor(r() * 6)) {
  case 0: box(X, x, y - 5, 16, 6, '#54869c'); for (let k = 0; k < 6; k++) R(X, x + 2 + k * 2, y - 7 + k % 2, 2, 2, '#d9a35c'); break;
  case 1: box(X, x, y - 9, 9, 10, '#cfd6e6'); R(X, x + 2, y - 12, 5, 4, '#fff'); break;
  case 2: box(X, x, y - 7, 8, 8, '#ffb347'); R(X, x + 3, y - 10, 2, 3, '#fff3b8'); break;
  case 3: for (const [k, c] of [[0, '#e2304a'], [8, '#2f8a4c'], [16, '#e2b15c']]) { box(X, x + k, y - 20, 6, 10, c); R(X, x + k + 2, y - 10, 2, 6, '#cfd6e6') } R(X, x - 2, y - 5, 26, 6, INK); R(X, x - 1, y - 4, 24, 4, '#aab4c8'); break;
  case 4: R(X, x, y - 1, 12, 2, '#e9d7ae'); break;
  default: bottle(X, x, y, r) } }

/* ---- state and drawing ---- */
let at = 0, from = 0, to = 0, max = 700, t0 = 0, dur = 0, cheer = 0, bits = [], hold = 0;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
function size() { S = Math.max(2, Math.floor(innerHeight * .44 / 95)); W = Math.ceil(innerWidth / S); H = Math.ceil(innerHeight / S); cv.width = W; cv.height = H; cv.style.width = W * S + 'px'; cv.style.height = H * S + 'px'; C = Math.round(H * .44); draw(performance.now()) }
function draw(now) {
  const t = calm.matches ? 0 : now / 1000, mid = W >> 1; let v = 0;
  if (dur) { const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3; const n = from + (to - from) * e; v = n - at; at = n; if (k >= 1) { at = to; dur = 0 } }
  const px = at * FT, hop = now < cheer;
  // wall, at half speed
  const wx = px / 2 + RW / 2 - mid; R(X, 0, 0, W, H, INK);
  for (let k = Math.floor(wx / RW); k * RW < wx + W; k++) { const x = Math.round(k * RW - wx), im = rooms[((k % 7) + 7) % 7]; if (C - 8 > RH) X.drawImage(im, 0, 0, RW, 1, x, 0, RW, C - 8 - RH + 1); X.drawImage(im, x, C - 8 - RH) }
  // regulars, at four-fifths speed
  const fx = px * .8 - mid; for (let i = Math.floor((fx - 40) / 88); i * 88 < fx + W + 60; i++) { const x = Math.round(i * 88 + 44 + person(i).o - fx); drawPerson(i, x, C - 2, mid - x, t, hop) }
  // counter
  R(X, 0, C - 2, W, 1, INK); R(X, 0, C - 1, W, 17, '#b5652f'); R(X, 0, C - 1, W, 2, '#e39a55'); const cx = px - mid;
  for (let i = Math.floor(cx / 46); i * 46 < cx + W; i++) { const r = rnd(i * 31), x = i * 46 - cx; R(X, x + r() * 20, C + 3 + r() * 4, 12 + r() * 18, 1, '#cf8143'); R(X, x + r() * 30, C + 9 + r() * 5, 10 + r() * 16, 1, '#96501f') }
  for (let i = Math.floor((cx - 40) / 74); i * 74 < cx + W; i++) if (i) clutter(i, Math.round(i * 74 + 20 - cx), C + 4);
  R(X, 0, C + 16, W, 4, '#f0b36a'); R(X, 0, C + 19, W, 2, '#7a3c18'); R(X, 0, C + 21, W, 1, INK);
  // front of the bar: panels, plaques, foot rail, stools, floor
  R(X, 0, C + 22, W, H, '#4a2433'); for (let i = Math.floor(cx / 60); i * 60 < cx + W; i++) { const x = Math.round(i * 60 - cx); box(X, x + 4, C + 27, 52, 54, '#5e2f3d', '#34182a'); R(X, x + 6, C + 29, 48, 1, '#7d4452') }
  for (let f = Math.max(0, Math.floor(cx / FT / 25) * 25); f * FT < cx + W + 30 && f <= max; f += 25) { const x = Math.round(f * FT - cx), s = f + ' FT', w = s.length * 4 + 5; box(X, x - (w >> 1), C + 23, w, 11, '#e2b15c'); word(X, s, x - (w >> 1) + 3, C + 26, INK) }
  R(X, 0, C + 88, W, 3, '#e2b15c'); R(X, 0, C + 91, W, 1, INK); R(X, 0, C + 100, W, H, '#241433'); for (let y = 0, row = 0; C + 100 + y < H; y += 8 + row, row++) for (let i = Math.floor(cx * 1.1 / 24); i * 24 < cx * 1.1 + W; i++) if ((i + row) & 1) R(X, i * 24 - cx * 1.1, C + 100 + y, 24, 8 + row, '#39204d');
  for (let i = Math.floor((cx * 1.2 - 40) / 120); i * 120 < cx * 1.2 + W; i++) { const x = Math.round(i * 120 + 60 - cx * 1.2); R(X, x - 1, C + 58, 5, 56, '#1a1026'); R(X, x - 13, C + 50, 29, 9, INK); R(X, x - 12, C + 51, 27, 5, '#d3203c'); R(X, x - 12, C + 51, 27, 1, '#ff7d8d'); R(X, x - 10, C + 112, 23, 3, '#1a1026') }
  // the drink
  const im = sprites[drink], iw = im.width * 2, ih = im.height * 2, up = hop ? Math.abs(Math.sin(t * 8)) * 8 | 0 : 0, lean = Math.max(-6, Math.min(6, v * 1.6)), gx = mid - (iw >> 1) + Math.min(24, v * 5), gy = C + 14 - ih - up;
  R(X, gx + 3, C + 13, iw - 6, 2, '#00000040'); if (v > .25) for (let k = 0; k < 7; k++) R(X, gx - 10 - ((k * 13 + now / 9) % 34), gy + 3 + k * 4, 8 + Math.min(24, v * 7), 1, '#fff3d6aa');
  X.imageSmoothingEnabled = false; for (let y = 0; y < im.height; y++) X.drawImage(im, 0, y, im.width, 1, Math.round(gx - lean * (1 - y / im.height)), gy + y * 2, iw, 2);
  bits = bits.filter(b => b.y < H); for (const b of bits) { b.x += b.u; b.y += b.v; b.v += .14; R(X, b.x, b.y, 2, 2, b.c) }
}
let last = 0; function loop(now) { requestAnimationFrame(loop); if (now - last < 32) return; if (calm.matches && !dur && !hold) return; last = now; draw(now) }
addEventListener('resize', size); size(); requestAnimationFrame(loop);
return {
  DRINKS, sprites, room: p => ROOMS[((Math.floor(p * FT / 2 / RW + .5) % 7) + 7) % 7][0],
  set(p, m, go) { max = m; to = p; if (go && !calm.matches && p !== at) { from = at; t0 = performance.now(); dur = 900 + Math.abs(p - at) * 14 } else { at = p; dur = 0; draw(performance.now()) } },
  drink(id) { if (DRINKS[id]) drink = id; draw(performance.now()) },
  cheer(big) { if (calm.matches) return; cheer = performance.now() + (big ? 3000 : 1500); if (big) for (let i = 0; i < 70; i++) bits.push({ x: W / 2, y: C - 10, u: (Math.random() - .5) * 5, v: -Math.random() * 4.5, c: pick(Math.random, ['#ffd166','#ff6f91','#54c6c2','#fff','#c9e265']) }) }
};
})();
