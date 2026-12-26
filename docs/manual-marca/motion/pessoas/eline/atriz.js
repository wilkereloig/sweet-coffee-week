// Eline como atriz (25/12, Wilker: "novas expressões, visual e roupas para a Eline"). O rosto é o aprovado, sem mudar um traço:
// eline-coque.js desenha, rostoEline() mexe. Aqui trocam a roupa, o cabelo e a expressão. lugar(x, y) = o olho, como em pessoa().
// Ela é desenhada olhando para a esquerda, com a pinta do lado certo: nunca espelhar; a cena é que se arruma em volta dela.
// Coordenadas da roupa: as de eline-coque.js (0 a 1000; pescoço em 431–603 × 640–900). Usa filme.js (tr, G1, pisca, mostra).
PELES.eline = { b: PE.b, s: PE.s, f: PE.f, l: PE.l, r: PE.r };
const MEL = '#C98549'; // a mecha clara das pontas
/* ---------- roupas ---------- */
const dobras = (c, cor, L, w = 15) => riscos(c, L, w, TOM[cor], { pico: .4 });
const ROUPA_ELINE = {
  // blazer aberto sobre gola alta: a Eline que prova e anota
  // `lapela` de outra cor e `laco` (a gravata-borboleta) fazem dele o smoking da apresentadora do Sweet Awards
  blazer: (g, cor = 'ciano', dentro = 'creme', lapela = cor, laco) => {
    const dD = 'M414 804C470 832 560 832 614 798C618 848 634 888 694 912L790 960V1540H240V960L300 912C390 892 412 858 414 804Z'; corpo(g, dD, dentro, TOM[dentro], [14, -10], { k: .85 }); const cd = recorte(g, dD);
    pincel(cd, [[404, 880], [470, 906], [560, 904], [630, 872]], 9, TOM[dentro], { pico: .5 }); [[452, 822], [486, 830], [520, 832], [556, 828], [588, 818]].forEach(([x, y]) => pincel(cd, [[x, y + 8], [x + 1, y + 30], [x - 1, y + 58]], 5, TOM[dentro], { pico: .5 }));
    const E = 'M354 886C318 910 262 922 216 942C170 962 140 1004 124 1062C106 1130 100 1220 92 1540H486C470 1330 420 1180 382 1070C364 1010 356 950 354 886Z', D = 'M678 882C716 906 768 920 812 940C856 962 884 1004 900 1062C918 1130 924 1220 932 1540H520C540 1330 606 1180 648 1070C668 1010 676 946 678 882Z';
    [E, D].forEach(d => { projeta(cd, dD, d, [d === E ? 9 : -9, 6], TOM[dentro], { borra: 16, k: .8 }); corpo(g, d, cor, TOM[cor], [14, -13], { k: .85 }); });
    const cE = recorte(g, E), cD = recorte(g, D); dobras(cE, cor, [[[214, 1040], [240, 1150], [226, 1320]], [[140, 1100], [168, 1180], [160, 1290]]]); dobras(cD, cor, [[[812, 1040], [788, 1150], [800, 1320]], [[890, 1100], [858, 1180], [866, 1290]]]);
    const lE = 'M354 882C316 900 292 930 282 970L328 1006L306 1040C340 1120 402 1226 470 1310C444 1196 398 1080 376 1000C362 956 354 920 354 882Z', lD = 'M678 878C716 896 742 926 752 966L706 1002L728 1036C700 1118 636 1226 564 1310C592 1196 636 1080 658 998C672 954 678 918 678 878Z';
    projeta(cE, E, lE, [-9, 9], TOM[cor], { borra: 13, k: .8 }); projeta(cD, D, lD, [9, 9], TOM[cor], { borra: 13, k: .8 }); corpo(cE, lE, lapela, TOM[lapela], [-9, -9], { k: .6, luz: .8 }); corpo(cD, lD, lapela, TOM[lapela], [10, -9], { k: .7, luz: .7 });
    if (laco) { const n = G1(g, { transform: 'translate(516 930) rotate(-2)' }), T = TOM[laco]; [-1, 1].forEach(l => { const a = `M${8 * l} -14C${40 * l} -50 ${84 * l} -62 ${104 * l} -44C${112 * l} -14 ${112 * l} 18 ${104 * l} 46C${84 * l} 62 ${40 * l} 48 ${8 * l} 16Z`; projeta(recorte(g, dD), dD, a, [0, 8], TOM[dentro], { borra: 10, k: .5 }); corpo(n, a, laco, T, [8, -9], { k: .8 }); pincel(recorte(n, a), [[78 * l, -16], [48 * l, -6], [18 * l, 0]], 8, T, { pico: .4 }); }); corpo(n, redondo(-20, -24, 40, 48, 15), laco, T, [6, -7], { k: .7 }); }
  },
  // manga bufante e decote cruzado: a blusa aprovada, na cor que a cena pede
  bufante: (g, cor = 'magenta') => {
    const d = uneE([[70, 1540], [76, 1190], [90, 1080], [120, 1000], [165, 942], [215, 920], [248, 919], [277, 927]], [[277, 927], [320, 914], [356, 898]], [[356, 898], [410, 990], [486, 1090]], [[486, 1090], [580, 1000], [682, 902]], [[682, 902], [718, 922], [755, 937]], [[755, 937], [800, 932], [856, 944], [903, 1008], [925, 1090], [932, 1180], [928, 1540]], [[928, 1540], [70, 1540]]), es = TOM[cor];
    corpo(g, d, cor, es, [12, -14], { k: .9 }); const c = recorte(g, d); [[[277, 927], [262, 1000], [246, 1100], [244, 1400]], [[755, 937], [730, 1010], [708, 1120], [704, 1400]]].forEach((p, i) => { pincel(c, p, 9, es, { pico: .3 }); mancha(c, i ? 742 : 274, 1130, 32, 170, LUZ[cor], .55); });
    [[[272, 934], [212, 962], [156, 1034]], [[266, 950], [244, 1030], [186, 1110]], [[758, 944], [824, 970], [872, 1042]], [[744, 964], [764, 1036], [808, 1104]]].forEach(p => pincel(c, p, 20, es, { pico: .45 })); pincel(c, [[336, 908], [390, 1006], [470, 1108]], 5, es); pincel(c, [[704, 912], [606, 1010], [500, 1112]], 5, es);
  },
  // camiseta listrada e crachá: a Eline da organização
  listrada: (g, cor = 'magenta', fita = 'ciano') => {
    const d = 'M322 904C276 926 216 938 176 968C136 1000 118 1070 108 1160L92 1540H934L922 1160C912 1070 896 1000 858 966C818 936 760 924 712 896C664 984 392 992 322 904Z'; corpo(g, d, 'creme', TOM.creme, [14, -13], { k: .85 }); const c = recorte(g, d);
    for (let i = 0; i < 9; i++) pincel(c, [[70, 1030 + i * 68], [300, 1012 + i * 68], [520, 1032 + i * 68], [740, 1010 + i * 68], [950, 1026 + i * 68]], 25, cor, { ini: 1, fim: 1 }); grao(c, d, TOM.creme, (x, y) => .55 * rampa(Math.abs(x - 500), 270, 420), { r: [1, 2.2] });
    [[[236, 1050], [252, 1180], [242, 1400]], [[790, 1050], [774, 1180], [782, 1400]]].forEach(p => pincel(c, p, 10, TOM.creme, { pico: .4 })); pincel(g, [[322, 906], [400, 962], [516, 976], [640, 958], [712, 898]], 15, cor, { ini: .9, fim: .9 });
    pincel(g, [[352, 916], [420, 1040], [500, 1164]], 17, fita, { ini: 1, fim: 1 }); pincel(g, [[676, 908], [610, 1040], [516, 1164]], 17, fita, { ini: 1, fim: 1 });
    const cr = G1(g, { transform: 'translate(508 1236) rotate(-3)' }); forma(cr, redondo(-68, -58, 148, 190, 18), TOM.creme); corpo(cr, redondo(-74, -64, 148, 190, 18), 'branco' in COR ? 'branco' : '#FFFFFF', TOM.creme, [-8, -8], { k: .5 }); forma(cr, redondo(-20, -76, 40, 24, 8), 'choco'); forma(cr, selo(0, 8, 40, 16), 'amarelo'); [[74, 78], [98, 50]].forEach(([y, w]) => forma(cr, redondo(-w / 2, y, w, 11, 5), 'choco'));
  },
};
/* ---------- cabelo solto ---------- */
// ondas longas presas atrás da orelha: o alto da cabeça continua o aprovado. Coordenadas da foto (as da cabeça).
function soltaEline(P, atras, frente) {
  const fio = (c, L, cor, w, o) => L.forEach(p => pincel(c, p, w, cor, { pico: .5, ini: .12, fim: .08, ...o }));
  const dT = suave([[470, 130], [320, 180], [246, 320], [214, 470], [186, 610], [172, 760], [168, 900], [128, 1030], [120, 1160], [300, 1240], [520, 1050], [720, 1050], [880, 1250], [990, 1170], [986, 1030], [952, 900], [946, 760], [914, 620], [880, 470], [856, 340], [790, 200], [650, 120]]); corpo(atras, dT, CAB.b, CAB.s, [-16, 10], { k: .9 }); const ct = recorte(atras, dT);
  fio(ct, [[[812, 440], [862, 600], [900, 760], [904, 900], [950, 1050]], [[776, 560], [820, 720], [852, 860], [858, 1010]], [[214, 640], [196, 780], [196, 900], [156, 1050]]], CAB.l, 11);
  // as duas mechas que caem na frente do ombro: onda larga, clareando até a ponta
  const dE = suave([[250, 690], [206, 790], [196, 900], [150, 1010], [110, 1130], [122, 1260], [164, 1370], [168, 1470], [232, 1560], [322, 1580], [352, 1490], [346, 1390], [384, 1280], [380, 1160], [346, 1060], [348, 950], [330, 850], [306, 750]]), dD = suave([[724, 610], [698, 740], [706, 870], [690, 1000], [708, 1130], [690, 1250], [706, 1370], [742, 1470], [790, 1580], [890, 1590], [944, 1500], [948, 1380], [992, 1270], [1004, 1140], [966, 1010], [956, 880], [944, 750], [886, 620], [812, 500], [764, 500]]);
  [[dE, [-13, 8], 0], [dD, [-15, 8], 1]].forEach(([d, o, lado]) => {
    corpo(frente, d, CAB.b, CAB.s, o, { k: .85 }); const c = recorte(frente, d);
    grao(c, d, CAB.l, (x, y) => .95 * rampa(y, 1080, 1520), { r: [1.2, 3] });
    if (lado) {
      fio(c, [[[806, 560], [862, 690], [888, 830], [896, 960], [936, 1100], [926, 1240], [884, 1370], [884, 1520]]], CAB.l, 34); fio(c, [[[752, 640], [776, 780], [766, 920], [780, 1060], [766, 1200], [782, 1330], [824, 1480]]], CAB.l, 26);
      fio(c, [[[826, 640], [872, 780], [882, 920], [916, 1070], [908, 1220], [862, 1350], [862, 1500]], [[768, 900], [776, 1040], [758, 1180], [774, 1320], [806, 1450]], [[946, 1100], [950, 1230], [914, 1360], [908, 1500]]], MEL, 13); fio(c, [[[784, 570], [824, 720], [830, 880], [846, 1030], [838, 1180], [824, 1310], [842, 1470]]], CAB.s, 9);
    } else {
      fio(c, [[[272, 740], [262, 860], [252, 980], [200, 1100], [186, 1220], [226, 1350], [234, 1500]]], CAB.l, 30); fio(c, [[[316, 880], [316, 1010], [330, 1140], [322, 1270], [294, 1390], [296, 1520]]], CAB.l, 22);
      fio(c, [[[238, 900], [220, 1010], [168, 1130], [160, 1240], [198, 1360], [210, 1480]], [[296, 1000], [302, 1130], [296, 1260], [268, 1380], [276, 1510]]], MEL, 12); fio(c, [[[288, 800], [286, 940], [266, 1080], [252, 1220], [262, 1360], [262, 1490]]], CAB.s, 8);
    }
  });
}
/* ---------- a atriz ---------- */
// boca: '' (a aprovada, sorri de -1 a 1) · 'morde' · 'riso'. abre = quanto a mordida abriu. fecha = pálpebra 0 a 1. masc = mastigando 0 a 1, no passo mj (-1 a 1)
function atrizEline(pai, { k = .78, roupa = ['blazer'], cabelo = 'coque' } = {}) {
  const fora = G1(pai), base = G1(fora); let P, R, gCoque, gCorpo, gCab, gFr, morde, riso;
  naEscala(k, () => {
    P = elineCoque(base); [...base.children].slice(0, 2).forEach(n => n.remove()); base.firstElementChild.dataset.ate = 1560; R = rostoEline(P); [P.xicara, P.mao].forEach(n => n.remove());
    const antes = alvo => { const g = G1(null); alvo.before(g); return g; }; gCoque = antes(P.coque); gCorpo = antes(P.pescoco); gCab = antes(P.cabeca); gCoque.append(P.coque); gCorpo.append(P.pescoco, P.blusa); gCab.append(P.cabeca); gFr = G1(null); gCab.before(gFr);
    const T = P.cabeca.getAttribute('transform');
    naEscala(.78125, () => { P.blusa.replaceChildren(); ROUPA_ELINE[roupa[0]](P.blusa, ...roupa.slice(1)); });
    if (cabelo === 'solto') naEscala(.78125 * .59, () => { P.coque.replaceChildren(); const fr = G1(gFr, { transform: T }); soltaEline(P, P.coque, fr); });
    naEscala(.78125 * .59, () => {
      const c = P.boca.parentNode, L = '#CB5B63', E = '#A33D4C', F = '#4A1420', poe = () => { const g = G1(null); P.boca.after(g); return g; };
      morde = poe(); forma(morde, 'M322 678C322 640 350 626 380 634C414 624 448 640 454 676C456 718 424 742 386 742C348 742 322 718 322 678Z', L); forma(morde, 'M322 678C322 640 350 626 380 634C414 624 448 640 454 676C430 660 346 660 322 678Z', E); { const d = 'M340 682C342 656 362 650 384 652C412 648 434 658 437 681C437 708 414 722 387 722C360 722 340 708 340 682Z'; forma(morde, d, F); const q = recorte(morde, d); forma(q, 'M330 640H450V664C420 672 360 672 330 666Z', '#FFF8EF'); forma(q, oval(388, 726, 40, 20), '#C4505A'); }
      riso = poe(); forma(riso, 'M298 654C330 642 352 648 374 654C402 647 442 648 488 640C480 704 438 748 388 750C340 750 306 708 298 654Z', L); forma(riso, 'M298 654C330 642 352 648 374 654C402 647 442 648 488 640C484 660 476 668 466 672C420 684 350 686 316 678C306 672 300 664 298 654Z', E); { const d = 'M316 664C352 668 420 668 470 655C458 702 426 727 388 728C350 728 324 704 316 664Z'; forma(riso, d, F); const q = recorte(riso, d); forma(q, 'M300 640H490V676C440 696 350 698 312 688Z', '#FFF8EF'); forma(q, oval(388, 734, 46, 22), '#C4505A'); }
    });
  });
  const { OLHO, palpebra, boca, bo, covinha, queixo, sD, sE } = R, corpoTodo = gCoque.parentNode; // guardado agora: o palco.js põe grupos no meio
  return { P, fora, base, extra: gCab, lugar: (x, y) => tr(base, `translate(${f(x - 520 * .78125 * k)} ${f(y - 455 * .78125 * k)}) scale(${k})`),
    por({ cab = 0, dy = 0, rot = 0, fecha = 0, sorri = .2, ir = [0, 0], so = 0, duvida = 0, qual = '', abre = 1, masc = 0, mj = 0, solto = 0 }) {
      const H = cab, cabT = `translate(${f(-1.4 * H)} ${f(.7 * Math.abs(H))}) rotate(${H.toFixed(2)} 520 735)`; tr(gCab, cabT); tr(gCoque, cabT); tr(gFr, `rotate(${(H * .45).toFixed(2)} 520 735)`); tr(P.pescoco, `rotate(${(H * .5).toFixed(2)} 520 910)`); tr(corpoTodo, `scale(.78125) translate(0 ${f(dy)}) rotate(${rot.toFixed(2)} 500 1500)`);
      [[P.argolaD, 709, 610], [P.argolaE, 304, 626]].forEach(([n, x, y]) => n && tr(n, `rotate(${(-H * .8 + solto * 4).toFixed(2)} ${x} ${y})`));
      const S = qual === 'riso' ? 1 : sorri, dx = H * -.5, dyF = ir[1] * .25; palpebra(OLHO.olhoD, fecha, Math.max(0, .5 * S * (fecha > .5 ? 1 : .5))); palpebra(OLHO.olhoE, fecha, Math.max(0, .5 * S * (fecha > .5 ? 1 : .5)));
      const face = (n, a = 1, x = 0, y = 0, r = '') => tr(n, `translate(${f(dx * a + x)} ${f(dyF * a + y)})${r}`); for (const id in OLHO) { face(P[id]); tr(OLHO[id].iris, `translate(${f(ir[0])} ${f(ir[1])})`); }
      face(P.nariz, 1.35); mostra(bo, !qual); mostra(morde, qual === 'morde'); mostra(riso, qual === 'riso'); boca(S);
      face(bo, 1.1, 5 * masc * mj - 5 * duvida, 5 * masc * Math.abs(mj), ` translate(384 684) scale(${(1 - .16 * masc - .09 * masc * mj - .08 * duvida).toFixed(3)} ${(1 + .1 * masc * mj).toFixed(3)}) rotate(${(4 * duvida).toFixed(1)}) translate(-384 -684)`); const ab = ` translate(386 684) scale(${(.5 + .5 * abre).toFixed(3)}) translate(-386 -684)`; face(morde, 1.1, 0, 0, ab); face(riso, 1.1);
      face(P.pinta, 1.1, 3 * S, -4 * S); face(covinha, 1, 5 * S, -6 * S); face(queixo, 1, 0, 2 * S + (qual === 'morde' ? 12 : 0) + 4 * masc * Math.abs(mj));
      tr(sD, `translate(${f(dx)} ${f(dyF - so - 13 * duvida)}) rotate(${(-4 * duvida).toFixed(1)} 480 405)`); tr(sE, `translate(${f(dx)} ${f(dyF - so + 6 * duvida)}) rotate(${(5 * duvida).toFixed(1)} 280 412)`);
    },
    vivo(t, o = {}, ...L) { this.por({ ...o, fecha: Math.max(o.fecha || 0, pisca(t, ...L)) }); } };
}
