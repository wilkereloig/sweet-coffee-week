// Técnica de desenho das etapas: uma luz por cena, sombra que segue a forma, grão regular e traço que engrossa e afina.
// Usa ../estilo-ilustracao/traco.js (cores, formas e onda do selo).
const TOM = { creme: '#F5CB9E', amarelo: '#F0880C', laranja: '#CF3303', magenta: '#B80650', ciano: '#01809F', choco: '#1F0702', marrom: '#43190A', roxo: '#371661', bege: '#EBC795', dourado: '#C9560A' };
const DOURADO = '#F6A21B'; // casquinha frita e waffle
const TEZ = { espresso: ['#7E3A1E', '#4F1F0E', '#A65A33'], cafe: ['#A9562F', '#783416', '#CC7F50'], leite: ['#D48F62', '#A95E36', '#EDB98F'] };
const NATAL = /filme-natal/.test(location.pathname); // filme já entregue: fica como foi aprovado
let ESC = 1; // desenho que será reduzido usa grão maior, para o ponto sair do mesmo tamanho na tela
const naEscala = (k, fn) => { const a = ESC; ESC = 1 / k; const r = fn(); ESC = a; return r; };

// a face iluminada de cada cor: três tons por forma (luz, base e sombra)
const LUZ = { creme: '#FFFFFF', amarelo: '#FFE07A', laranja: '#FF8A55', magenta: '#FF6BA6', ciano: '#5AD6E6', choco: '#7A3820', marrom: '#96502F', roxo: '#7A54B0', [DOURADO]: '#FFD27A' };
Object.values(TEZ).forEach(([a, , c]) => LUZ[a] = c);

