/*
 * GUIA DA DOÇURA (`/guia-da-docura/*`) como app (Wilker, 15/12/2026): ao entrar no
 * Guia, a casca do site sai (cabeçalho, rodapé e abas; ver `ehGuia` em App.jsx) e
 * entra a do Guia, com abas próprias: Início · Explorar · Mapa · Quero ir · Carimbos.
 * Telas: /guia-da-docura, /explorar, /mapa, /quero-ir, /carimbos, /sobre, /casa/<id>.
 *
 * Produto separado da edição (Wilker, 10/12/2026): recomendação na ideia do Michelin;
 * casa só entra provada e aprovada; selo = aprovada E assinante; sem ranking nem níveis.
 *
 * Dois estados, o mesmo código:
 *  - SEM casas (no ar até a primeira casa fechar): a página EmBreve.jsx, com a casca do site.
 *  - DEMONSTRAÇÃO (`?demo`; nenhum link leva até ela): 18 casas FICTÍCIAS de
 *    src/data/guiaDemo.js, com a faixa "Demonstração" no topo.
 * Texto: src/data/conteudo/guia.js. CSS: src/styles/scw-guia.css (prefixo gd-).
 * Pendência da marca: desenho do selo, ícones dos selos temáticos, cor do Guia.
 */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { APP, DEMO } from '../../data/conteudo/guia'
import { useEndereco, useDados, useLista, link, BASE } from './nucleo'
import { CHOCO, DET, aoClicarLink, tocarGesto } from './partes'
import EmBreve from './EmBreve'
import Inicio from './telas/Inicio'
import Explorar from './telas/Explorar'
import Casa from './telas/Casa'
import Mapa from './telas/Mapa'
import QueroIr from './telas/QueroIr'
import Carimbos from './telas/Carimbos'
import Sobre from './telas/Sobre'
import Natal from './telas/Natal'
import './icones'
import '../../styles/scw-guia.css'

const CREME = '#FEF0DD'

