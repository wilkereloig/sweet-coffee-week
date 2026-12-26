import React from 'react'
import { semEncaixe } from './semEncaixe.js'

/*
 * PARADAS DO TOQUE (Wilker, 24/12/2026: "quando eu rolar, ir para outra seção"; refeito em 26/12: "muitos erros na rolagem das
 * sessões"). Quem encaixa é o navegador (scroll-snap em scw-telas.css); aqui só se diz onde.
 *
 *   - Cada seção (`data-tela`) para no começo dela. Bloco com `data-parada` que enche a tela também é uma tela.
 *   - Seção mais alta que a tela: uma parada no começo e outra no fim. No meio a leitura corre solta; só há outra parada
 *     quando a dobra cortaria um texto e o navegador não deixaria parar ali (ver `marcasDe`).
 *   - Cena presa (Home) diz as próprias paradas com `data-marca`.
 *   - A primeira parada é sempre o topo da página: é ali que ela abre.
 *
 * As marcas acompanham o conteúdo no mesmo quadro em que ele muda de altura: marca velha era o que levava a página a outro lugar.
 */
const PERTO = 90 // passo pequeno demais entre duas paradas: parece tranco
const CHEIO = 0.75 // um bloco com `data-parada` só vale como tela quando enche isto dela

/* Cada tela = { topo, fim, de, ate }: a caixa e onde o conteúdo começa e termina dentro dela. Devolve as marcas:
   { y, fim } = a caixa que encaixa pelo começo; { base } = o ponto que encaixa no pé da tela.
   `tela` = a altura inteira da janela: no iPhone a leitura só corre solta entre duas paradas mais distantes do que isso.
   Mais perto, o que a dobra cortaria (`pecas`: [topo, fim] de cada texto e foto) ganha uma parada própria. */
export function marcasDe(telas, vis, tela = vis) {
  return telas.flatMap(({ topo, fim, de = topo, ate = fim, pecas = [] }) => {
    if (ate <= topo + vis + 4) return [{ y: topo, fim: topo + 1 }]
    /* Passou da tela só pelo respiro de cima: uma parada, um pouco mais abaixo. */
    if (ate - de <= vis - 8) return [{ y: ate - vis, fim: ate - vis + 1 }]
    const base = Math.min(fim, ate + 24), ultima = base - vis, dobra = topo + vis
    const cortadas = ultima - topo > tela || ultima - topo < 2 * PERTO ? [] : pecas.filter(([y, p]) => p > dobra + 2 && y < ultima && p - y < vis * 0.6)
    if (!cortadas.length) return [{ y: topo, fim }, { base }]
    /* No começo do que ficou cortado; perto demais do fim, na metade do caminho, com ele inteiro à vista. */
    let meio = Math.min(...cortadas.map(([y]) => y)) - 12
    if (ultima - meio < 2 * PERTO) meio = Math.round(Math.min(meio, Math.max((topo + ultima) / 2, Math.max(...cortadas.map(([, p]) => p)) + 12 - vis)))
    return [{ y: topo, fim }, { y: meio, fim: meio + 1 }, { base }]
  })
}

/* Posição no layout: a entrada animada (transform) não mexe na conta. */
const topoDe = (el) => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y }
/* Foto ou cena pode ser mais alta que o quadro dela, que corta o resto. */
const alturaDoDesenho = (e) => { let h = e.offsetHeight; for (let p = e.parentElement; p && !p.matches('[data-tela]'); p = p.parentElement) if (/hidden|clip/.test(getComputedStyle(p).overflowY)) h = Math.min(h, p.offsetHeight); return h }
const CONTEUDO = 'h1, h2, h3, h4, p, a, button, li, dt, dd, img, video, canvas, input, textarea, figure, table'

const ids = new WeakMap()
let proximo = 0
const idDe = (s) => { if (!ids.has(s)) ids.set(s, ++proximo); return ids.get(s) }

