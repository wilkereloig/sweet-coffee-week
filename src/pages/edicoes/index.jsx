/*
 * EDIÇÕES (`/edicoes`, laranja) — UMA edição por vez, em tela cheia (Wilker, 25/12/2026: "quando clicar na página
 * edições, já tem que aparecer a tela da primeira edição"; "quando alguém quiser escolher uma edição específica, a
 * pessoa pode escolher pela linha do tempo"). Sem link, abre a primeira, 2016.
 *
 * Rolar entra na edição, um assunto por tela: a capa desenhada → os combos → quem venceu → quem fez → o lançamento
 * (Cartoon) → a edição de antes e a de depois. Trocar de edição é na linha do tempo, presa na base, ou no fim da
 * leitura; rolar nunca pula de uma edição para outra. Na linha do tempo o assunto vai junto: quem olha o pódio de
 * um ano e toca em outro cai no pódio do outro.
 *
 *   Telas.jsx (EdicaoAberta, no computador; EdicaoLida, no celular) · secoes/Sugestao.jsx (o fim da página) · secoes/Regua.jsx · secoes/Troca.jsx
 *
 * `/edicoes/<código>` não é outra página: é o endereço da edição aberta, e `?aba=` o do assunto (./abas.js).
 *
 * Dados: ./acervo.js; texto: src/data/conteudo/textos/edicoes.js. CSS: scw-edicoes.css (galeria e foto ampliada),
 * scw-edicoes-linha.css (cores e linha do tempo), telas/edicoes.css (o painel de cada assunto),
 * paginas/edicoes.css (a página), telas/edicoes-celular.css.
 */
import React from 'react'
import { flushSync } from 'react-dom'
import '../../styles/scw-edicoes.css'
import '../../styles/scw-edicoes-linha.css'
import '../../styles/telas/edicoes.css'
import '../../styles/telas/edicoes-celular.css'
import { semEncaixe } from '../../hooks/semEncaixe'
import { irParaTela } from '../../hooks/useTelas'
import { useReservaDaBase } from '../../hooks/useReservaDaBase'
import { applyPageMeta } from '../../lib/pageMeta'
import { guardarAltura } from '../../router'
import { edicoes as T } from '../../data/conteudo/textos/edicoes.js'
import { EDICOES } from './acervo'
import { PADRAO, destinoDe, enderecoDe } from './abas'
import { EdicaoAberta, EdicaoLida } from './Telas'
import { ANCORA, Sugestao } from './secoes/Sugestao'
import { Regua } from './secoes/Regua'
import { Troca } from './secoes/Troca'
import { useCelular } from './useCelular'

