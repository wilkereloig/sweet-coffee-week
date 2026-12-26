// As 12 histórias de Curiosidades: um objeto por história, o que ela conta (Wilker, 25/12/2026: "planejar melhor a página inteira").
// Base no (0, 0), cabe em 220 × 220. Seis já eram da linha dos anos (edicoes/objetos.js). Só vira imagem: scripts/animacoes/quadros-curiosidades.mjs.
const OBJETOS_HISTORIA = {
  '2016': OBJETOS_EDICAO['2016'],
  '2017.1': OBJETOS_EDICAO['2017.1'],
  // o Sweet Gift
  '2017.2': g => {
    V(g, redondo(-82, -122, 164, 122, 12), 'magenta', [-14, -10], .8); const c = recorte(g, redondo(-82, -122, 164, 122, 12)); forma(c, ret(-19, -130, 38, 140), 'amarelo'); forma(c, ret(11, -130, 8, 140), TOM.amarelo, { opacity: .5 }); projeta(c, redondo(-82, -122, 164, 122, 12), ret(-90, -130, 180, 18), [0, 8], TOM.magenta, { borra: 5, k: .6 });
    V(g, redondo(-96, -154, 192, 42, 12), 'magenta', [-10, -8], .7); V(g, ret(-21, -154, 42, 42), 'amarelo', [-5, -4], .5);
    [[-1, 'M-6 -152C-30 -214 -92 -216 -88 -180C-86 -156 -44 -148 -6 -152Z'], [1, 'M6 -152C30 -214 92 -216 88 -180C86 -156 44 -148 6 -152Z']].forEach(([l, d]) => { V(g, d, 'amarelo', [-8, -7], .8); forma(recorte(g, d), `M${l * 14} -157C${l * 32} -186 ${l * 66} -194 ${l * 68} -178C${l * 66} -164 ${l * 40} -156 ${l * 14} -157Z`, TOM.amarelo); });
    V(g, redondo(-17, -170, 34, 28, 11), 'amarelo', [-5, -5], .6);
  },
  // o prêmio que o público pediu
  '2019.1': g => {
    V(g, redondo(-54, -26, 108, 26, 8), 'roxo', [-8, -5], .7); V(g, 'M-17 -26C-13 -48 -11 -58 -11 -76H11C11 -58 13 -48 17 -26Z', 'amarelo', [-5, -3], .6); V(g, redondo(-32, -40, 64, 16, 7), 'amarelo', [-6, -4], .6);
    [[-1], [1]].forEach(([l]) => { risco(g, `M${l * 62} -184C${l * 118} -190 ${l * 112} -112 ${l * 44} -108`, TOM.amarelo, 19); risco(g, `M${l * 62} -186C${l * 114} -190 ${l * 108} -116 ${l * 44} -111`, 'amarelo', 13); });
    const d = 'M-76 -208H76C78 -130 52 -72 0 -72C-52 -72 -78 -130 -76 -208Z'; V(g, d, 'amarelo', [-18, -10], .9); edBrilho(g, [[-54, -186], [-52, -150], [-38, -118]], 11, '#FFF3BE', 1); V(g, redondo(-84, -218, 168, 20, 10), 'amarelo', [-8, -4], .6); V(g, coracao(4, -142, 30), 'magenta', [-6, -6], .7);
  },
  // o chá de desaniversário
  '2019.2': pai => {
    const g = G1(pai, { transform: 'translate(-3 0) scale(.94)' }); risco(g, 'M70 -118C126 -128 128 -46 62 -48', TOM.ciano, 25); risco(g, 'M70 -121C120 -128 122 -50 62 -51', 'ciano', 17);
    V(g, 'M-58 -72C-84 -78 -84 -112 -112 -134L-94 -146C-66 -132 -56 -112 -44 -106Z', 'ciano', [-6, -6], .7); const d = 'M-78 -72C-78 -118 -46 -140 0 -140C46 -140 78 -118 78 -72C78 -34 52 -12 34 -8H-34C-52 -12 -78 -34 -78 -72Z'; V(g, d, 'ciano', [-18, -14], .9);
    const c = recorte(g, d); [[-50, -92], [-18, -116], [18, -92], [50, -112], [-34, -52], [0, -64], [36, -48], [-62, -56], [66, -76], [0, -26]].forEach(([x, y]) => forma(c, oval(x, y, 7.5), 'creme')); edBrilho(g, [[-60, -76], [-52, -106], [-28, -124]], 8, LUZ.ciano, .9);
    V(g, redondo(-44, -14, 88, 14, 7), 'ciano', [-6, -3], .6); V(g, 'M-46 -138C-40 -166 40 -166 46 -138C24 -130 -24 -130 -46 -138Z', 'magenta', [-8, -6], .8); V(g, oval(0, -172, 13), 'amarelo', [-4, -4], .6);
    [[-14, 6], [16, -5]].forEach(([x, k]) => pincel(g, [[x, -194], [x + k, -204], [x - k, -214], [x + k * .4, -224]], 6, '#FFFFFF', { pico: .5, at: { opacity: .55 } }));
  },
  // o combo que foi até a casa das pessoas
  '2020.1': g => {
    [[-22, TOM.caramelo], [0, '#F0CFA0']].forEach(([dx, c]) => risco(g, `M${-34 + dx * .4} ${-150 + dx * .3}C${-34 + dx * .4} -214 ${34 + dx * .4} -214 ${34 + dx * .4} ${-150 + dx * .3}`, c, 11));
    const d = 'M-76 -156L-68 0H68L76 -156Z'; V(g, d, '#D9A06A', [-16, -8], .8); const c = recorte(g, d); forma(c, 'M46 -170L38 10H90V-170Z', TOM['#D9A06A'], { opacity: .55 }); let b = 'M-80 -170'; for (let i = 0; i <= 14; i++) b += `L${-78 + i * 11.2} ${i % 2 ? -154 : -145}`; forma(c, b + 'L80 -170Z', '#F0CFA0');
    V(g, redondo(-42, -108, 78, 70, 10), 'creme', [-7, -6], .6); V(g, coracao(-3, -76, 22), 'magenta', [-5, -5], .6);
    const q = G1(g, { transform: 'translate(62 0) rotate(3)' }), k = 'M-33 -92L-25 0H25L33 -92Z'; V(q, k, 'gelo', [-7, -6], .7); forma(recorte(q, k), ret(-40, -66, 80, 38), 'ciano'); V(q, redondo(-38, -106, 76, 17, 7), 'magenta', [-5, -4], .6);
  },
  // o tapete da premiação
  '2020.2': g => {
    V(g, 'M-34 -150H34L104 0H-104Z', 'morango', [-14, -6], .8); [[-1], [1]].forEach(([l]) => risco(g, `M${l * 27} -148L${l * 88} -4`, '#FFB0B0', 4, { opacity: .7 }));
    [[-84, -10, 1], [84, -10, 1]].forEach(([x, y]) => { V(g, redondo(x - 25, y - 11, 50, 19, 9), 'amarelo', [-5, -3], .7); V(g, redondo(x - 6.5, y - 150, 13, 142, 5), 'amarelo', [-4, -2], .6); V(g, redondo(x - 12, y - 160, 24, 14, 6), 'amarelo', [-4, -2], .6); V(g, oval(x, y - 176, 17), 'amarelo', [-5, -5], .8); });
    risco(g, 'M-78 -148C-46 -84 46 -84 78 -148', TOM.roxo, 21); risco(g, 'M-78 -151C-46 -87 46 -87 78 -151', 'roxo', 15); risco(g, 'M-68 -140C-40 -92 14 -88 44 -112', LUZ.roxo, 4, { opacity: .8 });
  },
  '2021.2': g => ed(g, 12, -26, 1.14, q => edCaju(q), { larg: 0, rot: -12 }),
  '2022': OBJETOS_EDICAO['2022'],
  // o passaporte carimbado
  '2023': pai => {
    const g = G1(pai, { transform: 'translate(-6 -2) scale(.94)' }), q = G1(g, { transform: 'translate(24 -4) rotate(9)' }); V(q, redondo(-66, -186, 140, 186, 12), 'creme', [-10, -10], .6); forma(q, 'M52 -172H58V-14H52Z', TOM.creme, { opacity: .7 }); risco(q, oval(42, -42, 26), 'magenta', 6, { opacity: .9 }); risco(q, 'M28 -42L39 -31L57 -54', 'magenta', 7, { opacity: .9 });
    const p = G1(g, { transform: 'translate(-14 -8) rotate(-8)' }), d = redondo(-70, -194, 136, 190, 12); V(p, d, 'ciano', [-12, -10], .8); const c = recorte(p, d); forma(c, ret(-70, -200, 15, 210), TOM.ciano, { opacity: .55 });
    risco(p, oval(6, -118, 40), 'amarelo', 7); risco(p, oval(6, -118, 17, 40), 'amarelo', 5.5); risco(p, 'M-34 -118H46M-28 -138H40M-28 -98H40', 'amarelo', 5.5); [[-30, -48, 72], [-14, -30, 40]].forEach(([x, y, w]) => forma(p, redondo(x, y, w, 9, 4), 'amarelo'));
  },
  '2024': OBJETOS_EDICAO['2024'],
  // a memória
  '2026.1': pai => [[26, -2, 11, 'ciano', q => ed(q, 0, -66, .42, z => xicara(z, 0, 0, 1, 'magenta', { pires: false }), { larg: 0 })], [-20, -6, -9, 'rosa', q => ed(q, 0, -66, .42, edVeludo, { larg: 0 })]].forEach(([x, y, r, cor, dentro]) => {
    const p = G1(pai, { transform: `translate(${x * .94 - 3} ${y}) rotate(${r}) scale(.94)` }); V(p, redondo(-66, -178, 132, 176, 7), 'gelo', [-9, -9], .6); const d = redondo(-54, -166, 108, 110, 4); V(p, d, cor, [-9, -9], .6); dentro(recorte(p, d)); forma(p, redondo(-34, -36, 68, 8, 4), '#C9813F', { opacity: .6 });
  }),
};