// ruído azul progressivo: em qualquer densidade os pontos ficam bem espaçados, sem mancha nem buraco
const RUIDO = (() => { const T = 120, n = 560, r = sorte(5), P = []; for (let i = 0; i < n; i++) { let m = -1, q; for (let c = 0; c < 5 + i / 60; c++) { const x = r() * T, y = r() * T; let d = 1e9; for (const p of P) { let a = Math.abs(p[0] - x), b = Math.abs(p[1] - y); a = Math.min(a, T - a); b = Math.min(b, T - b); d = Math.min(d, a * a + b * b); if (d < m) break; } if (d > m) { m = d; q = [x, y]; } } P.push(q); } return P.map((p, i) => [p[0] / T, p[1] / T, (i + .5) / n]); })();
const PAPEL = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
// mapa de cobertura: a forma desenhada em miniatura e borrada. É ele que diz para que lado cada ponto do volume está virado
const MAPAS = new Map(); // a mesma forma é lida várias vezes seguidas (sombra, luz, encosto): guarda as últimas
function mapa(d, c, borra = 0) { const q = c.map(v => v.toFixed(1)) + '|' + borra.toFixed(1) + '|' + ESC.toFixed(3) + d; let m = MAPAS.get(q); if (!m) { m = mapaNovo(d, c, borra); MAPAS.set(q, m); if (MAPAS.size > 8) MAPAS.delete(MAPAS.keys().next().value); } return m; }
function mapaNovo(d, c, borra) {
  const R = Math.max(1.5 * ESC, NATAL ? 0 : borra / 6, (c[2] - c[0]) / 460, (c[3] - c[1]) / 460), m = borra * 2 + 4 * R, x0 = c[0] - m, y0 = c[1] - m, W = Math.ceil((c[2] - c[0] + 2 * m) / R), H = Math.ceil((c[3] - c[1] + 2 * m) / R), t = PAPEL.canvas; t.width = W; t.height = H;
  PAPEL.setTransform(1 / R, 0, 0, 1 / R, -x0 / R, -y0 / R); PAPEL.fill(new Path2D(d)); const px = PAPEL.getImageData(0, 0, W, H).data; let a = new Float32Array(W * H), b = new Float32Array(W * H); for (let i = 0; i < a.length; i++) a[i] = px[i * 4 + 3] / 255;
  const r = Math.round(borra / R / 1.7); if (r > 0) for (let v = 0; v < 2; v++) { const n = 2 * r + 1; for (let y = 0; y < H; y++) { let s = 0; const o = y * W; for (let x = -r; x < W; x++) { if (x + r < W) s += a[o + x + r]; if (x - r - 1 >= 0) s -= a[o + x - r - 1]; if (x >= 0) b[o + x] = s / n; } } for (let x = 0; x < W; x++) { let s = 0; for (let y = -r; y < H; y++) { if (y + r < H) s += b[(y + r) * W + x]; if (y - r - 1 >= 0) s -= b[(y - r - 1) * W + x]; if (y >= 0) a[y * W + x] = s / n; } } }
  return (x, y) => { const i = ((x - x0) / R) | 0, j = ((y - y0) / R) | 0; return i < 0 || j < 0 || i >= W || j >= H ? 0 : a[j * W + i]; };
}
const medida = (pai, d) => { const t = el(pai, 'path', { d }), b = t.getBBox(); t.remove(); return [b.x, b.y, b.x + b.width, b.y + b.height]; };
// grão fino: o ponto é pequeno e o que escurece é a quantidade, não o tamanho.
// O tamanho se mede na tela: o maior ponto tem cerca de 1 px, e na pele é menor ainda. Quem monta a página avisa em fino(u) quantas unidades do desenho cabem em 1 px.
let FINO = NATAL ? 1 : .4, GPELE = 1;
const fino = u => { if (!NATAL) FINO = Math.max(.26, Math.min(1, (devicePixelRatio >= 2 ? .32 : .37) * u)); }, napele = fn => { const a = GPELE; GPELE = NATAL ? 1 : .8; const r = fn(); GPELE = a; return r; };
// a densidade é lida numa malha (3 passos por ladrilho) e interpolada; o ruído vem em ordem, então o ladrilho para no primeiro ponto que não entra
const MALHA = RUIDO.map(([a, b, rk]) => { const i = Math.min(2, a * 3 | 0), j = Math.min(2, b * 3 | 0), u = a * 3 - i, v = b * 3 - j; return [a, b, rk, i, j, (1 - u) * (1 - v), u * (1 - v), (1 - u) * v, u * v]; });
function grao(pai, d, cor, dens, { r = [1, 3], caixa, dentro } = {}) {
  const c = caixa || medida(pai, d), P = mapa(d, c), L = 3, sai = ['', '', ''], Z = GPELE === 1 ? 10 : 1, M = ESC * FINO * GPELE, T = 74 * M, H = T / 3, x0 = Math.floor(c[0] / T), y0 = Math.floor(c[1] / T), nx = Math.floor(c[2] / T) - x0 + 1, ny = Math.floor(c[3] / T) - y0 + 1; if (!(nx > 0 && ny > 0)) return el(pai, 'g');
  const W = nx * 3 + 1, A = ny * 3 + 1, C = new Float32Array(W * A), D = new Float32Array(W * A); for (let j = 0, n = 0; j < A; j++) for (let i = 0; i < W; i++, n++) C[n] = P(x0 * T + i * H, y0 * T + j * H);
  for (let j = 0, n = 0; j < A; j++) for (let i = 0; i < W; i++, n++) if (C[n] > 0 || (i && C[n - 1] > 0) || (i < W - 1 && C[n + 1] > 0) || (j && C[n - W] > 0) || (j < A - 1 && C[n + W] > 0)) D[n] = dens(x0 * T + i * H, y0 * T + j * H);
  for (let ty = 0; ty < ny; ty++) for (let tx = 0; tx < nx; tx++) {
    const X = (x0 + tx) * T, Y = (y0 + ty) * T, o = ty * 3 * W + tx * 3; let topo = 0, cheio = X >= c[0] && Y >= c[1] && X + T <= c[2] && Y + T <= c[3];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const n = o + j * W + i; if (D[n] > topo) topo = D[n]; if (C[n] < .99) cheio = false; } if (topo <= 0) continue;
    for (const [a, b, rk, i, j, e, g, h, l] of MALHA) {
      if (rk >= topo) break; const n = o + j * W + i, k = D[n] * e + D[n + 1] * g + D[n + W] * h + D[n + W + 1] * l; if (k <= rk) continue;
      const x = X + a * T, y = Y + b * T; if (!cheio && (x < c[0] || x > c[2] || y < c[1] || y > c[3] || P(x, y) < .5)) continue; if (dentro && !dentro(x, y)) continue;
      sai[Math.min(L - 1, (k - rk) * 1.6 * L | 0)] += Z === 10 ? 'M' + Math.round(x * 10) + ' ' + Math.round(y * 10) + 'h1' : 'M' + Math.round(x * 10) / 10 + ' ' + Math.round(y * 10) / 10 + 'h.1';
    }
  }
  const fora = el(pai, 'g'), g = Z === 10 && sai.some(Boolean) ? el(fora, 'g', { transform: 'scale(.1)' }) : fora; /* coordenada inteira: texto curto, montagem rápida */ sai.forEach((s, i) => s && risco(g, s, cor, f(20 * M * .6 * (r[0] + (r[1] - r[0]) * i / (L - 1))) / 10 * Z)); return fora;
}
let nRec = 0;
function recorte(pai, d) { const id = 'rc' + nRec++; el(el(el(pai, 'defs'), 'clipPath', { id }), 'path', { d }); return el(pai, 'g', { 'clip-path': `url(#${id})` }); }
// volume: um corte limpo de sombra, o grão que o desmancha seguindo a curva da forma e, do outro lado, a luz
function corpo(pai, d, cor, tom, o = [-12, -10], { k = .85, ate = 3, at = {}, caixa, luz = .6 } = {}) {
  const G = el(pai, 'g', at), base = COR[cor] || cor, p = forma(G, d, base), b = caixa || (b => [b.x, b.y, b.x + b.width, b.y + b.height])(p.getBBox());
  const s = recorte(G, d); const m = 9 + Math.max(Math.abs(o[0]), Math.abs(o[1])); const nucleo = k ? .62 : 1; forma(s, `M${f(b[0] - m)} ${f(b[1] - m)}H${f(b[2] + m)}V${f(b[3] + m)}H${f(b[0] - m)}Z${d}`, tom, { transform: `translate(${f(o[0] * nucleo)} ${f(o[1] * nucleo)})`, 'fill-rule': 'evenodd' });
  if (k) {
    const h = Math.hypot(...o), B = mapa(d, b, h * ate * .42), N = mapa(d, b), a = ate * .62, dl = ate * .5, lado = Math.min(b[2] - b[0], b[3] - b[1]);
    grao(s, d, tom, (x, y) => { const q = 1 - B(x - o[0] * a, y - o[1] * a); return q < .1 ? 0 : Math.min(1, 1.12 * k * Math.pow(Math.min(1, (q - .1) * 1.28), 1.25)); }, { caixa: b, dentro: (x, y) => N(x - o[0] * .58, y - o[1] * .58) > .5 });
    const cl = LUZ[cor] || LUZ[base]; if (cl && luz && lado > 34 * ESC) grao(s, d, cl, (x, y) => { const q = 1 - B(x + o[0] * dl, y + o[1] * dl); return q < .22 ? 0 : luz * Math.pow(Math.min(1, (q - .22) * 1.5), 1.5); }, { caixa: b, r: [.8, 2.2] });
  }
  return G;
}
// sombra que uma peça joga na outra: escura no encosto, some logo adiante
function projeta(pai, alvo, quem, o, tom, { k = .95, borra = 16, caixa } = {}) { const c = caixa || medida(pai, alvo), q = medida(pai, quem), B = mapa(quem, q, borra), s = recorte(pai, alvo); return grao(s, alvo, tom, (x, y) => k * Math.min(1, Math.pow(B(x - o[0], y - o[1]), 1.4) * 1.3), { caixa: [Math.max(c[0], q[0] + o[0] - borra * 2), Math.max(c[1], q[1] + o[1] - borra * 2), Math.min(c[2], q[2] + o[0] + borra * 2), Math.min(c[3], q[3] + o[1] + borra * 2)] }); }
// pincel: linha que nasce fina, engrossa e morre fina, como a do lettering
function pincel(pai, pts, w, cor, { pico = .45, ini = .06, fim = .06, at = {} } = {}) {
  const p = document.createElementNS(NS, 'path'); p.setAttribute('d', typeof pts === 'string' ? pts : suave(pts, false)); const L = p.getTotalLength(), n = Math.max(7, Math.min(22, Math.round(L / 11))), A = [], B = [];
  for (let i = 0; i <= n; i++) { const u = i / n, q = p.getPointAtLength(L * u), a = p.getPointAtLength(Math.max(0, L * u - .6)), b = p.getPointAtLength(Math.min(L, L * u + .6)), dx = b.x - a.x, dy = b.y - a.y, h = Math.hypot(dx, dy) || 1, v = u < pico ? ini + (1 - ini) * Math.sin(u / pico * 1.571) : fim + (1 - fim) * Math.cos((u - pico) / (1 - pico) * 1.571), m = w / 2 * v; A.push([q.x + dy / h * m, q.y - dx / h * m]); B.unshift([q.x - dy / h * m, q.y + dx / h * m]); }
  return forma(pai, suave([...A, ...B]), cor, at);
}
// mistura duas cores em hexadecimal
function media2(a, b, k) { return '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join(''); }
const riscos = (pai, lista, w, cor, o) => lista.forEach(p => pincel(pai, p, w, cor, o));
const tr = (e, s) => e.setAttribute('transform', s);
const mola = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + Math.pow(2, -9 * k) * Math.sin((k * 7 - .75) * 2.094);
// mola de verdade: sai do repouso, passa um pouco e assenta (w = velocidade, z = freio)
const massa = (x, w = 6, z = .6) => { if (x <= 0) return 0; const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * x) * (Math.cos(d * x) + z * w / d * Math.sin(d * x)); };
const pend = (t, t0, amp, w = 9, freio = 2.4) => t <= t0 ? 0 : amp * Math.exp(-(t - t0) * freio) * Math.sin((t - t0) * w); // o que balança depois do golpe
const chave = (t, L) => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const k = (t - L[i - 1][0]) / (L[i][0] - L[i - 1][0]); return L[i - 1][1] + (L[i][1] - L[i - 1][1]) * k * k * (3 - 2 * k); } return L.at(-1)[1]; };
const mostra = (e, sim) => { const v = sim ? '' : 'none'; if (e.style.display !== v) e.style.display = v; };
// fita: trecho de um caminho que corre, fino na cauda e cheio na ponta
function fita(pai, pts, cor) {
  const c = document.createElementNS(NS, 'path'); c.setAttribute('d', suave(pts, false)); const L = c.getTotalLength(), N = 80, A = Array.from({ length: N + 1 }, (_, i) => { const a = c.getPointAtLength(Math.max(0, L * i / N - .5)), b = c.getPointAtLength(Math.min(L, L * i / N + .5)), h = Math.hypot(b.x - a.x, b.y - a.y) || 1; return [(a.x + b.x) / 2, (a.y + b.y) / 2, (b.x - a.x) / h, (b.y - a.y) / h]; });
  const em = u => { const v = lim(u) * N, i = Math.min(N - 1, v | 0), k = v - i; return A[i].map((q, j) => q + (A[i + 1][j] - q) * k); }, e = forma(pai, 'M0 0', cor); e.style.display = 'none';
  return { el: e, em, corre(a, b, w) { a = lim(a); b = lim(b); mostra(e, b - a > .004); if (b - a <= .004) return; const E1 = [], E2 = [], n = 18; for (let i = 0; i <= n; i++) { const u = i / n, [x, y, dx, dy] = em(a + (b - a) * u), m = w / 2 * Math.pow(u, .8); E1.push([x + dy * m, y - dx * m]); E2.unshift([x - dy * m, y + dx * m]); } e.setAttribute('d', suave([...E1, ...E2])); } };
}
// o coração (o tema) que passa de uma cena para a outra
function voo(pai, pts, { cor = 'creme', w = 20, desenha } = {}) { const fi = fita(pai, pts, cor), q = el(pai, 'g'), d = desenha || (g => { corpo(g, coracao(0, 0, 35), 'magenta', TOM.magenta, [-6, -6]); pincel(g, [[-24, -11], [-20, -25], [-8, -26]], 7, 'creme'); }); d(q); q.style.display = 'none'; return Object.assign((u, esc = 1, gira = 0) => { const v = u > 0 && u < 1; mostra(q, v); if (u <= 0 || u >= 1.5) return fi.corre(0, 0, 0); const [x, y] = fi.em(u); fi.corre(u - .34, Math.min(1, u), w * esc * Math.max(0, 1 - Math.max(0, u - .92) * 3.4)); if (v) tr(q, `translate(${f(x)} ${f(y)}) rotate(${f(gira)}) scale(${esc.toFixed(3)})`); }, { em: fi.em }); }
// instante em que o que voa cruza a borda x do card
const cruza = (em, u, x, t0) => { for (let t = t0; t < t0 + 2; t += .01) if (em(u(t))[0] > x) return t; return t0; };
// raios curtos de um estalo
function estalo(pai, x, y, r, n = 8, cores = ['creme', 'amarelo']) { const g = el(pai, 'g', { transform: `translate(${x} ${y})` }); g.style.display = 'none'; const R = Array.from({ length: n }, (_, i) => { const q = el(g, 'g', { transform: `rotate(${f(360 / n * (i + .5))})` }), c = i % 2 ? .62 : 1; return pincel(q, [[0, 0], [r * .22 * c, 0], [r * .46 * c, 0]], r * .13, cores[i % cores.length], { pico: .4, ini: .4, fim: .3 }); }); return k => { mostra(g, k > 0 && k < 1); if (k > 0 && k < 1) R.forEach(p => tr(p, `translate(${f(r * (.95 + .75 * solta(k)))} 0) scale(${Math.max(.01, Math.sin(3.1416 * Math.pow(k, .6))).toFixed(3)})`)); }; }
const solta = k => 1 - Math.pow(1 - k, 3);
const coracao = (x, y, r) => `M${f(x)} ${f(y + r)}C${f(x - r * .5)} ${f(y + r * .62)} ${f(x - r * 1.1)} ${f(y + r * .16)} ${f(x - r * 1.08)} ${f(y - r * .36)}C${f(x - r * 1.06)} ${f(y - r * .98)} ${f(x - r * .26)} ${f(y - r * 1.08)} ${f(x)} ${f(y - r * .46)}C${f(x + r * .26)} ${f(y - r * 1.08)} ${f(x + r * 1.06)} ${f(y - r * .98)} ${f(x + r * 1.08)} ${f(y - r * .36)}C${f(x + r * 1.1)} ${f(y + r * .16)} ${f(x + r * .5)} ${f(y + r * .62)} ${f(x)} ${f(y + r)}Z`;
const estrela = (x, y, r, g = 0) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + g + i * Math.PI / 5, R = i % 2 ? r * .54 : r; if (i % 2) p.push([x + R * Math.cos(a), y + R * Math.sin(a)]); else for (const d of [-.13, .13]) p.push([x + R * .96 * Math.cos(a + d), y + R * .96 * Math.sin(a + d)]); } return suave(p, true, .55); };
const oval = (x, y, a, b = a) => `M${f(x - a)} ${f(y)}A${f(a)} ${f(b)} 0 0 1 ${f(x + a)} ${f(y)}A${f(a)} ${f(b)} 0 0 1 ${f(x - a)} ${f(y)}Z`;

