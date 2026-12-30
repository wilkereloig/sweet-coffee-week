/* O Guia do computador: um site de consulta. A barra do alto tem a logo, a busca sempre à vista e as telas; lista e mapa são
   uma tela só (pc/Explorar.jsx). CSS: styles/scw-guia-pc.css (gp-). */
import React from 'react'
import { APP, AVALIAMOS } from '../../../data/conteudo/guiaApp'
import { ir, topoDe } from '../nucleo'
import { Ir } from '../partes'
import { Busca } from '../filtros'
import { LogoGuia } from '../Logo'
import Avaliamos from '../telas/Avaliamos'
import Pedir from '../telas/Pedir'
import QueroIr from '../telas/QueroIr'
import Roteiro from '../telas/Roteiro'
import Temporada from '../telas/Temporada'
import { Carimbado, PedidoRecebido } from '../telas/Cheias'
import Inicio from './Inicio'
import Explorar from './Explorar'
import Casa from './Casa'
import MeuGuia from './MeuGuia'
import '../../../styles/scw-guia-pc.css'

const TELAS = {
  inicio: Inicio, explorar: Explorar, casa: Casa, mapa: Explorar, 'quero-ir': QueroIr, carimbos: MeuGuia, carimbado: Carimbado,
  'como-avaliamos': Avaliamos, pedir: Pedir, 'pedido-recebido': PedidoRecebido, roteiro: Roteiro, temporada: Temporada,
}

/** A busca do alto: na lista ela filtra a cada letra; nas outras telas, Enter leva para a lista. */
function BuscaDoAlto({ endereco }) {
  const naLista = topoDe(endereco.tela) === 'explorar' && (endereco.tela === 'explorar' || endereco.tela === 'mapa')
  const [termo, setTermo] = React.useState(() => endereco.q.get('q') || '')
  React.useEffect(() => { setTermo(endereco.q.get('q') || '') }, [endereco])
  const buscar = () => ir('explorar', { q: termo.trim() })
  return <Busca className="gp-topo__busca" valor={termo} mudar={(v) => { setTermo(v); if (naLista && !v) ir('explorar') }} aoEnviar={buscar} />
}

export default function GuiaPc({ Conteudo, navigate, ...telas }) {
  const { tela } = telas.endereco
  const site = (e) => { e.preventDefault(); navigate?.('/') }
  return (
    <>
      <header className="gp-topo">
        <Ir tela="inicio" className="gp-topo__marca" aria-current={tela === 'inicio' ? 'page' : undefined}><LogoGuia /></Ir>
        <BuscaDoAlto endereco={telas.endereco} />
        <nav aria-label={APP.nome}>{APP.topo.map((a) => <Ir key={a.id} tela={a.id} aria-current={topoDe(tela) === a.id ? 'page' : undefined}>{a.rotulo}{a.id === 'quero-ir' && telas.lista.length > 0 && <b key={telas.lista.length}>{telas.lista.length}</b>}</Ir>)}</nav>
      </header>
      <Conteudo Tela={TELAS[tela]} {...telas} />
      <footer className="gp-rodape">
        <Ir tela="inicio"><LogoGuia linhas={2} escuro /></Ir>
        <p>{APP.rodape.frase}</p>
        <nav aria-label={APP.rodape.guia}>{APP.topo.map((a) => <Ir key={a.id} tela={a.id}>{a.rotulo}</Ir>)}</nav>
        <nav aria-label={APP.rodape.casas}><Ir tela="pedir">{AVALIAMOS.convite.botao}</Ir><a href="/" onClick={site}>{APP.site}</a></nav>
      </footer>
    </>
  )
}
