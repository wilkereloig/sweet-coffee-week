// A linha dos anos: um objeto por edição, o que resume o tema dela. Base no (0, 0), cabe em 220 × 220. Só vira imagem
// (scripts/animacoes/quadros-edicoes.mjs); não entra no site como desenho.
const OBJETOS_EDICAO = {
  '2016': g => ed(g, 0, 0, .84, edVeludo, { larg: 0 }),
  '2017.1': g => ed(g, 0, 0, 1.7, q => edOvinho(q, 'amarelo', 'magenta'), { larg: 0, rot: 6 }),
  '2017.2': g => ed(g, -6, 0, .88, edGlobo, { larg: 0 }),
  '2018.1': g => { ed(g, -14, 0, 1.02, q => xicara(q, 0, 0, 1, 'magenta', { pires: false }), { larg: 0 }); ed(g, -16, -146, 1, q => { V(q, coracao(0, 0, 34), 'rosa', [-7, -7], .8); edBrilho(q, [[-22, -10], [-20, -22], [-8, -26]], 6, LUZ.rosa); }, { larg: 0, rot: 8 }); },
  '2018.2': g => ed(g, 0, 0, .82, q => edPicole(q), { larg: 0, rot: 8 }),
  '2019.1': g => [['ciano', 0, -4], ['magenta', -58, 5], ['amarelo', -116, -6]].forEach(([c, y, x]) => macaron(g, x, y, c, 1.36)),
  '2019.2': g => { const q = G1(g, { transform: 'scale(.42)' }); let c; naEscala(.42, () => { c = castelo(q); }); c.prato.remove(); },
  '2020.1': g => ed(g, 12, 0, .56, edGramofone, { larg: 0 }),
  '2020.2': g => { let d = ''; for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14, R = i % 2 ? 84 : 110; d += `${i ? 'L' : 'M'}${f(R * Math.cos(a))} ${f(-104 + R * .96 * Math.sin(a))}`; } V(g, d + 'Z', 'laranja', [-8, -8], .5); ed(g, 0, -46, .62, q => edHamburguer(q), { larg: 0 }); },
  '2021.1': g => { V(g, 'M-34 0L-18 -40H18L34 0Z', 'creme', [-6, -4], .5); V(g, redondo(-104, -172, 208, 142, 20), 'creme', [-12, -10], .6); const d = redondo(-90, -158, 180, 114, 10); forma(g, d, 'morango'); const c = recorte(g, d); [-94, -46, 2, 50].forEach(x => forma(c, ret(x, -170, 24, 140), '#B80B2E')); V(g, oval(0, -103, 36), 'creme', [-6, -6], .5); forma(g, 'M-10 -120C-10 -123 -7 -124 -5 -122L17 -106C20 -104 20 -102 17 -100L-5 -84C-7 -82 -10 -83 -10 -86Z', 'morango'); },
  '2021.2': g => ed(g, -4, -16, 1.04, q => edCaju(q), { larg: 0, rot: -12 }),
  '2022': g => ed(g, 0, 0, .8, edPipoca, { larg: 0 }),
  '2023': g => { const q = G1(g, { transform: 'translate(-2 -100) rotate(-24) scale(1.12)' }); naEscala(1.12, () => edAviao(q)); },
  '2024': g => [['magenta', 0, 196, 0], ['ciano', -46, 176, 6], ['amarelo', -92, 188, -6], ['roxo', -138, 160, 8]].forEach(([c, y, w, x]) => { V(g, redondo(x - w / 2, y - 42, w, 42, 8), c, [-10, -7], .6); V(g, redondo(x - w / 2 + 12, y - 35, w - 12, 28, 4), 'creme', [-7, -5], .5); [0, 1, 2].forEach(k => forma(g, ret(x - w / 2 + 20, y - 28 + k * 7, w - 22, 2.4), TOM.creme)); }),
  '2025': g => { risco(g, 'M0 -196V-216', 'creme', 7); V(g, redondo(-15, -202, 30, 18, 5), 'amarelo', [-4, -3], .5); V(g, oval(0, -96, 94), '#C9B9E0', [-20, -18], .8); const c = recorte(g, oval(0, -96, 94)); for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const y = j * 21, R = Math.sqrt(Math.max(0, 94 * 94 - y * y)), a = i * .36 + (j % 2) * .05, k = Math.cos(a); if (k > .15) forma(c, redondo(R * Math.sin(a) - 9.5 * k, -96 + y - 8.5, 19 * k, 17, 2.5), ['#FFFFFF', 'ciano', 'magenta', '#EDE5F8', 'amarelo', '#C9B9E0', '#EDE5F8'][((i + 9) * 3 + (j + 9) * 5) % 7]); } },
  '2026.1': g => { V(g, coracao(0, -96, 104), 'morango', [-20, -18], .9); edBrilho(g, [[-80, -118], [-74, -162], [-38, -176]], 15, LUZ.morango, 1); },
  '2026.2': g => { ['magenta', 'laranja', 'amarelo', 'ciano', 'roxo'].forEach((c, i) => el(g, 'path', { d: `M${-102 + i * 17} -20A${102 - i * 17} ${102 - i * 17} 0 0 1 ${102 - i * 17} -20`, fill: 'none', stroke: COR[c], 'stroke-width': 18 })); [[-74, 4], [74, 8]].forEach(([x, s]) => edNuvem(g, x, 0, 40, 34, s).q.setAttribute('transform', `translate(${x} 0)`)); },
};
