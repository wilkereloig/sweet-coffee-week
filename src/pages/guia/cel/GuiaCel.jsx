/* O Guia do celular (Wilker, 30/12/2026: "construa especificamente um guia para ser usado no celular"): um aplicativo de
   telefone. Sem cabeçalho de site: cinco abas embaixo, com a rosquinha no meio para carimbar; tela de dentro tem o voltar no
   alto. CSS: styles/scw-guia-cel.css (gc-). */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP } from '../../../data/conteudo/guiaApp'
import { abaDe, ehAba, voltar } from '../nucleo'
import { CHOCO, Ir, tocarGesto } from '../partes'
import { LogoGuia, SimboloGuia } from '../Logo'
import Avaliamos from '../telas/Avaliamos'
import Pedir from '../telas/Pedir'
import QueroIr from '../telas/QueroIr'
import Roteiro from '../telas/Roteiro'
import Temporada from '../telas/Temporada'
import { Carimbado, PedidoRecebido } from '../telas/Cheias'
import Inicio from './Inicio'
import Explorar from './Explorar'
import Casa from './Casa'
import Mapa from './Mapa'
import MeuGuia from './MeuGuia'
import '../../../styles/scw-guia-cel.css'

const TELAS = {
  inicio: Inicio, explorar: Explorar, casa: Casa, mapa: Mapa, 'quero-ir': QueroIr, carimbos: MeuGuia, carimbado: Carimbado,
  'como-avaliamos': Avaliamos, pedir: Pedir, 'pedido-recebido': PedidoRecebido, roteiro: Roteiro, temporada: Temporada,
}

function Aba({ aba, ativa, n, aoCarimbar }) {
  if (aba.id === 'carimbar') return <button type="button" className="gc-aba gc-aba--meio" onClick={aoCarimbar}><SimboloGuia tamanho={60} pequeno={false} />{aba.rotulo}</button>
  return (
    <Ir tela={aba.id} className={`gc-aba ic-anima${ativa ? ' is-ativa' : ''}`} onPointerDown={tocarGesto} aria-current={ativa ? 'page' : undefined}>
      <span className="gc-aba__ic">
        <IconeSCW key={String(ativa)} nome={aba.desenho} cor={ativa ? '#FEF0DD' : CHOCO} cor2={ativa ? '#FDBB1A' : CHOCO} contorno={!ativa} tamanho={26} />
        {n > 0 && <b key={n}>{n}</b>}
      </span>
      {aba.rotulo}
    </Ir>
  )
}

export default function GuiaCel({ Conteudo, navigate: _, ...telas }) {
  const { tela } = telas.endereco
  const aba = abaDe(tela)
  const casa = tela === 'casa' && telas.dados.casas.some((c) => c.id === telas.endereco.id) // a página da casa tem barra própria; a de casa que saiu, não
  return (
    <>
      {!ehAba(tela) && !casa && tela !== 'explorar' && <header className="gc-topo"><button type="button" onClick={voltar} aria-label={APP.voltar}><IconeSCW nome="seta-esquerda" cor={CHOCO} tamanho={26} /></button><LogoGuia /></header>}
      <Conteudo Tela={TELAS[tela]} {...telas} />
      {!casa && (
        <nav className="gc-abas" aria-label={APP.nome} style={{ '--i': APP.abas.findIndex((a) => a.id === aba) }}>
          <i className="gc-abas__marca" aria-hidden="true" />
          {APP.abas.map((a) => <Aba key={a.id} aba={a} ativa={aba === a.id} n={a.id === 'quero-ir' ? telas.lista.length : 0} aoCarimbar={() => telas.aoCarimbar()} />)}
        </nav>
      )}
    </>
  )
}
