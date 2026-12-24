/*
 * Quantas perguntas cabem por vez (tela a tela, 24/12/2026). Mede as perguntas e
 * respostas já desenhadas e reparte a lista em páginas onde cabem as perguntas
 * MAIS a maior resposta aberta: abrir nunca estoura a tela nem corta texto.
 */
import React from 'react'

const MINIMO = 52 // altura de uma pergunta: toque confortável
const FOLGA = 18 // respiro acima e abaixo do texto da pergunta
const FILETE = 2

const maior = (v) => Math.max(0, ...v)
const altura = (itens) => itens.reduce((s, i) => s + i.p, FILETE) + maior(itens.map((i) => i.r))

function repartir(itens, cabe) {
  const guloso = []
  let atual = []
  itens.forEach((i) => {
    if (atual.length && altura([...atual, i]) > cabe) { guloso.push(atual); atual = [] }
    atual.push(i)
  })
  guloso.push(atual)
  /* Páginas parelhas, quando couber: nada de última página com uma pergunta só. */
  const n = guloso.length
  const parelho = Array.from({ length: n }, (_, k) => itens.slice(Math.ceil((k * itens.length) / n), Math.ceil(((k + 1) * itens.length) / n)))
  return parelho.every((g) => g.length && altura(g) <= cabe) ? parelho : guloso
}

export function usePaginas(area, lista) {
  const [medida, setMedida] = React.useState({ cortes: [], linhas: [], minimo: 0 })
  const ids = lista.map((q) => q.id).join()

  React.useLayoutEffect(() => {
    const el = area.current
    if (!el || !ids) return undefined
    let quadro = 0
    const medir = () => {
      quadro = 0
      const itens = [...el.querySelectorAll('[data-pergunta]')].map((li) => ({
        p: FILETE + Math.max(MINIMO, li.querySelector('button > span').offsetHeight + FOLGA),
        r: li.querySelector('.scw-perguntas__resposta > div').scrollHeight,
      }))
      if (!itens.length) return
      /* A altura livre se mede sem o esticado de `minimo`: senão uma medida desfaz a outra. */
      const { minHeight } = el.style
      el.style.minHeight = '0px'
      el.removeAttribute('data-alta')
      const cabe = el.clientHeight
      const teto = el.clientWidth < 600 ? 128 : 96
      el.style.minHeight = minHeight
      if (minHeight) el.setAttribute('data-alta', '')
      const paginas = repartir(itens, cabe)
      /* A sobra vira respiro entre as perguntas, até um limite. */
      const linhas = paginas.map((g) => {
        const livre = (cabe - FILETE - maior(g.map((i) => i.r))) / g.length - FILETE
        const linha = Math.floor(Math.max(MINIMO, Math.min(teto, livre)))
        return g.reduce((s, i) => s + Math.max(i.p, linha + FILETE), FILETE) + maior(g.map((i) => i.r)) <= cabe ? linha : MINIMO
      })
      const pior = maior(paginas.map(altura))
      const nova = { cortes: paginas.map((g) => g.length), linhas, minimo: pior > cabe ? Math.ceil(pior) : 0 }
      setMedida((v) => (JSON.stringify(v) === JSON.stringify(nova) ? v : nova))
    }
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(medir) }
    medir()
    const olho = new ResizeObserver(pedir)
    olho.observe(el)
    document.fonts?.ready.then(pedir)
    document.fonts?.addEventListener?.('loadingdone', pedir)
    return () => { cancelAnimationFrame(quadro); olho.disconnect(); document.fonts?.removeEventListener?.('loadingdone', pedir) }
  }, [area, ids])

  let de = 0
  const paginas = medida.cortes.map((n) => lista.slice(de, (de += n))).filter((g) => g.length)
  if (de < lista.length) paginas.push(lista.slice(de)) // lista nova, ainda sem medida
  return { paginas, linhas: medida.linhas, minimo: medida.minimo }
}
