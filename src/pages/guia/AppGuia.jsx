/* O Guia como aplicativo. Desde 30/12/2026 são dois (Wilker: "pense no guia de forma separada, quando é para o computador
   e quando é para o celular"): cel/ é um aplicativo de telefone; pc/ é um site de consulta, com lista e mapa lado a lado.
   Cada um tem casca, telas e CSS próprios e só baixa no aparelho dele. O que é igual nos dois mora aqui e em nucleo.js:
   endereço, dados, "Quero ir", carimbos, avaliações e as telas de leitura (telas/).
   Texto: data/conteudo/guiaApp.js. CSS comum: styles/scw-guia.css (gd-). */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { useMidia } from '../../components/blocos/useMidia'
import { APP, DEMO } from '../../data/conteudo/guiaApp'
import { useEndereco, useLista, gravarFiltro, link, telaPronta, BASE } from './nucleo'
import { DET, Folha, Ir } from './partes'
import { DesenhoDasRosquinhas } from './Rosquinhas'
import { FolhaAvaliar } from './Avaliacoes'
import { FolhaCarimbar } from './Carimbar'
import './icones'
import '../../styles/scw-guia.css'

const Celular = React.lazy(() => import('./cel/GuiaCel'))
const Computador = React.lazy(() => import('./pc/GuiaPc'))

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

/** Todas as telas da demonstração, para o Wilker e a F2 abrirem qualquer uma direto. */
function FolhaDeTelas({ fechar }) {
  return (
    <Folha titulo={DEMO.folha} fechar={fechar}>
      <p className="gd-telas__nota">{DEMO.texto}</p>
      {DEMO.grupos.map((g) => (
        <section key={g.nome} className="gd-telas">
          <h3>{g.nome}</h3>
          <ul>{g.telas.map(([nome, tela, { params, ...opcoes } = {}]) => <li key={nome}><Ir tela={tela} params={params} {...opcoes} aoIr={fechar}>{nome}<IconeSCW nome="seta-direita" cor={DET} tamanho={20} /></Ir></li>)}</ul>
        </section>
      ))}
    </Folha>
  )
}

/** A tela da vez. Tela nova: o foco vai para ela, sem rolar, e o título da aba do navegador é o dela. */
function Conteudo({ Tela, ...props }) {
  const { tela, id } = props.endereco
  const caixa = React.useRef(null)
  const primeira = React.useRef(true)
  React.useEffect(() => {
    const h1 = caixa.current.querySelector('h1')
    document.title = `${h1 ? h1.textContent.replace(/\.$/, '') : APP.nome} · ${APP.nome}`
    if (primeira.current) primeira.current = false
    else if (!caixa.current.contains(document.activeElement)) caixa.current.focus({ preventScroll: true })
  }, [tela, id])
  return <div ref={caixa} className="gd-conteudo" tabIndex={-1} key={`${tela}-${id || ''}`}><Tela id={id} {...props} /></div>
}

export default function AppGuia({ dados, navigate }) {
  const pc = useMidia('(min-width: 901px)')
  const endereco = useEndereco()
  const [lista, alternar] = useLista()
  const [folha, setFolha] = React.useState(null) // { telas } | { avaliar: id } | { carimbar: id ou true }
  const fechar = React.useCallback(() => setFolha(null), [])
  useCascaDeApp()

  const { tela, id, q } = endereco
  /* `?avaliar=1` numa casa já abre a folha (o carimbo novo leva para lá). */
  React.useEffect(() => {
    if (tela !== 'casa' || !id || !q.has('avaliar')) return
    gravarFiltro(link('casa', { id })) // voltar para a casa depois não abre a folha de novo
    telaPronta().then(() => setFolha({ avaliar: id }))
  }, [tela, id, q])
  const avaliada = folha?.avaliar && dados.casas.find((c) => c.id === folha.avaliar)
  const telas = { dados, endereco, lista, alternar, aoAvaliar: (casa) => setFolha({ avaliar: casa }), aoCarimbar: (casa) => setFolha({ carimbar: casa || true }) }
  const Casca = pc ? Computador : Celular
  return (
    <div className={`gd ${pc ? 'gp' : 'gc'} gd--${tela}`}>
      <DesenhoDasRosquinhas />
      <div className="gd-demo">
        <p>{pc ? DEMO.faixa : DEMO.curta}</p>
        <button type="button" onClick={() => setFolha({ telas: true })}>{pc ? DEMO.telas : DEMO.telasCurto}</button>
        {/* Sair recarrega: a casca do site e a página pública voltam limpas. */}
        <a href={BASE} onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.location.assign(BASE) }}>{DEMO.sair}</a>
      </div>
      <React.Suspense fallback={null}><Casca {...telas} navigate={navigate} Conteudo={Conteudo} /></React.Suspense>
      {folha?.telas && <FolhaDeTelas fechar={fechar} />}
      {folha?.carimbar && <FolhaCarimbar dados={dados} primeira={folha.carimbar === true ? undefined : folha.carimbar} fechar={fechar} />}
      {avaliada && <FolhaAvaliar key={avaliada.id} casa={avaliada} dados={dados} fechar={fechar} />}
    </div>
  )
}