/* ------------------------------------------------------------------ mão e braço */
// antebraço com músculo: mais cheio perto do cotovelo
function braco(pai, x1, y1, w1, x2, y2, w2, tez, o) {
  const a = Math.atan2(y2 - y1, x2 - x1), s = Math.sin(a), c = Math.cos(a), P = (u, w) => [x1 + (x2 - x1) * u - s * w, y1 + (y2 - y1) * u + c * w], m = (w1 + w2) / 2;
  const d = suave([P(-.04, w1 * .9), P(.2, w1 * 1.1), P(.5, m * 1.02), P(.8, w2 * 1.02), P(1, w2), P(1.06, 0), P(1, -w2), P(.8, -w2), P(.5, -m), P(.2, -w1 * 1.02), P(-.04, -w1 * .9), P(-.14, 0)]);
  return corpo(pai, d, TEZ[tez][0], TEZ[tez][1], o, { k: .8 });
}
// punho fechado visto pelas costas; o pulso fica em (0, 0) e os dedos abraçam o que está à esquerda
function mao(pai, x, y, { rot = 0, k = .7, vira = 1, tez = 'cafe', unha, luz = [4, -8] }) {
  const m = el(pai, 'g', { transform: `translate(${x} ${y}) rotate(${rot}) scale(${k * vira} ${k})` }), [pc, ps, pl] = TEZ[tez], un = unha ? COR[unha] : pl;
  naEscala(k, () => {
    corpo(m, 'M-36 30C-44 -20 -52 -62 -46 -104C-44 -164 -18 -206 22 -208C60 -206 78 -170 74 -126C72 -80 54 -34 44 24C38 54 -30 54 -38 24Z', pc, ps, [luz[0] * 2, 0], { k: .7 });
    [[-60, 72, 30, -9], [-96, 86, 36, -5], [-136, 92, 39, 0], [-174, 84, 38, 5]].forEach(([cy, L, h, a], i) => {
      const b = 34 - (i === 0 ? 6 : 0), q = el(m, 'g', { transform: `rotate(${a} ${b} ${cy})` }), H = h / 2, d = suave([[b, cy - H * .9], [b - L * .3, cy - H * 1.08], [b - L * .55, cy - H * .9], [b - L * .82, cy - H * .92], [b - L, cy - H * .12], [b - L * .9, cy + H * .78], [b - L * .55, cy + H * .98], [b - L * .2, cy + H * 1.02], [b + 4, cy + H * .8], [b + 12, cy]]);
      corpo(q, d, pc, ps, [luz[0] * .4, -6.5], { k: .5, ate: 2.4 });
      forma(q, suave([[b - L * .78, cy - H * .56], [b - L * .93, cy - H * .5], [b - L * .985, cy + H * .04], [b - L * .9, cy + H * .38], [b - L * .76, cy + H * .3]]), un); pincel(q, [[b - L * .94, cy - H * .3], [b - L * .84, cy - H * .36], [b - L * .78, cy - H * .26]], 4, unha ? 'creme' : '#FFFFFF88');
      pincel(q, [[b - L * .46, cy - H * .82], [b - L * .5, cy - H * .1], [b - L * .44, cy + H * .5]], 4, ps); pincel(q, [[b - 4, cy - H * .5], [b - L * .16, cy - H * .74], [b - L * .34, cy - H * .66]], 5, pl);
    });
    const dP = 'M60 -160C50 -206 16 -238 -26 -240C-60 -242 -82 -228 -78 -210C-74 -194 -52 -196 -30 -194C-8 -190 4 -176 14 -150C28 -130 56 -134 60 -160Z'; corpo(m, dP, pc, ps, [luz[0], -7], { k: .55, ate: 2.4 });
    forma(m, 'M-76 -214C-72 -230 -52 -234 -40 -228C-42 -216 -54 -208 -70 -206C-75 -207 -77 -210 -76 -214Z', un); pincel(m, [[-14, -232], [18, -220], [38, -194]], 6, pl); pincel(m, [[-20, -226], [-14, -212], [-20, -200]], 4, ps);
    pincel(m, [[60, -118], [54, -80], [40, -44]], 6, pl);
  });
  return m;
}

