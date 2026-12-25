/* ============================================================================
   A abertura da Home contada pela rolagem (Wilker, 25/12/2026: "a rolagem ela vai animar a cena e um texto vai
   explicando"). A seção é alta e o quadro fica preso; cada `data-marca` é um momento, com uma frase e um trecho da cena.
   Aqui mora só a conta da rolagem: em que momento ela está e onde cada frase fica. As frases andam por CSS
   (--d = distância do momento, -1 a 1; --v = o quanto aparece); a cena pergunta `ate(marcos)` e corre até lá no ritmo dela.
   ========================================================================= */
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), suave = (v) => v * v * (3 - 2 * v)

export function ligarHistoria(quadro, aoRolar) {
  const secao = quadro.parentElement, frases = [...quadro.querySelectorAll('[data-frase]')], ultimo = frases.length - 1
  let X = null, vez = 0, antes = 0, rolouEm = 0
  const onde = () => { const passo = (secao.offsetHeight - quadro.offsetHeight) / ultimo; return passo > 0 ? lim(-secao.getBoundingClientRect().top / passo, 0, ultimo) : 0 }
  const andar = (agora) => {
    vez = 0
    const p = onde(), k = Math.min(ultimo - 1, Math.floor(p)), alvo = k + suave(lim((p - k - 0.12) / 0.6)), d = antes ? Math.min(0.05, (agora - antes) / 1000) : 0.016
    /* Voltou de uma vez (a página abriu, ou o menu levou ao começo): a frase já está no lugar, sem passar pelas outras. */
    X = X === null || alvo < X - 0.9 ? alvo : X + (alvo - X) * (1 - Math.exp(-d * 13))
    if (Math.abs(alvo - X) < 0.002) X = alvo
    frases.forEach((el, i) => { const v = lim(i - X, -1, 1); el.style.setProperty('--d', v.toFixed(3)); el.style.setProperty('--v', lim(1.12 - Math.abs(v) * 2.4).toFixed(3)) })
    secao.dataset.momento = Math.round(X) + 1
    antes = X === alvo ? 0 : agora
    if (X !== alvo) pedir()
  }
  const pedir = () => { if (!vez) vez = requestAnimationFrame(andar) }
  const rolou = () => { rolouEm = performance.now(); pedir(); aoRolar?.() }
  addEventListener('scroll', rolou, { passive: true })
  const ro = new ResizeObserver(rolou); ro.observe(secao)
  andar(0)
  return {
    /* Até onde a história vai com a rolagem onde está. `marcos` = o fim de cada momento, em segundos da cena. */
    ate(marcos) { const p = onde(), k = Math.min(ultimo - 1, Math.floor(p)); return marcos[k] + (marcos[k + 1] - marcos[k]) * lim((p - k - 0.12) / 0.68) },
    /* Para onde a cena vai quando a pessoa volta: o momento mais perto, e só depois que a página para. */
    momento: () => Math.round(onde()),
    parou: () => performance.now() - rolouEm > 110 || onde() === 0,
    desliga() { cancelAnimationFrame(vez); removeEventListener('scroll', rolou); ro.disconnect(); delete secao.dataset.momento },
  }
}
