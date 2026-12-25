// Medidas e peças comuns das duas heroes. A cena é desenhada em volta de (0, 0) = onde a peça principal toca a mesa.
const entre = (a, b, k) => a + (b - a) * k, esc = v => Math.max(.001, v).toFixed(3);
const curva = (P, u) => { const n = P.length - 1, v = lim(u) * n, i = Math.min(n - 1, v | 0), k = v - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)]; return [0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k)); };
function ondas(cx, cy, r, n = 40, giro = 0, amp = 1, bate = 0, T = 0) { const a = .1 * 2 * Math.PI * r / n * amp, p = []; for (let i = 0; i < n * 6; i++) { const t = 2 * Math.PI * i / (n * 6), R = r - a + a * Math.cos(n * t) + bate * r * .05 * Math.sin(3 * t + T * 9); p.push([cx + R * Math.cos(t + giro), cy + R * Math.sin(t + giro)]); } return suave(p); }
// A hero é uma cena só: céu, mesa de ponta a ponta e a barra da toalha, em ondas, sobre a seção seguinte. Texto e desenho saem desta mesma conta (px):
// v = 'a' (a cidade servida) | 'h' (a mesma, contada pela rolagem) | 'b' (a cidade senta à mesa); w, h = o quadro da cena.
// g = margem; f = corpo do título, igual em todas as linhas (Wilker, 25/12); linhas = em quantas ele quebra; base = linha de base da última; mesa = borda de trás; acao = onde o texto e os botões começam; barra = fim da toalha; (cx, chao, s) = origem e escala do desenho
function postura(v, w, h) {
  const pc = matchMedia('(min-width: 1000px), (min-aspect-ratio: 13/10)').matches, g = pc ? Math.max(Math.min(w * .05, 96), (w - 2200) / 2) : Math.max(24, w * .05), larg = w - 2 * g, baixo = h < 480, P = { pc, g, larg, baixo };
  if (pc) {
    const barra = h - Math.max(baixo ? 18 : 26, h * .036), cab = baixo ? 20 : 112; // cab = o que o cabeçalho ocupa no alto
    if (v === 'h') {
      // na rolagem a frase inteira tem o tamanho do título: três linhas em cada momento, no meio do céu; na toalha ficam só os botões
      const mesa = h * .675, chao = mesa + h * .085, s = Math.min((chao - cab) / 452, w * .00067), cx = w - g * .5 - 306 * s, linhas = 3, f = Math.min(h * .158, (cx - 330 * s - 14 - g) / 6.9), alto = 2.62 * f;
      return { ...P, mesa, f, linhas, base: mesa - Math.max(.2 * f, (mesa - cab - alto) / 2), acao: mesa, barra, s, cx, chao };
    }
    if (v === 'a') {
      // o título fica no meio do céu: a mesma folga até o cabeçalho e até a mesa (Wilker, 25/12: "sobe mais esse título")
      const mesa = h * .655, chao = mesa + h * .085, s = Math.min((chao - cab) / 440, w * .0007), cx = w - g * .5 - 306 * s, linhas = h < 270 ? 1 : baixo ? 2 : 3, f = Math.min(h * (baixo ? .132 : .148), (cx - 336 * s - 18 - g) / [0, 15.8, 8.95, 6.5][linhas]), alto = (.7 + .96 * (linhas - 1)) * f;
      return { ...P, mesa, f, linhas, base: mesa - Math.max(.2 * f, (mesa - (baixo ? 84 : cab) - alto) / 2), acao: mesa, barra, s, cx, chao };
    }
    // tela baixa (celular deitado): o título numa linha, ao lado da gente, e uma faixa de 94 px de toalha para os dois lugares
    const mesa = baixo ? barra - 94 : h * .71, s = Math.min((mesa - h * .13) / 590, w * .5 / 744), cx = w - g * .6 - 352 * s;
    if (baixo) return { ...P, mesa, f: Math.max(24, Math.min((cx - 403 * s - g) / 9.4, 60)), linhas: 1, base: mesa - h * .12, acao: mesa, barra, s, cx, chao: mesa + 66 * s };
    // cad = altura das duas cadeiras vazias, atrás da mesa; o título fica no céu limpo, entre o cabeçalho e elas
    const cad = h * .19;
    return { ...P, cad, mesa, f: Math.max(48, Math.min((cx - 403 * s - g) / 5.15, (mesa - cad - 164 - h * .112) / 1.68, 210)), linhas: 2, base: mesa - h * .12, acao: mesa, barra, s, cx, chao: mesa + 66 * s };
  }
  // celular: a frase abre em cima, a cena no meio e a ação embaixo, tudo na mesma mesa
  const barra = h - Math.max(22, w * .06), fl = Math.max(18.7, Math.min(24, w * .046)), curto = h < 640; // celular baixo: fica só a ação
  if (v === 'h') {
    const folga = 10 + 26 * Math.min(1, (w - 8) / 800), acao = barra - folga - 50, f = Math.min(larg / 7.45, h * .083), base = 130 + 2.62 * f, s = Math.min((w - 8) / 800, (acao - 8 - base - .3 * f) / 600), sobra = acao - 8 - base - .3 * f - 600 * s, chao = acao - 8 - 130 * s - sobra * .4;
    return { ...P, linhas: 3, f, base, s, curto, fl, mesa: chao - 66 * s, acao, barra, cx: w / 2, chao };
  }
  if (v === 'a') {
    const folga = 10 + 26 * Math.min(1, (w - 8) / 800); // o fio creme passa logo abaixo dos botões
    const acao = barra - folga - 50 - (curto ? 0 : 14 + 3 * 1.28 * fl), monta = (linhas, f) => { const alto = 134 + (.7 + .96 * (linhas - 1)) * f, s = Math.min((w - 8) / 800, (acao - 10 - alto - .34 * f) / 612); return { linhas, f, base: alto, s }; };
    const duas = monta(2, larg / 8.95), tres = monta(3, larg / 6.75), Q = tres.s >= duas.s * .97 ? tres : duas, sobra = acao - 10 - Q.base - .34 * Q.f - 612 * Q.s, chao = acao - 10 - 142 * Q.s - sobra * .45;
    return { ...P, ...Q, curto, fl, mesa: chao - 66 * Q.s, acao, barra, cx: w / 2, chao };
  }
  // Quero participar: os dois lugares começam 250 px acima do fim (o CSS conta com isso), abaixo do pires, que desce 78 na escala do desenho; a cena cabe entre o título e a mesa
  const f = Math.max(30, Math.min(92, w * .097)), base = 134 + .78 * f, s = Math.max(.1, Math.min((h - 390 - f) / 649, (w - 6) / 672)), mesa = h - 250 - Math.max(20, 78 * s);
  return { ...P, curto, fl, mesa, f, linhas: 1, base, acao: mesa, barra, s, cx: w / 2 - 5 * s, chao: mesa + 66 * s };
}
function quadroHero(svg, v) {
  const V = { x: 0, y: 0, W: 1000, H: 1000 }, B = { f: {} }, cam = G1(svg);
  function tamanho(w, h) {
    const P = postura(v, w, h), q = 1000 / Math.sqrt(w * h), { s, cx: x, chao: y } = P; V.W = w * q; V.H = h * q;
    Object.assign(B, { P, pc: P.pc, s, e: -x / s, d: (w - x) / s, t: -y / s, b: (h - y) / s, m: (P.mesa - y) / s, barra: (P.barra - y) / s, r: 1.12 * Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) / s, px: 1 / s }); tr(cam, `translate(${f(x * q)} ${f(y * q)}) scale(${(s * q).toFixed(4)})`);
  }
  tamanho(svg.clientWidth || 1440, svg.clientHeight || 900); fino(B.px); return { V, B, cam, tamanho };
}
// a mesa e a toalha: a barra termina na onda do selo, sobre a cor da seção seguinte
const PASSO = 76, barrado = (y, a = 11, n = 60) => { let d = `M${-n * PASSO} ${y}`; for (let i = -n; i < n; i++) { const x = i * PASSO, q = PASSO / 4; d += `C${f(x + q * .73)} ${y} ${f(x + q * 1.27)} ${y + a} ${f(x + 2 * q)} ${y + a}S${f(x + q * 3.27)} ${y} ${x + PASSO} ${y}`; } return d; };
function toalha(pai, depois) { const mesa = G1(pai); V(mesa, ret(-3400, 0, 6800, 2400), 'magenta', [0, 26], .75, { ate: 2.4 }); forma(mesa, ret(-3400, -4, 6800, 9), LUZ.magenta); const barra = G1(pai); el(barra, 'path', { d: barrado(-26), fill: 'none', stroke: COR.creme, 'stroke-width': 5 }); forma(barra, barrado(0) + 'V2600H' + (-60 * PASSO) + 'Z', depois); return { mesa, barra }; }
// grupo recortado por um contorno que muda: devolve a função que troca o contorno
function janela(pai, d) { const g = recorte(pai, d), p = g.previousElementSibling.querySelector('path'); return { g, abre(d) { p.setAttribute('d', d); g.setAttribute('data-c', d.length + d.slice(0, 40)); } }; }
const poeira = (pai, n, s, desenho) => { const r = sorte(s), L = Array.from({ length: n }, (_, i) => { const g = G1(pai); desenho(g, i); return { g, a: r() * 6.283, v: .45 + r() * .75, gira: (r() - .5) * 700, q: r() * 360 }; }); return (u, x, y, R, dura = 1.6, cai = 1) => L.forEach(o => { const on = u > 0 && u < dura; mostra(o.g, on); if (!on) return; const d = R * o.v * (1 - Math.exp(-3.4 * u)); tr(o.g, `translate(${f(x + d * Math.cos(o.a))} ${f(y + d * Math.sin(o.a) * .8 + cai * 260 * u * u)}) rotate(${f(o.q + o.gira * u)}) scale(${esc(Math.min(1, u * 9) * (1 - rampa(u, dura * .6, dura)))})`); }); };
// vapor: duas fitas finas que sobem e somem
const vapor = (pai, x, y, alt, cor = '#FFF6EA') => { const L = [0, 1].map(() => el(pai, 'path', { fill: cor, opacity: .85 })), base = el(null, 'g'); return (T, k) => L.forEach((p, i) => { mostra(p, k > .02); if (k <= .02) return; const q = []; for (let j = 0; j <= 7; j++) { const v = j / 7; q.push([x + [-13, 15][i] + Math.sin(v * 5 - T * 2.6 + i * 2.2) * (3 + 13 * v), y - alt * v * k * (1 + .16 * i)]); } p.setAttribute('d', pincel(base, q, 11, 'creme', { pico: .4, ini: .2, fim: .03 }).getAttribute('d')); base.replaceChildren(); }); };