/* As telas da página, na ordem, com a altura que sobra para ler (`vis`). Serve ao toque e à roda numa janela estreita (useTelas.js). */
export function lerTelas(altura) {
  const abas = document.querySelector('.scw-abas')?.offsetHeight || 0
  const topoFixo = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  const base = parseFloat(getComputedStyle(document.querySelector('.scw-raiz')).getPropertyValue('--scw-base-ocupada')) || 0
  const vis = altura - abas - topoFixo
  const secoes = [...document.querySelectorAll('[data-tela]')].filter((s) => s.offsetHeight)
  return secoes.flatMap((s, n) => {
    const inicio = n ? topoDe(s) : 0 // o que vier antes da primeira seção faz parte dela
    const fim = topoDe(s) + s.offsetHeight
    const marcadas = [...s.querySelectorAll('[data-marca]')].map(topoDe)
    if (marcadas.length) return [inicio, ...marcadas.filter((y) => y > inicio + 8)].map((topo, i) => ({ chave: `${idDe(s)}.${i}`, topo, fim: topo + 1, vis }))
    if (s.matches('.scw-footer')) return [{ chave: `${idDe(s)}.0`, topo: inicio + topoFixo, fim, vis: altura - topoFixo, base: abas }] // já traz o respiro da barra de abas
    const util = vis - (s.hasAttribute('data-sem-base') ? 0 : base)
    const cortes = [...s.querySelectorAll('[data-parada]')].filter((b) => b.offsetHeight >= util * CHEIO).map(topoDe).filter((y) => y > inicio + 60 && y < fim - 60)
    const pontas = [inicio, ...new Set(cortes), fim]
    const pecas = [...s.querySelectorAll(CONTEUDO)].filter((e) => e.offsetHeight > 3 && e.offsetWidth > 3 && !e.closest('.scw-sr, dialog')).map((e) => { const y = topoDe(e); return [y, y + (e.matches('img, video, canvas') ? alturaDoDesenho(e) : e.offsetHeight)] })
    return pontas.slice(0, -1).map((topo, i) => {
      const ate = pontas[i + 1], dentro = pecas.filter(([y]) => y >= topo - 2 && y < ate - 2)
      return { chave: `${idDe(s)}.${i}`, topo, fim: ate, de: topo ? Math.min(ate, ...dentro.map(([y]) => y)) : 0, ate: Math.min(ate, Math.max(topo, ...dentro.map(([, y]) => y))), pecas: dentro, vis: util, base }
    })
  })
}

export function useParadas(ativo, rota) {
  const ref = React.useRef(null)
  React.useEffect(() => {
    const caixa = ref.current
    if (!ativo || !caixa) return undefined
    /* 100svh medido: a barra do Safari abre e fecha sem mudar as paradas. */
    const regua = document.createElement('b')
    caixa.replaceChildren(regua)
    let ultima = ''
    let liga = 0
    const vigia = new ResizeObserver(() => medir())
    const vistas = new WeakSet()
    /* Cada marca é da seção dela, do começo ao fim: o navegador segue a marca em que parou, e se ela trocasse de lugar a página iria junto. */
    const postas = new Map()
    const medir = () => {
      const marcas = []
      const tem = document.querySelector('main [data-tela]')
      if (tem) {
        const origem = topoDe(caixa.parentElement)
        const tela = regua.offsetHeight
        for (const t of lerTelas(tela)) for (const [n, m] of marcasDe([t], t.vis, tela).entries()) {
          const chave = `${t.chave} ${m.base ? 'pe' : n ? 'meio' : 'topo'}`
          marcas.push(m.base ? { chave, pe: true, topo: m.base - origem + (t.base || 0) - 1, alto: 1 } : { chave, topo: m.y - origem, alto: m.fim - m.y })
        }
        document.querySelectorAll('[data-tela]').forEach((s) => { if (!vistas.has(s)) { vistas.add(s); vigia.observe(s) } })
      }
      const agora = JSON.stringify(marcas)
      if (agora === ultima) return
      ultima = agora
      for (const [chave, i] of postas) if (!marcas.some((m) => m.chave === chave)) { i.remove(); postas.delete(chave) }
      /* De trás para a frente: a nova entra antes da seguinte, e a ordem no documento é a da página. */
      marcas.reverse().forEach((m, n) => {
        const i = postas.get(m.chave) || document.createElement('i')
        i.toggleAttribute('data-pe', !!m.pe)
        i.style.top = `${Math.round(m.topo)}px`
        i.style.height = `${Math.round(m.alto)}px`
        if (!postas.has(m.chave)) {
          postas.set(m.chave, i)
          caixa.insertBefore(i, n ? postas.get(marcas[n - 1].chave) : null)
        }
      })
      /* O encaixe só liga com as marcas já no lugar: se elas nascem com ele ligado, o Safari encaixa numa qualquer. */
      if (!tem) { cancelAnimationFrame(liga); liga = 0; caixa.removeAttribute('data-pronta') }
      else if (!liga) liga = requestAnimationFrame(() => { liga = requestAnimationFrame(() => { caixa.toggleAttribute('data-pronta', true) }) })
    }
    /* Quem preenche um formulário não é puxado: o encaixe só volta no próximo deslizar. */
    const campo = (e) => { if (e.target.matches?.('input, textarea, select')) semEncaixe({ ateDeslizar: true }) }
    vigia.observe(caixa.parentElement)
    vigia.observe(regua)
    addEventListener('focusin', campo)
    addEventListener('focusout', campo)
    medir()
    return () => {
      vigia.disconnect()
      removeEventListener('focusin', campo)
      removeEventListener('focusout', campo)
      cancelAnimationFrame(liga)
      caixa.removeAttribute('data-pronta')
      caixa.replaceChildren()
    }
  }, [ativo, rota])
  return ref
}

export default useParadas
