// Enquadramento das cenas do app do Guia da Doçura. A cena e a tela usam a mesma conta: é ela que diz
// onde passa a borda do balcão, e o texto se apoia ali. (0, 0) e os números de QUADROS estão na medida do desenho.
// alto = o que aparece num quadro estreito; largo = num quadro deitado; o que sobra vira mais cenário.
// sobra = quanto da sobra vai para cima (0 a 1); linha = onde o balcão termina e o texto começa.
const QUADROS = {
  carimbo: { alto: [-300, -480, 300, 160], largo: [-420, -470, 420, 150], sobra: .75, linha: 86 },
  pedido: { alto: [-330, -520, 330, 150], largo: [-420, -500, 420, 130], sobra: .8, linha: 26 },
  guardar: { alto: [-330, -432, 330, 28], largo: [-306, -442, 306, 28], sobra: 1, linha: 27 },
  hoje: { alto: [-330, -432, 330, 28], largo: [-306, -442, 306, 28], sobra: 1, linha: 27 },
  ocasiao: { alto: [-330, -432, 330, 28], largo: [-306, -442, 306, 28], sobra: 1, linha: 27 },
  lugar: { alto: [-330, -432, 330, 28], largo: [-306, -442, 306, 28], sobra: 1, linha: 27 },
  saiu: { alto: [-260, -210, 260, 130], largo: [-330, -200, 330, 120], sobra: .6 },
};
// w e h = tamanho da caixa em px; lado = onde o meio do desenho fica na largura; vaga = que parte da largura é dele (o resto é do texto);
// s = px por unidade; (e, t) = canto de cima à esquerda.
function enquadraGuia(nome, w, h, { lado = .5, vaga = 1, sobra, zoom = 1 } = {}) {
  const Q = QUADROS[nome], a = w / h, k = Math.min(1, Math.max(0, (a - .8) / .7)), L = k * k * (3 - 2 * k), q = Q.alto.map((v, i) => v + (Q.largo[i] - v) * L);
  const s = zoom * Math.min(w * vaga / (q[2] - q[0]), h / (q[3] - q[1])), t = q[1] - (h / s - (q[3] - q[1])) * (sobra ?? Q.sobra), e = (q[0] + q[2]) / 2 - w * lado / s; return { s, e, t, linha: Q.linha === undefined ? h : (Q.linha - t) * s };
}
