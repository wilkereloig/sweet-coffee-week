/*
 * EDIÇÕES (`/edicoes`, laranja) — uma página só, contínua (Wilker, 22/12/2026):
 * abertura → as 17 edições, da estreia à mais recente → convite. Cada edição é
 * UMA tela, com tudo dela em abas (24/12/2026). A régua dos anos fica na base e
 * troca de edição sem sair do que se está vendo: quem olha o pódio de um ano e
 * toca em outro cai no pódio do outro.
 *
 *   secoes/Abertura.jsx · secoes/Edicao.jsx (o painel e as abas) · secoes/Regua.jsx
 *
 * `/edicoes/<código>` não é outra página: é o endereço daquele ponto da linha, e
 * `?aba=` o da aba (./abas.js). Abrir o link já chega lá, e o endereço acompanha
 * a rolagem e a troca de aba (sem nova entrada no histórico), para o voltar do
 * navegador reabrir onde se estava.
 *
 * Aqui se lê a posição (`--p` da régua, edição atual) e se apresenta cada edição
 * quando ela entra na tela: a foto cresce no tempo (~900 ms).
 *
 * Dados: ./acervo.js; texto: src/data/conteudo/edicoes.js. scw-edicoes.css:
 * galeria e foto ampliada; scw-edicoes-linha.css: abertura, cores e régua;
 * telas/edicoes.css: a tela da edição e o encaixe de tudo na janela.
 */
import React from 'react'
import '../../styles/scw-edicoes.css'
import '../../styles/scw-edicoes-linha.css'
import '../../styles/telas/edicoes.css'
import { Botao } from '../../components/Botao'
import { Chamada } from '../../components/blocos/Chamada'
import { PAGINA } from '../../data/conteudo/edicoes'
import { useReservaDaBase } from '../../hooks/useReservaDaBase'
import { applyPageMeta } from '../../lib/pageMeta'
import { guardarAltura } from '../../router'
import { EDICOES, detalhe } from './acervo'
import { PADRAO, abasDe, destinoDe, enderecoDe } from './abas'
import { Abertura } from './secoes/Abertura'
import { Edicao } from './secoes/Edicao'
import { Regua } from './secoes/Regua'

