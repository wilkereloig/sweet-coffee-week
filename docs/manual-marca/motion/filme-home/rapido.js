// Medir um ponto ao longo de uma curva é lento no navegador (9 s dos 10 s de montagem). Aqui a curva vira uma linha de pontinhos, medida uma vez.
(() => {
  const P = SVGPathElement.prototype, len0 = P.getTotalLength, pt0 = P.getPointAtLength, guarda = new Map(), N = { M: 2, L: 2, H: 1, V: 1, C: 6, Q: 4, Z: 0 };
  function mede(d) {
    let m = guarda.get(d); if (m !== undefined) return m; m = null; if (!/[a-y]/.test(d.replace(/e-?\d/g, ''))) {
      const pts = []; let x = 0, y = 0, x0 = 0, y0 = 0; const vai = (a, b) => { const q = pts.at(-1), s = q ? q[2] + Math.hypot(a - q[0], b - q[1]) : 0; pts.push([a, b, s]); x = a; y = b; };
      for (const [, c, a] of d.matchAll(/([A-Zz])([^A-Zz]*)/g)) { const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || []).map(Number), n = N[c.toUpperCase()]; if (n === undefined) { guarda.set(d, null); return null; } if (!n) { vai(x0, y0); continue; }
        for (let i = 0; i + n <= v.length; i += n) { const w = v.slice(i, i + n); if (c === 'M' && !i) { if (pts.length) { guarda.set(d, null); return null; } vai(w[0], w[1]); x0 = x; y0 = y; } else if (c === 'M' || c === 'L') vai(w[0], w[1]); else if (c === 'H') vai(w[0], y); else if (c === 'V') vai(x, w[0]); else { const X = x, Y = y, b = c === 'C' ? w : [X + (w[0] - X) * 2 / 3, Y + (w[1] - Y) * 2 / 3, w[2] + (w[0] - w[2]) * 2 / 3, w[3] + (w[1] - w[3]) * 2 / 3, w[2], w[3]], h = Math.hypot(b[4] - X, b[5] - Y) + Math.hypot(b[0] - X, b[1] - Y), k = Math.max(6, Math.min(40, Math.ceil(h / 5))); for (let j = 1; j <= k; j++) { const u = j / k, z = 1 - u; vai(z * z * z * X + 3 * z * z * u * b[0] + 3 * z * u * u * b[2] + u * u * u * b[4], z * z * z * Y + 3 * z * z * u * b[1] + 3 * z * u * u * b[3] + u * u * u * b[5]); } } } } m = pts.length > 1 ? pts : null; }
    if (guarda.size > 400) guarda.clear(); guarda.set(d, m); return m;
  }
  P.getTotalLength = function () { const m = mede(this.getAttribute('d') || ''); return m ? m.at(-1)[2] : len0.call(this); };
  P.getPointAtLength = function (s) { const m = mede(this.getAttribute('d') || ''); if (!m) return pt0.call(this, s); let a = 0, b = m.length - 1; if (s <= 0) return { x: m[0][0], y: m[0][1] }; if (s >= m[b][2]) return { x: m[b][0], y: m[b][1] }; while (b - a > 1) { const c = a + b >> 1; m[c][2] <= s ? a = c : b = c; } const p = m[a], q = m[b], u = (s - p[2]) / (q[2] - p[2] || 1); return { x: p[0] + (q[0] - p[0]) * u, y: p[1] + (q[1] - p[1]) * u }; };
})();
