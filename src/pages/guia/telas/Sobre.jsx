/* Como o Guia funciona: quem prova, como uma casa entra, selos, perguntas e a
   chamada para casas (vai para o Contato, como na estrutura aprovada em 12/12). */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { Passos } from '../../../components/blocos/Passos'
import { Perguntas } from '../../../components/blocos/Perguntas'
import { Botao } from '../../../components/Botao'
import { APP, COMO, SELOS, PERGUNTAS, CHAMADA } from '../../../data/conteudo/guia'
import { CHOCO, DET } from '../partes'

export default function Sobre({ navigate }) {
  return (
    <div className="gd-tela gd-sobre">
      <h1 className="gd-h1 gd-h1--tela"><IconeSCW nome="guia-docura" cor={CHOCO} cor2={DET} tamanho={32} />{APP.sobre.titulo}</h1>
      <Passos id="gd-como" titulo={COMO.titulo} desenho="curadoria" passos={COMO.lista} />
      <section className="gd-selos-app" aria-labelledby="gd-selos-t">
        <h2 id="gd-selos-t" className="gd-h2"><IconeSCW nome="guia-docura" cor={CHOCO} cor2={DET} tamanho={26} />{SELOS.titulo}</h2>
        <ul>
          <li><IconeSCW nome="guia-docura" cor={CHOCO} cor2={DET} tamanho={36} /><div><strong>{SELOS.guia.nome}</strong><p>{SELOS.guia.texto}</p></div></li>
          {SELOS.tematicos.map((s) => <li key={s.id}><IconeSCW nome={s.desenho} cor={CHOCO} cor2={DET} tamanho={36} /><div><strong>{s.nome}</strong><p>{s.texto}</p></div></li>)}
        </ul>
        <p className="gd-nota">{SELOS.nota}</p>
      </section>
      <Perguntas id="gd-perguntas" titulo={PERGUNTAS.titulo} perguntas={PERGUNTAS.lista} />
      <section className="gd-chamada-app">
        <h2 className="gd-h2">{CHAMADA.titulo}</h2>
        <Botao desenho="envelope" className="d-contato" href="/contato" onClick={(e) => { e.preventDefault(); navigate?.('/contato') }}>{CHAMADA.acao}</Botao>
      </section>
    </div>
  )
}
