// As quatro etapas do festival, na língua "Natal vira doce". Precisa de ../estilo-ilustracao/traco.js e pintura.js.
// O quadro acompanha o card: o que importa mora em x 40–760 e y 60–950 e nunca corta; céu e chão sobram para os lados.
function enquadra(svg) { const q = svg.parentElement, a = (q.clientWidth || 4) / (q.clientHeight || 5), H = Math.max(890, 660 / a), W = H * a, sobra = Math.max(0, H - 925), V = svg.V ??= {}; Object.assign(V, { x: 400 - W / 2, y: 505 - 445 - sobra * .72 - (Math.min(H, 925) - 890) / 2, W, H }); BORDA = Math.max(470, W / 2 + 70); svg.setAttribute('viewBox', `${f(V.x)} ${f(V.y)} ${f(W)} ${f(H)}`); return V; }
let BORDA = 470; // folga para o que entra e sai de um card para o outro
let VASTO = 0; // no filme, chão e céu seguem para os lados
const base = (svg, cor, fim = 1500) => { if (svg.tagName === 'svg') { enquadra(svg); forma(svg, `M-400 -900H1200V${fim}H-400Z`, cor); } return (at = {}, pai = svg) => el(pai, 'g', at); };
const solzao = (pai, x, y, r, cor, tom, lado) => { const d = selo(x, y, r); forma(pai, d, cor); grao(pai, d, tom, (a, b) => .62 * rampa(((a - x) * lado + (b - y) * .9) / r, .42, 1.35), { r: [1.1, 3] }); };

