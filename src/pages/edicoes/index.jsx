/*
 * EDIÇÕES (`/edicoes`, laranja) — uma página só, contínua (Wilker, 22/12/2026):
 * abertura → as 17 edições inteiras, da estreia à mais recente → convite. No
 * fim de uma edição a rolagem entra na próxima. A régua dos anos fica na base.
 *
 *   secoes/Abertura.jsx · secoes/Edicao.jsx (a porta e os capítulos) · secoes/Regua.jsx
 *
 * `/edicoes/<código>` não é outra página: é o endereço daquele ponto da linha.
 * Abrir o link já chega na edição, e o endereço acompanha a rolagem (sem nova
 * entrada no histórico), para o voltar do navegador reabrir onde se estava.
 *
 * A rolagem é a da página, sem captura: aqui só se lê a posição e se escreve
 * `--p` em cada porta e na régua. Nada troca sozinho.
 *
 * Dados: ./acervo.js; texto: src/data/conteudo/edicoes.js. scw-edicoes.css:
 * galeria, marcas e vídeo; scw-edicoes-linha.css: o resto.
 */
import React from 'react'
import '../../styles/scw-edicoes.css'
import '../../styles/scw-edicoes-linha.css'
import { Botao } from '../../components/Botao'
import { PAGINA } from '../../data/conteudo/edicoes'
import { useReservaDaBase } from '../../hooks/useReservaDaBase'
import { applyPageMeta } from '../../lib/pageMeta'
import { EDICOES, codigoDaRota } from './acervo'
import { Abertura } from './secoes/Abertura'
import { Edicao } from './secoes/Edicao'
import { Regua } from './secoes/Regua'

const F = PAGINA.chamada
const CHEGADA = 0.86        // quanto da porta já abriu ao chegar por um link
const SOME = 280            // ms da troca suave num salto longo
const prende = (v, a, b) => Math.min(b, Math.max(a, v))
const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function EdicoesPage({ path = '/edicoes', navigate }) {
  const alvo = codigoDaRota(path)
  const [atual, setAtual] = React.useState(alvo)
  const raiz = React.useRef(null)
  const regua = React.useRef(null)
  useReservaDaBase(regua)

  /* Leva até uma edição: perto, desliza; longe, a página apaga e acende lá. */
  const levar = React.useCallback((code, jeito = 'suave') => {
    const edicao = document.getElementById(`ed-${code}`)
    if (!edicao) return
    const topo = () => {
      const porta = edicao.querySelector('.ed-porta')
      const curso = porta.offsetHeight - porta.firstElementChild.offsetHeight
      return Math.round(porta.getBoundingClientRect().top + window.scrollY + Math.max(0, curso) * CHEGADA)
    }
    const focar = () => edicao.querySelector('h2').focus({ preventScroll: true })
    const pular = () => { window.scrollTo({ top: topo(), behavior: 'instant' }); focar() }
    if (jeito === 'direto' || semMovimento()) return pular()
    if (Math.abs(topo() - window.scrollY) < innerHeight * 2.5) { window.scrollTo({ top: topo(), behavior: 'smooth' }); focar(); return }
    raiz.current.dataset.saltando = ''
    setTimeout(() => { if (!raiz.current) return; pular(); requestAnimationFrame(() => { if (raiz.current) delete raiz.current.dataset.saltando }) }, SOME)
  }, [])
  const ir = React.useCallback((code) => (e) => { e.preventDefault(); levar(code) }, [levar])

  /* Chegou por link: duas voltas de quadro, porque o roteador ainda rola ao
     topo; e de novo quando as fontes assentam, se ninguém rolou. */
  React.useEffect(() => {
    if (!alvo) return undefined
    let vivo = true
    let y = null
    requestAnimationFrame(() => requestAnimationFrame(() => { if (vivo) { levar(alvo, 'direto'); y = window.scrollY } }))
    document.fonts?.ready.then(() => setTimeout(() => { if (vivo && y != null && Math.abs(window.scrollY - y) < 4) levar(alvo, 'direto') }, 60))
    return () => { vivo = false }
  }, [alvo, levar])

  React.useLayoutEffect(() => {
    const artigos = [...raiz.current.querySelectorAll('.ed-edicao')]
    const portas = artigos.map((a) => a.querySelector('.ed-porta'))
    let quadro = 0
    let relogio = 0
    let ultimo
    const andar = () => {
      quadro = 0
      const vh = innerHeight
      const caixas = artigos.map((a) => a.getBoundingClientRect())
      let n = -1
      caixas.forEach((c, i) => { if (c.top <= vh * 0.45) n = i })
      const cursos = portas.map((p, i) => (caixas[i].top < vh && caixas[i].top > -vh * 3 ? p.offsetHeight - p.firstElementChild.offsetHeight : null))
      portas.forEach((p, i) => {
        if (cursos[i] != null) p.style.setProperty('--p', cursos[i] > 40 ? prende(-caixas[i].top / cursos[i], 0, 1).toFixed(4) : '1')
      })
      const dentro = n < 0 ? 0 : prende((vh * 0.45 - caixas[n].top) / caixas[n].height, 0, 1)
      regua.current.style.setProperty('--p', prende((Math.max(0, n) + dentro) / (artigos.length - 1), 0, 1).toFixed(4))
      const code = n < 0 ? null : EDICOES[n].code
      if (code === ultimo) return
      ultimo = code
      setAtual(code)
      clearTimeout(relogio)
      relogio = setTimeout(() => {
        const rota = code ? `/edicoes/${code}` : '/edicoes'
        if (!location.pathname.startsWith('/edicoes') || location.pathname === rota) return
        history.replaceState(history.state, '', rota + location.search)
        applyPageMeta(rota)
      }, 300)
    }
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(andar) }
    const obs = new ResizeObserver(pedir)
    obs.observe(raiz.current)
    addEventListener('scroll', pedir, { passive: true })
    /* O endereço só começa a acompanhar depois da primeira rolagem: na carga,
       quem manda é o link por onde a pessoa chegou. */
    ultimo = alvo
    andar()
    clearTimeout(relogio)
    return () => { obs.disconnect(); removeEventListener('scroll', pedir); cancelAnimationFrame(quadro); clearTimeout(relogio) }
  }, [])

  return (
    <div ref={raiz} className="scw-pg scw-pg--edicoes">
      <Abertura ir={ir} />
      {EDICOES.map((e) => <Edicao key={e.code} code={e.code} ir={ir} navigate={navigate} />)}
      <section className="ed-fecho" aria-labelledby="ed-fecho-t">
        <h2 id="ed-fecho-t" className="scw-h1">{F.titulo}</h2>
        <Botao desenho="loja" claro href="/participar" onClick={(e) => { e.preventDefault(); navigate?.('/participar') }}>{F.acao}</Botao>
      </section>
      <Regua ref={regua} atual={atual} ir={ir} />
    </div>
  )
}

export default EdicoesPage