/* ----------------------------------------------------------------------- rosto */
// perfis olhando para a direita; a luz vem da frente e do alto
const RUBOR = { espresso: '#C2452F', cafe: '#E0523F', leite: '#E8674C' };
// olhos: baixo (olha o que está fazendo), aberto, fechado (saboreia) e feliz (sorri com o olho)
function olho(o, tipo, [pc, ps, pl], homem) {
  if (tipo === 'fechado') { const d = 'M500 398C516 364 566 360 592 396C566 416 526 420 500 398Z'; forma(o, d, pc); grao(o, d, pl, (x, y) => .9 * rampa(Math.hypot((x - 550) * .7, (y - 386) * 1.6), 32, 4), { r: [1, 2.4] }); pincel(o, [[500, 390], [526, 366], [562, 364], [592, 386]], 6, ps); pincel(o, 'M494 398C520 424 562 424 594 396', 12, 'choco', { pico: .4 }); if (!homem) riscos(o, [[[522, 414], [518, 424], [510, 432]], [[544, 418], [543, 430], [538, 439]], [[566, 414], [570, 425], [569, 434]], [[582, 405], [590, 413], [592, 421]]], 7, 'choco', { pico: .1, ini: .7 }); return {}; }
  if (tipo === 'feliz') { pincel(o, 'M494 414C512 374 570 368 598 406', 14, 'choco', { pico: .5 }); pincel(o, [[508, 432], [540, 440], [576, 430]], 6, ps); if (!homem) riscos(o, [[[506, 396], [496, 388], [486, 386]], [[524, 382], [517, 372], [508, 366]]], 7, 'choco', { pico: .1, ini: .7 }); else riscos(o, [[[486, 398], [474, 392], [462, 390]], [[486, 412], [472, 412], [460, 416]]], 5, ps); return {}; }
  const b = tipo === 'baixo', br = b ? 'M508 408C526 392 566 388 590 402C578 424 536 428 508 408Z' : 'M510 410C528 386 566 384 588 400C572 424 534 428 510 410Z'; forma(o, 'M504 410C524 372 566 368 594 398C574 392 540 390 504 410Z', ps); forma(o, br, 'creme'); const c = recorte(o, br), iris = el(c, 'g');
  forma(iris, oval(562, b ? 410 : 404, 15, 17), 'marrom'); forma(iris, oval(565, b ? 411 : 404, 9, 11), 'choco'); forma(iris, oval(569, b ? 404 : 397, 4.5), 'creme');
  if (b) { const p = 'M498 404C514 364 568 360 596 398C574 388 536 388 498 412Z'; forma(o, p, pc); grao(o, p, pl, (x, y) => .8 * rampa(Math.hypot((x - 552) * .7, (y - 378) * 1.5), 32, 4), { r: [1, 2.4] }); pincel(o, 'M494 414C516 390 564 384 600 400', 13, 'choco', { pico: .55 }); pincel(o, [[502, 390], [528, 366], [564, 362], [592, 382]], 6, ps); }
  else pincel(o, 'M496 418C514 380 562 372 598 402', 13, 'choco', { pico: .55 }); pincel(o, 'M516 426C538 437 566 431 582 419', 5, ps); return { iris };
}
const PERFIL = {
  cachos: 'M392 250C470 214 548 232 576 292C588 320 586 344 590 362C594 382 612 404 628 430C638 446 632 456 612 460C606 462 606 468 612 476C623 485 625 494 611 502C622 508 624 520 611 530C603 536 602 544 606 556C610 584 584 606 548 606C496 606 440 588 400 540C350 480 330 300 392 250Z',
  barba: 'M392 250C470 214 548 230 578 290C592 318 584 344 592 364C600 384 624 402 638 430C647 450 637 464 612 465C605 467 606 472 613 479C624 487 626 496 612 503C623 509 625 521 611 531C603 537 602 546 607 558C612 588 584 610 546 610C494 608 440 588 400 540C350 480 330 300 392 250Z',
  grisalho: 'M392 250C470 214 544 230 574 288C588 316 580 340 588 360C602 378 630 400 644 434C650 456 636 468 612 467C606 470 607 474 612 481C621 488 622 495 610 502C619 508 620 518 608 528C601 535 601 544 604 556C608 584 578 604 544 606C528 620 494 622 470 606C440 590 416 566 400 540C350 480 330 300 392 250Z',
};
// luz que vem do alto e só acende quando algo brilha na cena
function luzAlta(pai, d, cor = 'amarelo', forca = 1) { const c = medida(pai, d), B = mapa(d, c, 20 * ESC), g = grao(recorte(pai, d), d, cor, (x, y) => { const q = B(x, y + 26 * ESC) - B(x, y - 26 * ESC); return q < .24 ? 0 : forca * Math.min(1, Math.pow((q - .24) * 1.7, 1.2)); }, { caixa: c, r: [1, 2.6] }); g.setAttribute('opacity', '0'); return g; }
function orelha(g, [pc, ps, pl]) { corpo(g, 'M432 388C414 366 384 374 380 402C378 428 392 446 400 462C410 476 430 470 432 452Z', pc, ps, [6, -6], { k: .5 }); pincel(g, [[424, 392], [404, 386], [394, 402], [402, 422], [412, 432]], 7, ps, { pico: .3 }); pincel(g, [[420, 412], [410, 416], [414, 434], [410, 448]], 6, ps); pincel(g, [[388, 392], [386, 408], [392, 424]], 5, pl); }
function cabeca(pai, { tez = 'cafe', tipo, olhos = ['fechado'], k = .6 }) {
  const g = el(pai, 'g'), p = g.p = { olhos: {}, luz: [] }, T = TEZ[tez], [pc, ps, pl] = T, tras = el(g, 'g'), pes = el(g, 'g'), r = el(g, 'g'), homem = tipo !== 'cachos', velho = tipo === 'grisalho', dR = PERFIL[tipo];
  naEscala(k, () => {
    // pescoço: a cabeça faz sombra nele
    const dN = 'M382 440C392 560 398 670 376 790H574C548 706 532 640 538 566Z'; corpo(pes, dN, pc, ps, [26, 0], { k: .7 }); const sp = recorte(pes, dN); forma(sp, 'M360 470H600V604C560 640 480 650 380 590Z', ps); grao(sp, dN, ps, (x, y) => .95 * rampa(y, 700, 618), {});
    pincel(pes, [[430, 610], [452, 690], [500, 770]], 9, ps); if (velho) riscos(pes, [[[470, 640], [510, 650], [540, 640]], [[474, 672], [512, 684], [546, 676]]], 5, ps);
    corpo(r, dR, pc, ps, [15, -13], { k: .8, ate: 3.4 });
    grao(r, dR, RUBOR[tez], (x, y) => .8 * rampa(Math.hypot(x - 520, (y - 468) * 1.15), 66, 6), { r: [1, 2.2] });
    grao(r, dR, pl, (x, y) => .85 * rampa(Math.hypot((x - 556) * .8, (y - 268) * 1.1), 52, 6) + .9 * rampa(Math.hypot((x - 545) * .8, (y - 441) * 1.7), 34, 4), { r: [1, 2.6] });
    pincel(r, [[593, 372], [608, 396], [624, 424]], 10, pl, { pico: .6 });
    olhos.forEach((n, i) => { const o = el(r, 'g'), q = olho(o, n, T, homem); p.olhos[n] = o; if (q.iris) p.iris = q.iris; if (i) o.style.display = 'none'; });
    // sobrancelha em fios
    const sb = velho ? 'creme' : 'choco', so = p.sobr = el(r, 'g'); pincel(so, homem ? 'M486 346C508 310 552 300 590 330' : 'M490 342C514 308 554 300 584 324', homem ? 25 : 15, sb, { pico: .62, fim: .25 }); if (homem) riscos(so, [[[512, 328], [520, 312], [532, 304]], [[534, 322], [544, 306], [556, 302]], [[558, 322], [570, 308], [580, 312]]], 8, sb);
    // nariz e boca
    pincel(r, [[586, 424], [576, 440], [584, 456], [598, 456]], 7, ps, { pico: .6 }); pincel(r, 'M598 456C604 449 614 448 621 454', 9, 'choco');
    const lb = homem ? ['#B4553A', '#D57A5C'] : [TOM.magenta, COR.magenta];
    const bo = p.boca = el(r, 'g'); forma(bo, 'M566 498C584 490 600 480 613 478C623 486 625 494 611 502C594 504 580 503 566 498Z', lb[0]); forma(bo, 'M566 498C582 503 596 504 611 502C622 508 624 520 610 530C590 532 574 518 566 498Z', lb[1]); pincel(bo, [[594, 514], [606, 514], [611, 520]], 6, 'creme'); pincel(bo, 'M614 502C592 506 572 502 556 486', 7, 'choco', { pico: .55 });
    if (velho) { riscos(r, [[[486, 402], [470, 396], [456, 386]], [[486, 414], [468, 416], [452, 412]], [[524, 270], [552, 266], [572, 276]], [[520, 290], [550, 288], [574, 298]], [[566, 470], [546, 490], [540, 516]]], 6, ps); pincel(r, [[520, 580], [548, 590], [580, 580]], 7, ps); }
    if (tipo === 'barba') {
      const b = 'M366 396C388 446 414 486 458 494C502 498 530 484 552 470C578 456 606 464 618 480C606 491 590 494 572 502C586 520 600 533 612 531C604 541 606 549 609 562C612 602 580 632 538 632C470 626 402 580 374 524C356 488 354 432 366 396Z'; corpo(r, b, 'choco', TOM.choco, [16, -12], { k: .7 });
      riscos(r, [[[396, 450], [412, 490], [444, 516]], [[392, 484], [412, 526], [448, 556]], [[424, 520], [456, 556], [498, 572]], [[440, 572], [482, 600], [526, 606]], [[470, 520], [508, 544], [546, 546]], [[500, 514], [534, 526], [564, 520]], [[506, 584], [548, 598], [586, 584]], [[552, 566], [578, 570], [596, 558]], [[528, 486], [556, 480], [588, 478]]], 7, 'marrom');
      riscos(r, [[[386, 546], [396, 572], [418, 592]], [[420, 582], [440, 610], [468, 622]], [[470, 614], [500, 638], [530, 642]], [[540, 622], [566, 634], [588, 622]]], 12, 'choco');
      const b0 = p.boca = el(r, 'g'); forma(b0, 'M578 502C594 497 606 495 614 498C616 501 614 503 610 504C618 509 619 517 610 523C597 521 586 513 578 502Z', '#D06E4E'); pincel(b0, [[592, 511], [604, 511], [609, 516]], 5, '#F0A98A');
      const b1 = p.riso = el(r, 'g'); b1.style.display = 'none'; forma(b1, 'M552 482C572 496 596 499 616 495C621 505 618 520 605 527C582 528 560 511 552 482Z', '#2A0A04'); forma(b1, 'M561 490C578 499 598 501 614 498C614 507 604 511 592 511C579 509 568 502 561 490Z', '#FFF8EE'); pincel(b1, [[574, 511], [590, 526], [609, 524]], 8, '#D06E4E', { pico: .5 }); pincel(b1, [[552, 466], [542, 480], [548, 496]], 7, 'marrom');
    }
    if (velho) { const b = 'M628 474C612 456 584 456 560 474C540 490 528 508 530 526C554 512 582 508 606 500C622 494 634 486 628 474Z'; corpo(r, b, 'creme', TOM.creme, [6, -9], { k: .6 }); riscos(r, [[[610, 470], [580, 480], [548, 510]], [[616, 484], [590, 492], [562, 506]]], 6, TOM.creme); }
    if (tipo === 'cachos') {
      p.cabelo = tras; const c = gomos('M440 590C420 660 380 696 318 700C214 698 146 622 124 520C100 400 136 272 240 204C340 140 470 160 530 246', 78, { raio: .57, semente: 6 }) + 'L440 590Z'; corpo(tras, c, 'choco', TOM.choco, [22, -18], { k: .7 }); p.luz.push(luzAlta(tras, c)); g.insertBefore(tras, g.firstChild);
      // cachos: cada fio é uma curva que engrossa
      riscos(tras, [[[150, 420], [140, 370], [172, 336], [204, 356], [192, 388]], [[182, 300], [196, 256], [240, 250], [256, 282], [232, 302]], [[270, 226], [306, 192], [346, 208], [342, 240]], [[368, 196], [410, 178], [444, 200], [432, 228]], [[156, 500], [150, 462], [184, 444], [208, 466], [194, 492]], [[180, 578], [170, 540], [206, 520], [234, 546], [214, 572]], [[232, 640], [218, 602], [256, 584], [284, 610], [262, 636]], [[310, 668], [296, 630], [334, 612], [360, 640]], [[238, 400], [232, 352], [270, 332], [298, 358], [280, 388]], [[240, 490], [236, 446], [274, 432], [300, 460], [282, 486]], [[290, 556], [286, 516], [322, 502], [346, 530], [328, 556]], [[290, 300], [306, 262], [348, 262], [362, 292]]], 13, 'marrom');
      const fr = el(g, 'g'), dF = gomos('M548 244C512 272 466 266 436 312C414 350 396 362 390 398C384 430 384 456 372 500', 52, { raio: .57, semente: 11 }).replace('M', 'M470 180L') + 'L300 480L330 220Z'; forma(fr, dF, 'choco');
      riscos(fr, [[[528, 236], [492, 214], [456, 232], [462, 262]], [[448, 258], [414, 250], [392, 280], [408, 306]], [[398, 312], [366, 314], [352, 348], [374, 368]], [[372, 382], [344, 390], [340, 424], [362, 440]]], 13, 'marrom');
      orelha(fr, T); p.luz.push(luzAlta(fr, dF)); p.brinco = el(fr, 'g'); corpo(p.brinco, selo(404, 510, 36, 12), 'amarelo', TOM.amarelo, [6, -6]); forma(p.brinco, selo(404, 510, 13, 9), 'magenta');
    } else if (velho) {
      const c = 'M586 300C566 258 516 262 476 286C446 306 436 344 432 390C412 376 390 388 386 414C390 456 402 482 394 516C332 508 288 444 284 368C280 262 366 182 470 186C548 190 598 244 586 300Z'; corpo(g, c, 'creme', TOM.creme, [20, -14], { k: .85 }); p.luz.push(luzAlta(g, c));
      riscos(g, [[[572, 268], [520, 236], [460, 246], [420, 290]], [[548, 226], [480, 206], [404, 232], [362, 290]], [[420, 236], [356, 268], [324, 336]], [[336, 300], [308, 360], [318, 424]], [[380, 330], [352, 380], [360, 440]], [[334, 430], [350, 474], [382, 500]]], 8, TOM.creme); orelha(g, T);
      const oc = el(g, 'g'); el(oc, 'circle', { cx: 552, cy: 408, r: 46, fill: '#FEF0DD33', stroke: COR.magenta, 'stroke-width': 11 }); pincel(oc, [[526, 386], [540, 374], [556, 370]], 7, 'creme'); risco(oc, 'M506 404L400 392', 'magenta', 11); pincel(oc, [[596, 396], [606, 390], [614, 394]], 9, 'magenta');
    } else {
      forma(g, 'M330 330C316 400 336 474 384 516C388 470 396 440 420 392L432 320Z', 'choco'); riscos(g, [[[352, 400], [360, 440], [380, 480]], [[376, 396], [380, 424], [388, 448]]], 7, 'marrom'); orelha(g, T);
      // lenço: tecido amarrado, dobras saem do nó
      p.caudas = tras; corpo(tras, 'M330 372C280 366 226 396 196 452C230 458 262 446 286 426C268 462 266 506 282 542C318 508 344 452 346 400Z', 'ciano', TOM.ciano, [8, -10]); riscos(tras, [[[322, 388], [276, 394], [226, 436]], [[322, 398], [300, 440], [290, 506]]], 7, TOM.ciano);
      const c = 'M602 304C540 290 420 306 314 396C288 330 300 260 354 212C424 156 532 162 578 222C596 246 604 276 602 304Z'; corpo(g, c, 'ciano', TOM.ciano, [20, -8], { k: .85 }); const rc = recorte(g, c);
      riscos(g, [[[326, 372], [352, 296], [430, 226]], [[336, 370], [390, 300], [500, 246]], [[348, 362], [430, 296], [552, 268]], [[318, 352], [326, 280], [372, 226]]], 9, TOM.ciano, { pico: .25 });
      [[420, 200], [500, 196], [556, 226], [462, 232], [394, 262], [518, 232], [360, 262], [440, 270], [570, 262], [500, 268]].forEach(([x, y]) => forma(rc, oval(x, y, 6.5), 'creme')); corpo(g, oval(326, 384, 23, 28), 'ciano', TOM.ciano, [6, -8]); pincel(g, 'M334 376C420 300 530 282 600 298', 9, 'creme', { pico: .5, ini: .5, fim: .5 });
    }
  });
  return g;
}

