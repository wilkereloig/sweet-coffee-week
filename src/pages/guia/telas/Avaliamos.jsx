/* Como avaliamos: quem prova, quem paga a conta, o que se olha e a parte do dinheiro, dita com
   todas as letras. É a página que dá confiança ao Guia. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { AVALIAMOS as T, SELOS } from '../../../data/conteudo/guiaApp'
import { Acao, CHOCO, DET } from '../partes'

const Resposta = ({ titulo, texto, className, children }) => <section className={className}><h2>{titulo}</h2>{texto && <p>{texto}</p>}{children}</section>

export default function Avaliamos() {
  return (
    <div className="gd-avalia">
      <div className="gd-avalia__cab">
        <h1>{T.titulo}</h1>
        <p>{T.lead}</p>
        <Acao tela="explorar" desenho="vitrine">{T.ver}</Acao>
      </div>
      <div className="gd-avalia__resp">
        <Resposta {...T.quem} />
        <Resposta {...T.conta} />
        <Resposta titulo={T.olha.titulo} className="is-largo"><ul className="gd-criterios">{T.olha.lista.map((c) => <li key={c}>{c}</li>)}</ul><p className="gd-meta">{T.olha.nota}</p></Resposta>
        <Resposta {...T.pagam} className="is-largo gd-avalia__pagam" />
        <Resposta {...T.ano} />
        <Resposta {...T.nota} />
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
