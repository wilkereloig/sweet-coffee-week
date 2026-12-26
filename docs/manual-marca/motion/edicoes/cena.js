// Monta o cenário de uma edição. id = código dela ('2016', '2017.1'…); modo = 'lado' (computador) ou 'topo' (celular), ver quadro.js.
// No computador o botão "Ver os combos" fica na mesa, à esquerda: o que encostaria nele sai. Em px: a margem da página + o botão.
const BOTAO = w => Math.max(Math.min(96, Math.max(24, w * .05)), (w - 2200) / 2) + 250;
function mundoEdicao(svg, { id, modo = 'lado' }) {
  const Q = { x: 0, y: 0, W: 1000, H: 1000 }, cam = G1(svg), px = () => [svg.clientWidth || 1000, svg.clientHeight || 700]; let mesa = []; NA_MESA.length = 0;
  function tamanho(w, h) { const { s, e, t } = enquadraEdicao(w, h, modo), q = 1000 / Math.sqrt(w * h); Q.W = w * q; Q.H = h * q; tr(cam, `scale(${(s * q).toFixed(4)}) translate(${f(-e)} ${f(-t)})`); mesa.forEach(o => mostra(o.g, modo !== 'lado' || o.x - o.meia > e + BOTAO(w) / s)); }
  tamanho(...px()); fino(1 / enquadraEdicao(...px(), modo).s); const g = G1(cam), p = G1(cam); forma(g, ret(-3000, -3000, 6000, 6000), CORES_EDICAO[id].parede); const anda = MUNDOS[id](g, p, modo === 'lado'); mesa = NA_MESA.slice(); tamanho(...px());
  return { V: Q, DUR: 3, descanso: 12, tamanho, render: (t, T) => anda(t, T), valor: (v, T) => anda.valor?.(v, T), B: {} };
}
