import React from 'react'
import { Botao } from '../../../components/Botao'
import { TituloSecao } from '../../../components/TituloSecao'
import { HeroiForma } from '../../../components/blocos/HeroiForma'
import { Mosaico } from '../../../components/blocos/Mosaico'
import { Abertas } from '../../../components/blocos/Abertas'
import { Conversa as Falas } from '../../../components/blocos/Conversa'
import { Passos } from '../../../components/blocos/Passos'
import { Perguntas } from '../../../components/blocos/Perguntas'
import { fotosQueroParticipar } from '../../../data/imageLibrary'
import { FALAS, PRE_CADASTRO } from '../../../data/conteudo/participar'
import { CASAS as T, PUBLICO, CAMPANHA, DEPOIMENTOS_TXT, PASSOS, PERGUNTAS, CONVERSA } from '../../../data/conteudo/queroParticipar'
import { irPara } from '../comum'
import { Troca } from './Troca'

/* Para quem tem uma casa: o público que vai até lá · como a casa aparece · quem
   já viveu · os passos · as dúvidas · o registro de interesse. */
const FOTOS_CASA = fotosQueroParticipar('casa')
const MOMENTOS = CAMPANHA.momentos.map((m) => ({ ...m, foto: FOTOS_CASA[m.foto] }))
const FOTOS_MOSAICO = fotosQueroParticipar('mosaico')
const CORES_CARD = {
  casas: { cor: 'var(--scw-choco)', tinta: '#FEF0DD', det: '#FDBB1A' },
  prova: { cor: 'var(--scw-amarelo)', tinta: '#3D1308', det: '#F10767' },
  natal: { cor: 'var(--scw-laranja)', tinta: '#3D1308', det: '#FEF0DD' },
}
const dado = (c) => <><span className="scw-mosaico__num">{c.numero}</span><em>{c.frase}</em></>
const CARDS = PUBLICO.cards.map((c) => ({ ...CORES_CARD[c.area], area: c.area, icone: c.desenho, texto: c.texto, titulo: dado(c) }))
const DESTAQUE = { cor: 'var(--scw-ciano)', tinta: '#3D1308', icones: ['cupcake', 'sanduiche', 'bebida-gelada'], titulo: dado(PUBLICO.destaque), texto: PUBLICO.destaque.texto }

/* ⛔ PRE_CADASTRO é página própria, com a verificação anti-robô; barra final obrigatória (§10.4-b). */
function Registro({ ir }) {
  const C = CONVERSA.casa
  return (
    <section id="registro" className="scw-secao scw-conversa-final qp-registro" aria-labelledby="qp-registro-titulo">
      <div>
        <TituloSecao id="qp-registro-titulo" desenho="lapis" det="#FEF0DD">{C.titulo}</TituloSecao>
        <p className="qp-registro__lead">{C.texto}</p>
        <Botao desenho="loja" className="d-mesma" href={PRE_CADASTRO}>{C.botao}</Botao>
        <p className="qp-registro__nota">{C.nota}</p>
        <p className="scw-form__privacidade">{CONVERSA.privacidade} <a href="/privacidade" onClick={ir('/privacidade')}>{CONVERSA.politica}</a>.</p>
      </div>
      <dl className="qp-registro__pede">
        {C.pede.map((p) => <div key={p.titulo}><dt>{p.titulo}</dt><dd>{p.itens}</dd></div>)}
      </dl>
    </section>
  )
}

export function Casas({ ir }) {
  return (
    <>
      <HeroiForma
        id="qp-titulo"
        fotos={fotosQueroParticipar('heroi')}
        titulo={<>{T.titulo.antes}<em className="scw-abre__enfase">{T.titulo.destaque}</em>{T.titulo.depois}</>}
        lead={T.lead}
        acoes={<>
          <Botao desenho="loja" className="d-participar" href="#registro" onClick={irPara('registro')}>{T.acao}</Botao>
          <Botao desenho="trajeto" claro href="#passos" onClick={irPara('passos')}>{T.secundaria}</Botao>
        </>}
      />
      <Mosaico id="qp-publico-titulo" className="scw-secao--bege" titulo={PUBLICO.titulo} desenho="pessoas"
        principal={FOTOS_MOSAICO.principal} destaque={DESTAQUE} cards={CARDS} fotos={FOTOS_MOSAICO} />
      <Abertas id="qp-campanha-titulo" titulo={CAMPANHA.titulo} apoio={CAMPANHA.apoio} momentos={MOMENTOS} />
      <section className="scw-secao scw-secao--bege" aria-labelledby="qp-falas-titulo">
        <TituloSecao id="qp-falas-titulo" desenho="depoimento" det="#01AFCC">{DEPOIMENTOS_TXT.titulo}</TituloSecao>
        <Falas id="qp-fala" falas={FALAS} rotulo={DEPOIMENTOS_TXT.escolher} verVideo={DEPOIMENTOS_TXT.verVideo} />
      </section>
      <Passos id="qp-passos-titulo" ancora="passos" titulo={PASSOS.titulo} passos={PASSOS.lista} foto={fotosQueroParticipar('passos')}>
        <Botao desenho="loja" className="d-participar" href="#registro" onClick={irPara('registro')}>{T.acao}</Botao>
      </Passos>
      <Perguntas id="qp-perguntas-titulo" className="scw-secao--bege" titulo={PERGUNTAS.titulo} perguntas={PERGUNTAS.lista}>
        <div className="scw-perguntas__fecho">
          <a className="scw-saiba" href="/contato" onClick={ir('/contato')}>{PERGUNTAS.todas}</a>
        </div>
      </Perguntas>
      <Registro ir={ir} />
      <Troca id="qp-troca-titulo" dados={T.troca} ir={ir} />
    </>
  )
}

export default Casas
