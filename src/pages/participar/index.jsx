/*
 * QUERO PARTICIPAR (`/participar`, ciano): as casas e as marcas que patrocinam
 * ou apoiam na mesma página (Wilker, 12/12/2026). Primeira página montada com
 * os blocos do sistema (docs/manual-marca/SISTEMA.md; src/components/blocos/).
 *
 * Ordem (manual §16, estrutura do site cinza):
 * 01 Herói (B2) · 02 Duas portas (B18) · 03 Números (B6, na cor da página) ·
 * 04 O público na porta (B5) · 05 Como a casa aparece (Linha) · 06 Depoimentos
 * em vídeo (B11) · 07 Passo a passo (B10) · 08 Marcas da última edição (B14) ·
 * 09 Onde a marca aparece (B4) · 10 Perguntas (B12) · 11 Conversa (B13).
 * Texto em src/data/conteudo/queroParticipar.js; nenhum dado digitado aqui.
 */
import React from 'react'
import { Botao } from '../../components/Botao'
import { TituloSecao } from '../../components/TituloSecao'
import { HeroiForma } from '../../components/blocos/HeroiForma'
import { Portas } from '../../components/blocos/Portas'
import { Numeros } from '../../components/blocos/Numeros'
import { Mosaico } from '../../components/blocos/Mosaico'
import { Linha } from '../../components/blocos/Linha'
import { Conversa as Falas } from '../../components/blocos/Conversa'
import { CenaCasa, CenaApoio } from '../../components/blocos/Cena'
import { Passos } from '../../components/blocos/Passos'
import { Creditos } from '../../components/blocos/Creditos'
import { FotoTexto } from '../../components/blocos/FotoTexto'
import { Perguntas } from '../../components/blocos/Perguntas'
import { CREDITOS_ULTIMA_EDICAO, fotosQueroParticipar } from '../../data/imageLibrary'
import { FALAS } from '../../data/conteudo/participar'
import {
  HEROI, PORTAS, ALCANCE, PUBLICO, CAMPANHA, DEPOIMENTOS_TXT, PASSOS, MARCAS, FORMATOS, PERGUNTAS,
} from '../../data/conteudo/queroParticipar'
import { Conversa } from './secoes/Conversa'
import { irPara } from './comum'

const FOTOS_HEROI = fotosQueroParticipar('heroi')
const FOTOS_PORTAS = fotosQueroParticipar('portas')
const FOTOS_MOSAICO = fotosQueroParticipar('mosaico')

const CORES_CARD = {
  casas: { cor: 'var(--scw-choco)', tinta: '#FEF0DD', det: '#FDBB1A' },
  prova: { cor: 'var(--scw-amarelo)', tinta: '#3D1308', det: '#F10767' },
  natal: { cor: 'var(--scw-laranja)', tinta: '#3D1308', det: '#FEF0DD' },
}
const CARDS = PUBLICO.cards.map((c) => ({ ...CORES_CARD[c.area], area: c.area, icone: c.desenho, texto: c.texto, titulo: <><span className="scw-mosaico__num">{c.numero}</span><em>{c.frase}</em></> }))
const DESTAQUE = { cor: 'var(--scw-magenta)', tinta: '#3D1308', icones: ['cupcake', 'sanduiche', 'bebida-gelada'], ...PUBLICO.destaque }

