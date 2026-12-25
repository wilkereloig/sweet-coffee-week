import React from 'react'
import { semEncaixe } from './semEncaixe.js'

/*
 * PARADAS DO CELULAR (Wilker, 24/12/2026: "queria o mesmo efeito de rolagem no
 * celular; quando eu rolar, ir para outra seção"). No celular o conteúdo fica todo
 * à vista, então há seção maior que a tela. Cada seção começa numa parada; a que não
 * cabe ganha outras por dentro, no começo de um bloco, e a última mostra o fim dela
 * sem adiantar a seguinte. No toque quem encaixa é o navegador (scroll-snap em
 * scw-telas.css); no mouse, useTelas.js lê as mesmas paradas.
 *
 * `data-parada` num elemento força a parada ali, como numa <section>. Seção com cena presa
 * (Como funciona, na Home) diz as próprias paradas com `data-marca`.
 */
const RESPIRO = 16

/* Bloco = { topo, fim, titulo, secao }. Devolve as paradas entre `inicio` e `fim`, sem o próprio `inicio`. */
export function escolherParadas(blocos, inicio, fim, vis) {
  const corta = (y) => blocos.some((b) => b.topo < y - 4 && b.fim > y + 4)
  const orfao = (y) => blocos.some((b) => b.titulo && b.fim <= y + 4 && y - b.fim < 60)
  const livres = [...new Set(blocos.map((b) => b.topo))].filter((y) => y > inicio + 8 && !corta(y) && !orfao(y)).sort((a, b) => a - b)
  const secoes = [...new Set(blocos.filter((b) => b.secao && b.topo > inicio + 8).map((b) => b.topo))].sort((a, b) => a - b)
  const paradas = []
  let y = inicio
  for (const limite of [...secoes, fim]) {
    /* O que conta é onde o conteúdo termina: o respiro de baixo não pede outra parada. */
    const conteudo = Math.max(y, ...blocos.filter((b) => b.topo >= y - 4 && b.topo < limite - 4).map((b) => Math.min(b.fim, limite)))
    while (conteudo - y > vis + 8) {
      const depois = livres.filter((t) => t > y + vis * 0.35 && t < conteudo - 8)
      const cabem = depois.filter((t) => t <= y + vis)
      let alvo = cabem.length ? cabem[cabem.length - 1] : depois[0] ?? conteudo
      /* Bloco maior que a tela: divide em partes iguais, para nada ficar sem ver. */
      if (alvo - y > vis + 8) {
        const partes = Math.ceil((alvo - y) / vis)
        for (let n = 1; n < partes; n++) paradas.push(y + ((alvo - y) * n) / partes)
        if (alvo === conteudo) break
      }
      /* Título e linha de apoio logo antes: descem junto com o conteúdo deles. */
      const titulo = cabem.filter((t) => t < alvo && alvo - t < 190 && blocos.some((b) => b.titulo && b.topo === t)).pop()
      if (titulo !== undefined) alvo = titulo
      if (conteudo - alvo < vis) {
        const base = conteudo - vis
        paradas.push(livres.find((t) => t >= base && t <= Math.min(alvo, base + 70)) ?? base)
        break
      }
      paradas.push(alvo)
      y = alvo
    }
    if (limite !== fim) { paradas.push(limite); y = limite }
  }
  return paradas.sort((a, b) => a - b).filter((v, n, l) => !n || v - l[n - 1] > 8)
}

/* Posição no layout: a entrada animada (transform) não mexe na conta. */
const topoDe = (el) => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y }
const INTEIRO = 'svg, picture, img, video, iframe, button, a, p, label, table'
const DE_PREFERENCIA = 'figure, blockquote, li' // só se dividem quando não cabem na tela

function blocosDe(raiz, vis) {
  const saida = []
  const anda = (pai) => {
    for (const el of pai.children) {
      if (!(el instanceof HTMLElement)) continue
      const c = getComputedStyle(el)
      if (c.display === 'contents') { anda(el); continue } // sem caixa própria: valem os filhos
      if (el.offsetHeight < 20 || el.offsetWidth < 40) continue
      if (/absolute|fixed/.test(c.position) || c.visibility === 'hidden') continue
      const topo = topoDe(el)
      const secao = el.hasAttribute('data-parada') || (el.tagName === 'SECTION' && el.offsetHeight > vis * 0.4)
      const desce = el.offsetHeight > vis * 0.5 && el.children.length > 0 && !el.matches(INTEIRO) && !(el.offsetHeight <= vis && el.matches(DE_PREFERENCIA)) && !/auto|scroll/.test(c.overflowX)
      if (!desce || secao) saida.push({ topo, fim: desce ? topo : topo + el.offsetHeight, titulo: !desce && (/^(H[1-4]|HEADER)$/.test(el.tagName) || (el.offsetHeight < 150 && /^H[1-4]$/.test(el.lastElementChild?.tagName || ''))), secao })
      if (!desce) continue
      const antes = saida.length
      anda(el)
      if (saida.length === antes) saida.push({ topo, fim: topo + el.offsetHeight }) // só tem peça solta por dentro: vale a caixa
    }
  }
  anda(raiz)
  return saida
}

