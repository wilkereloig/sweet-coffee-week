import React from 'react'
import { Botao } from '../../../components/Botao'
import { TituloSecao } from '../../../components/TituloSecao'
import { HeroiForma } from '../../../components/blocos/HeroiForma'
import { NumerosVivos } from '../../../components/blocos/NumerosVivos'
import { PalcoMarca } from '../../../components/blocos/Palco'
import { Creditos } from '../../../components/blocos/Creditos'
import { CREDITOS_ULTIMA_EDICAO, fotosQueroParticipar } from '../../../data/imageLibrary'
import { MARCAS_PG as T, ALCANCE, FORMATOS, MARCAS } from '../../../data/conteudo/queroParticipar'
import { irPara } from '../comum'
import { Proposta } from './Proposta'
import { Troca } from './Troca'

/* Para quem patrocina ou apoia: o alcance · onde a marca aparece · o que marcas
   já fizeram · quem esteve na última edição · a proposta. */
export function Marcas({ ir }) {
  return (
    <>
      <HeroiForma
        id="qp-titulo"
        fotos={fotosQueroParticipar('marcas')}
        titulo={<>{T.titulo.antes}<em className="scw-abre__enfase">{T.titulo.destaque}</em>{T.titulo.depois}</>}
        lead={T.lead}
        acoes={<>
          <Botao desenho="megafone" href="#proposta" onClick={irPara('proposta')}>{T.acao}</Botao>
          <Botao desenho="alcance" claro href="#onde" onClick={irPara('onde')}>{T.secundaria}</Botao>
        </>}
      />
      <NumerosVivos id="qp-alcance-titulo" titulo={ALCANCE.titulo} vistas={ALCANCE.vistas} combos={ALCANCE.combos} valor={ALCANCE.valor} fotos={fotosQueroParticipar('feed')} nota={ALCANCE.nota} />
      <section id="onde" className="scw-secao qp-onde" aria-labelledby="qp-onde-titulo">
        <div className="qp-onde__palco">
          <PalcoMarca rotulo={FORMATOS.cena} marca={FORMATOS.marca} post={fotosQueroParticipar('post')} mesa={fotosQueroParticipar('palcoMesa')} vitrine={fotosQueroParticipar('palcoVitrine')} />
        </div>
        <div>
          <TituloSecao id="qp-onde-titulo" desenho="alcance">{FORMATOS.titulo}</TituloSecao>
          <dl className="qp-onde__lista">{FORMATOS.onde.map((o) => <div key={o.titulo}><dt>{o.titulo}</dt><dd>{o.texto}</dd></div>)}</dl>
        </div>
      </section>
      <section className="scw-secao scw-secao--bege qp-feitos" aria-labelledby="qp-feitos-titulo">
        <TituloSecao id="qp-feitos-titulo" desenho="apoio">{FORMATOS.listaTitulo}</TituloSecao>
        <ul className="qp-feitos__lista">{FORMATOS.lista.map((f) => <li key={f.titulo}><h3>{f.titulo}</h3><p>{f.texto}</p></li>)}</ul>
      </section>
      <Creditos id="qp-marcas-titulo" titulo={MARCAS.titulo} desenho="coracao" edicao={MARCAS.edicao} creditos={CREDITOS_ULTIMA_EDICAO(MARCAS.creditos)} />
      <Proposta ir={ir} />
      <Troca id="qp-troca-titulo" dados={T.troca} ir={ir} />
    </>
  )
}

export default Marcas