/* ---------------------------------------------------------------------- comida */
// creme de bico estriado: camada com gomos torcidos
function camada(pai, cx, cy, rx, ry, a = 0, n = 6) {
  const g = el(pai, 'g', { transform: `rotate(${a} ${cx} ${cy})` }), d = suave([[cx - rx, cy + 4], [cx - rx * .76, cy - ry * .72], [cx, cy - ry], [cx + rx * .76, cy - ry * .78], [cx + rx, cy - 2], [cx + rx * .8, cy + ry * .76], [cx, cy + ry], [cx - rx * .8, cy + ry * .8]]);
  corpo(g, d, 'creme', TOM.creme, [-rx * .13, -ry * .3], { k: .9, ate: 3.2 }); const c = recorte(g, d), w = Math.max(6, ry * .17);
  for (let i = 0; i < n; i++) { const u = -.86 + 1.72 * i / (n - 1), h = Math.sqrt(1 - u * u * .8), L = v => [[cx + rx * (u - .2) + v, cy + ry * .98 * h], [cx + rx * (u - .1) + v, cy + ry * .42], [cx + rx * (u + .06) * .98 + v, cy - ry * .2], [cx + rx * (u + .24) * .88 + v, cy - ry * .92 * h]]; pincel(c, L(0), w * .85, TOM.creme, { pico: .28 }); pincel(c, L(w * 1.05).slice(0, 3), w * .5, '#FFFFFF', { pico: .5 }); }
  return g;
}
function cupcake(pai, x, y, k = 1, vivo) {
  const g = el(pai, 'g', { transform: `translate(${x} ${y}) scale(${k})` });
  return naEscala(k, () => {
    const niveis = [[0, -128, 100, 46, -5, 7], [4, -186, 77, 39, -6, 6], [0, -235, 49, 33, -8, 5]].map(([cx, cy, rx, ry, a, n]) => { const q = el(g, 'g'); if (!vivo) { camada(q, cx, cy, rx, ry, a, n); return { g: q, cy: cy + ry }; }
      const v = cy === -186 ? -1 : 1, s1 = el(q, 'g'), s2 = recorte(s1, v > 0 ? 'M-600 -400H0V400H-600Z' : 'M600 -400H0V400H600Z'), s3 = el(s2, 'g'); camada(s3, cx, cy, rx, ry, a, n); const bo = el(q, 'g'); corpo(bo, oval(0, 0, ry * .8, ry * .9), 'creme', TOM.creme, [-ry * .14, -ry * .2], { k: .8 }); pincel(bo, [[-ry * .3, ry * .5], [0, 0], [ry * .1, -ry * .55]], 7, TOM.creme);
      return { g: q, cy: cy + ry, rx, v, abre(u) { const e = u >= 1 ? 500 * v : v * (-rx * .9 + rx * 1.8 * u), yb = cy + a * .017 * e; mostra(q, u > 0); tr(s1, `translate(${f(e)} 0)`); tr(s3, `translate(${f(-e)} 0)`); mostra(bo, u > 0 && u < 1); tr(bo, `translate(${f(e)} ${f(yb)}) scale(${f(100 * Math.min(1, u * 6, .5 + (1 - u) * 4)) / 100})`); return e; } }; });
    const topo = el(g, 'g'); corpo(topo, coracao(0, -290, 36), 'magenta', TOM.magenta, [-7, -7]); pincel(topo, [[-25, -300], [-22, -316], [-8, -318]], 9, 'creme');
    const d = 'M-88 -110L-73 -118L-59 -106L-44 -115L-30 -103L-15 -112L0 -101L15 -112L30 -103L44 -115L59 -106L73 -118L88 -110L64 -6C40 5 -40 5 -64 -6Z'; corpo(g, d, 'choco', TOM.choco, [-16, 0], { k: .7 }); [-59, -30, 0, 30, 59].forEach((u, i) => { pincel(g, [[u, -102], [u * .84, -50], [u * .72, -4]], 8, i < 3 ? COR.marrom : TOM.choco, { pico: .3 }); }); pincel(g, [[-76, -100], [-68, -56], [-60, -14]], 7, '#8A3F20');
    return { g, niveis, topo };
  });
}
function coxinha(pai, x, y, k = 1, mordida) {
  const g = el(pai, 'g', { transform: `translate(${x} ${y}) scale(${k})` });
  naEscala(k, () => {
    // contorno irregular de farinha
    const p = document.createElementNS(NS, 'path'); p.setAttribute('d', 'M8 -206C18 -206 21 -196 24 -184C32 -152 56 -134 80 -104C112 -62 100 -10 54 0H-54C-104 -8 -112 -62 -78 -104C-50 -136 -22 -152 -6 -190C-3 -200 0 -206 8 -206Z'); const L = p.getTotalLength(), r = sorte(21), pts = []; for (let i = 0; i < 96; i++) { const q = p.getPointAtLength(L * i / 96), e = (r() - .5) * 4.6; pts.push([q.x + e, q.y + e * .7]); }
    const d = suave(pts); corpo(g, d, DOURADO, TOM.dourado, [-15, -12], { k: .9, ate: 3.4 }); grao(g, d, TOM.dourado, () => .16, { r: [1.6, 2.6] }); grao(g, d, 'creme', (a, b) => .3 * rampa(Math.hypot(a + 34, b + 84), 56, 8) + .4 * rampa(Math.hypot(a - 2, (b + 160) * .6), 20, 3), { r: [1.4, 3] });
    [[-18, -70, 20], [22, -96, -30], [-52, -30, 40], [30, -34, 10], [4, -128, 60], [-2, -22, -20]].forEach(([a, b, q]) => pincel(g, [[a, b], [a + 8 * Math.cos(q / 57), b + 8 * Math.sin(q / 57)], [a + 15 * Math.cos(q / 40), b + 15 * Math.sin(q / 40)]], 5, 'marrom'));
    if (mordida) { const m = 'M-40 -230H50V-166C40 -150 30 -160 22 -150C12 -140 2 -154 -8 -146C-18 -140 -26 -148 -40 -150Z', c = recorte(g, d); forma(c, m, 'creme', { transform: 'translate(0 13)' }); grao(c, 'M-40 -190H50V-134H-40Z', TOM.creme, (x, y) => .7 * rampa(y, -176, -140)); riscos(c, [[[-24, -166], [-16, -160], [-8, -164]], [[0, -170], [8, -162], [18, -166]], [[-14, -178], [-4, -174], [4, -180]], [[14, -154], [22, -160], [30, -156]]], 6, '#E8813A'); return m; }
  });
  return g;
}
function xicara(pai, x, y, k = 1, cor = 'magenta', { asa = 1, pires = true } = {}) {
  const g = el(pai, 'g', { transform: `translate(${x} ${y}) scale(${k})` });
  naEscala(k, () => {
    if (pires) { corpo(g, oval(0, -2, 122, 20), 'creme', TOM.creme, [-8, -7], { k: .5 }); }
    const da = 'M66 -104C122 -122 146 -58 104 -32C88 -22 68 -20 52 -22L60 -42C80 -40 96 -46 100 -62C104 -82 90 -90 70 -84Z', dA = asa < 0 ? el(g, 'g', { transform: 'scale(-1 1)' }) : g; corpo(dA, da, cor, TOM[cor], [-5 * asa, -5], { k: .5 });
    const d = 'M-84 -122H84C86 -56 62 -4 26 -4H-26C-62 -4 -86 -56 -84 -122Z'; corpo(g, d, cor, TOM[cor], [-24, -8], { k: .85 });
    pincel(g, [[-62, -92], [-60, -62], [-42, -28]], 13, 'creme', { pico: .35 }); pincel(g, [[-38, -90], [-37, -72], [-32, -56]], 6, 'creme');
    forma(g, oval(0, -122, 84, 21), 'creme'); forma(g, oval(0, -120, 72, 14.5), 'marrom'); forma(g, oval(0, -118, 66, 12), 'choco'); pincel(g, [[-46, -122], [-18, -127], [16, -127]], 5, '#8A3F20');
  });
  return g;
}