function useCelular() {
  const q = '(max-width: 900px)'
  const [sim, setSim] = React.useState(() => window.matchMedia(q).matches)
  React.useEffect(() => {
    const m = window.matchMedia(q)
    const f = () => setSim(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return sim
}

function Aba({ aba, ativa, n }) {
  const href = link(aba.id)
  return (
    <a href={href} onClick={aoClicarLink(href)} onPointerDown={tocarGesto} className={`gd-aba ic-anima${ativa ? ' is-ativa' : ''}`} aria-current={ativa ? 'page' : undefined}>
      <span className="gd-aba__ic">
        <IconeSCW key={ativa ? 'cheio' : 'contorno'} nome={aba.desenho} cor={ativa ? CREME : CHOCO} cor2={ativa ? DET : CHOCO} contorno={!ativa} tamanho={26} />
        {n > 0 && <span key={n} className="gd-aba__n">{n}</span>}
      </span>
      <span className="gd-aba__rotulo">{aba.rotulo}</span>
    </a>
  )
}

/** Abas de baixo: o marcador desliza até a aba aberta (some fora das abas). */
function Abas({ tela, lista }) {
  const i = APP.abas.findIndex((a) => a.id === tela)
  return (
    <nav className="gd-abas" aria-label={APP.nome} style={{ '--gd-aba-i': Math.max(i, 0) }}>
      <span className={`gd-abas__marca${i < 0 ? ' is-fora' : ''}`} aria-hidden="true"><span /></span>
      {APP.abas.map((a) => <Aba key={a.id} aba={a} ativa={tela === a.id} n={a.id === 'quero-ir' ? lista.length : 0} />)}
    </nav>
  )
}

/** Topo some ao rolar para baixo e volta ao subir (celular; como app). */
function useTopoSome(ligado) {
  const [some, setSome] = React.useState(false)
  React.useEffect(() => {
    if (!ligado) { setSome(false); return undefined }
    let ultimo = window.scrollY
    let quadro = 0
    const rolou = () => {
      if (quadro) return
      quadro = requestAnimationFrame(() => {
        quadro = 0
        const y = window.scrollY
        const d = y - ultimo
        if (Math.abs(d) < 6) return
        setSome(d > 0 && y > 140)
        ultimo = y
      })
    }
    window.addEventListener('scroll', rolou, { passive: true })
    return () => { window.removeEventListener('scroll', rolou); cancelAnimationFrame(quadro) }
  }, [ligado])
  return some
}

/** Cor da barra do celular e modo "app" quando o Guia vai para a tela inicial. */
function useCascaDeApp() {
  React.useEffect(() => {
    const metas = [['theme-color', '#FEF0DD'], ['apple-mobile-web-app-capable', 'yes'], ['mobile-web-app-capable', 'yes'], ['apple-mobile-web-app-title', APP.nome], ['apple-mobile-web-app-status-bar-style', 'default']]
    const antes = metas.map(([n, v]) => {
      let el = document.querySelector(`meta[name="${n}"]`)
      const criado = !el
      if (criado) { el = document.createElement('meta'); el.name = n; document.head.append(el) }
      const velho = el.content
      el.content = v
      return () => { if (criado) el.remove(); else el.content = velho }
    })
    return () => antes.forEach((f) => f())
  }, [])
}

function Topo({ tela, demo, navigate, veioDeDentro }) {
  const interna = tela === 'casa' || tela === 'sobre' || tela === 'natal'
  const inicio = link('inicio')
  const voltar = (e) => {
    e.preventDefault()
    if (veioDeDentro) window.history.back()
    else { window.history.pushState(null, '', inicio); window.dispatchEvent(new PopStateEvent('popstate')) }
  }
  return (
    <header className="gd-topo">
      {demo && <p className="gd-topo__demo">{DEMO.curta} <a href={BASE} aria-label={DEMO.voltar}>{DEMO.sair}</a></p>}
      <div className="gd-topo__barra">
        {interna ? (
          <a href={inicio} className="gd-topo__voltar" onClick={voltar}><IconeSCW nome="seta-esquerda" cor={CHOCO} tamanho={22} /><span>{APP.casa.voltar}</span></a>
        ) : (
          <a href="/" className="gd-topo__site" onClick={(e) => { e.preventDefault(); navigate?.('/') }}><IconeSCW nome="seta-esquerda" cor={CHOCO} tamanho={22} /><span>{APP.voltarSite}</span></a>
        )}
        <a href={inicio} onClick={aoClicarLink(inicio)} className="gd-topo__marca" aria-label={`${APP.nome}, início`}>
          <IconeSCW nome="guia-docura" cor={CHOCO} cor2={DET} tamanho={30} />
          <span>{APP.nome}</span>
        </a>
        <nav className="gd-topo__abas" aria-label={APP.nome}>
          {APP.abas.map((a) => {
            const href = link(a.id)
            return <a key={a.id} href={href} onClick={aoClicarLink(href)} aria-current={tela === a.id ? 'page' : undefined}>{a.rotulo}</a>
          })}
        </nav>
      </div>
    </header>
  )
}

/** Sem casas, a página "em breve" (do site); com casas ou `?demo`, o app. */
export function GuiaPage({ navigate }) {
  const dados = useDados()
  if (dados && !dados.casas.length) return <EmBreve navigate={navigate} />
  return <GuiaApp navigate={navigate} dados={dados} />
}

function GuiaApp({ navigate, dados }) {
  const endereco = useEndereco()
  const [lista, alternar] = useLista()
  const { tela, id } = endereco
  const passos = React.useRef(0)

  React.useEffect(() => {
    document.body.classList.add('gd-app')
    return () => document.body.classList.remove('gd-app')
  }, [])
  React.useEffect(() => { passos.current += 1 }, [tela, id])
  useCascaDeApp()
  const celular = useCelular()
  const topoSome = useTopoSome(celular && tela !== 'mapa')

  const props = { dados, endereco, lista, alternar, navigate }
  let conteudo = null
  if (dados) {
    if (tela === 'explorar') conteudo = <Explorar {...props} />
    else if (tela === 'casa') conteudo = <Casa key={id} id={id} {...props} />
    else if (tela === 'mapa') conteudo = <Mapa {...props} />
    else if (tela === 'quero-ir') conteudo = <QueroIr {...props} />
    else if (tela === 'carimbos') conteudo = <Carimbos {...props} />
    else if (tela === 'sobre') conteudo = <Sobre {...props} />
    else if (tela === 'natal') conteudo = <Natal {...props} />
    else conteudo = <Inicio {...props} />
  }

  return (
    <div className={`gd-app-casca gd-app-casca--${tela}${dados?.demo ? ' tem-demo' : ''}${topoSome ? ' topo-some' : ''}`}>
      <Topo tela={tela} demo={dados?.demo} navigate={navigate} veioDeDentro={passos.current > 1} />
      <div className="gd-app-conteudo" key={`${tela}-${id || ''}`}>{conteudo}</div>
      <Abas tela={tela} lista={lista} />
    </div>
  )
}

export default GuiaPage
