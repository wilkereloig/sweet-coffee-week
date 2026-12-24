import React from 'react'
import { Botao } from '../../../components/Botao'
import { TituloSecao } from '../../../components/TituloSecao'
import { HeroiForma } from '../../../components/blocos/HeroiForma'
import { Mosaico } from '../../../components/blocos/Mosaico'
import { Abertas } from '../../../components/blocos/Abertas'
import { Conversa as Falas } from '../../../components/blocos/Conversa'
import { Passos } from '../../../components/blocos/Passos'
import { Perguntas } from '../../../components/blocos/Perguntas'
import { TelaDupla } from '../../../components/blocos/TelaDupla'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { fotosQueroParticipar, heroPhotos } from '../../../data/imageLibrary'
import { FALAS, PRE_CADASTRO } from '../../../data/conteudo/participar'
import { CASAS as T, PUBLICO, CAMPANHA, DEPOIMENTOS_TXT, PASSOS, PERGUNTAS, CONVERSA } from '../../../data/conteudo/queroParticipar'
import { irPara } from '../comum'
import { Troca } from './Troca'

/* Para quem tem uma casa: o público que vai até lá · como a casa aparece e quem
   já viveu, na mesma tela · os passos · as dúvidas e o registro, na mesma tela. */
/* Fala longa em texto pequeno: sobre o magenta, letra creme. */
const FALAS_CASAS = FALAS.map((f) => (f.cor[0] === 'var(--scw-magenta)' ? { ...f, cor: [f.cor[0], '#FEF0DD'] } : f))
const FOTOS_CASA = fotosQueroParticipar('casa')
const MOMENTOS = CAMPANHA.momentos.map((m) => ({ ...m, foto: FOTOS_CASA[m.foto] }))
const FOTOS_MOSAICO = fotosQueroParticipar('mosaico')
const FOTO_REGISTRO = { ...heroPhotos('curiosidades')[0], alt: 'Eline Eulália com o participante de uma casa, os dois com a roupa do tema da edição', position: '50% 26%' }
const CORES_CARD = {
  casas: { cor: 'var(--scw-choco)', tinta: '#FEF0DD', det: '#FDBB1A' },
  prova: { cor: 'var(--scw-amarelo)', tinta: '#3D1308', det: '#F10767' },
  natal: { cor: 'var(--scw-laranja)', tinta: '#3D1308', det: '#FEF0DD' },
}
const dado = (c) => <><span className="scw-mosaico__num">{c.numero}</span><em>{c.frase}</em></>
const CARDS = PUBLICO.cards.map((c) => ({ ...CORES_CARD[c.area], area: c.area, icone: c.desenho, texto: c.texto, titulo: dado(c) }))
const DESTAQUE = { cor: 'var(--scw-ciano)', tinta: '#3D1308', icones: ['cupcake', 'sanduiche', 'bebida-gelada'], titulo: dado(PUBLICO.destaque), texto: PUBLICO.destaque.texto }

/* ⛔ PRE_CADASTRO é página própria, com a verificação anti-robô; barra final obrigatória (§10.4-b). */
/* Todo "Registrar interesse" abre direto no primeiro campo (teste de uso, 24/12: eram cinco passos, são três). */
const FORMULARIO = `${PRE_CADASTRO}#formulario`

function Registro({ ir }) {
  const C = CONVERSA.casa
  return (
    <section className="scw-secao qp-registro" aria-labelledby="qp-registro-titulo">
      <TituloSecao id="qp-registro-titulo" desenho="lapis" det="#FEF0DD">{C.titulo}</TituloSecao>
      <div className="qp-registro__foto"><FotoAcervo foto={FOTO_REGISTRO} papel="cheia" /></div>
      <p className="qp-registro__lead">{C.texto}</p>
      <dl className="qp-registro__pede">
        {C.pede.map((p) => <div key={p.titulo}><dt>{p.titulo}</dt><dd>{p.itens}</dd></div>)}
      </dl>
      <div className="qp-registro__acao">
        <Botao desenho="loja" className="d-mesma" href={FORMULARIO}>{C.botao}</Botao>
        <p className="qp-registro__nota">{C.nota}</p>
      </div>
      <p className="scw-form__privacidade">{CONVERSA.privacidade} <a href="/privacidade" onClick={ir('/privacidade')}>{CONVERSA.politica}</a>.</p>
    </section>
  )
}

