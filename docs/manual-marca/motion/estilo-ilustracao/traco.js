// Ferramentas do estilo: forma cheia, cacau peneirado (pontos em vetor) e onda do selo.
const NS = 'http://www.w3.org/2000/svg';
const COR = { creme:'#FEF0DD', bege:'#F8E4C1', choco:'#3D1308', marrom:'#6A2C15', amarelo:'#FDBB1A', ciano:'#01AFCC', roxo:'#4D257E', magenta:'#F10767', laranja:'#FF4810' };
// pele: café com leite, do espresso ao pingado (marrom + laranja + creme da paleta)
const PELE = { espresso:'#7E3A1E', cafe:'#A9562F', leite:'#D48F62', pingado:'#EDBB91' };
const f = n => Math.round(n * 10) / 10;
function el(pai, tag, at = {}) { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); pai && pai.append(e); return e; }
const forma = (pai, d, cor, at = {}) => el(pai, 'path', { d, fill: COR[cor] || cor, ...at });
const risco = (pai, d, cor, w, at = {}) => el(pai, 'path', { d, fill: 'none', stroke: COR[cor] || cor, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...at });
function sorte(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ctx = document.createElement('canvas').getContext('2d');
// cacau: pontos só dentro da forma; dens(x,y) de 0 a 1 diz quanto cai ali
function cacau(pai, d, cor, dens, { passo = 5, tam = [1.5, 2.3, 3.2], semente = 7, caixa, fora } = {}) {
  const p = new Path2D(d), nao = fora && new Path2D(fora), r = sorte(semente), sai = tam.map(() => '');
  let [x0, y0, x1, y1] = caixa || (() => { const t = el(pai, 'path', { d }); const b = t.getBBox(); t.remove(); return [b.x, b.y, b.x + b.width, b.y + b.height]; })();
  for (let y = y0; y < y1; y += passo) for (let x = x0; x < x1; x += passo) {
    const X = x + (r() - .5) * passo * 1.7, Y = y + (r() - .5) * passo * 1.7, k = dens(X, Y), a = r(), b = r();
    if (a < k && ctx.isPointInPath(p, X, Y) && !(nao && ctx.isPointInPath(nao, X, Y))) sai[Math.min(tam.length - 1, Math.floor(b * b * tam.length * (0.6 + k * .7)))] += `M${f(X)} ${f(Y)}h0`;
  }
  const g = el(pai, 'g'); sai.forEach((s, i) => s && risco(g, s, cor, tam[i])); return g;
}
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rampa = (v, a, b) => { const k = lim((v - a) / (b - a)); return k * k * (3 - 2 * k); };
// curva fechada suave por pontos (Catmull-Rom)
function suave(pts, fecha = true, t = 1) {
  const n = pts.length, P = i => fecha ? pts[(i + n) % n] : pts[lim(i, 0, n - 1)];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (fecha ? n : n - 1); i++) { const a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) / 6 * t)} ${f(b[1] + (c[1] - a[1]) / 6 * t)} ${f(c[0] - (e[0] - b[0]) / 6 * t)} ${f(c[1] - (e[1] - b[1]) / 6 * t)} ${f(c[0])} ${f(c[1])}`; }
  return d + (fecha ? 'Z' : '');
}
// a onda do selo sobre qualquer contorno aberto: amplitude = 7,1% da largura da onda × 2
function ondula(d, larg, amp = larg * .142, fase = 0) {
  const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); const L = p.getTotalLength(), n = Math.max(1, Math.round(L / larg)), pts = [];
  const N = n * 12; for (let i = 0; i <= N; i++) { const s = L * i / N, a = p.getPointAtLength(Math.max(0, s - 1)), b = p.getPointAtLength(Math.min(L, s + 1)), q = p.getPointAtLength(s), dx = b.x - a.x, dy = b.y - a.y, h = Math.hypot(dx, dy) || 1, o = amp * Math.cos(2 * Math.PI * (i / 12) + fase); pts.push([q.x + dy / h * o, q.y - dx / h * o]); }
  return pts;
}
// o selo: 40 ondas iguais
function selo(cx, cy, r, n = 40, giro = 0) { const a = .071 * 2 * Math.PI * r / n, pts = []; for (let i = 0; i < n * 6; i++) { const t = 2 * Math.PI * i / (n * 6), R = r - a + a * Math.cos(n * t); pts.push([cx + R * Math.cos(t + giro), cy + R * Math.sin(t + giro)]); } return suave(pts); }
const linha = pts => pts.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1])).join('');
// contorno cheio de gomos (cacho, copa de árvore, cobertura): arcos para fora, larguras diferentes
function gomos(d, larg, { raio = .58, varia = .3, semente = 4, fecha = false } = {}) {
  const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); const L = p.getTotalLength(), r = sorte(semente), n = Math.max(2, Math.round(L / larg));
  const w = Array.from({ length: n }, () => 1 + (r() - .5) * 2 * varia), tot = w.reduce((a, b) => a + b); let s = 0, a = p.getPointAtLength(0), o = `M${f(a.x)} ${f(a.y)}`;
  for (const k of w) { s += L * k / tot; const b = p.getPointAtLength(s), c = Math.hypot(b.x - a.x, b.y - a.y) * raio; o += `A${f(c)} ${f(c)} 0 0 1 ${f(b.x)} ${f(b.y)}`; a = b; }
  return o + (fecha ? 'Z' : '');
}

// tempo das cenas: progresso entre a e b, com a curva escolhida
const E = (t, a, b, c) => { const k = lim((t - a) / (b - a)); return c ? c(k) : k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
