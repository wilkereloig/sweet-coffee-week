import React from 'react'
import { semEncaixe } from './semEncaixe.js'

/*
 * TELA A TELA (Wilker, 24/12/2026): cada seção ocupa a tela e a rolagem leva,
 * com suavidade, à seguinte. Seção = elemento com `data-tela`.
 *
 * Toque (celular, tablet): quem faz é o navegador, por scroll-snap (scw-telas.css).
 * Mouse e teclado: aqui. Uma volta da roda = uma tela. Seção mais alta que a
 * janela (zoom, janela baixa) anda por dentro antes de passar: nada fica inalcançável.
 * No celular, a seção alta tem paradas por dentro (useParadas.js), lidas também aqui. No computador, a seção
 * com cena presa (abertura da Home) diz as próprias paradas com `data-marca`: uma volta da roda = um momento.
 *
 * Fica de fora: movimento reduzido, janela com menos de 520 px de altura, janela
 * modal aberta, área que rola por dentro e `data-rolagem-livre` (mapa, vídeo).
 */
const DURACAO = 850
const curva = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const TECLAS = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 }

export const telasDaPagina = () => [...document.querySelectorAll('[data-tela]')].filter((el) => el.offsetHeight > 0)

/* Leva a uma seção pelo guia (GuiaTelas): no mouse, com a mesma animação da roda. */
export function irParaTela(el) {
  if (!el) return
  const pedido = new CustomEvent('scw-ir-tela', { detail: el, cancelable: true })
  if (!dispatchEvent(pedido)) return
  semEncaixe()
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

/* Para onde ir a partir de `y`. Devolve null quando não há mais nada na direção. */
export function proximaParada(caixas, y, vh, sentido) {
  let i = -1
  caixas.forEach((c, n) => { if (c.topo <= y + 4) i = n })
  if (i < 0) return sentido > 0 && caixas.length ? caixas[0].topo : null
  const { topo, altura } = caixas[i]
  const fim = Math.max(topo, topo + altura - vh)
  if (sentido > 0) {
    if (fim > y + 8) return fim - y < vh ? fim : y + vh * 0.8
    return caixas[i + 1] ? caixas[i + 1].topo : null
  }
  if (y > topo + 8) return y - topo < vh ? topo : y - vh * 0.8
  const antes = caixas[i - 1]
  return antes ? Math.max(antes.topo, antes.topo + antes.altura - vh) : topo > 0 ? 0 : null
}

/* A seção com cena presa vira uma caixa por momento, cada uma do tamanho da tela. */
const comMarcas = (caixa, el) => {
  const marcas = [...el.querySelectorAll('[data-marca]')].map((m) => Math.round(m.getBoundingClientRect().top + scrollY)).filter((y) => y > caixa.topo)
  return marcas.length ? [caixa.topo, ...marcas].map((topo) => ({ topo, altura: innerHeight })) : [caixa]
}

/* Só conta como rolagem de dentro enquanto houver para onde ir naquele sentido:
   no fim do texto, a roda volta a trocar de seção. */
const rolaPorDentro = (alvo, sentido) => {
  for (let el = alvo; el && el !== document.body; el = el.parentElement) {
    if (el.nodeType !== 1) continue
    if (el.hasAttribute('data-rolagem-livre')) return true
    if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue
    if (sentido < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true
  }
  return false
}
const modalAberto = () => [...document.querySelectorAll('[aria-modal="true"], dialog[open]')].some((el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden')

export function useTelas(ativo = true) {
  React.useEffect(() => {
    if (!ativo) return undefined
    const mouse = matchMedia('(hover: hover) and (pointer: fine)')
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)')
    let quadro = 0
    let fimDaAnimacao = 0
    let ultimoEvento = 0
    let ultimoDelta = 0
    let soma = 0

    /* Sem seção no <main> (páginas legais), rolagem comum: o rodapé sozinho pularia o texto. */
    const livre = () => !document.querySelector('main [data-tela]') || !mouse.matches || reduzido.matches || innerHeight < 520 || modalAberto()
    const levar = (destino) => {
      const de = scrollY
      const inicio = performance.now()
      cancelAnimationFrame(quadro)
      const passo = (agora) => {
        const t = Math.min(1, (agora - inicio) / DURACAO)
        scrollTo({ top: de + (destino - de) * curva(t), behavior: 'instant' })
        quadro = t < 1 ? requestAnimationFrame(passo) : 0
        if (!quadro) fimDaAnimacao = agora
      }
      quadro = requestAnimationFrame(passo)
    }
    const mover = (sentido) => {
      const telas = telasDaPagina()
      if (!telas.length) return false
      /* No celular as paradas já cobrem tudo (useParadas.js): vai direto à seguinte. */
      const paradas = [...document.querySelectorAll('.scw-paradas i')].map((el) => Math.round(el.getBoundingClientRect().top + scrollY))
      const caixas = telas.map((el) => { const r = el.getBoundingClientRect(); return { topo: Math.round(r.top + scrollY), altura: r.height } }).flatMap((c, i) => comMarcas(c, telas[i]))
      const destino = !paradas.length ? proximaParada(caixas, scrollY, innerHeight, sentido)
        : sentido > 0 ? paradas.find((y) => y > scrollY + 8) : paradas.filter((y) => y < scrollY - 8).pop()
      if (destino == null) return false
      levar(Math.min(destino, document.documentElement.scrollHeight - innerHeight))
      return true
    }

    const naRoda = (e) => {
      if (e.ctrlKey || e.defaultPrevented || livre() || Math.abs(e.deltaX) > Math.abs(e.deltaY) || rolaPorDentro(e.target, Math.sign(e.deltaY))) return
      e.preventDefault()
      const agora = performance.now()
      const forca = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1)
      const pausa = agora - ultimoEvento
      /* A inércia do trackpad continua mandando eventos cada vez mais fracos:
         só vale um gesto novo (pausa, força que cresce ou roda de mouse girando). */
      /* Com o computador ocupado o navegador soma dois eventos num só: o dobro da
         força ainda é inércia. */
      const gestoNovo = pausa > 140 || (forca >= 80 && forca >= ultimoDelta) || (forca > 24 && forca > ultimoDelta * 2.4 && agora - fimDaAnimacao > 250)
      ultimoEvento = agora
      ultimoDelta = forca
      if (quadro || agora - fimDaAnimacao < 60) { soma = 0; return }
      if (pausa > 200) soma = 0
      if (!gestoNovo && soma === 0) return
      soma += Math.sign(e.deltaY) * forca
      if (Math.abs(soma) < 12) return
      const sentido = Math.sign(soma)
      soma = 0
      mover(sentido)
    }

    const naTecla = (e) => {
      const sentido = e.key === ' ' && e.shiftKey ? -1 : TECLAS[e.key]
      if (!sentido || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || livre()) return
      const onde = e.target instanceof Element ? e.target : document.body
      if (onde.closest('input, textarea, select, [contenteditable="true"], [role="tablist"], [role="radiogroup"], [role="listbox"], [role="slider"], video, audio')) return
      if (e.key === ' ' && onde.closest('button, a, summary, [role="button"]')) return
      if (rolaPorDentro(onde, sentido)) return
      if (quadro) { e.preventDefault(); return }
      if (mover(sentido)) e.preventDefault()
    }
    /* Quem agarra a barra de rolagem ou clica num atalho manda mais que a animação. */
    const soltar = () => { if (quadro) { cancelAnimationFrame(quadro); quadro = 0 } }

    /* Tab: a seção do elemento focado encaixa, em vez de parar pela metade. No celular
       (paradas) quem mostra o foco é o navegador, e os atalhos focam o título ao chegar. */
    const naFoco = (e) => {
      if (livre() || (innerWidth <= 900 && document.querySelector('main [data-leitura]')) || !(e.target instanceof Element) || !e.target.matches(':focus-visible')) return
      const tela = e.target.closest('[data-tela]')
      if (!tela) return
      soltar() // Tab rápido: a animação do foco anterior levaria a página para longe do novo
      requestAnimationFrame(() => {
        const r = tela.getBoundingClientRect()
        if (r.height <= innerHeight + 2) {
          if (Math.abs(r.top) > 4) levar(Math.min(Math.round(r.top + scrollY), document.documentElement.scrollHeight - innerHeight))
          return
        }
        const alvo = e.target.getBoundingClientRect()
        if (alvo.top < 0 || alvo.bottom > innerHeight) e.target.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      })
    }

    const naPedida = (e) => {
      if (livre()) return
      e.preventDefault()
      levar(Math.min(Math.round(e.detail.getBoundingClientRect().top + scrollY), document.documentElement.scrollHeight - innerHeight))
    }

    addEventListener('scw-ir-tela', naPedida)
    addEventListener('wheel', naRoda, { passive: false })
    addEventListener('focusin', naFoco)
    addEventListener('keydown', naTecla)
    addEventListener('pointerdown', soltar)
    return () => {
      soltar()
      removeEventListener('scw-ir-tela', naPedida)
      removeEventListener('wheel', naRoda)
      removeEventListener('focusin', naFoco)
      removeEventListener('keydown', naTecla)
      removeEventListener('pointerdown', soltar)
    }
  }, [ativo])
}

export default useTelas
