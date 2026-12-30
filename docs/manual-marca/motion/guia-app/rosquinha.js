// A rosquinha que é bússola: o símbolo do Guia da Doçura, vista de cima, raio 100, centro no (0, 0).
// O granulado marca a rosa dos ventos (quatro compridos nos pontos cardeais, quatro curtos entre eles: oito, nunca doze, que vira relógio) e a agulha atravessa o furo.
// A mesma conta de contornos serve à logo chapada (scripts/logos/guia.mjs): mudou aqui, gerar as logos de novo.
const RQ = { fora: 100, furo: 27, ondas: 13, beira: 85, bordo: 40, agulha: 113, cauda: 96, larga: 19, giro: 32 };
// contorno fechado em volta do centro: r(a) = raio em cada ângulo; avesso = no outro sentido, para furar
const rqVolta = (r, n = 78, avesso = false) => { const P = Array.from({ length: n }, (_, i) => { const a = 6.28319 * i / n; return [r(a) * Math.cos(a), r(a) * Math.sin(a)]; }); return suave(avesso ? P.reverse() : P); };
const rqMassa = () => oval(0, 0, RQ.fora) + rqVolta(() => RQ.furo, 16, true);
// a cobertura escorre em ondas largas e macias, como a do selo, cada uma com o seu tanto
const rqGota = i => [2.2, -1.6, 3.2, 0, -2.6, 2.4, -.6, 3, -2.2, 1, 2.8, -1.4, .6][((i % 13) + 13) % 13];
const rqBeira = a => { const u = a / 6.28319 * RQ.ondas, i = Math.floor(u), k = u - i, w = k * k * (3 - 2 * k); return RQ.beira + 4.4 * Math.cos(6.28319 * u) + rqGota(i) * (1 - w) + rqGota(i + 1) * w; };
const rqBordo = a => RQ.bordo + 1.9 * Math.cos(7 * a + .6);
const rqCobertura = () => rqVolta(rqBeira) + rqVolta(rqBordo, 42, true);
// granulado: ângulo, raio do meio, comprimento, largura
const rqGranulado = () => Array.from({ length: 8 }, (_, i) => (i % 2 ? [i * 45, 64, 11.5, 8.4] : [i * 45, 62.5, 24, 9]));
const rqAgulha = (r, w) => { const k = r * .05; return `M0 ${-r}C${f(w * .34)} ${f(-r * .58)} ${f(w * .8)} ${f(-r * .22)} ${w} 0H${-w}C${f(-w * .8)} ${f(-r * .22)} ${f(-w * .34)} ${f(-r * .58)} 0 ${-r}Z`; };
// desenha a rosquinha em g e devolve { anel, agulha, vira } : vira(graus) gira a agulha
function rosquinha(g, { cor = 'magenta', massa = '#F6A623', sombra = true, agulha = true, grau = RQ.giro, norte = 'choco' } = {}) {
  const T = TOM[cor], anel = G1(g), dm = rqMassa(), dc = rqCobertura();
  // massa: dourada, mais clara na risca do meio, onde a rosquinha não encosta no óleo
  corpo(anel, dm, massa, '#B9500A', [-9, -10], { k: .9, luz: .85 }); const cm = recorte(anel, dm);
  const r = sorte(21); for (let i = 0; i < 46; i++) { const a = r() * 6.283, q = 90 + r() * 8; forma(cm, oval(q * Math.cos(a), q * Math.sin(a), .7 + r() * .9), i % 3 ? '#B9500A' : '#FFE3A0', { opacity: .7 }); }
  projeta(anel, dm, dc, [5, 7], '#8F3A06', { k: .9, borra: 7 });
  // cobertura: grossa, com lombada: a luz corre no alto à esquerda, a sombra desce à direita
  corpo(anel, dc, cor, T, [-7, -8], { k: .95, luz: .5 }); const cc = recorte(anel, dc);
  forma(cc, rqVolta(a => rqBordo(a) + 5, 42) + rqVolta(rqBordo, 42, true), T, { opacity: .55, transform: 'translate(1.5 2)' });
  const arco = (q, a0, a1, w, c, o) => pincel(cc, Array.from({ length: 9 }, (_, i) => { const a = (a0 + (a1 - a0) * i / 8) / 57.3; return [q * Math.cos(a), q * Math.sin(a)]; }), w, c, { ini: .15, fim: .1, at: { opacity: o } });
  arco(77, 188, 246, 6.4, '#FFFFFF', .92); arco(77, 254, 262, 5.4, '#FFFFFF', .92); arco(73, 8, 66, 8, T, .5);
  // granulado: cada pedacinho com a sua sombra e o seu brilho
  rqGranulado().forEach(([a, q, c, w], i) => { const s = G1(anel, { transform: `rotate(${a}) translate(0 ${-q})` }), L = G1(anel); s.remove(); const e = a / 57.3; const S = G1(anel, { transform: `translate(${f(2.2)} ${f(3)}) rotate(${a}) translate(0 ${-q})` }); forma(S, redondo(-w / 2, -c / 2, w, c, w / 2), T); anel.append(s); const d = redondo(-w / 2, -c / 2, w, c, w / 2), g2 = i % 2 ? ['#FDBB1A', '#5AD6E6'][(i >> 1) % 2] : '#FFF6EA'; forma(s, d, g2); forma(s, redondo(-w / 2 + 1.4, -c / 2 + 1.8, w * .26, c - 3.6, w * .13), '#FFFFFF', { opacity: .75 }); L.remove(); });
  if (!agulha) return { anel };
  const gira = G1(g, { transform: `rotate(${grau})` }), N = rqAgulha(RQ.agulha, RQ.larga), C = rqAgulha(RQ.cauda, RQ.larga);
  let sn, sc; if (sombra) { const s = G1(recorte(g, dm)); g.insertBefore(s.parentNode, gira); sn = forma(s, N, T, { opacity: .8 }); sc = forma(s, C, T, { opacity: .8 }); }
  // gira a agulha e a sombra dela juntas (a sombra cai sempre para o mesmo lado)
  const vira = q => { tr(gira, `rotate(${f(q)})`); if (sn) { tr(sn, `translate(6 9) rotate(${f(q)})`); tr(sc, `translate(6 9) rotate(${f(q + 180)})`); } }; vira(grau);
  // agulha: norte escuro e comprido, sul claro e curto; cada lado do fio pega uma luz
  const meia = (d, c, e, up) => { const q = G1(gira, up ? {} : { transform: 'rotate(180)' }); forma(q, d, c); const m = recorte(q, d); forma(m, ret(up ? 0 : -60, -140, 60, 150), e); return m; };
  const PONTA = { choco: ['#7A3820', '#3D1308', '#B9684A'], creme: ['#FFFFFF', '#F5CB9E', '#FFFFFF'] }, [pn, ps] = norte === 'creme' ? [PONTA.creme, PONTA.choco] : [PONTA.choco, PONTA.creme];
  const mc = meia(C, ps[0], ps[1], false), mn = meia(N, pn[0], pn[1], true); risco(mn, `M-3.4 -16L-1.2 ${-RQ.agulha * .82}`, pn[2], 1.6, { opacity: .9 }); risco(mc, `M3.4 -16L1.2 ${-RQ.cauda * .8}`, ps[2], 1.6, { opacity: .9 });
  const pi = G1(gira); forma(pi, oval(1.6, 2.2, 10), '#1F0702', { opacity: .5 }); corpo(pi, oval(0, 0, 9.6), 'amarelo', TOM.amarelo, [-3, -3], { k: 0 }); forma(pi, oval(-2.6, -3, 2.6), '#FFF3C4');
  return { anel, agulha: gira, vira };
}
