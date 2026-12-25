// Enquadramento dos cenários das edições; a página usa a mesma conta para pôr a imagem parada no lugar.
// A mesa fica em y = 0 e o combo em volta de x = 0. modo: 'lado' = computador, o texto fica na parede à esquerda e o combo à direita;
// 'topo' = celular, o texto fica em cima e o combo embaixo, no meio. s = px por unidade; (e, t) = canto de cima à esquerda.
function enquadraEdicao(w, h, modo = 'lado') {
  const lado = modo === 'lado', a = Math.min(1, Math.max(0, (w / h - 1.15) / .3));
  // janela mais em pé: o cenário diminui e a parede cresce, para o texto não apertar
  const s = lado ? Math.max(Math.min(h / 740, w / 980), h / 892, w / 1500) : Math.max(Math.min(w / 480, (h - 142) / 650), w / 1300), meio = lado ? .66 + .02 * a : .5;
  return { s, e: -w * meio / s, t: (lado ? 112 : 122) - h / s };
}
// O pedaço do desenho que a imagem parada mostra: [x, y, largura, altura]
const RECORTE_EDICAO = { lado: [-1020, -780, 1500, 904], topo: [-360, -800, 720, 924] };
