/* Como avaliamos: quem prova, quem paga a conta, o que se olha e a parte do dinheiro, dita com
   todas as letras. É a página que dá confiança ao Guia. Abre na mesa da prova: os cinco pontos da prancheta são os da lista. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { AVALIAMOS as T, SELOS } from '../../../data/conteudo/guiaApp'
import { Acao, CHOCO, DET } from '../partes'
import { Lugar } from '../Lugar'
import { Rosquinhas } from '../Rosquinhas'

const Resposta = ({ titulo, texto, className, children }) => <section className={className}><h2>{titulo}</h2>{texto && <p>{texto}</p>}{children}</section>

export default function Avaliamos() {
  return (
    <div className="gd-avalia">
      <Lugar so={0} titulo={T.titulo} topo>
        <p>{T.lead}</p>
        <Acao tela="explorar" tipo="creme" desenho="vitrine">{T.ver}</Acao>
      </Lugar>
      <div className="gd-avalia__resp">
        <Resposta {...T.quem} />
        <Resposta {...T.conta} />
        <Resposta titulo={T.olha.titulo} className="is-largo"><ul className="gd-criterios">{T.olha.lista.map(([desenho, c]) => <li key={c}><IconeSCW nome={desenho} cor={CHOCO} cor2={DET} tamanho={48} />{c}</li>)}</ul><p className="gd-meta">{T.olha.nota}</p></Resposta>
        <Resposta {...T.pagam} className="is-largo gd-avalia__pagam" />
        <Resposta {...T.ano} />
        <Resposta {...T.fora} />
        <Resposta {...T.nota} className="is-largo gd-avalia__rosq"><Rosquinhas nota={5} tamanho={44} /></Resposta>
        <Resposta titulo={T.selos.titulo} className="is-largo">
          <ul className="gd-avalia__selos">{SELOS.map((s) => <li key={s.id}><IconeSCW nome={s.desenho} cor={CHOCO} cor2={DET} tamanho={44} /><h3>{s.nome}</h3><p>{s.texto}</p></li>)}</ul>
          <p className="gd-meta">{T.selos.nota}</p>
        </Resposta>
      </div>
      <section className="gd-avalia__convite">
        <div><h2>{T.convite.titulo}</h2><p>{T.convite.texto}</p></div>
        <Acao tela="pedir" desenho="loja">{T.convite.botao}</Acao>
      </section>
    </div>
  )
}