const F = PAGINA.chamada
const SOME = 280            // ms da troca suave num salto longo
const prende = (v, a, b) => Math.min(b, Math.max(a, v))
const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function EdicoesPage({ path = '/edicoes', navigate }) {
  const pedido = destinoDe(path, location.search, location.hash)
  const alvo = pedido.code
  const [atual, setAtual] = React.useState(alvo)
  const [abas, setAbas] = React.useState(() => (pedido.aba ? { [alvo]: pedido.aba } : {})) // { código: aba aberta }
  /* Categoria do pódio que a pessoa escolheu: vale para todas as edições. */
  const [categoria, setCategoria] = React.useState(null)
  const aqui = React.useRef(null)
  aqui.current = { atual, abas }
  const raiz = React.useRef(null)
  const regua = React.useRef(null)
  useReservaDaBase(regua)

  /* Leva até uma edição: perto, desliza; longe, a página apaga e acende lá. */
  const levar = React.useCallback((code, jeito = 'suave') => {
    const edicao = document.getElementById(`ed-${code}`)
    if (!edicao) return
    const topo = () => Math.round(edicao.getBoundingClientRect().top + window.scrollY)
    const focar = () => edicao.querySelector('h2').focus({ preventScroll: true })
    const pular = () => { window.scrollTo({ top: topo(), behavior: 'instant' }); focar() }
    if (jeito === 'direto' || semMovimento()) return pular()
    if (Math.abs(topo() - window.scrollY) < innerHeight * 2.5) { window.scrollTo({ top: topo(), behavior: 'smooth' }); focar(); return }
    raiz.current.dataset.saltando = ''
    setTimeout(() => { if (!raiz.current) return; pular(); requestAnimationFrame(() => { if (raiz.current) delete raiz.current.dataset.saltando }) }, SOME)
  }, [])
  /* Trocar de edição mantém o assunto: a aba aberta vai junto, se a outra tiver. */
  const ir = React.useCallback((code) => (e) => {
    e.preventDefault()
    const { atual: de, abas: abertas } = aqui.current
    const aba = (de && abertas[de]) || PADRAO
    const la = abasDe(detalhe(code)).includes(aba) ? aba : PADRAO
    if (de && de !== code) setAbas((v) => ({ ...v, [code]: la }))
    /* Clicar numa edição entra no histórico (o Voltar desfaz); rolar, não. */
    if (de !== code) {
      guardarAltura()
      history.pushState(null, '', enderecoDe(code, de ? la : abertas[code], location.search))
      applyPageMeta(`/edicoes/${code}`)
    }
    levar(code)
  }, [levar])

  const trocar = React.useCallback((code, aba) => {
    setAbas((v) => ({ ...v, [code]: aba }))
    history.replaceState(history.state, '', enderecoDe(code, aba, location.search))
  }, [])

  /* Endereço que muda com a página aberta: `?aba=` ou âncora antiga. */
  React.useEffect(() => {
    const ler = () => {
      const { code, aba } = destinoDe(location.pathname, location.search, location.hash)
      if (!code || !aba) return
      setAbas((v) => (v[code] === aba ? v : { ...v, [code]: aba }))
      if (location.hash) requestAnimationFrame(() => levar(code, 'direto'))
    }
    ler()
    addEventListener('hashchange', ler)
    return () => removeEventListener('hashchange', ler)
  }, [path, levar])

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
    /* No toque, o encaixe do navegador se prende ao rodapé enquanto a página ainda
       carrega e a deixaria aberta no fim: sem link de edição, começa na abertura. */
    if (!alvo) window.scrollTo({ top: 0, behavior: 'instant' })
    const artigos = [...raiz.current.querySelectorAll('.ed-edicao')]
    let quadro = 0
    let relogio = 0
    let ultimo
    const andar = () => {
      quadro = 0
      const vh = innerHeight
      const caixas = artigos.map((a) => a.getBoundingClientRect())
      let n = -1
      caixas.forEach((c, i) => { if (c.top <= vh * 0.45) n = i })
      const dentro = n < 0 ? 0 : prende((vh * 0.45 - caixas[n].top) / caixas[n].height, 0, 1)
      regua.current.style.setProperty('--p', prende((Math.max(0, n) + dentro) / (artigos.length - 1), 0, 1).toFixed(4))
      const code = n < 0 ? null : EDICOES[n].code
      if (code === ultimo) return
      ultimo = code
      setAtual(code)
      clearTimeout(relogio)
      relogio = setTimeout(() => {
        const rota = code ? `/edicoes/${code}` : '/edicoes'
        const novo = enderecoDe(code, aqui.current.abas[code], location.search)
        if (!location.pathname.startsWith('/edicoes') || location.pathname + location.search === novo) return
        history.replaceState(history.state, '', novo)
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

  /* A edição nasce fechada só quando há movimento; aberta uma vez, fica aberta. */
  React.useLayoutEffect(() => {
    if (semMovimento() || !window.IntersectionObserver) return undefined
    const pagina = raiz.current
    pagina.dataset.portas = 'fechadas'
    const o = new IntersectionObserver((vistas) => vistas.forEach((v) => {
      if (!v.isIntersecting) return
      v.target.classList.add('is-aberta')
      o.unobserve(v.target)
    }), { threshold: 0.3 })
    pagina.querySelectorAll('.ed-porta').forEach((p) => o.observe(p))
    return () => { o.disconnect(); delete pagina.dataset.portas }
  }, [])

  return (
    <div ref={raiz} className="scw-pg scw-pg--edicoes">
      <Abertura ir={ir} />
      {EDICOES.map((e) => <Edicao key={e.code} code={e.code} aba={abas[e.code]} trocar={trocar} categoria={categoria} escolherCategoria={setCategoria} ir={ir} navigate={navigate} />)}
      <Chamada id="ed-fecho-t" className="ed-fecho" titulo={F.titulo} desenho="loja" tinta="#3D1308"
        acao={<Botao desenho="loja" claro href="/participar" onClick={(e) => { e.preventDefault(); navigate?.('/participar') }}>{F.acao}</Botao>} />
      <Regua ref={regua} atual={atual} ir={ir} />
    </div>
  )
}

export default EdicoesPage