/* ---------------------------------------- 1 · o tema é lançado (Barreira do Inferno) */
function cenaTema(svg) {
  const g = base(svg, 'ciano', 930), sol = g(), chao = g(); solzao(sol, 400, 390, 286, 'laranja', TOM.laranja, 1);
  const mar = g({}, chao), dMar = linha(ondula('M-1100 812H1300', 46, 4.4)) + 'V1000H-1100Z'; forma(mar, dMar, 'roxo'); riscos(mar, [[[210, 838], [240, 832], [272, 838]], [[610, 836], [646, 830], [684, 836]], [[560, 850], [586, 846], [612, 850]], [[180, 852], [206, 848], [232, 852]]], 6, '#8A63BE');
  // Morro do Careca: a duna entre as duas matas, do outro lado da enseada
  const mo = g(VASTO ? {} : { transform: 'translate(196 -14)' }, chao), dMo = 'M-420 830C-330 740 -250 700 -150 676C-70 656 -10 652 40 668C110 690 150 742 208 780C240 802 268 812 300 818V850H-420Z'; corpo(mo, dMo, '#01809F', '#016580', [-16, -16], { k: .9 }); const mr = recorte(mo, dMo); corpo(mr, 'M22 650C48 654 62 664 66 676C60 712 74 742 92 772C104 794 110 812 108 852H-34C-24 806 2 780 8 742C12 712 8 676 22 650Z', 'amarelo', TOM.amarelo, [-14, -4], { k: .9 });
  riscos(mr, [[[-120, 700], [-104, 712], [-96, 730]], [[-60, 690], [-46, 704], [-42, 724]], [[110, 716], [126, 734], [130, 756]], [[150, 770], [168, 780], [176, 796]], [[-190, 740], [-172, 750], [-164, 770]]], 7, '#016580');
  const du = g({}, chao), d1 = 'M-1100 890C-900 836 -560 940 -300 912C-120 850 60 838 210 862C300 876 360 892 420 890C540 850 700 826 860 866C960 890 1040 900 1300 900V1700H-1100Z'; corpo(du, d1, 'amarelo', TOM.amarelo, [-10, -34], { k: .8, ate: 2.6, caixa: [-60 - VASTO, 820, 1100, 1120] });
  riscos(du, [[[-60, 900], [40, 876], [150, 884]], [[-20, 930], [70, 906], [170, 918]], [[620, 892], [720, 872], [830, 890]], [[660, 922], [750, 900], [850, 920]]], 8, TOM.amarelo, { pico: .4 });
  // coqueiros: cada folha é uma peça que enverga com o vento do foguete
  const PAL = [[86, 890, 1.02, 1], [716, 884, .86, -1]].map(([x, y, k, v]) => { const q0 = g({ transform: `translate(${x} ${y}) scale(${k * v} ${k})` }, chao), q = el(q0, 'g'), fr = []; naEscala(k, () => {
    const folha = (n, larg, cor, ner) => { const h = el(q, 'g'); fr.push(h); const p = document.createElementNS(NS, 'path'); p.setAttribute('d', suave(n, false)); const L = p.getTotalLength(); for (let i = 1; i < 15; i++) { const u = i / 15, a = p.getPointAtLength(L * u), b = p.getPointAtLength(Math.min(L, L * u + 4)), t = Math.atan2(b.y - a.y, b.x - a.x), c = larg * Math.pow(Math.sin(Math.PI * Math.min(1, .16 + u * .82)), .7); for (const s of [-1, 1]) { const w = t + s * .72; pincel(h, [[a.x, a.y], [a.x + c * .55 * Math.cos(w), a.y + c * .55 * Math.sin(w) + c * .04], [a.x + c * Math.cos(t + s * .5), a.y + c * Math.sin(t + s * .5) + c * .3]], 9.5, cor, { pico: .35, ini: .5, fim: .02 }); } } pincel(h, n, 6, ner, { pico: .2, ini: .8, fim: .1 }); };
    [[[20, -168], [4, -212], [-34, -232], [-76, -224]], [[20, -168], [34, -214], [66, -234], [104, -226]], [[20, -168], [24, -206], [16, -236], [2, -256]]].forEach(n => folha(n, 30, 'marrom', '#96502F'));
    corpo(q, 'M-12 8C-14 -56 -4 -120 13 -170L29 -166C17 -114 13 -56 18 8Z', 'choco', TOM.choco, [-5, 0], { k: .5 }); for (let i = 0; i < 8; i++) pincel(q, [[-10 + i * 2.5, -12 - i * 20], [1 + i * 2.6, -6 - i * 20], [13 + i * 1.8, -13 - i * 20]], 4.5, '#96502F');
    [[[20, -168], [-24, -200], [-74, -188], [-100, -140]], [[20, -168], [62, -204], [108, -190], [128, -142]], [[20, -168], [52, -172], [84, -148], [92, -104]], [[20, -168], [-12, -170], [-42, -144], [-50, -102]]].forEach(n => folha(n, 38, 'choco', '#7A3820'));
    [[9, -158], [28, -156], [18, -146]].forEach(([a, b]) => corpo(q, oval(a, b, 10), 'marrom', TOM.choco, [-3, -3], { k: .6 }));
  }); return { q, fr }; });
  // o rastro é sorvete de máquina
  const ras = g(), RS = [[404, 936, 272, 96, -3, 12], [386, 830, 198, 76, 5, 10], [418, 744, 146, 62, -6, 9], [388, 670, 108, 52, 7, 8], [418, 608, 74, 42, -8, 7]].map(c => { const q = el(ras, 'g'); camada(q, ...c); return { q, x: c[0], y: c[1] + c[3] }; });
  const nuv = g(), PU = [], chN = el(nuv, 'g'); [[52, 958, 98], [748, 952, 104], [198, 984, 86], [610, 982, 90], [400, 1010, 120]].forEach(([x, y, r], i) => { const d = suave(Array.from({ length: 12 }, (_, j) => { const a = j / 12 * 6.283 + i, R = r * (j % 2 ? 1 : .9); return [x + R * Math.cos(a), y + R * .78 * Math.sin(a)]; })), q = el(nuv, 'g'); PU.push({ q, x, y: y + r * .7, a: [.5, .56, .68, .74, .38][i] }); corpo(q, d, 'creme', TOM.creme, [-r * .16, -r * .2], { k: .85 }); pincel(q, [[x - r * .5, y - r * .1], [x - r * .25, y - r * .42], [x + r * .12, y - r * .4]], 8, '#FFFFFF'); }); forma(chN, 'M-300 1000H1100V1700H-300Z', 'creme'); [[120, 1120, 150], [470, 1150, 170], [760, 1110, 130], [280, 1260, 160], [640, 1280, 170]].forEach(([x, y, r]) => pincel(chN, [[x - r * .6, y + r * .2], [x - r * .3, y - r * .26], [x + r * .2, y - r * .3], [x + r * .62, y + r * .1]], 13, TOM.creme, { pico: .6 }));
  // o foguete é uma casquinha de ponta-cabeça, com a ponta mergulhada em calda
  const fo = g(), a = el(fo, 'g');
  corpo(a, 'M300 396C216 434 156 522 154 646C200 590 254 566 330 552Z', 'magenta', TOM.magenta, [-14, -14]); corpo(a, 'M500 396C584 434 644 522 646 646C600 590 546 566 470 552Z', 'magenta', TOM.magenta, [-30, -12]); pincel(a, [[282, 424], [214, 484], [178, 580]], 11, '#FF6FA6', { pico: .4 }); pincel(a, [[520, 424], [580, 480], [612, 550]], 7, '#FF6FA6', { pico: .3 });
  const R = y => 120 * Math.pow(lim((y - 118) / 422), .62), dF = suave([...[122, 150, 200, 270, 350, 440, 540].map(y => [400 + R(y), y]), [400, 562], ...[540, 440, 350, 270, 200, 150, 122].map(y => [400 - R(y), y])]), w = el(a, 'g'); corpo(w, dF, DOURADO, TOM.dourado, [-46, -4], { k: .95, ate: 2.6 });
  const cw = recorte(w, dF), sulco = (s, c, l, dx) => { for (let i = -7; i < 8; i++) { const pts = []; for (let y = 130; y <= 566; y += 18) { const u = i * .42 + s * (y - 130) / 210; if (Math.abs(u) < 1.38) pts.push([400 + R(y) * Math.sin(u) + dx, y + 16 * Math.cos(u) - 12 + dx]); } if (pts.length > 2) risco(cw, suave(pts, false), c, l); } };
  sulco(1, TOM.dourado, 7, 0); sulco(-1, TOM.dourado, 7, 0); sulco(1, '#FFD27A', 2.6, -4); sulco(-1, '#FFD27A', 2.6, -4);
  const cal = 'M400 104C430 104 470 190 488 262C480 268 474 262 468 250C462 240 452 246 454 262C458 292 450 306 438 304C426 302 428 282 424 262C420 246 408 246 406 262C404 280 408 292 396 294C384 294 386 274 380 256C374 244 364 248 364 266C366 300 362 330 346 330C332 330 336 300 336 276C334 260 322 262 314 268C332 190 370 104 400 104Z'; corpo(a, cal, 'choco', TOM.choco, [-20, -6], { k: .5 }); pincel(a, [[384, 140], [362, 180], [346, 232]], 12, '#8A3F20', { pico: .5 }); pincel(a, [[349, 296], [347, 310], [349, 320]], 6, '#8A3F20'); pincel(a, [[404, 124], [418, 146], [428, 172]], 5, '#8A3F20');
  // granulado na calda
  [[398, 150, 40, 'amarelo'], [420, 196, -30, 'ciano'], [382, 208, 70, 'magenta'], [446, 236, 60, 'amarelo'], [402, 236, 10, 'creme'], [358, 240, -50, 'ciano'], [436, 170, 85, 'magenta']].forEach(([x, y, r, c]) => risco(a, `M${x} ${y}l${f(11 * Math.cos(r / 57.3))} ${f(11 * Math.sin(r / 57.3))}`, c, 6.5));
  projeta(a, dF, 'M276 500C340 520 460 520 524 500L526 546C460 566 340 566 274 546Z', [0, -16], TOM.dourado, { borra: 10, k: .8 });
  corpo(a, 'M276 500C340 520 460 520 524 500L526 546C460 566 340 566 274 546Z', 'magenta', TOM.magenta, [-40, -4], { k: .8 }); pincel(a, [[290, 520], [330, 530], [372, 533]], 8, '#FF6FA6');
  corpo(a, 'M318 550C370 560 430 560 482 550L506 592C510 600 504 606 494 608C434 616 366 616 306 608C296 606 290 600 294 592Z', 'choco', TOM.choco, [-34, -3], { k: .4 }); riscos(a, [[[330, 562], [320, 582], [312, 600]], [[366, 566], [362, 588], [358, 608]], [[400, 566], [400, 588], [400, 610]]], 7, 'marrom');
  corpo(a, oval(400, 398, 74), 'creme', TOM.creme, [-9, -9], { k: .5 }); forma(a, oval(400, 398, 56), 'roxo'); forma(a, oval(405, 404, 54), '#7A50B4', { opacity: .0 }); for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6 + .26; forma(a, oval(400 + 65 * Math.cos(t), 398 + 65 * Math.sin(t), 4), TOM.dourado); }
  const co = el(a, 'g'); corpo(co, coracao(400, 401, 35), 'magenta', TOM.magenta, [-6, -6]); pincel(co, [[376, 390], [380, 376], [392, 375]], 7, 'creme'); pincel(a, [[356, 384], [370, 360], [394, 350]], 8, '#FFFFFFAA', { pico: .5 });
  // areia que o jato levanta
  const po = g(), rp = sorte(3), PO = Array.from({ length: 16 }, (_, i) => { const q = forma(po, oval(0, 0, 5 + rp() * 7), ['amarelo', 'creme', 'amarelo'][i % 3]), v = i % 2 ? 1 : -1; return { q, x: 400 + v * (60 + rp() * 120), vx: v * (120 + rp() * 330), vy: 420 + rp() * 460, a: .86 + rp() * .3 }; });
  const LIGA = !VASTO && svg.V, sai = LIGA && voo(g(), [[400, 402], [452, 236], [560, 160], [690, 210], [820, 330], [BORDA + 420, 400]], { w: 24 });
  return { partes: { sol, chao, ras, nuv, fo, co }, DUR: 4.3, liga: LIGA && { sai: cruza(sai.em, t => (t - 2.35) / .85, LIGA.x + LIGA.W, 2.35) }, render(t) {
    // esforço (abaixa e treme), arranque (estica), chegada (passa do ponto e assenta)
    const an = E(t, .2, .8) * (1 - E(t, .84, 1.02)), x = t - .86, s = massa(x, 3.5, .6), v = x > 0 ? (massa(x + .02, 3.5, .6) - massa(x - .02, 3.5, .6)) / .04 : 0, fim = E(t, 3.6, 4.3), dy = 356 * (1 - (s + (1 - s) * fim)) + 20 * an;
    const tre = t > .2 && t < 1.6 ? 4.4 * Math.sin(t * 78) * E(t, .2, .75) * (1 - E(t, 1.05, 1.6)) : 0, gi = pend(t, 1.0, 3.4, 4.6, 1.25) * (1 - fim), es = Math.max(-.02, v * .045);
    tr(fo, `translate(${f(tre)} ${f(dy)}) rotate(${f(gi)} 400 560) translate(400 608) scale(${(1 + .045 * an - es * .62).toFixed(4)} ${(1 - .075 * an + es).toFixed(4)}) translate(-400 -608)`);
    const pe = 608 + dy; tr(ras, 'translate(0 0)'); RS.forEach((o, i) => { const k = lim((o.y + 24 - pe) / 84), m = k >= 1 ? 1 : k * (1 + .5 * (1 - k)); mostra(o.q, k > 0); tr(o.q, `translate(${f(o.x + pend(t, 1.1 + i * .1, 9 - i, 7, 1.7) * (1 - fim))} ${o.y}) rotate(${f(pend(t, 1.15 + i * .1, 2.6, 7, 1.8) * (1 - fim))}) scale(${(.45 + .55 * m).toFixed(3)} ${Math.max(.001, m).toFixed(3)}) translate(${-o.x} ${-o.y})`); });
    tr(nuv, 'translate(0 0)'); mostra(nuv, t > .36); tr(chN, `translate(0 ${f(130 * (1 - E(t, .4, 1.2, solta)))})`); PU.forEach(o => { const m = massa(t - o.a, 7, .55), k = m + (1 - m) * fim; tr(o.q, `translate(${f(o.x + (400 - o.x) * .5 * (1 - Math.min(1, k)))} ${o.y}) scale(${Math.max(.001, k).toFixed(3)}) translate(${-o.x} ${-o.y})`); });
    PO.forEach(o => { const u = t - o.a, k = lim(u / 1.05); mostra(o.q, u > 0 && k < 1); if (u > 0 && k < 1) tr(o.q, `translate(${f(o.x + o.vx * u)} ${f(960 - o.vy * u + 620 * u * u)}) scale(${(1 - k * k).toFixed(3)})`); });
    const ve = t > .9 ? E(t, .9, 1.15) * Math.exp(-Math.max(0, t - 1.5) * 1.5) : 0; PAL.forEach(({ q, fr }, p) => { tr(q, `rotate(${f(-4.5 * ve * (1 - fim) + pend(t, 1.7, 1.4, 5, 1.4) * (1 - fim))})`); fr.forEach((h, j) => tr(h, `rotate(${f((-ve * (15 + 5 * Math.sin(t * 17 + j * 1.7)) + 1.6 * Math.sin(t * 2.2 + j * .9 + p)) * (1 - fim))} 20 -168)`)); });
    tr(sol, `translate(400 390) rotate(${f(9 * E(t, 0, 4.3, k => k))}) scale(${(1 + .045 * Math.sin(3.1416 * lim((t - 1.5) / .9))).toFixed(3)}) translate(-400 -390)`);
    // o tema sai da janela para o próximo card; outro acende no lugar
    const c = LIGA ? (t < 2.35 ? 1 - .16 * E(t, 2.05, 2.35) : t < 2.55 ? 0 : massa(t - 2.75, 9, .45)) : 1 + pend(t, 2.45, .2, 11, 3); tr(co, `translate(400 401) scale(${Math.max(.001, c).toFixed(3)}) translate(-400 -401)`);
    if (sai) sai((t - 2.35) / .85, 1 + .75 * Math.sin(1.571 * lim((t - 2.35) / .4)), -14 + 34 * lim((t - 2.35) / .85));
  } };
}