export function ParticiparPage({ navigate }) {
  /* Quem está conversando: a porta escolhida lá em cima já marca o formulário. */
  const [quem, setQuem] = React.useState('casa')
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const conversar = (id) => (e) => { setQuem(id); irPara('conversa')(e) }

  const portas = PORTAS.lista.map((p) => ({
    ...p, tamanho: 'g', cor: 'd-participar', foto: FOTOS_PORTAS[p.id], href: `#${p.alvo}`,
    cena: p.id === 'casa' ? <CenaCasa rotulo={p.cena} /> : <CenaApoio rotulo={p.cena} />,
    aoClicar: (e) => { setQuem(p.id); irPara(p.alvo)(e) },
  }))

  return (
    <div className="scw-pg scw-pg--participar">
      <HeroiForma
        id="qp-titulo"
        fotos={FOTOS_HEROI}
        titulo={<>{HEROI.titulo.antes}<em className="scw-abre__enfase">{HEROI.titulo.destaque}</em>{HEROI.titulo.depois}</>}
        lead={HEROI.lead}
        acoes={<>
          <Botao desenho="loja" className="d-participar" href="#conversa" onClick={conversar('casa')}>{HEROI.acao}</Botao>
          <Botao desenho="trajeto" claro href="#passos" onClick={irPara('passos')}>{HEROI.secundaria}</Botao>
        </>}
      />

      <Portas id="qp-portas-titulo" titulo={PORTAS.titulo} portas={portas} par clara det={'#01AFCC'} />

      <Numeros id="qp-alcance-titulo" titulo={ALCANCE.titulo} desenho="alcance" numeros={ALCANCE.numeros} grupo={ALCANCE.grupo} nota={ALCANCE.nota} pagina />

      <Mosaico
        id="qp-publico-titulo"
        ancora="casas"
        className="scw-secao--bege"
        titulo={PUBLICO.titulo}
        desenho="pessoas"
        principal={FOTOS_MOSAICO.principal}
        destaque={DESTAQUE}
        cards={CARDS}
        fotos={FOTOS_MOSAICO}
      />

      <Linha id="qp-campanha-titulo" titulo={CAMPANHA.titulo} apoio={CAMPANHA.apoio} momentos={CAMPANHA.momentos} anterior={CAMPANHA.anterior} proximo={CAMPANHA.proximo} />

      <section className="scw-secao scw-secao--bege" aria-labelledby="qp-falas-titulo">
        <TituloSecao id="qp-falas-titulo" desenho="depoimento" det={'#01AFCC'}>{DEPOIMENTOS_TXT.titulo}</TituloSecao>
        <Falas id="qp-fala" falas={FALAS} rotulo={DEPOIMENTOS_TXT.escolher} verVideo={DEPOIMENTOS_TXT.verVideo} />
      </section>

      <Passos id="qp-passos-titulo" ancora="passos" titulo={PASSOS.titulo} passos={PASSOS.lista} />

      <Creditos id="qp-marcas-titulo" ancora="marcas" titulo={MARCAS.titulo} desenho="megafone" edicao={MARCAS.edicao} creditos={CREDITOS_ULTIMA_EDICAO(MARCAS.creditos)} />

      <FotoTexto
        id="qp-formatos-titulo"
        className="scw-secao--bege"
        titulo={FORMATOS.titulo}
        desenho="apoio"
        foto={fotosQueroParticipar('marcas')}
        texto={<dl className="scw-foto-texto__lista">{FORMATOS.onde.map((o) => <div key={o.titulo}><dt>{o.titulo}</dt><dd>{o.texto}</dd></div>)}</dl>}
      >
        <div className="scw-foto-texto__mais">
          <h3>{FORMATOS.listaTitulo}</h3>
          <ul>{FORMATOS.lista.map((f) => <li key={f.titulo}><b>{f.titulo}</b>{f.texto}</li>)}</ul>
          <p>{FORMATOS.nota}</p>
          <Botao desenho="megafone" className="d-participar" href="#conversa" onClick={conversar('marca')}>{PORTAS.lista[1].pergunta}</Botao>
        </div>
      </FotoTexto>

      <Perguntas id="qp-perguntas-titulo" titulo={PERGUNTAS.titulo} perguntas={PERGUNTAS.lista}>
        <div className="scw-perguntas__fecho">
          <a className="scw-saiba" href="/contato" onClick={ir('/contato')}>{PERGUNTAS.todas}</a>
          <p>{PERGUNTAS.jaParticipou.texto} <a className="scw-saiba" href="/painel/">{PERGUNTAS.jaParticipou.painel}</a></p>
        </div>
      </Perguntas>

      <Conversa quem={quem} escolher={setQuem} ir={ir} />
    </div>
  )
}

export default ParticiparPage