export function useParadas(ativo, rota) {
  const ref = React.useRef(null)
  React.useEffect(() => {
    const caixa = ref.current
    if (!ativo || !caixa) return undefined
    /* 100svh medido: a barra do Safari abre e fecha sem mudar as paradas. */
    const regua = document.createElement('b')
    caixa.replaceChildren(regua)
    let espera = 0
    let tocando = false
    let ultima = ''
    const medir = () => {
      const paradas = []
      if (innerWidth <= 900 && document.querySelector('main [data-leitura]')) {
        const base = parseFloat(getComputedStyle(caixa.parentElement).getPropertyValue('--scw-base-ocupada')) || 0
        const tela = regua.offsetHeight - (document.querySelector('.scw-abas')?.offsetHeight || 0) - RESPIRO
        const origem = topoDe(caixa.parentElement)
        document.querySelectorAll('[data-tela]').forEach((s) => {
          if (!s.offsetHeight) return
          const vis = tela - (s.hasAttribute('data-sem-base') ? 0 : base) // a barra presa da página ainda não entrou nesta seção
          const inicio = topoDe(s)
          const marcadas = [...s.querySelectorAll('[data-marca]')]
          if (marcadas.length) { [s, ...marcadas].forEach((el) => paradas.push(topoDe(el) - origem)); return }
          const fim = inicio + s.offsetHeight
          if (s.matches('.scw-footer')) { // já traz o respiro da barra de abas
            paradas.push(inicio - origem)
            if (s.offsetHeight > regua.offsetHeight + 12) paradas.push(fim - origem - regua.offsetHeight)
            return
          }
          if (fim - inicio <= vis + RESPIRO) { paradas.push(inicio - origem); return }
          const blocos = blocosDe(s, vis)
          const comeco = (y) => y === inicio || blocos.some((b) => b.secao && b.topo === y)
          const lista = [inicio, ...escolherParadas(blocos, inicio, fim, vis)].map((y, n, l) => {
            if (comeco(y)) return y
            const antes = Math.max(inicio, ...blocos.filter((b) => b.fim <= y + 4).map((b) => b.fim))
            const cima = Math.min(RESPIRO, Math.max(0, y - antes) / 2)
            /* Última parada da seção: se falta pouco para o fim aparecer, cede o respiro de cima. */
            const limite = l[n + 1] ?? fim
            if (limite !== fim && !comeco(limite)) return y - cima
            const falta = Math.max(...blocos.filter((b) => b.topo < limite - 4).map((b) => Math.min(b.fim, limite))) - (y - cima + vis + RESPIRO)
            return y - Math.max(0, cima - Math.max(0, falta))
          })
          lista.forEach((y, n) => {
            /* Passou da tela só pelo respiro de cima: uma parada só, um pouco mais abaixo. */
            const primeiro = Math.min(...blocos.filter((b) => !b.secao && b.topo >= y).map((b) => b.topo))
            if (y > origem && comeco(y) && lista[n + 1] - y <= primeiro - y - 8) return
            const aqui = Math.round(y - origem)
            if (paradas.length && aqui - paradas.at(-1) < 12) return // já aparece no respiro da parada anterior
            paradas.push(aqui)
          })
        })
      }
      if (paradas.join() === ultima) return
      ultima = paradas.join()
      if (!('semEncaixe' in document.documentElement.dataset)) semEncaixe() // sem isto o navegador segue a marca antiga para outro lugar
      const marcas = [...caixa.querySelectorAll('i')]
      paradas.forEach((y, n) => { (marcas[n] || caixa.appendChild(document.createElement('i'))).style.top = `${y}px` })
      marcas.slice(paradas.length).forEach((m) => m.remove())
    }
    /* Nunca no meio de um gesto: mudar a parada debaixo do dedo dá um salto. */
    const pedir = () => { clearTimeout(espera); espera = setTimeout(() => (tocando ? pedir() : medir()), 180) }
    const toca = () => { tocando = true }
    const solta = () => { tocando = false }
    const campo = (e) => { if (e.target.matches?.('input, textarea, select')) semEncaixe({ ateDeslizar: true }) }
    const rolou = () => { if (espera) pedir() }
    const tamanho = new ResizeObserver(pedir)
    tamanho.observe(caixa.parentElement)
    tamanho.observe(regua)
    addEventListener('scroll', rolou, { passive: true })
    addEventListener('focusin', campo)
    addEventListener('focusout', campo)
    addEventListener('touchstart', toca, { passive: true })
    addEventListener('touchend', solta, { passive: true })
    addEventListener('touchcancel', solta, { passive: true })
    document.fonts?.ready.then(pedir)
    semEncaixe()
    pedir()
    return () => {
      clearTimeout(espera)
      tamanho.disconnect()
      removeEventListener('scroll', rolou)
      removeEventListener('focusin', campo)
      removeEventListener('focusout', campo)
      removeEventListener('touchstart', toca)
      removeEventListener('touchend', solta)
      removeEventListener('touchcancel', solta)
      caixa.replaceChildren()
    }
  }, [ativo, rota])
  return ref
}

export default useParadas