/* ------------------------------------------------------ 2 · cada casa cria o combo */
function cenaCombo(svg) {
  const g = base(svg, 'laranja'), sol = g(); solzao(sol, 498, 340, 262, 'amarelo', TOM.amarelo, 1);
  const e = g({ transform: 'translate(800 0) scale(-1 1)' }); // quem confeita olha para a esquerda; aqui dentro a luz vem da direita
  // quem confeita vem do elenco (pessoas/elenco.js): cabeça em três quartos, tronco e braço no mesmo espaço
  const pes = el(e, 'g'), KP = .69, TP2 = `translate(322 343) scale(${KP})`, cab = el(pes, 'g'), QC = ELENCO.confeiteiro, ros = cara(el(cab, 'g', { transform: TP2 }), { ...QC, olhos: ['baixo', 'riso'], k: KP }).p;
  naEscala(KP, () => veste(el(pes, 'g', { transform: TP2 }), QC));
  // bancada: tampo, quina e frente
  const ba = el(e, 'g'), dB = 'M-300 782H1900V1700H-300Z'; forma(ba, dB, 'ciano'); forma(ba, 'M-300 930H1900V1700H-300Z', TOM.ciano); grao(ba, 'M-300 782H1900V930H-300Z', TOM.ciano, (x, y) => .55 * rampa(y, 830, 940), { caixa: [-140, 782, 940 + VASTO, 930] }); pincel(ba, 'M-300 931H1900', 7, '#6FD6E6', { ini: 1, fim: 1 });
  const ch = (pai, x, y, a, b) => forma(pai, oval(x - 22, y, a, b), TOM.ciano);
  // braço articulado: ombro preso no corpo, cotovelo que dobra e mão que leva a manga de confeitar
  const membro = el(e, 'g'), OM = [118, 636], PU = [522, 470], L1 = 246, L2 = 250, dobra = (M, lado = 1) => { const x = M[0] - OM[0], y = M[1] - OM[1], d = Math.min(Math.hypot(x, y), L1 + L2 - 1), a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(L1 * L1 - a * a), q = Math.hypot(x, y) || 1; return [OM[0] + (x * a - lado * y * h) / q, OM[1] + (y * a + lado * x * h) / q]; }, ba1 = el(membro, 'g'), br = el(membro, 'g'), mg = el(br, 'g');
  const bra = naEscala(KP, () => bracoA(ba1, OM, dobra(PU), PU, { tez: QC.tez, manga: 'creme', w: [126, 104, 82, 52].map(v => v * KP), ate: .3 }));
  corpo(mg, 'M546 262C566 284 578 306 574 340H614C612 308 624 284 644 260C626 254 614 262 604 252C592 262 584 248 572 258C564 262 556 256 546 262Z', 'ciano', TOM.ciano, [8, -5]); riscos(mg, [[[566, 270], [584, 300], [588, 334]], [[598, 264], [598, 300], [598, 336]], [[624, 270], [608, 300], [606, 334]]], 6, TOM.ciano);
  const dM = 'M562 330C536 366 516 420 528 474C538 524 566 562 576 608H612C624 562 654 524 664 474C672 420 650 366 626 330C606 338 582 338 562 330Z'; corpo(mg, dM, 'ciano', TOM.ciano, [30, -8], { k: .95 });
  riscos(mg, [[[572, 340], [552, 392], [548, 440]], [[586, 340], [580, 390], [586, 430]], [[612, 338], [624, 380], [626, 420]], [[552, 500], [572, 548], [582, 598]], [[574, 520], [586, 560], [592, 602]]], 9, TOM.ciano, { pico: .3 }); pincel(mg, [[644, 408], [648, 460], [630, 512], [616, 548]], 13, '#8FE3EE', { pico: .35 });
  corpo(mg, 'M572 596H616L604 646L597 640L590 646L584 640Z', 'choco', TOM.choco, [7, 0], { k: 0 }); riscos(mg, [[[604, 602], [600, 622], [598, 638]]], 5, '#8A3F20'); corpo(mg, 'M568 588C584 594 604 594 620 588L618 604C604 609 584 609 570 604Z', 'creme', TOM.creme, [10, 0], { k: 0 });
  projeta(mg, dM, 'M520 350H612C622 380 622 440 606 470H520Z', [8, 14], TOM.ciano, { borra: 12, k: .85 }); maoA(br, 594, 404, { v: -1, m: 56, k: .72, rot: 4, tez: QC.tez, punho: [100, 92], alcance: [.42, .6, .5, .16] });
  const xic = el(e, 'g'), cox = el(e, 'g'), cup = el(e, 'g'); ch(xic, 190, 884, 106, 16); ch(cox, 384, 890, 100, 14); ch(cup, 594, 902, 84, 13); const xi = el(xic, 'g'), cx0 = el(cox, 'g'); xicara(xi, 190, 884, .87, 'magenta', { asa: -1 }); coxinha(cx0, 384, 890, 1); const dc = cupcake(cup, 594, 900, .94, true);
  const LIGA = !VASTO && svg.V, chega = LIGA && voo(g(), [[400 - BORDA - 20, 330], [-10, 292], [120, 300], [196, 400], [206, 560], [206, 627]], { w: 24 }), sai = LIGA && voo(g(), [[206, 627], [92, 520], [44, 330], [110, 150], [300, 66], [520, 70], [690, 150], [BORDA + 420, 252]], { w: 24 });
  // três voltas de creme: o bico vai e volta, e o creme nasce atrás dele
  const S = [.35, 1.02, 1.64], VT = .6, GX = [[0, -10], [.35, -82], [.95, 82], [1.02, 64], [1.62, -64], [1.64, -40], [2.24, 40], [2.36, 34], [2.8, -58]], GY = [[0, 40], [.35, 106], [.95, 100], [1.04, 56], [1.62, 51], [1.68, 10], [2.24, 2], [2.36, -10], [2.8, -78]], TP = 2.62;
  return { partes: { sol, pes, ba, membro, xic, cox, cup, dc }, DUR: 4.6, liga: LIGA && { entra: cruza(chega.em, t => { const q = lim((t - TP + .75) / .75); return q * (.55 + .45 * q); }, LIGA.x, TP - .75), sai: cruza(sai.em, t => (t - 3.25) / .95, LIGA.x + LIGA.W, 3.25) }, render(t) {
    const u = S.map(s => lim((t - s) / VT)), ap = u.reduce((a, k) => a + (k > 0 && k < 1 ? Math.min(1, k * 8, (1 - k) * 8) : 0), 0), bate = pend(t, TP, 1, 15, 4.2);
    dc.niveis.forEach((n, i) => { const e = u[i] * u[i] * (3 - 2 * u[i]); n.abre(e); const pesa = u.slice(i + 1).reduce((a, k) => a + (k > 0 && k < 1 ? .05 * Math.sin(3.1416 * k) : 0), 0) + bate * .09; tr(n.g, `translate(0 ${n.cy}) scale(${(1 + pesa * .7).toFixed(3)} ${(1 - pesa).toFixed(3)}) translate(0 ${-n.cy})`); });
    const gir = chave(t, GX), alt = chave(t, GY) + ap * 3 * Math.sin(t * 40), vira = 19 * E(t, 2.3, 2.85) - 3 * ap * Math.sin(t * 11);
    tr(br, `translate(${f(gir)} ${f(alt)}) rotate(${f(vira)} ${PU[0]} ${PU[1]})`);
    const pu = [PU[0] + gir, PU[1] + alt]; bra.poe(OM, dobra(pu), pu);
    const cheia = 1 - .055 * u.reduce((a, k) => a + k, 0); tr(mg, `translate(594 640) scale(${(cheia - .05 * ap).toFixed(3)} ${(1 + .02 * ap).toFixed(3)}) translate(-594 -640)`);
    // cabeça segue o bico; quando o coração pousa, ele abre o sorriso
    const ri = t > TP + .1; tr(cab, `rotate(${f(chave(t, [[0, 5], [.35, 8], [2.24, 4], [2.75, -4], [4.6, -3]]) + gir * .022 + pend(t, TP, 2.4, 9, 2.6))} 300 540)`); mostra(ros.olhos.baixo, !ri); mostra(ros.olhos.riso, ri); mostra(ros.boca, !ri); mostra(ros.riso, ri); tr(ros.sobr, `translate(0 ${f(-7 * E(t, TP, TP + .25) + 4 * ap)})`);
    tr(ros.caudas, `rotate(${f(5 * Math.sin(t * 5.2 - .8) * (1 - E(t, 2.2, 2.5)) + pend(t, 2.45, 17, 7.5, 1.7) * (1 - E(t, 4, 4.6)))} -170 12)`); tr(pes, `translate(0 ${f(-7 * Math.sin(3.1416 * lim((t - TP) / .5)))})`);
    [[xi, 190, 884], [cx0, 384, 890]].forEach(([q, x, y], i) => { const b = pend(t, TP + .05 + i * .05, .075, 16, 5); tr(q, `translate(${x} ${y}) scale(${(1 - b * .6).toFixed(4)} ${(1 + b).toFixed(4)}) translate(${-x} ${-y})`); });
    tr(sol, `rotate(${f(9 * E(t, 0, 4.6, k => k))} 498 340)`);
    const c = LIGA ? (t < TP ? 0 : 1) : mola(lim((t - TP) / .8)); mostra(dc.topo, c > 0); tr(dc.topo, `translate(0 ${f(-254 + 16 * bate)}) scale(${(c + bate * .2).toFixed(3)} ${Math.max(.001, c - bate * .24).toFixed(3)}) translate(0 254)`);
    if (chega) { const q = lim((t - TP + .75) / .75); chega(t < TP ? q * (.55 + .45 * q) : 1 + (t - TP) * 1.6, 1.7 - .72 * q, -20 + 20 * q); sai((t - 3.25) / .95, 1 + .5 * lim((t - 3.25) / .4), 20 * Math.sin(t * 9) * .5); }
  } };
}

