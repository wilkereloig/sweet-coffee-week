// A boca do jogo (../boca.js) em vetor: um "canvas" de mentira que, em vez de pintar, escreve <path>. O pino do mapa e as cenas do site usam o mesmo sorriso.
// bocaSVG(pai, { sorri, abre, bico, lado, leve }) desenha a boca, a dobra da bochecha, a pinta e a do queixo nas unidades da foto (as mesmas de P.boca).
// Carregar boca.js antes. retoque.js usa para o "Sorriso 2" (Wilker, 29/12).
let nBocaSVG = 0;
function bocaSVG(pai, estado) {
  const raiz = el(pai, 'g'), pilha = []; let no = raiz, d = '', al = 1, cor = '#000'; const n = v => Math.round(v * 100) / 100, P = (...v) => v.map(n).join(' ');
  const poe = (D, at = {}) => { const o = { d: D, 'fill-opacity': n(al), ...at }; if (typeof cor === 'string') o.fill = cor; else { const id = 'bs' + nBocaSVG++, g = el(el(no, 'defs'), 'linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: n(cor.x0), y1: 0, x2: n(cor.x1), y2: 0 }); cor.L.forEach(([p, c]) => { const m = c.match(/rgba\((\d+),(\d+),(\d+),([\d.]+)\)/); el(g, 'stop', { offset: p, 'stop-color': `rgb(${m[1]},${m[2]},${m[3]})`, 'stop-opacity': m[4] }); }); o.fill = `url(#${id})`; } if (al > .01) el(no, 'path', o); };
  const g = {
    beginPath() { d = ''; }, moveTo(x, y) { d += 'M' + P(x, y); }, lineTo(x, y) { d += 'L' + P(x, y); }, bezierCurveTo(...v) { d += 'C' + P(...v); }, quadraticCurveTo(...v) { d += 'Q' + P(...v); }, closePath() { d += 'Z'; },
    ellipse(x, y, a, b) { d += `M${P(x - a, y)}A${P(a, b)} 0 1 1 ${P(x + a, y)}A${P(a, b)} 0 1 1 ${P(x - a, y)}Z`; }, arc(x, y, r) { g.ellipse(x, y, r, r); },
    fill() { poe(d); }, fillRect(x, y, w, h) { poe(`M${P(x, y)}h${w}v${h}h${-w}Z`); }, createLinearGradient: (x0, _, x1) => { const o = { x0, x1, L: [], addColorStop(p, c) { o.L.push([p, c]); } }; return o; },
    save() { pilha.push([no, al, cor]); }, restore() { [no, al, cor] = pilha.pop(); }, clip() { const id = 'bs' + nBocaSVG++; el(el(el(no, 'defs'), 'clipPath', { id }), 'path', { d }); no = el(no, 'g', { 'clip-path': `url(#${id})` }); },
    set fillStyle(c) { cor = c; }, get fillStyle() { return cor; }, set globalAlpha(v) { al = v; }, get globalAlpha() { return al; },
  };
  window.Boca.desenha(g, estado); return raiz;
}
