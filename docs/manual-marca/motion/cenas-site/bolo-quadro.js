// Onde fica cada coisa na mesa do bolo (Curiosidades): a página usa a mesma conta para pôr a imagem parada no lugar do desenho.
const POS_BOLO = { cx: 565, base: 612, atras: 640, tampo: 744 }, RECORTE_BOLO = { lado: [-840, -440, 2100, 2600], faixa: [-1500, -440, 2560, 1260] };
// `faixa` = celular: o balcão encosta no pé da tela e a Tina aparece do peito para cima. No computador ela fica à direita e o lado esquerdo é da pergunta (até `livre`).
function quadroBolo(w, h, faixa) {
  if (faixa) { const s = Math.min(w / 1130, (h - 6) / (POS_BOLO.tampo + 396 + 26)); return { modo: 'pe', s, cx: w / 2 + 212 * s, cy: h - (POS_BOLO.tampo + 26) * s, livre: w }; }
  const topo = Math.min(150, Math.max(84, h * .14)), x0 = w * .47, s = Math.min((w - x0) / 1130, (h - topo - Math.max(58, h * .085)) / (POS_BOLO.tampo + 396)), cx = x0 + (w - x0) / 2 + 216 * s;
  // janela em pé: a cena desce, para o balcão não virar uma parede
  const desce = Math.max(topo, h * .64 - (POS_BOLO.tampo + 396) * s);
  return { modo: 'lado', s, cx, cy: desce + 396 * s, livre: cx - 812 * s };
}