/* ------------------------------------------------------ 3 · a cidade prova e avalia */
function cenaMesa(svg) {
  const g = base(svg, 'roxo', 930), ce = g(), vagas = el(ce, 'g');
  grao(ce, `M${-60 - VASTO} 380H900V860H${-60 - VASTO}Z`, TOM.roxo, (x, y) => .75 * rampa(y, 420, 860), { r: [1.2, 3] });
  const E5 = [[124, 268, 46, -.2], [252, 180, 54, -.1], [400, 148, 64, 0], [548, 180, 54, .1], [676, 268, 46, .2]].map(([x, y, r, a]) => { forma(vagas, estrela(x, y, r, a), '#6B46A0'); const q = el(ce, 'g'); corpo(q, estrela(x, y, r, a), 'amarelo', TOM.amarelo, [-r * .16, -r * .16], { k: .9 }); pincel(q, [[x - r * .34, y - r * .16], [x - r * .2, y - r * .4], [x - r * .04, y - r * .62]], r * .13, 'creme'); return { q, x, y, r }; });
  [[60, 420], [404, 336], [742, 410], [330, 60], [610, 76], [180, 92], [470, 250], [310, 300]].forEach(([x, y], i) => risco(ce, `M${x} ${y}h.1`, 'creme', i % 2 ? 5 : 8));
  // duas pessoas do elenco, uma de cada lado da mesa; cada uma traz a luz pela frente
  const KP = .56, ONDE = [246, 492], TP2 = `translate(${ONDE}) scale(${KP})`;
  const lado = (v, nome, olhos) => { const p = g(v > 0 ? {} : { transform: 'translate(800 0) scale(-1 1)' }), Q = ELENCO[nome], cab = el(p, 'g'), ros = cara(el(cab, 'g', { transform: TP2 }), { ...Q, olhos, k: KP }).p, t = el(p, 'g', { transform: TP2 }); naEscala(KP, () => { ros.luz.push(luzAlta(veste(t, Q), TRONCO(Q.homem), 'amarelo', .8)); }); const cab2 = el(p, 'g'); if (ros.solta) el(cab2, 'g', { transform: TP2 }).append(ros.solta); return { cab, cab2, ros, p, Q }; };
  const ela = lado(1, 'trancas', ['fechado', 'riso']), ele = lado(-1, 'cacheado', ['aberto', 'riso']);
  // mesa com toalha
  const me = g(), dt = VASTO ? 'M-196 866C-196 848 -150 842 -60 838C260 824 700 828 1100 846V1700H-224C-206 1300 -200 1000 -196 866Z' : 'M-300 846C200 826 600 826 1100 846V1500H-300Z'; forma(me, dt, 'creme'); for (let i = 0; i < 12; i++) { const x = -60 + i * 84 + (i % 3) * 14; pincel(me, [[x, 962 + (i % 2) * 14], [x + (x - 400) * .03, 1120], [x + (x - 400) * .07, 1460]], 26, TOM.creme, { pico: .7, fim: .7 }); } grao(me, dt, TOM.creme, (x, y) => .5 * rampa(y, 880, 960), { caixa: [VASTO ? -200 : -100, 830, 900, 990] });
  [[366, 926, 78, 11], [150, 904, 78, 11], [650, 904, 78, 11]].forEach(([x, y, a, b]) => forma(me, oval(x, y, a, b), TOM.creme));
  const doce = g(), dc = cupcake(doce, 380, 926, .74), LIGA = !VASTO && svg.V, chega = LIGA && voo(g(), [[400 - BORDA - 20, 252], [40, 268], [210, 300], [356, 300], [424, 420], [404, 590], [380, 711]], { w: 22 });
  // braços: cotovelo na mesa, antebraço que gira no cotovelo com a mão e o que ela segura
  const CO = [172, 874], membro = (b, Q, O, M, manga, ate) => naEscala(KP, () => bracoA(b, O, CO, M, { tez: Q.tez, manga, w: [122, 100, 74, 46].map(v => v * KP), ate }));
  const b1 = g(), a1 = el(b1, 'g'), m1 = membro(b1, ela.Q, [90, 726], [272, 662], 'magenta', .42); const cxg = el(a1, 'g', { transform: 'translate(334 598) rotate(-20)' }); coxinha(cxg, 0, 46, .52, true); a1.prepend(m1.ant); maoA(a1, 330, 606, { v: -1, m: 44, k: .6, rot: 10, tez: ela.Q.tez, unha: 'amarelo', punho: [92, 94] });
  const b2 = g({ transform: 'translate(800 0) scale(-1 1)' }), a2 = el(b2, 'g'), m2 = membro(b2, ele.Q, [78, 730], [262, 754], 'ciano', .42); caneca(a2, 330, 748, .54, 'amarelo'); a2.prepend(m2.ant); maoA(a2, 328, 698, { v: -1, m: 66, k: .6, rot: 4, tez: ele.Q.tez, punho: [106, 92], alcance: [.3, .46, .38, .1] });
  [[b1, a1, m1], [b2, a2, m2]].forEach(([b, a, m]) => b.prepend(m.sup));
  const b0 = E5.map(o => estalo(ce, o.x, o.y, o.r)), manda = LIGA && E5.map((o, i) => voo(g(), [[o.x, o.y], [o.x + (780 - o.x) * .35, 60 + i * 16], [o.x + (780 - o.x) * .8, 80 + i * 14], [BORDA + 420, 250 + i * 12]], { cor: 'amarelo', w: 13, desenha: q => corpo(q, estrela(0, 0, 30), 'amarelo', TOM.amarelo, [-5, -5], { k: .6 }) }));
  const HS = i => 1.62 + i * .3;
  return { partes: { ce, vagas, E5 }, DUR: 4.8, liga: LIGA && { entra: cruza(chega.em, t => { const q = lim((t - .1) / .95); return q * (.6 + .4 * q); }, LIGA.x, .1), sai: cruza(manda[0].em, t => (t - HS(0) - .16) / .8, LIGA.x + LIGA.W, HS(0) + .16) }, render(t) {
    const fim = E(t, 4.1, 4.8), a = massa(t - .12, 6.2, .68), a0 = a + (1 - a) * fim, nh = t > 1.05 && t < 2.5 ? Math.sin((t - 1.05) * 13) * (1 - (t - 1.05) / 1.45) : 0;
    // ela leva à boca, saboreia (acena que sim) e sorri; ele pensa, acompanha o coração e olha as notas
    tr(a1, `rotate(${f(25 * (1 - a0) + 1.6 * nh + 15 * massa(t - 2.95, 5.5, .75) * (t > 2.95 ? 1 : 0))} ${CO})`); [ela.cab, ela.cab2].forEach(q => tr(q, `rotate(${f(-3 + 6 * a0 - 3.4 * E(t, 2.5, 3.1) + 1.9 * nh)} 218 640)`));
    const pu = pend(t, .5, 1, 7, 1.9) * (1 - fim) + nh * .35; tr(ela.ros.cabelo, `rotate(${f(-2 * pu)} -60 -120)`); tr(ela.ros.solta, `rotate(${f(-4 * pu)} -134 0)`); tr(ela.ros.brinco, `rotate(${f(20 * pend(t, .4, 1, 10, 1.5) * (1 - fim) + 9 * nh)} -122 62)`);
    const so = t > 3.3; mostra(ela.ros.olhos.fechado, !so); mostra(ela.ros.olhos.riso, so); mostra(ela.ros.boca, !so); mostra(ela.ros.riso, so); tr(ela.ros.sobr, `translate(0 ${f(-7 * E(t, 3.2, 3.45) - 4 * Math.max(0, nh))})`);
    const mira = E(t, 1.45, 1.85); tr(ele.cab, `rotate(${f(5 - 3 * E(t, .4, 1) - 7 * mira + pend(t, 3, 1.6, 8, 2) * (1 - fim))} 218 640)`); [ele.ros.iris, ele.ros.iris2].forEach((q, i) => tr(q, `translate(${f(chave(t, [[0, 0], [.35, 5], [.95, 1], [1.4, 1], [1.7, 4]]) * (i ? .6 : 1))} ${f(chave(t, [[0, 0], [.35, -4], [.95, 5], [1.4, 5], [1.7, -6]]))})`)); const rie = t > 3.45; mostra(ele.ros.olhos.aberto, !rie); mostra(ele.ros.olhos.riso, rie); mostra(ele.ros.boca, !rie); mostra(ele.ros.riso, rie); tr(ele.ros.sobr, `translate(0 ${f(-13 * mira + 3 * E(t, .5, .9) * (1 - mira))})`);
    tr(a2, `rotate(${f(2.4 * Math.max(0, Math.sin((t - .3) * 9)) * (t > .3 && t < 1.7 ? 1 : 0) - 3 * mira)} ${CO})`);
    // o coração chega à mesa e vira a cobertura
    const TP = 1.05, bate = chega ? pend(t, TP, 1, 15, 4.4) : 0; if (chega) { const q = lim((t - .1) / (TP - .1)); chega(t < TP ? q * (.6 + .4 * q) : 1 + (t - TP) * 1.6, 1.45 - .71 * q, -18 + 18 * q); mostra(dc.topo, t >= TP); }
    tr(dc.topo, `translate(0 ${f(-254 + 16 * bate)}) scale(${(1 + bate * .2).toFixed(3)} ${(1 - bate * .24).toFixed(3)}) translate(0 254)`); dc.niveis.forEach((n, i) => tr(n.g, `translate(0 ${n.cy}) scale(${(1 + bate * .06).toFixed(3)} ${(1 - bate * .09).toFixed(3)}) translate(0 ${-n.cy})`));
    // cada nota acende com estalo e ilumina quem está embaixo
    let ac = 0; E5.forEach(({ q, x, y }, i) => { const u = t - HS(i), k = u <= 0 ? 0 : u > 1.4 ? 1 : massa(u, 11, .42); ac += lim(u / .35); tr(q, `translate(${x} ${y}) rotate(${f(-70 * Math.exp(-Math.max(0, u) * 7) * (k < 1 || u < 1.4 ? 1 : 0))}) scale(${Math.max(.001, k).toFixed(3)}) translate(${-x} ${-y})`); mostra(q, u > 0); b0[i](u / .5); if (manda) manda[i]((u - .16) / .8, 1, u * 260); });
    const br = (ac / 5 * (.9 + .1 * Math.sin(t * 7) * (1 - fim))).toFixed(3); [...ela.ros.luz, ...ele.ros.luz].forEach(l => l.setAttribute('opacity', br)); vagas.setAttribute('opacity', '1');
  } };
}

