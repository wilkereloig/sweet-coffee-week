import React from 'react'
import { Botao } from '../../../components/Botao'
import IconeSCW from '../../../components/IconeSCW'
import { TituloSecao } from '../../../components/TituloSecao'
import { HeroiForma } from '../../../components/blocos/HeroiForma'
import { Exemplos } from '../../../components/blocos/Exemplos'
import { GradeCreditos } from '../../../components/blocos/Creditos'
import { CREDITOS_ULTIMA_EDICAO, fotosQueroParticipar } from '../../../data/imageLibrary'
import { MARCAS_PG as T, ALCANCE, FORMATOS, MARCAS } from '../../../data/conteudo/queroParticipar'
import { irPara } from '../comum'
import { Proposta } from './Proposta'
import { Publico } from './Publico'
import { Troca } from './Troca'

const EXEMPLOS = fotosQueroParticipar('exemplos')
const GRUPOS = FORMATOS.onde.map((g) => ({ ...g, exemplos: g.exemplos.map(([nome, chave]) => ({ nome, ...EXEMPLOS[chave] })) }))

/* Quem está em pé também aparece inteiro no celular. */
const FOTOS_HEROI = fotosQueroParticipar('marcas').map((f) => ({ ...f, foco: [0.55, 0.27] }))

/* Para quem patrocina ou apoia: o alcance · onde a marca aparece · o que marcas
   já fizeram e quem esteve na última edição · a proposta. No celular, tudo à vista
   descendo o dedo, sem aba nem carrossel (Wilker, 24/12). */
export function Marcas({ ir }) {
  return (
    <>
      <HeroiForma
        id="qp-titulo"
        recorte=".scw-abre__forma"
        fotos={FOTOS_HEROI}
        titulo={<>{T.titulo.antes}<em className="scw-abre__enfase">{T.titulo.destaque}</em>{T.titulo.depois}</>}
        lead={T.lead}
        acoes={<>
          <Botao desenho="megafone" href="#proposta" onClick={irPara('proposta')}>{T.acao}</Botao>
          <Botao desenho="alcance" claro href="#onde" onClick={irPara('onde')}>{T.secundaria}</Botao>
        </>}
      />
      <Publico id="qp-alcance-titulo" dados={ALCANCE} desenho="alcance" det="#FEF0DD" className="qp-publico--marcas" />
      <section id="onde" className="scw-secao qp-onde" data-tela="coluna" aria-labelledby="qp-onde-titulo">
        <TituloSecao id="qp-onde-titulo" desenho="alcance">{FORMATOS.titulo}</TituloSecao>
        <Exemplos id="qp-onde-titulo" grupos={GRUPOS} marca={FORMATOS.marca} />
      </section>
      <div className="qp-fecho" data-tela="">
        <section className="scw-secao scw-secao--bege qp-feitos" aria-labelledby="qp-feitos-titulo">
          <TituloSecao id="qp-feitos-titulo" desenho="apoio">{FORMATOS.listaTitulo}</TituloSecao>
          <ul className="qp-feitos__lista">{FORMATOS.lista.map((f) => <li key={f.titulo}><IconeSCW nome={f.desenho} cor="#3D1308" cor2={f.cor} tamanho={56} /><h3>{f.titulo}</h3><p>{f.texto}</p></li>)}</ul>
        </section>
        <section className="scw-creditos" aria-labelledby="qp-marcas-titulo">
          <div>
            <TituloSecao id="qp-marcas-titulo" desenho="coracao" className="scw-creditos__titulo">{MARCAS.titulo}</TituloSecao>
            <p className="scw-creditos__edicao">{MARCAS.edicao}</p>
          </div>
          <GradeCreditos creditos={CREDITOS_ULTIMA_EDICAO(MARCAS.creditos)} />
        </section>
      </div>
      <div className="qp-fecho" data-tela="">
        <Proposta ir={ir} />
        <Troca id="qp-troca-titulo" dados={T.troca} ir={ir} />
      </div>
    </>
  )
}

export default Marcas
