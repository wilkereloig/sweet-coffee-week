/* O Guia como aplicativo (Wilker, 15/12/2026; telas refeitas em 24/12): ao entrar, a casca
   do site sai (ver `ehGuia` em App.jsx) e entra a do Guia: faixa da demonstração, barra com
   a marca e cinco abas (embaixo no celular, no alto no computador). Toda tela tem endereço.
   Texto: data/conteudo/guiaApp.js. CSS: styles/scw-guia.css (prefixo gd-). */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { APP, DEMO } from '../../data/conteudo/guiaApp'
import { useEndereco, useLista, abaDe, ehAba, voltar, BASE } from './nucleo'
import { CHOCO, DET, Folha, Ir, tocarGesto } from './partes'
import Inicio from './telas/Inicio'
import Explorar from './telas/Explorar'
import Casa from './telas/Casa'
import Mapa from './telas/Mapa'
import QueroIr from './telas/QueroIr'
import Carimbos from './telas/Carimbos'
import Avaliamos from './telas/Avaliamos'
import Pedir from './telas/Pedir'
import Roteiro from './telas/Roteiro'
import Temporada from './telas/Temporada'
import { Carimbado, PedidoRecebido } from './telas/Cheias'
import './icones'
import '../../styles/scw-guia.css'

const TELAS = {
  inicio: Inicio, explorar: Explorar, casa: Casa, mapa: Mapa, 'quero-ir': QueroIr, carimbos: Carimbos, carimbado: Carimbado,
  'como-avaliamos': Avaliamos, pedir: Pedir, 'pedido-recebido': PedidoRecebido, roteiro: Roteiro, temporada: Temporada,
}

/** Cor da barra do celular, modo "app" na tela inicial e, por ser demonstração, fora do Google. */
function useCascaDeApp() {
  React.useEffect(() => {
    const metas = [['robots', 'noindex, nofollow'], ['theme-color', '#FEF0DD'], ['apple-mobile-web-app-capable', 'yes'], ['mobile-web-app-capable', 'yes'], ['apple-mobile-web-app-title', APP.nome], ['apple-mobile-web-app-status-bar-style', 'default']]
    const desfaz = metas.map(([n, v]) => {
      let el = document.querySelector(`meta[name="${n}"]`)
      const criado = !el
      if (criado) { el = document.createElement('meta'); el.name = n; document.head.append(el) }
      const velho = el.content
      el.content = v
      return () => { if (criado) el.remove(); else el.content = velho }
    })
    document.body.classList.add('gd-app')
    return () => { desfaz.forEach((f) => f()); document.body.classList.remove('gd-app') }
  }, [])
}

function Aba({ aba, ativa, n }) {
  return (
    <Ir tela={aba.id} className={`gd-aba ic-anima${ativa ? ' is-ativa' : ''}`} onPointerDown={tocarGesto} aria-current={ativa ? 'page' : undefined}>
      <span className="gd-aba__ic">
        <IconeSCW key={String(ativa)} nome={aba.desenho} cor={ativa ? '#FEF0DD' : CHOCO} cor2={ativa ? '#FDBB1A' : CHOCO} contorno={!ativa} tamanho={26} />
        {n > 0 && <b key={n} className="gd-aba__n">{n}</b>}
      </span>
      {aba.curto || aba.rotulo}
    </Ir>
  )
}

/** Todas as telas da demonstração, para o Wilker e a F2 abrirem qualquer uma direto. */
function FolhaDeTelas({ fechar }) {
  return (
    <Folha titulo={DEMO.folha} fechar={fechar}>
      <p className="gd-telas__nota">{DEMO.texto}</p>
      {DEMO.grupos.map((g) => (
        <section key={g.nome} className="gd-telas">
          <h3>{g.nome}</h3>
          <ul>{g.telas.map(([nome, tela, opcoes]) => <li key={nome}><Ir tela={tela} {...opcoes} aoIr={fechar}>{nome}<IconeSCW nome="seta-direita" cor={DET} tamanho={20} /></Ir></li>)}</ul>
        </section>
      ))}
    </Folha>
  )
}

export default function AppGuia({ dados, navigate }) {
  const endereco = useEndereco()
  const [lista, alternar] = useLista()
  const [telas, setTelas] = React.useState(false)
  const conteudo = React.useRef(null)
  const primeira = React.useRef(true)
  const { tela, id } = endereco
  const interna = !ehAba(tela)
  const Tela = TELAS[tela]
  useCascaDeApp()

  /* Tela nova: o foco vai para ela, sem rolar, e o título da aba do navegador é o dela. */
  React.useEffect(() => {
    const h1 = conteudo.current.querySelector('h1')
    document.title = `${h1 ? h1.textContent.replace(/\.$/, '') : APP.nome} · ${APP.nome}`
    if (primeira.current) primeira.current = false
    else if (!conteudo.current.contains(document.activeElement)) conteudo.current.focus({ preventScroll: true })
  }, [tela, id])

  const fecharTelas = React.useCallback(() => setTelas(false), [])
  return (
    <div className={`gd gd--${tela}`}>
      <div className="gd-demo">
        <p><span>{DEMO.faixa}</span><span>{DEMO.curta}</span></p>
        <button type="button" onClick={() => setTelas(true)}>{DEMO.telas}</button>
        {/* Sair recarrega: a casca do site e a página pública voltam limpas. */}
        <a href={BASE} onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.location.assign(BASE) }}>{DEMO.sair}</a>
      </div>
      <header className="gd-topo">
        {interna && <button type="button" className="gd-topo__voltar" onClick={voltar}><IconeSCW nome="seta-esquerda" cor={CHOCO} tamanho={22} />{APP.voltar}</button>}
        <Ir tela="inicio" className="gd-topo__marca ic-anima" aria-label={`${APP.nome}, casas`}><IconeSCW nome="guia-docura" cor={CHOCO} cor2={DET} tamanho={30} />{APP.nome}</Ir>
        <nav className="gd-topo__abas" aria-label={APP.nome}>
          {APP.abas.map((a) => <Ir key={a.id} tela={a.id} aria-current={abaDe(tela) === a.id ? 'page' : undefined}>{a.rotulo}{a.id === 'quero-ir' && lista.length > 0 && <b>{lista.length}</b>}</Ir>)}
        </nav>
        <a href="/" className="gd-topo__site" onClick={(e) => { e.preventDefault(); navigate?.('/') }}><span>{APP.siteCurto}</span><span>{APP.site}</span></a>
      </header>
      <div ref={conteudo} className="gd-conteudo" tabIndex={-1} key={`${tela}-${id || ''}`}>
        <Tela id={id} dados={dados} endereco={endereco} lista={lista} alternar={alternar} />
      </div>
      <nav className="gd-abas" aria-label={APP.nome} style={{ '--gd-aba-i': APP.abas.findIndex((a) => a.id === abaDe(tela)) }}>
        <span className="gd-abas__marca" aria-hidden="true"><span /></span>
        {APP.abas.map((a) => <Aba key={a.id} aba={a} ativa={abaDe(tela) === a.id} n={a.id === 'quero-ir' ? lista.length : 0} />)}
      </nav>
      {telas && <FolhaDeTelas fechar={fecharTelas} />}
    </div>
  )
}