const SOME = 280            // ms da passagem de uma edição para outra
const PRIMEIRA = EDICOES[0].code
const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function EdicoesPage({ path = '/edicoes', navigate }) {
  const alvo = destinoDe(path, location.search, location.hash).code
  const celular = useCelular()
  const [aberta, setAberta] = React.useState(alvo || PRIMEIRA)
  /* Categoria do pódio que a pessoa escolheu: vale para todas as edições. */
  const [categoria, setCategoria] = React.useState(null)
  const aqui = React.useRef(null)
  aqui.current = { celular, aberta }
  const raiz = React.useRef(null)
  const regua = React.useRef(null)
  useReservaDaBase(regua)

  /* Leva a um assunto de uma edição. Na mesma, desliza; em outra, a página apaga, troca e acende lá. */
  const salto = React.useRef(0)
  const largarSalto = React.useCallback(() => { clearTimeout(salto.current); if (raiz.current) delete raiz.current.dataset.saltando }, [])
  React.useEffect(() => largarSalto, [largarSalto])
  const levar = React.useCallback((code, jeito = 'suave', aba) => {
    largarSalto() // dois toques seguidos: vale o último
    const achar = () => document.getElementById(`ed-${code}`)
    const ponto = () => (aba && aba !== PADRAO && document.getElementById(`painel-${aba}-${code}`)) || achar()
    const focar = () => (ponto().querySelector('h2, h3[tabindex]') || achar().querySelector('h2')).focus({ preventScroll: true })
    semEncaixe()
    const pular = () => {
      semEncaixe()
      flushSync(() => setAberta(code))
      if (!achar()) return
      window.scrollTo({ top: Math.round(ponto().getBoundingClientRect().top + window.scrollY), behavior: 'instant' })
      focar()
    }
    if (jeito === 'direto' || semMovimento()) return pular()
    if (aqui.current.aberta === code) { irParaTela(ponto()); focar(); return }
    raiz.current.dataset.saltando = ''
    salto.current = setTimeout(() => { pular(); requestAnimationFrame(largarSalto) }, SOME)
  }, [largarSalto])

  const ir = React.useCallback((code, mesmoAssunto) => (e) => {
    e.preventDefault()
    /* O assunto que está na tela; no fim da leitura (as vizinhas), é a capa da outra. */
    const partes = mesmoAssunto ? [...raiz.current.querySelectorAll('[id^="painel-"], .pp-edicoes-vizinhas')].filter((p) => p.getBoundingClientRect().top <= innerHeight * 0.45) : []
    const assunto = partes.at(-1)?.id.split('-')[1]
    /* Clicar numa edição entra no histórico (o Voltar desfaz); rolar, não. */
    if (destinoDe(location.pathname).code !== code) {
      guardarAltura()
      history.pushState(null, '', enderecoDe(code, null, location.search))
      applyPageMeta(`/edicoes/${code}`)
    }
    levar(code, 'suave', assunto)
  }, [levar])
  const verCombos = React.useCallback((e) => { e.preventDefault(); levar(aqui.current.aberta, 'suave', 'combos') }, [levar])

  /* Endereço que muda com a página aberta: âncora antiga, o Voltar do navegador e "Edições" no menu, que reabre a primeira. */
  React.useEffect(() => {
    const ancora = () => { const { code, aba } = destinoDe(location.pathname, location.search, location.hash); if (code && location.hash) requestAnimationFrame(() => levar(code, 'direto', aba)) }
    const voltar = () => { if (location.pathname.startsWith('/edicoes')) setAberta(destinoDe(location.pathname).code || PRIMEIRA) }
    addEventListener('hashchange', ancora)
    addEventListener('popstate', voltar)
    return () => { removeEventListener('hashchange', ancora); removeEventListener('popstate', voltar) }
  }, [levar])

  /* Chegou por link: duas voltas de quadro, porque o roteador ainda rola ao
     topo; e de novo quando as fontes assentam, se ninguém rolou. */
  React.useEffect(() => {
    if (!alvo) return undefined
    /* Voltar ou recarregar: o roteador devolve a altura da leitura. */
    if (history.state?.altura > 0) { setAberta(alvo); return undefined }
    const pedida = destinoDe(location.pathname, location.search, location.hash).aba
    let vivo = true
    let y = null
    requestAnimationFrame(() => requestAnimationFrame(() => { if (vivo) { levar(alvo, 'direto', pedida); y = window.scrollY } }))
    document.fonts?.ready.then(() => setTimeout(() => { if (vivo && y != null && Math.abs(window.scrollY - y) < 4) levar(alvo, 'direto', pedida) }, 60))
    return () => { vivo = false }
  }, [alvo, levar])

  React.useLayoutEffect(() => {
    /* No toque, o encaixe do navegador se prende ao rodapé enquanto a página ainda carrega e a deixaria aberta no fim. */
    if (!alvo) window.scrollTo({ top: 0, behavior: 'instant' })
    /* `/edicoes#sugerir`: o link que pede sugestão abre no fim da página. */
    if (location.hash !== `#${ANCORA}`) return undefined
    const t = setTimeout(() => { semEncaixe(); document.getElementById(ANCORA)?.scrollIntoView({ behavior: 'instant' }) }, 400)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  /* A barra da linha do tempo enche enquanto se lê: a edição aberta já nasce no objeto dela e a leitura leva ao trecho seguinte. */
  React.useLayoutEffect(() => {
    let quadro = 0
    const andar = () => {
      quadro = 0
      const c = raiz.current.querySelector('.ed-edicao').getBoundingClientRect(), vh = innerHeight
      const lido = Math.min(1, Math.max(0, aqui.current.celular ? (vh * 0.45 - c.top) / c.height : -c.top / Math.max(1, c.height - vh)))
      const i = EDICOES.findIndex((e) => e.code === aqui.current.aberta)
      regua.current.style.setProperty('--p', (i + (aqui.current.celular ? Math.max(0.12, lido) : 0.5 + lido / 2)).toFixed(3))
    }
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(andar) }
    const obs = new ResizeObserver(pedir)
    obs.observe(raiz.current)
    addEventListener('scroll', pedir, { passive: true })
    andar()
    return () => { obs.disconnect(); removeEventListener('scroll', pedir); cancelAnimationFrame(quadro) }
  }, [aberta, celular])

  /* Girou o aparelho: a página troca de montagem e continua na mesma edição. */
  const montada = React.useRef(celular)
  React.useLayoutEffect(() => {
    if (montada.current === celular) return undefined
    montada.current = celular
    const q = requestAnimationFrame(() => levar(aqui.current.aberta, 'direto'))
    return () => cancelAnimationFrame(q)
  }, [celular, levar])

  return (
    <div ref={raiz} className="scw-pg scw-pg--edicoes pp-edicoes" data-leitura="">
      <h1 id="pp-edicoes-t" className="scw-sr">{T.titulo}</h1>
      {celular ? <EdicaoLida key={aberta} code={aberta} ir={ir} navigate={navigate} />
        : <EdicaoAberta key={aberta} code={aberta} ir={ir} verCombos={verCombos} categoria={categoria} escolherCategoria={setCategoria} navigate={navigate} />}
      <Sugestao navigate={navigate} />
      {celular ? <Troca ref={regua} atual={aberta} ir={ir} /> : <Regua ref={regua} atual={aberta} ir={ir} />}
    </div>
  )
}

export default EdicoesPage
