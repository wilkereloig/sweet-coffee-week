// Liga o enquadramento (quadro.js) ao desenho.
function quadroGuia(svg, nome, opcoes) {
  const V = { x: 0, y: 0, W: 1000, H: 1000 }, cam = G1(svg), px = () => [svg.clientWidth || 600, svg.clientHeight || 600];
  function tamanho(w, h) { const { s, e, t } = enquadraGuia(nome, w, h, opcoes), q = 1000 / Math.sqrt(w * h); V.W = w * q; V.H = h * q; tr(cam, `scale(${(s * q).toFixed(4)}) translate(${f(-e)} ${f(-t)})`); }
  tamanho(...px()); fino(1 / enquadraGuia(nome, ...px(), opcoes).s); return { V, cam, tamanho };
}
const entre = (a, b, k) => a + (b - a) * k, esc = v => Math.max(.001, v).toFixed(3);
// confete e vapor: os mesmos das heroes (hero/comum.js, que ainda não está no repositório)
const poeira = (pai, n, s, desenho) => { const r = sorte(s), L = Array.from({ length: n }, (_, i) => { const g = G1(pai); desenho(g, i); return { g, a: r() * 6.283, v: .45 + r() * .75, gira: (r() - .5) * 700, q: r() * 360 }; }); return (u, x, y, R, dura = 1.6, cai = 1) => L.forEach(o => { const on = u > 0 && u < dura; mostra(o.g, on); if (!on) return; const d = R * o.v * (1 - Math.exp(-3.4 * u)); tr(o.g, `translate(${f(x + d * Math.cos(o.a))} ${f(y + d * Math.sin(o.a) * .8 + cai * 260 * u * u)}) rotate(${f(o.q + o.gira * u)}) scale(${esc(Math.min(1, u * 9) * (1 - rampa(u, dura * .6, dura)))})`); }); };
const vapor = (pai, x, y, alt, cor = '#FFF6EA') => { const L = [0, 1].map(() => el(pai, 'path', { fill: cor, opacity: .85 })), base = el(null, 'g'); return (T, k) => L.forEach((p, i) => { mostra(p, k > .02); if (k <= .02) return; const q = []; for (let j = 0; j <= 7; j++) { const v = j / 7; q.push([x + [-13, 15][i] + Math.sin(v * 5 - T * 2.6 + i * 2.2) * (3 + 13 * v), y - alt * v * k * (1 + .16 * i)]); } p.setAttribute('d', pincel(base, q, 11, 'creme', { pico: .4, ini: .2, fim: .03 }).getAttribute('d')); base.replaceChildren(); }); };
// nuvem: três feitios (baixa e comprida, alta de três copas, fiapo), base reta e sombra embaixo; w = meia largura
const NUVENS = [[[-.62, -.2, .3], [-.2, -.42, .42], [.26, -.3, .34], [.62, -.16, .26]], [[-.56, -.22, .32], [-.06, -.62, .52], [.46, -.34, .4]], [[-.7, -.12, .2], [-.34, -.26, .28], [.1, -.16, .22], [.5, -.24, .3]]];
const nuvemGuia = (p, w, s = 0, cor = '#FFF6EA', sombra = '#F6DFC2') => { const q = G1(p), L = NUVENS[s % 3], esq = s % 2 ? -1 : 1, d = L.map(([x, y, r]) => oval(x * w * esq, y * w, r * w)).join('') + redondo(-w, -w * .3, w * 2, w * .34, w * .17); forma(q, d, cor); const c = recorte(q, d); grao(c, ret(-w, -w * .5, w * 2, w * .56), sombra, (x, y) => .8 * rampa(y, -w * .34, w * .04), { r: [.8, 1.8] }); return q; };
