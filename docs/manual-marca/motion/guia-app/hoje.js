// "O que vai ser hoje?": a abertura do Guia. O cenário, o tampo do balcão (c.mesa, em bancada.js) e a peça na frente trocam. São dois grupos, um desenho cada:
// hojeGuia = um cenário por tipo de casa (cenarios-hoje.js e doces.js, na mesma ordem); ocasiaoGuia = um por ocasião (ocasioes.js);
// lugarGuia = os de uma tela só (lugares.js). opcoes.so = monta só o cenário desse número, parado nele: o topo da busca, Como avaliamos e a Temporada. O cenário que chega entra como cortina, com a borda de onda. As peças do balcão são de livro pop-up:
// as de antes dobram no lugar, as novas levantam quando a cortina passa por elas; nada atravessa o título.
// Sozinho, passa um por vez. A tela manda nele: valor(i) traz o tipo i e segura; valor({ passo: 1 ou -1 }) anda um; valor(-1) solta.
// opcoes.avisa(i, claro) = qual tipo está na tela e se o fundo dele é claro; opcoes.calmo = troca direto, sem passar sozinho.
// O que está preso ao teto começa na altura da imagem parada (FOTO) e vai para a da tela; opcoes.foto = fica na da imagem.
// amplo = computador: o texto fica à esquerda e o lugar ocupa a parede toda. O título nunca passa por cima de desenho: no computador é a parede
// à esquerda de x = -340, de y = -330 a -125 (o que fica no balcão ali é baixo, até 118); no celular, o alto à esquerda, até x = 2 e y = -210. c.k e c.kc = escala da peça (computador e celular). preso(k) = grupo que acompanha o teto quando a tela é mais alta
// que o desenho (k = 1 encosta no teto; menos, sobe só um pouco).
// cede (opcional) é chamada entre um cenário e outro, para a página responder durante a montagem.
const hojeGuia = (svg, opcoes, cede) => cenariosGuia(svg, 'hoje', CENARIOS_GUIA, opcoes, cede), ocasiaoGuia = (svg, opcoes, cede) => cenariosGuia(svg, 'ocasiao', OCASIOES_GUIA, opcoes, cede), lugarGuia = (svg, opcoes, cede) => cenariosGuia(svg, 'lugar', LUGARES_GUIA, opcoes, cede);
async function cenariosGuia(svg, nome, TODOS, opcoes, cede) {
  const LISTA = opcoes?.so >= 0 ? [TODOS[opcoes.so]] : TODOS, unico = LISTA.length < 2;
  const M = quadroGuia(svg, nome, opcoes), { cam } = M, N = LISTA.length, D = 1, FICA = 4.4, avisa = opcoes?.avisa || (() => {}), amplo = !!opcoes?.amplo, FOTO = amplo ? 60 : 40; let L = -356, W = 712, sobe = 0;
  const mede = (w, h) => { const q = enquadraGuia(nome, w, h, opcoes); L = q.e; W = w / q.s; sobe = Math.max(0, -q.t - 442); }; mede(svg.clientWidth || 600, svg.clientHeight || 600);
  const fundos = G1(cam), balcao = G1(cam), pertos = G1(cam), beira = `M0 -1010q15 13 0 26${'t0 26'.repeat(41)}H9000V-1010Z`;
  forma(balcao, ret(-4000, 26, 8000, 3000), 'choco');
  const C = []; for (const c of LISTA) {
    const fora = G1(fundos); forma(fora, beira, 'creme', { transform: 'translate(-13 0)' }); forma(fora, beira, c.cor); const dentro = G1(recorte(fora, beira)), fundo = G1(dentro), perto = G1(pertos), presos = [], preso = q => { const n = G1(fundo); presos.push([n, q]); return n; }, move = c.monta(fundo, G1(perto, { transform: 'translate(0 -6)' }), { amplo, preso }), k = (!amplo && c.kc) || c.k || 1.45; MESAS[c.mesa || 'lisa'](G1(dentro), amplo);
    const pg = G1(pertos), so = G1(pg), pq = G1(pg); if (!c.semSombra) sombra(so, 8, 3, 118, 12); C.push({ fora, dentro, fundo, perto, presos, move, pg, peca: naEscala(k, () => c.peca(G1(pq, { transform: `scale(${k})` }))), x: amplo ? c.xa ?? c.x : c.x, claro: !!c.claro }); if (cede) await cede();
  }
  // quando a cortina, que vem do lado s, passa pelo ponto x (segundos desde o começo da troca)
  const passa = (x, s) => { const alvo = s > 0 ? 1 - (x - L) / W : (x - L) / W; let a = 0, b = 1; for (let i = 0; i < 9; i++) { const m = (a + b) / 2; suaviza(m) < alvo ? a = m : b = m; } return b * D; };
  const levanta = t => t <= 0 ? 0 : 1 - Math.exp(-8.5 * t) * Math.cos(12 * t), pousa = (g, x, y, k) => tr(g, `translate(${f(x)} ${y}) scale(${esc(1 + .1 * (1 - k))} ${esc(k)})`);
  // a = cenário que sai, b = o que está ou chega; s = lado de onde ele vem; tp e tq = quando levantam as peças de apoio e a principal
  let sg, viva = false, preso = false, desde = 0, fila = null, dito = -1; const zera = () => { sg = { a: 0, b: 0, t0: -9, s: 1, va: 0, vb: .4, tp: -9, tq: -9 }; }; zera();
  const vai = (b, s, T) => { if (b === sg.b) return; let d = ((b - sg.b) % N + N) % N; s = s || (d > N / 2 ? -1 : 1); const tq = T + passa(C[b].x, s) + .06; sg = { a: sg.b, b, t0: T, s, va: sg.vb, vb: tq + .3, tp: T + passa(-200, s) + .06, tq }; if (opcoes?.calmo) { sg.t0 = sg.vb = sg.tp = sg.tq = T - 9; } };
  function render(t, T = t) {
    if (viva) { const livre = T > sg.t0 + D; if (unico) fila = null; else if (livre && fila) { const { b, s } = fila; fila = null; vai(b, s, T); } else if (livre && !preso && !opcoes?.calmo && T > Math.max(sg.vb, desde) + FICA) vai((sg.b + 1) % N, 1, T); }
    const { a, b, s } = sg, u = lim((T - sg.t0) / D), k = suaviza(u), troca = u < 1 && a !== b, dobra = 1 - suaviza((T - sg.t0) / .32), i0 = k > .5 || !troca ? b : a; if (i0 !== dito) { dito = i0; avisa(i0, C[i0].claro); }
    if (troca && fundos.lastChild !== C[b].fora) fundos.append(C[b].fora);
    const alto = opcoes?.foto ? FOTO : opcoes?.calmo || unico ? sobe : FOTO + (sobe - FOTO) * suaviza(T / 1.1);
    C.forEach((c, i) => {
      const on = !viva || i === b || (troca && i === a); [c.fora, c.perto, c.pg].forEach(n => mostra(n, on)); if (!on) return; const sai = i !== b, v = T - (sai ? sg.va : sg.vb);
      const X = sai || !troca ? L - 4000 : s > 0 ? L - 16 + (1 - k) * (W + 32) : L + W + 16 - (1 - k) * (W + 32), lado = sai || !troca ? 1 : s, off = !troca ? 0 : sai ? -s * k * .16 * W : s * (1 - k) * W;
      tr(c.fora, `translate(${f(X)} 0) scale(${lado} 1)`); tr(c.dentro, `scale(${lado} 1) translate(${f(-X)} 0)`); tr(c.fundo, `translate(${f(off)} 0)`); c.presos.forEach(([n, q]) => tr(n, `translate(0 ${f(-alto * q)})`)); pousa(c.perto, 0, 6, !viva ? 1 : sai ? dobra : levanta(T - sg.tp)); pousa(c.pg, c.x, 6, !viva ? 1 : sai ? dobra : levanta(T - sg.tq)); c.move(v, T); c.peca(v - .1, T);
    });
  }
  return { V: M.V, tamanho(w, h) { M.tamanho(w, h); mede(w, h); }, render, DUR: 3.4, descanso: Math.max(12, N * (D + FICA) - 2), pronta() { viva = true; zera(); },
    valor(v, T) { desde = T; preso = false; if (v?.passo) { const de = fila ? fila.b : sg.b; fila = { b: ((de + v.passo) % N + N) % N, s: v.passo }; return; } if (!(v >= 0)) { fila = null; return; } preso = true; fila = v === sg.b ? null : { b: v, s: 0 }; } };
}
