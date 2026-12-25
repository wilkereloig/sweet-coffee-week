// Toca o filme numa <canvas>: cada peça que não muda por dentro vira uma figura, desenhada na resolução da tela.
// O SVG continua sendo o desenho original. As figuras são feitas cena a cena, pouco antes de aparecer, e as antigas saem da memória.
// `cede` (opcional) é chamada durante a primeira montagem, para a página responder enquanto isso.
// `ja` (opcional) = só o que aparece até esse instante precisa estar pronto para começar; o resto entra depois, na ordem em que aparece (`ateOnde()` diz até que instante
// a história já pode ir) e devagar, para o que está tocando não engasgar, ou com `pressa()`.
// `data-ate` num grupo = dali para baixo outra coisa cobre: a figura guardada termina ali. `F.nitidez()` = teto de pixels por ponto.
async function palco(svg, tela, F, { teto = innerWidth < 700 ? 200 : 340, guarda = innerWidth < 700 ? 2 : 3, cede, ja, pressa = () => false } = {}) {
  const ctx2 = tela.getContext('2d', { alpha: false }), conta = n => n.getElementsByTagName('*').length + 1, t00 = performance.now(), tempos = {};
  const medida = p => { const b = p.getBBox(), e = p.closest('[data-ate]'), h = e ? +e.dataset.ate - b.y : 1e9; return h < b.height ? { x: b.x, y: b.y, width: b.width, height: Math.max(0, h) } : b; };
  // 1 · quem muda durante o filme?
  const mudou = new Set(), dentro = new Set(), ob = new MutationObserver(() => {}); ob.observe(svg, { subtree: true, attributes: true });
  for (let t = 0; t <= F.DUR; t += .17) { F.render(t); ob.takeRecords().forEach(r => mudou.add(r.target)); if (cede) await cede(); } ob.disconnect(); mudou.delete(svg); mudou.forEach(e => { for (let p = e.parentNode; p && p !== svg.parentNode; p = p.parentNode) dentro.add(p); }); tempos.muda = performance.now() - t00;
  // 2 · separa as peças paradas (irmãos parados seguidos viram uma peça só)
  const pecas = [], pesada = n => conta(n) >= 7 || n.outerHTML.length > 2500 || n.querySelector?.('[clip-path]') || n.hasAttribute('clip-path');
  (function anda(pai, cena) {
    let leva = []; const fecha = () => { if (leva.length && (leva.length > 1 ? leva.reduce((a, n) => a + conta(n), 0) >= 7 || leva.some(pesada) : pesada(leva[0]))) { const g = document.createElementNS(NS, 'g'); pai.insertBefore(g, leva[0]); g.append(...leva); g.cena = cena; pecas.push(g); } leva = []; };
    for (const n of [...pai.children]) { const c = pai === svg ? n : cena; if (n.tagName === 'defs' && pai === svg) continue;
      if (dentro.has(n)) { fecha(); anda(n, c); } else if (mudou.has(n)) { fecha(); if (n.tagName === 'g') { leva = [...n.children]; const p0 = pai; pai = n; fecha(); pai = p0; } } else leva.push(n);
    } fecha();
  })(svg);
  const ehPeca = new Set(pecas), caixa = new Map(); { const esc = [...svg.querySelectorAll('[style*="none"]')]; esc.forEach(e => e.style.display = ''); pecas.forEach(p => caixa.set(p, medida(p))); esc.forEach(e => e.style.display = 'none'); } tempos.pecas = performance.now() - t00;
  // matriz de cada nó, sem pedir nada ao navegador
  const mat = new WeakMap(), G = Math.PI / 180, mult = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matriz = (n, tf) => { let m = mat.get(n); if (m && m.t === tf) return m.q; let q = [1, 0, 0, 1, 0, 0]; for (const [, op, a] of tf.matchAll(/(\w+)\(([^)]*)\)/g)) { const v = a.trim().split(/[\s,]+/).map(Number); if (op === 'translate') q = mult(q, [1, 0, 0, 1, v[0], v[1] || 0]); else if (op === 'scale') q = mult(q, [v[0], 0, 0, v[1] ?? v[0], 0, 0]); else if (op === 'rotate') { const c = Math.cos(v[0] * G), s = Math.sin(v[0] * G); if (v.length > 1) q = mult(mult(mult(q, [1, 0, 0, 1, v[1], v[2]]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -v[1], -v[2]]); else q = mult(q, [c, s, -s, c, 0, 0]); } else if (op === 'skewY') q = mult(q, [1, Math.tan(v[0] * G), 0, 1, 0, 0]); else if (op === 'skewX') q = mult(q, [1, 0, Math.tan(v[0] * G), 1, 0, 0]); else if (op === 'matrix') q = mult(q, v); } mat.set(n, { t: tf, q }); return q; };
  // 3 · maior tamanho em que cada peça aparece, que parte dela a tela mostra e quando a cena entra
  const escala = new Map(), visto = new Map(), quando = new Map(), desde = new Map();
  async function mede() {
    escala.clear(); visto.clear(); quando.clear(); desde.clear(); const { W, H } = F.V, mx = W * .07, my = H * .07;
    for (let t = 0; t <= F.DUR; t += .22) { F.render(t); (function no(n, m) { if (n.style.display === 'none' || n.tagName === 'defs') return; const tf = n.getAttribute('transform'); if (tf) m = mult(m, matriz(n, tf)); if (n.parentNode === svg && n.tagName === 'g') { const q = quando.get(n) || [t, t]; q[1] = t; quando.set(n, q); }
        if (ehPeca.has(n)) { const e = Math.hypot(m[0], m[1]), dt = m[0] * m[3] - m[1] * m[2]; if (e < .002 || Math.abs(dt) < 1e-6) return; if (!desde.has(n)) desde.set(n, t); { const l = escala.get(n) || []; l.push(e); escala.set(n, l); } const c = visto.get(n) || [1e9, 1e9, -1e9, -1e9]; for (const [x, y] of [[-mx, -my], [W + mx, -my], [-mx, H + my], [W + mx, H + my]]) { const a = x - m[4], b = y - m[5], X = (m[3] * a - m[2] * b) / dt, Y = (m[0] * b - m[1] * a) / dt; c[0] = Math.min(c[0], X); c[1] = Math.min(c[1], Y); c[2] = Math.max(c[2], X); c[3] = Math.max(c[3], Y); } visto.set(n, c); return; }
        for (const q of n.children) if (q.tagName === 'g') no(q, m); })(svg, [1, 0, 0, 1, 0, 0]); if (cede) await cede(); }
    // um mergulho rápido da câmera não obriga a desenhar a cena inteira gigante
    escala.forEach((l, n) => { l.sort((a, b) => a - b); escala.set(n, Math.min(l.at(-1), l[l.length >> 1] * 1.35)); });
  }
  const figs = new Map(), pronta = new Map(); let vez = 0, k0 = 1, ultimo = 0;
  const peso = () => [...figs.values()].reduce((a, g) => a + (g ? g.c.width * g.c.height * 4 : 0), 0) / 1e6, quadroLivre = () => new Promise(r => { const k = setTimeout(r, 60); requestAnimationFrame(() => { clearTimeout(k); setTimeout(r, 0); }); });
  async function faz(p) {
    let { x, y, width: w, height: h } = caixa.get(p); if (!w || !h) return; const q = visto.get(p); if (!q) return; const x1 = Math.min(x + w + 4, q[2]), y1 = Math.min(y + h + 4, q[3]); x = Math.max(x - 4, q[0]); y = Math.max(y - 4, q[1]); w = x1 - x; h = y1 - y; if (w <= 1 || h <= 1) { figs.set(p, null); return; }
    let k = Math.max(.05, escala.get(p) * k0); k = Math.min(k, Math.sqrt(6e6 / (w * h)), 8000 / w, 8000 / h); if (innerWidth < 700 && w * h * k * k > 1.2e6) k *= .82; const pw = Math.ceil(w * k), ph = Math.ceil(h * k), eu = vez;
    const url = URL.createObjectURL(new Blob([`<svg xmlns="${NS}" width="${pw}" height="${ph}" viewBox="${x} ${y} ${pw / k} ${ph / k}">${p.innerHTML}</svg>`], { type: 'image/svg+xml' })), im = new Image(); im.src = url; await im.decode().catch(() => new Promise(r => { im.onload = im.onerror = r; }));
    const c = document.createElement('canvas'); c.width = pw; c.height = ph; c.getContext('2d').drawImage(im, 0, 0);URL.revokeObjectURL(url); if (eu === vez) figs.set(p, { c, x, y, w: pw / k, h: ph / k });
  }
  // prepara uma cena; com pressa faz tudo de uma vez, sem pressa cede a vez a cada peça para o filme não engasgar
  function prepara(cena, pressa) {
    let q = pronta.get(cena); if (q) { q.pressa ||= pressa; return q.p; } q = { pressa }; pronta.set(cena, q); const eu = vez, L = pecas.filter(p => p.cena === cena);
    q.p = (async () => { for (let i = 0; i < L.length && eu === vez;) { const n = q.pressa ? 8 : 1; await Promise.all(L.slice(i, i + n).map(faz)); i += n; if (!q.pressa) await quadroLivre(); } })(); return q.p;
  }
  const cenasEm = t => [...quando].filter(([, [a, b]]) => t >= a - .25 && t <= b + .25).map(([c]) => c), falta = (c, t) => { const [a, b] = quando.get(c); return t > b ? a + F.DUR - t : Math.max(0, a - t); };
  // mantém prontas as próximas cenas; passou do teto de memória, solta a que vai demorar mais a voltar
  function cuida(t) { if (Math.abs(t - ultimo) < .5) return; ultimo = t; const L = [...quando.keys()].sort((a, b) => falta(a, t) - falta(b, t)); const prox = L.find(c => !pronta.has(c)); if (peso() > teto) { const s = L.slice(guarda).reverse().find(c => pronta.has(c)); if (s) { pronta.delete(s); pecas.forEach(p => p.cena === s && figs.delete(p)); } } else if (prox && ![...pronta].some(([, q]) => q.fazendo)) { const q = prepara(prox); const o = pronta.get(prox); o.fazendo = 1; q.then(() => o.fazendo = 0); } if (L.indexOf(prox) > -1 && L.indexOf(prox) < guarda && !pronta.has(prox)) prepara(prox); }
  // o que aparece primeiro fica pronto primeiro
  let feito = Infinity;
  async function emOrdem() {
    const eu = vez, L = pecas.filter(p => desde.has(p)).sort((a, b) => desde.get(a) - desde.get(b)); let i = 0, tudo; feito = 0;
    [...quando.keys()].forEach(c => pronta.set(c, { p: new Promise(r => { tudo = r; }) }));
    const anda = async n => { await Promise.all(L.slice(i, i + n).map(faz)); i += n; feito = i < L.length ? desde.get(L[i]) - .22 : Infinity; };
    while (i < L.length && desde.get(L[i]) <= ja + .22 && eu === vez) { await anda(pressa() ? 6 : 2); if (cede) await cede(); else await quadroLivre(); }
    (async () => { while (i < L.length && eu === vez && svg.isConnected) { await anda(pressa() ? 6 : 1); await quadroLivre(); } tudo(); })();
  }
  async function assa(t = 0, ordem) { vez++; figs.clear(); pronta.clear(); feito = Infinity; const dpr = Math.min(F.nitidez?.() ?? 2, devicePixelRatio || 1), cw = svg.clientWidth, ch = svg.clientHeight; F.tamanho(cw, ch); const L = Math.round(cw * dpr), A = Math.round(ch * dpr); if (tela.width !== L || tela.height !== A) { tela.width = L; tela.height = A; } /* mudar a medida apaga a tela */ k0 = tela.width / F.V.W; await mede(); tempos.mede = performance.now() - t00; if (ordem) await emOrdem(); else await Promise.all(cenasEm(t).map(c => prepara(c, true))); tempos.assa = performance.now() - t00; }
  const em = t => Promise.all(cenasEm(t).map(c => prepara(c, true)));
  // 4 · desenha um quadro
  const cam = new WeakMap(), cor = new Map();
  const corte = n => { const id = n.getAttribute('clip-path'); if (!id) return null; let c = cor.get(id); if (!c) { c = { e: svg.querySelector(id.slice(4, -1)).firstChild }; cor.set(id, c); } const d = c.e.getAttribute('d'); if (c.d !== d) { c.d = d; c.p = new Path2D(d); } return c.p; };
  function pinta() {
    ctx2.setTransform(k0, 0, 0, k0, 0, 0);
    (function no(n) {
      if (n.style.display === 'none' || n.tagName === 'defs') return; const fg = figs.get(n); if (fg === null) return; const tf = n.getAttribute('transform'), op = n.getAttribute('opacity'), cl = fg ? null : corte(n); if (op && +op === 0) return; if (tf || op || cl) ctx2.save();
      if (cl && n.parentNode === svg) ctx2.clip(cl); if (tf) ctx2.transform(...matriz(n, tf)); if (cl && n.parentNode !== svg) ctx2.clip(cl); if (op) ctx2.globalAlpha *= +op;
      if (fg) ctx2.drawImage(fg.c, fg.x, fg.y, fg.w, fg.h);
      else if (n.tagName === 'path') { const d = n.getAttribute('d'); let c = cam.get(n); if (!c || c.d !== d) { c = { d, p: new Path2D(d), f: n.getAttribute('fill'), s: n.getAttribute('stroke'), w: +n.getAttribute('stroke-width'), r: n.getAttribute('fill-rule') || 'nonzero' }; cam.set(n, c); } if (c.f && c.f !== 'none') { ctx2.fillStyle = c.f; ctx2.fill(c.p, c.r); } if (c.s && c.s !== 'none') { ctx2.strokeStyle = c.s; ctx2.lineWidth = c.w || 1; ctx2.lineCap = ctx2.lineJoin = 'round'; ctx2.stroke(c.p); } }
      else for (const q of n.children) no(q);
      if (tf || op || cl) ctx2.restore();
    })(svg);
  }
  await assa(0, ja !== undefined); cede = null; return { assa, pinta, cuida, em, peso, pecas, tempos, ateOnde: () => feito };
}
