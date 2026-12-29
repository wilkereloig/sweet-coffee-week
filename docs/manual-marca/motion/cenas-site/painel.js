// As duas portas do Painel SCW (Wilker, 25/12: "criar ilustrações para organização e participante").
// organizacao: a Eline confere a lista da edição; cada casa conferida acende e abre o toldo. marca: a confeiteira põe a bebida, fecha o combo e vê o pedido chegar.
// A pessoa fica à direita e o texto da porta à esquerda, fora do desenho. (0, 0) = borda de trás do balcão, embaixo do olho dela.
(() => {
  const { quadro } = DUPLA, X = 4000, K = .62, KE = .64, /* a Eline na mesma medida da outra pessoa */ YE = -446;
  /* ---------- objetos ---------- */
  // tablet de pé, visto de frente; (0, 0) = meio da tela
  function tablet(pai, W, H) { const g = G1(pai); V(g, redondo(-W / 2 - 15, -H / 2 - 15, W + 30, H + 30, 26), 'choco', [10, -10], .7, { ate: 2.4 }); const d = redondo(-W / 2, -H / 2, W, H, 13); forma(g, d, 'creme'); return { g, tela: recorte(g, d) }; }
  const certo = (g, k = 1, cor = 'creme') => pincel(g, [[-13 * k, 1 * k], [-4 * k, 11 * k], [14 * k, -11 * k]], 8 * k, cor, { ini: .8, fim: .7 });
  // casinha do festival: apagada e de toldo recolhido até ser conferida; base no (0, 0)
  function loja(pai, x, cor, porta) {
    const g = G1(pai, { transform: `translate(${x} 0)` }), parede = ret(-76, -178, 152, 184); V(g, parede, 'creme', [9, -7], .8); V(g, redondo(-86, -200, 172, 28, 8), cor, [6, -6], .6);
    forma(g, redondo(-56, -108, 54, 62, 6), 'choco'); const luz = G1(g); forma(luz, redondo(-51, -103, 44, 52, 4), 'amarelo'); forma(luz, 'M-46 -51V-72C-40 -80 -28 -80 -22 -72V-51Z', porta); forma(luz, oval(-34, -83, 6, 6), 'magenta');
    V(g, redondo(12, -112, 48, 118, 7), porta, [5, -5], .6); forma(g, redondo(20, -102, 32, 46, 5), LUZ[porta] || '#FFF'); forma(g, oval(51, -40, 4.5), 'creme');
    const toldo = G1(g, { transform: 'translate(0 -172)' }), pano = G1(toldo), n = 6, w = 172 / n; for (let i = 0; i < n; i++) { const a = -86 + i * w, d = `M${f(a)} 0H${f(a + w)}V46C${f(a + w)} 62 ${f(a)} 62 ${f(a)} 46Z`; forma(pano, d, i % 2 ? '#FFF6EA' : cor); if (!(i % 2)) grao(pano, d, TOM[cor], (p, q) => .6 * rampa(q, 20, 60), { r: [.8, 1.8] }); }
    const ok = G1(G1(g, { transform: 'translate(0 -236)' })); V(ok, selo(0, 0, 33, 12), 'magenta', [-5, -5], .7); certo(ok, 1); return { fora: g, pano, luz, ok };
  }
  // a bandeja com o doce e o salgado; o lugar da bebida fica à direita
  function combo(pai) {
    const g = G1(pai); V(g, redondo(-206, -16, 412, 24, 12), 'magenta', [-10, -4], .6); const p1 = G1(g, { transform: 'translate(-104 -16)' }); pratoRaso(p1, 88); const doce = boloMini(G1(p1, { transform: 'translate(0 -10) scale(.94)' })); doce.niveis.forEach(n => n.abre(1));
    const p2 = G1(g, { transform: 'translate(34 -12)' }); pratoRaso(p2, 62, 'creme', 'laranja'); empada(p2, 0, -8, .68); return g;
  }
  /* ---------- a confeiteira ---------- */
  // cachos que escapam de um lenço amarrado no alto
  const lacoLenco = (c, cor, l2) => ({ g, tras, p, F }) => {
    const [b, s] = c, T = TOM[cor], dt = gomos('M150 66C120 92 84 62 40 40L-80 70C-92 120 -130 150 -170 128C-206 90 -216 20 -214 -70C-212 -170 -140 -246 -20 -236C60 -236 110 -200 140 -120C160 -60 172 20 150 66Z', 46, { raio: .56, semente: 6, fecha: true }); p.cabelo = tras; corpo(tras, dt, b, s, [14, -10], { k: .8 }); cachos(tras, dt, c, 44, 12); g.append(p.orelha);
    const la = gomos('M-82 -96C-92 -56 -92 -20 -98 14C-104 40 -110 58 -122 66C-134 40 -132 -2 -150 -14C-168 -8 -170 10 -166 34C-196 -20 -196 -70 -180 -120Z', 30, { raio: .54, semente: 4, fecha: true }); corpo(g, la, b, s, [10, -8], { k: .7 }); cachos(g, la, c, 38, 5);
    const t = p.caudas = G1(g), topo = gomos('M116 -150C80 -190 -20 -196 -100 -170L-168 -150C-178 -230 -110 -300 -10 -300C80 -300 140 -240 134 -176Z', 46, { raio: .58, varia: .36, semente: 9, fecha: true }); corpo(t, topo, b, s, [16, -14], { k: .8 }); p.luz.push(luzAlta(t, topo)); cachos(t, topo, c, 44, 17);
    const d = 'M126 -100C76 -136 -6 -134 -72 -104C-114 -84 -150 -52 -180 -16C-198 -46 -206 -88 -204 -128C-176 -178 -104 -214 -20 -216C62 -218 118 -196 134 -166C136 -142 134 -120 126 -100Z'; projeta(g, F, d, [-2, 14], p.P.f, { borra: 12, k: .7 }); corpo(g, d, cor, T, [17, -11], { k: .85 }); const q = recorte(g, d); [[-150, -96], [-84, -146], [-8, -168], [66, -164], [112, -138], [-120, -58], [-46, -118], [28, -138]].forEach(([x, y]) => forma(q, oval(x, y, 9), l2)); riscos(q, [[[-190, -70], [-110, -150], [-10, -184]], [[118, -110], [96, -150], [60, -180]]], 7, T, { pico: .4 });
    const no = G1(g, { transform: 'translate(40 -206) rotate(8)' }); [['M-8 -2C-40 -58 -96 -74 -116 -52C-126 -22 -84 14 -10 14Z', [[-94, -44], [-62, -30], [-22, -2]]], ['M8 -4C30 -62 84 -84 106 -64C120 -34 84 8 10 14Z', [[86, -54], [58, -36], [22, -4]]]].forEach(([z, v]) => { corpo(no, z, cor, T, [8, -9], { k: .85 }); pincel(recorte(no, z), v, 9, T, { pico: .4 }); }); corpo(no, 'M-24 -16C-10 -26 14 -26 26 -14C32 4 24 24 2 26C-20 26 -32 6 -24 -16Z', cor, T, [5, -6], { k: .7 });
    brincoArgola(g, p, -122, 60, 24);
  };
  ROUPA.aventalNina = avental('magenta'); BOCA.nina = [BOCA.larga[0], BOCA.aberta[1]];
  // Nina: quarenta e poucos, rosto redondo, dona da própria cozinha
  ELENCO.nina = { roupa: 'aventalNina', porte: 1.02, tez: 'canela', macio: 1, pesc: 0, corado: 1.6, batom: ['#8E1C2E', '#D0455A'], cabelo: lacoLenco(FIO.castanho, 'laranja', 'creme'), osso: OSSO.cheio, manga: { cor: 'creme', barra: 'magenta', sombra: ['magenta', 482] },
    molde: { y: [-238, -56, 4, 70, 116, 196], x: [1.02, 1.04, 1.08, 1.15, 1.12, 1] }, olho: { w: 62, h: 31, incl: 4, dobra: 8, traco: 9, cil: 1, gato: 7, arco: [.8, 1, .88], ri: 'arco', cor: '#4A1C0B', fundo: .72 }, a2: [-2, 0], nariz: ['botao', 1], boca: ['nina', .84, .76, -5], sobr: { a: [[30, -38], [4, -48], [-24, -47], [-44, -34]], b: [[-18, -39], [2, -48], [18, -46], [29, -36]], w: 14 } };

  // deitada: a pessoa à direita, até 58% da largura · em pé: no meio, embaixo · faixa baixa: busto cortado, bem perto
  const postura = (w, h) => {
    const a = w / h; if (a > 2.45) { const s = h / 470; return { s, faixa: 1, cx: w - 430 * s, cy: h + 150 * s }; }
    const cy = h * (a > .8 ? .885 : .9), s = Math.min((cy - h * .035) / 690, w * (a > .8 ? .6 : 1) / 700); return { s, cx: a > .8 ? w - 348 * s : w * .5 + 40 * s, cy };
  };
  const balcao = (cam, cor) => { const g = G1(cam); V(g, ret(-X, 0, 2 * X, 1400), cor, [0, 20], .6, { ate: 2.4, caixa: [-1700, 0, 1000, 700] }); forma(g, ret(-X, 0, 2 * X, 20), LUZ[cor]); return g; };
  const poe = (n, x, y, v, a = 0, k = K) => tr(n, `translate(${f(x)} ${f(y)}) scale(${v * k} ${k}) rotate(${f(a)})`), surge = (n, k) => { mostra(n, k > .01); tr(n, `scale(${Math.max(.001, k).toFixed(3)})`); };

  function organizacao(svg) {
    const Q = quadro(svg, postura), { B, cam } = Q; forma(cam, ret(-X, -X, 2 * X, 2 * X), 'amarelo');
    const halo = G1(G1(cam, { transform: 'translate(10 -404)' })); V(halo, selo(0, 0, 326, 40), 'laranja', [-24, -18], .8, { ate: 2.4 });
    const rua = G1(cam), casas = [[-512, 'magenta', 'laranja'], [-708, 'ciano', 'magenta'], [-904, 'laranja', 'ciano'], [-1100, 'magenta', 'laranja']].map(([x, c, p]) => ({ x, ...loja(rua, x, c, p) }));
    const eline = atrizEline(cam, { k: KE, roupa: ['listrada', 'magenta', 'ciano'], cabelo: 'coque' }), EL = { tez: 'eline', manga: { cor: 'creme', estampa: listrado('magenta', 58, 22) } };
    naEscala(KE * .78125, () => brinco(eline.P, 'contas', ['magenta', 'creme', 'amarelo']));
    // a mão que segura o tablet vem da direita; o que está na tela não pode sair espelhado
    const L = [], W = 224, H = 292, br = G1(cam); let bar;
    segura(br, EL, 0, 0, q => { const c = G1(q, { transform: 'translate(96 -92) scale(-1 1) rotate(5)' }), { tela } = tablet(c, W, H); forma(tela, ret(-W / 2, -H / 2, W, 54), 'magenta'); forma(tela, redondo(-W / 2 + 20, -H / 2 + 20, 104, 14, 7), 'creme'); forma(tela, oval(W / 2 - 30, -H / 2 + 27, 12), 'amarelo');
      for (let i = 0; i < 4; i++) { const g = G1(tela, { transform: `translate(0 ${f(-H / 2 + 88 + i * 52)})` }); risco(g, oval(-W / 2 + 34, 0, 16), TOM.creme, 5); forma(g, redondo(-W / 2 + 66, -13, 96 - (i % 2) * 22, 11, 5), 'choco'); forma(g, redondo(-W / 2 + 66, 6, 62 + (i % 2) * 20, 8, 4), TOM.creme); const ok = G1(G1(g, { transform: `translate(${-W / 2 + 34} 0)` })); forma(ok, oval(0, 0, 20), 'ciano'); certo(ok, .8); L.push(ok); } }, { unha: 'magenta', ate: 118, k: .98, w: .92 });
    balcao(cam, 'magenta'); const xi = G1(cam), fumo = vapor(xi, 196, -62, 110); xicara(xi, 196, 26, .76, 'ciano');
    const TQ = [1.1, 2, 2.9, 3.8], TR = 4.75;
    function render(t, T = t) {
      const ar = Math.sin(T * 1.8), Z = TQ.map(q => rampa(t, q - .06, q + .04)), i = TQ.filter(q => t > q + .12).length, marca = TQ.reduce((s, q) => s + pulso(t, q - .16, q, q + .05, q + .24), 0);
      const ve = rampa(t, .35, .7) * (1 - rampa(t, TR - .45, TR)), volta = t > TR + 1.4 ? pulso((T - TR) % 9, 3.6, 4, 5.8, 6.2) : 0, le = Math.max(ve, volta), feliz = pulso(t, TR, TR + .12, TR + 1.5, TR + 1.7);
      tr(halo, `rotate(${f(T * 2)})`); eline.lugar(0, YE - 4 * feliz);
      eline.vivo(T % 6.3, { cab: -5 * le + 3 * feliz - 1.6 * marca + 1.1 * Math.sin(T * 1.1), dy: 1.7 * ar + 5 * le, rot: -.7 * le, fecha: .3 * le, qual: feliz > .5 ? 'riso' : '', sorri: .45 + .3 * marca, ir: [-11 * le, 8 * le + 1.5 * Math.min(i - 1, 2) * ve], so: 5 * feliz + 2 * marca, solto: 1.3 * Math.sin(T * 1.4) }, 1.7, 5.2);
      poe(br, -122 + 1.5 * Math.sin(T * 1.2), -126 + 1.2 * ar - 3 * marca, -1, .8 * Math.sin(T * 1.1));
      L.forEach((n, j) => surge(n, Z[j] * (1 + .24 * pend(t, TQ[j], 1, 15, 6))));
      tr(rua, B.s < .3 ? 'translate(-120 0) scale(.74)' : ''); casas.forEach((c, j) => { const q = TQ[j] + .14, u = ass(t - q, 9, .55); mostra(c.fora, !B.P.faixa && c.x - 92 > B.e); mostra(c.luz, t > q); tr(c.pano, `scale(1 ${Math.max(.24, .24 + .76 * u).toFixed(3)})`); surge(c.ok, t > q ? ass(t - q - .08, 11, .5) * (1 + .03 * Math.sin(T * 2 + j)) : 0); });
      fumo(T, 1);
    }
    return { V: Q.V, B, tamanho: Q.tamanho, render, DUR: 6.6 };
  }
  function marca(svg) {
    const Q = quadro(svg, postura), { B, cam } = Q; forma(cam, ret(-X, -X, 2 * X, 2 * X), 'ciano');
    const halo = G1(G1(cam, { transform: 'translate(10 -404)' })); V(halo, selo(0, 0, 326, 40), 'amarelo', [-24, -18], .8, { ate: 2.4 });
    const atras = G1(cam), nina = pessoa(cam, 'nina', { x: 6, y: YE - 4, k: K, vira: 1 });
    balcao(cam, 'amarelo');
    // o painel dela: a venda de cada dia
    const W = 270, H = 214, base = G1(cam, { transform: 'translate(-436 -18)' }); V(base, 'M-70 8L-40 -60H40L70 8Z', 'marrom', [-6, 0], .5); const tb = G1(base, { transform: 'translate(0 -150)' }), { tela } = tablet(tb, W, H); forma(tela, ret(-W / 2, -H / 2, W, 46), 'magenta'); forma(tela, redondo(-W / 2 + 18, -H / 2 + 16, 96, 14, 7), 'creme');
    const barras = [62, 88, 76, 112, 136].map((h, i) => { const x = -W / 2 + 26 + i * 46, g = G1(tela, { transform: `translate(${x} ${H / 2 - 18})` }); forma(g, ret(-3, 2, 40, 4), TOM.creme); const q = G1(g); forma(q, redondo(0, -h, 34, h + 6, 8), i === 4 ? 'laranja' : 'ciano'); return { q, h }; }); forma(tela, ret(-W / 2, H / 2 - 16, W, 16), 'creme');
    // aviso de pedido: sai de trás do tablet
    const av = G1(G1(cam, { transform: 'translate(-560 -318)' })); V(av, 'M-66 -56H66C84 -56 92 -46 92 -30V24C92 42 82 50 66 50H40L16 84L-2 50H-66C-84 50 -92 42 -92 24V-30C-92 -46 -84 -56 -66 -56Z', 'creme', [-8, -8], .6); { const g = G1(av, { transform: 'translate(-34 0)' }); V(g, 'M-24 -20H24L30 32H-30Z', 'magenta', [-5, -4], .7); risco(g, 'M-12 -18C-12 -42 12 -42 12 -18', 'choco', 6); } pincel(av, [[24, 0], [58, 0]], 11, 'laranja', { ini: 1, fim: 1 }); pincel(av, [[41, -17], [41, 17]], 11, 'laranja', { ini: 1, fim: 1 });
    const bj = G1(cam, { transform: 'translate(-92 40) scale(.98)' }); combo(bj); const naMesa = G1(cam, { transform: 'translate(36 26) scale(.86)' }); cafeGelo(naMesa);
    // o braço fica atrás do balcão e o copo passa na frente dele: três camadas que andam juntas
    const acima = () => recorte(cam, ret(-X, -X, 2 * X, X)), solto = G1(cam); segura(solto, ELENCO.nina, 0, 0, q => cafeGelo(G1(q, { transform: 'translate(70 118) scale(-1.387 1.387)' })), { alto: 1, rot: -2, ate: 118 });
    const br = [...solto.children].map((n, i) => { const g = G1(i === 1 ? cam : acima()); g.append(n); return g; }); solto.remove();
    const ES = estalo(cam, 36, -190, 104, 10, ['creme', 'magenta']); atras.append(cam.lastElementChild); // atrás dela: na frente, um risco cruzava o pescoço
    const TP = 1.35, TA = 2.35, TN = 2.9, DUR = 6;
    function render(t, T = t) {
      const ar = Math.sin(T * 1.7), leva = suaviza((t - .25) / (TP - .25)), larga = suaviza((t - TP - .12) / .6), volta = t > DUR ? (T - DUR) % 8 : 0, novo = t > DUR ? pulso(volta, 3.4, 3.6, 5.6, 5.9) : 0, ouve = Math.max(pulso(t, TA + .02, TA + .25, 4.5, 4.9), novo), ri = t > TN && t < 5.2 || novo > .5;
      tr(halo, `rotate(${f(T * 2)})`); nina.vivo((T + 1.3) % 5.6, { cab: 7 * leva * (1 - larga) - 5 * ouve + 1.2 * Math.sin(T * 1.15), dy: 2.2 * ar + 5 * leva * (1 - larga) - 6 * pulso(t, TN, TN + .15, TN + .3, TN + .6), rot: .8 * ouve, ri, ir: [(4 + 3 * leva) * (1 - larga) + 9 * ouve - 1, 8 * (1 - larga) + 4 * ouve], so: -7 * ouve, solto: 1.5 * ar }, 4.2);
      const x = entre(150, 62, leva) + 60 * larga, y = entre(-236, -28, leva) - 60 * larga * (1 - larga) * 2 + 420 * larga * larga; br.forEach((g, i) => { mostra(g, i === 1 ? t < TP : t < TP + .8); poe(g, x, y, -1, entre(-6, 0, leva) + 10 * larga); }); mostra(naMesa, t >= TP);
      ES(t - TP); tr(bj, `translate(-92 ${f(40 + 3 * pend(t, TP, 1, 18, 8))}) scale(.98)`);
      barras.forEach(({ q }, i) => { const a = i < 4 ? ass(t - .5 - i * .16, 8, .7) : .52 * ass(t - 1.15, 8, .7) + .48 * ass(t - TA - .1, 8, .5) + .03 * novo; tr(q, `scale(1 ${Math.max(.02, a).toFixed(3)})`); });
      const u = t < DUR ? ass(t - TA, 10, .5) * (1 - rampa(t, 5.2, 5.5)) : novo; surge(av, B.P.faixa ? 0 : u); tr(tb, `translate(0 ${f(-150 - 4 * pend(t, TA, 1, 20, 7))})`);
    }
    return { V: Q.V, B, tamanho: Q.tamanho, render, DUR };
  }
  CENAS.painel = (svg, qs) => (qs.get('quem') === 'marca' ? marca : organizacao)(svg);
})();