export function Casas({ ir }) {
  return (
    <>
      <HeroiForma
        id="qp-titulo"
        recorte=".scw-abre__forma"
        fotos={fotosQueroParticipar('heroi')}
        titulo={<>{T.titulo.antes}<em className="scw-abre__enfase">{T.titulo.destaque}</em>{T.titulo.depois}</>}
        lead={T.lead}
        acoes={<>
          <Botao desenho="loja" className="d-participar" href={FORMULARIO}>{T.acao}</Botao>
          <Botao desenho="trajeto" claro href="#passos" onClick={irPara('passos')}>{T.secundaria}</Botao>
        </>}
      />
      <Mosaico id="qp-publico-titulo" className="scw-secao--bege" titulo={PUBLICO.titulo} desenho="pessoas"
        principal={FOTOS_MOSAICO.principal} destaque={DESTAQUE} cards={CARDS} fotos={FOTOS_MOSAICO} />
      <TelaDupla className="qp-aparece" rotulo="Como a sua casa aparece e quem já participou" partes={[
        { ancora: 'campanha', nome: 'Como a sua casa aparece', icone: 'megafone', cor: 'var(--scw-creme)', conteudo: <Abertas id="qp-campanha-titulo" titulo={CAMPANHA.titulo} apoio={CAMPANHA.apoio} momentos={MOMENTOS} tela={null} /> },
        { ancora: 'depoimentos', nome: 'Quem já participou', icone: 'depoimento', cor: 'var(--scw-bege)', conteudo: (
          <section className="scw-secao qp-falas" aria-labelledby="qp-falas-titulo">
            <TituloSecao id="qp-falas-titulo" desenho="depoimento" det="#01AFCC">{DEPOIMENTOS_TXT.titulo}</TituloSecao>
            <Falas id="qp-fala" falas={FALAS_CASAS} rotulo={DEPOIMENTOS_TXT.escolher} verVideo={DEPOIMENTOS_TXT.verVideo} />
          </section>
        ) },
      ]} />
      <Passos id="qp-passos-titulo" ancora="passos" titulo={PASSOS.titulo} passos={PASSOS.lista} foto={fotosQueroParticipar('passos')} tela="coluna" faixa>
        <Botao desenho="loja" className="d-participar" href={FORMULARIO}>{T.acao}</Botao>
      </Passos>
      {/* No celular abre no registro: é aonde a página quer chegar; as dúvidas ficam na aba ao lado. */}
      <TelaDupla className="qp-final" rotulo="Dúvidas e registro de interesse" inicial={1} partes={[
        { ancora: 'duvidas', nome: 'Antes de registrar', icone: 'duvidas', cor: 'var(--scw-bege)', conteudo: (
          <Perguntas id="qp-perguntas-titulo" titulo={PERGUNTAS.titulo} perguntas={PERGUNTAS.lista}>
            <div className="scw-perguntas__fecho">
              <a className="scw-saiba" href="/contato" onClick={ir('/contato')}>{PERGUNTAS.todas}</a>
            </div>
          </Perguntas>
        ) },
        { ancora: 'registro', nome: CONVERSA.casa.botao, icone: 'lapis', cor: 'var(--scw-ciano)', conteudo: <Registro ir={ir} /> },
      ]}>
        <Troca id="qp-troca-titulo" dados={T.troca} ir={ir} />
      </TelaDupla>
    </>
  )
}

export default Casas