/* ------------------------------------------------------ 4 · as notas viram prêmio */
function cenaPremio(svg, { ini } = {}) {
  const g = base(svg, 'magenta'), sol = g(), P = { sol, sobe: 0 }; solzao(sol, 400, 372, 300, 'laranja', TOM.laranja, -1);
  const gr = g(), perto = [], R = sorte(9), G = Array.from({ length: VASTO ? 300 : 150 }, (_, i) => { const x = 30 - VASTO * .9 + R() * (740 + VASTO * .9), y = -240 + R() * 1060, a = R() * 180, q = el(gr, 'g'), cor = ['creme', 'amarelo', 'ciano'][i % 3]; risco(q, 'M-11 0H11', cor, 11); risco(q, 'M-9 3.4H9', TOM[cor], 3.4); return { q, x, y, a, v: .6 + R() * .7 }; }).filter(o => { const dentro = (VASTO && ((o.x < 60 && o.y > 190 && o.y < 760) || (o.x > 20 && o.y < 66))) || (o.x > 120 && o.x < 680 && o.y > 96 && o.y < 470) || (o.x > 225 && o.x < 590 && o.y > 440) || (Math.abs(Math.abs(o.x - 400) - 236) < 78 && o.y > 440) || perto.some(q => Math.hypot(q.x - o.x, q.y - o.y) < 66); if (dentro) o.q.remove(); else perto.push(o); return !dentro; });
  const br = g(), es = g(), S5 = [-70, 58, -20, 84, 6].map((dx, i) => { const q = el(es, 'g'); corpo(q, estrela(0, 0, 44), 'amarelo', TOM.amarelo, [6, -6]); return { q, x: 400 + dx * 1.1, s: .5 + i * .3, i, ini: ini?.[i] }; });
  // taça: metal com faixa de luz, faixa de sombra e reflexo na beira
  const al = g(), ta = g(); [-1, 1].forEach(v => { const q = el(al, 'g', v < 0 ? { transform: 'translate(800 0) scale(-1 1)' } : {}); corpo(q, 'M536 188C606 172 654 206 648 262C642 318 574 350 502 346L512 316C566 316 614 296 618 260C620 226 588 210 540 222Z', 'amarelo', TOM.amarelo, [5 * v, -7], { k: .6 }); pincel(q, [[560, 196], [614, 206], [632, 246]], 6, '#FFE08A'); });
  const dU = 'M240 178H560C562 298 500 378 442 394C428 400 428 420 444 436H356C372 420 372 400 358 394C300 378 238 298 240 178Z'; corpo(ta, dU, 'amarelo', TOM.amarelo, [40, -8], { k: .95, ate: 2.4 }); const ct = recorte(ta, dU);
  forma(ct, 'M500 170H532C530 270 494 338 446 378C478 328 500 268 500 170Z', '#FFE08A'); forma(ct, 'M546 170H556C554 232 542 278 522 314C538 270 546 226 546 170Z', '#FFE08A'); pincel(ct, [[252, 200], [262, 268], [300, 332]], 7, DOURADO, { pico: .5 }); pincel(ta, 'M366 404C388 411 412 411 434 404', 9, TOM.dourado, { ini: .5, fim: .5 });
  corpo(ta, 'M330 432H470C482 432 486 438 486 446V458H314V446C314 438 318 432 330 432Z', 'choco', TOM.choco, [16, 0], { k: 0 }); corpo(ta, 'M308 456H492C500 456 504 460 504 468V494H296V468C296 460 300 456 308 456Z', 'choco', TOM.choco, [22, 0], { k: .5 }); corpo(ta, 'M356 464H444V486H356Z', 'amarelo', TOM.amarelo, [6, -3], { k: 0 }); pincel(ta, [[366, 475], [400, 474], [434, 475]], 5, TOM.dourado); pincel(ta, 'M440 441H474', 5, '#8A3F20');
  corpo(ta, oval(400, 178, 162, 37), 'creme', TOM.creme, [6, -8], { k: 0 }); forma(ta, oval(400, 180, 142, 27), 'marrom'); forma(ta, oval(400, 184, 134, 22), 'choco'); pincel(ta, [[290, 188], [340, 200], [410, 204]], 6, '#8A3F20'); pincel(ta, [[446, 164], [496, 170], [522, 180]], 6, '#8A3F20');
  const em = g({}, ta); corpo(em, coracao(392, 292, 52), 'magenta', TOM.magenta, [9, -9]); pincel(em, [[408, 262], [424, 258], [434, 272]], 11, 'creme');
  // quem ganhou é quem confeitou na etapa 2
  const fundo = g(), cab = g(), QC = ELENCO.confeiteiro, ros = cara(el(cab, 'g', { transform: 'translate(420 648) scale(.53)' }), { ...QC, olhos: ['aberto', 'riso'], k: .53 }).p;
  const tor = g(); el(fundo, 'ellipse', { cx: 404, cy: 818, rx: 90, ry: 34, fill: PELES[QC.tez].s });
  const dT = 'M306 800C250 812 206 832 194 868C190 920 212 976 214 1040V1500H586V1040C588 976 610 920 606 868C594 832 550 812 494 800C462 838 340 838 306 800Z'; corpo(tor, dT, 'creme', TOM.creme, [26, -12], { k: .85, caixa: [168, 796, 632, 1300] });
  riscos(tor, [[[232, 940], [252, 980], [250, 1030]], [[566, 940], [548, 976], [548, 1024]]], 10, TOM.creme, { pico: .3 });
  corpo(tor, 'M296 796C340 846 460 846 504 796L520 818C470 880 330 880 280 818Z', 'creme', TOM.creme, [7, -10], { k: .6 }); pincel(tor, 'M280 819C330 880 470 880 520 819', 7, 'choco', { ini: .5, fim: .5 });
  corpo(tor, 'M300 916C360 926 440 926 500 916C510 950 514 990 514 1500H286C286 990 290 950 300 916Z', 'magenta', TOM.magenta, [16, -8], { k: .8, caixa: [284, 910, 516, 1300] }); risco(tor, 'M308 932C364 941 436 941 492 932', '#FF6FA6', 4, { 'stroke-dasharray': '10 9' }); ['M302 922L290 834L308 850L324 924Z', 'M498 922L510 834L492 850L476 924Z'].forEach(d => corpo(tor, d, 'magenta', TOM.magenta, [5, 0], { k: 0 }));
  [-1, 1].forEach(v => { const q = el(br, 'g', v < 0 ? { transform: 'translate(800 0) scale(-1 1)' } : {});
    naEscala(.53, () => bracoA(q, [562, 872], [690, 672], [672, 356], { tez: QC.tez, manga: 'creme', w: [150, 112, 86, 54].map(z => z * .55), ate: .2, luz: [12 * v, -10] }));
    maoA(q, 640, 288, { v: 1, m: 24, k: .6, rot: -4, tez: QC.tez, punho: [58, 112], luz: [8 * v, -8], alcance: [.9, 1.2, 1, .5] }); });
  svg.append(al, ta, es, fundo, cab, tor, br); Object.assign(P, { em, ta });
  // estrela que mergulha: acima do café aparece inteira; ao entrar, some atrás da linha do café
  const den = recorte(es, 'M-900 -1200H1700V186H534C520 214 280 214 266 186H-900Z'), SP = S5.map((o, i) => { const q2 = el(den, 'g'); corpo(q2, estrela(0, 0, 44), 'amarelo', TOM.amarelo, [6, -6]); const cai = !o.ini && fita(es, [[400 - BORDA - 30, 176 + i * 8], [40, 112 - i * 4], [230, 74 + i * 3], [372 + (i - 2) * 22, 92], [400 + (i - 2) * 26, 236]], 'amarelo'), r = sorte(30 + i), go = Array.from({ length: 6 }, (_, j) => { const p = el(es, 'g'); forma(p, 'M0 -13C5 -4 9 1 9 6C9 12 5 15 0 15C-5 15 -9 12 -9 6C-9 1 -5 -4 0 -13Z', 'marrom'); forma(p, oval(-3, 6, 2.4, 3.4), '#C9764F'); p.style.display = 'none'; const v = (j - 2.5) / 2.5; return { p, x0: v * 30 + (r() - .5) * 14, vx: v * (90 + r() * 90), vy: 300 + r() * 190, s: .7 + r() * .7 }; }); es.prepend(...(cai ? [cai.el] : [])); return { q2, cai, go }; });
  const ra = estalo(ta, 392, 292, 62, 12); em.remove(); ta.append(em); const PX = [400, 186], TF = 2.45;
  return { partes: P, DUR: 4.8, liga: SP[0].cai && svg.V && { entra: cruza(SP[0].cai.em, t => { const k = lim((t - S5[0].s) / .62); return k * (.7 + .3 * k); }, svg.V.x, S5[0].s) }, render(t) {
    const s = massa(t - .08, 5.4, .62), pul = S5.reduce((a, o) => a + pend(t, o.s + .55, 1, 17, 6.5), 0), fim = E(t, 4.1, 4.8);
    // peso (cada nota afunda a taça), preparo e erguida final
    const y = 58 * (1 - (s + (1 - s) * fim)) + 11 * pul + chave(t, [[2.05, 0], [TF - .06, 24], [TF + .3, -36], [TF + .72, 7], [TF + 1.05, 0]]) + P.sobe, up = -chave(t, [[2.05, 0], [TF - .06, 14], [TF + .3, -20], [TF + .72, 4], [TF + 1.05, 0]]); P.y = y;
    [al, ta, br].forEach(q => tr(q, `translate(0 ${f(y)})`)); tr(es, `translate(0 ${f(y)})`);
    tr(cab, `translate(0 ${f(P.sobe - up * .4)}) rotate(${f(-4 - 10 * E(t, .2, .7) + 5 * E(t, TF, TF + .3) + pend(t, TF + .3, 2.2, 8, 2) * (1 - fim))} 400 800)`); [tor, fundo].forEach(q => tr(q, `translate(0 ${f(P.sobe - up * .6 + 4 * pul)})`));
    const ri = t > TF + .06; mostra(ros.olhos.aberto, !ri); mostra(ros.olhos.riso, ri); mostra(ros.boca, !ri); mostra(ros.riso, ri); [ros.iris, ros.iris2].forEach(q => tr(q, 'translate(2 -5)')); tr(ros.sobr, `translate(0 ${f(-6 - 4 * E(t, TF, TF + .2))})`); tr(ros.caudas, `rotate(${f((pend(t, .3, 9, 6, 1.4) + pend(t, TF + .1, 20, 8, 1.6)) * (1 - fim))} -170 12)`);
    S5.forEach((o, i) => { const { q2, cai, go } = SP[i], u = t - o.s, k = lim(u / .62), gira = (o.i % 2 ? 1 : -1) * 220 * k; let X, Y, e, vis = u > 0 && k < 1;
      if (o.ini) { const m = k * k * (3 - 2 * k), v = o.ini, r = v.r / 44; vis = k < 1; X = v.x + (PX[0] + (i - 2) * 26 - v.x) * m; Y = v.y + (236 - v.y) * k * k - 90 * Math.sin(3.1416 * k) - (1 - k) * y; e = r + (.8 - r) * m; }
      else { const v = k * (.7 + .3 * k); [X, Y] = cai.em(v); cai.corre(v - .3, k < 1 ? v : v, vis ? 26 * (1 - rampa(k, .82, 1)) : 0); if (!vis) cai.corre(0, 0, 0); e = .82; }
      const m = `translate(${f(X)} ${f(Y)}) rotate(${f(gira)}) scale(${f(e * 100) / 100})`, fundoK = k > .72; mostra(o.q, vis && !fundoK); mostra(q2, vis && fundoK); tr(o.q, m); tr(q2, m);
      const d = u - .55; go.forEach(p => { const z = lim(d / .75); mostra(p.p, d > 0 && z < 1); if (d > 0 && z < 1) tr(p.p, `translate(${f(400 + (i - 2) * 26 + p.x0 + p.vx * d)} ${f(178 - p.vy * d + 620 * d * d)}) rotate(${f(p.vx * .12 * (1 - 2 * z))}) scale(${(p.s * (1 - z * z)).toFixed(3)})`); }); });
    const c = t < TF ? 0 : massa(t - TF, 10, .4), c1 = c + (1 - c) * fim; tr(em, `translate(392 292) scale(${Math.max(.001, t < TF ? 0 : c1).toFixed(3)}) translate(-392 -292)`); mostra(em, t > TF); ra((t - TF) / .6); tr(sol, `translate(400 372) rotate(${f(9 * E(t, 0, 4.8, k => k))}) scale(${(1 + .05 * Math.sin(3.1416 * lim((t - TF) / .8))).toFixed(3)}) translate(-400 -372)`);
    // confeito estoura da taça, sobe e desce girando
    G.forEach(o => { const k = lim((t - TF - (1 - o.v) * .12) / (1.5 + o.v * .5)), q = 1 - Math.pow(1 - k, 2.2), yy = 178 + (o.y - 178) * k * k * (3 - 2 * k) - (170 + 210 * o.v) * Math.sin(3.1416 * Math.pow(k, .8)); mostra(o.q, k > 0); tr(o.q, `translate(${f(400 + (o.x - 400) * q)} ${f(yy)}) rotate(${f(o.a + 420 * (1 - q) * (o.v > .95 ? 1 : -1))}) scale(${f(Math.min(1, k * 5) * 100) / 100})`); });
  } };
}
