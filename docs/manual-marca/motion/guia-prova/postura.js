// Onde fica cada coisa na abertura do Guia da Doçura: a cena e o texto da página usam a mesma conta (px).
// w e h = tamanho da cena; acao = no celular, a altura do texto e dos botões, embaixo da mesa.
// mesa = borda de trás do balcão; barra = fim dele; (cx, chao, s) = origem e escala do desenho; f1 = corpo do título; g = margem
function posturaProva(w, h, acao = 206) {
  const pc = matchMedia('(min-width: 901px)').matches, g = pc ? Math.max(40, w * .05) : 24;
  if (pc) { const mesa = h * .7, s = Math.min((mesa - h * .15) / 640, w * .47 / 880), cx = w - 478 * s - w * .012, larg = cx - 430 * s - g; return { pc, g, mesa, s, cx, chao: mesa, barra: h - Math.max(26, h * .036), larg, f1: Math.min(larg / 7.6, (mesa - h * .2) / 3.1, 128) }; }
  // tela baixa (iPhone SE com as barras do navegador): o título vai em duas linhas para sobrar cena
  const linhas = h < 530 ? 2 : 3, f1 = linhas === 2 ? Math.min(40, (w - 2 * g) / 9.3) : Math.min(Math.max(46, w * .085), (w - 2 * g) / 8), topo = 70 + f1 * linhas, mesa = Math.max(topo + 110, h - acao), s = Math.min((mesa - topo - 4) / 668, (w + 30) / 880); return { pc, g, mesa, s, cx: w / 2 - 6 * s, chao: mesa, barra: h - 18, f1, linhas, larg: w - 2 * g };
}
// Recorte da imagem parada, nas medidas do desenho: x, y, largura, altura
const QUADRO_PROVA = { pc: [-464, -790, 950, 850], cel: [-440, -690, 880, 750] };
