import React from 'react'
import { TituloSecao } from '../TituloSecao'
import IconeSCW from '../IconeSCW'

/* ============================================================================
   B14 · Créditos da edição (manual §15, Regra). Área das marcas sempre em fundo
   branco, logos na cor original, soltas, com peso igual: Patrocinador, Apoio e
   Realização, nessa ordem. As casas ficam em blocos/Casas.jsx (22/12/2026).
   `creditos` = [{ rotulo, marcas: [{ src, alt, largura, altura, href }] }]: uma grade, cada
   logo na sua casa, o rótulo em cima do grupo, filete entre os grupos (Wilker 15/12).
   `GradeCreditos` é só a grade, para entrar dentro de outra seção (Home).
   ========================================================================= */

/* Peso visual parecido entre as logos (Wilker, 15/12/2026): a altura cai com a
   proporção (potência 0,62), e `escala` acerta a logo de traço muito pesado. */
const alturaVisual = (m) => Math.round(Math.min(60, 118 * (m.escala || 1) / Math.pow(m.largura / m.altura, 0.62)))

/* Cada logo numa casa da grade, com link para o parceiro (Wilker, 15/12: "todas as
   logos devem ter link"). A seta aparece no mouse e no foco. */
const Logo = ({ marca, porte }) => {
  if (!marca.src) return <dd className="scw-creditos__casa scw-creditos__nome">{marca.nome}</dd> // sem arquivo da época: o nome
  const img = (
    <img className="scw-creditos__logo" src={marca.src} alt={marca.href ? '' : marca.alt} style={{ height: Math.round(alturaVisual(marca) * porte) }}
      width={marca.largura} height={marca.altura} loading="lazy" decoding="async" />
  )
  if (!marca.href) return <dd className="scw-creditos__casa">{img}</dd>
  return (
    <dd className="scw-creditos__casa">
      <a href={marca.href} target="_blank" rel="noopener noreferrer" aria-label={`${marca.alt} (abre em nova aba)`}>
        {img}
        <span className="scw-creditos__seta"><IconeSCW nome="seta-direita" cor="currentColor" cor2="#FFFFFF" tamanho={20} /></span>
      </a>
    </dd>
  )
}

export function GradeCreditos({ creditos, className = '', porte = 1 }) {
  return (
    <dl className={`scw-creditos__creditos ${className}`.trim()} style={{ '--casas': creditos.reduce((n, c) => n + c.marcas.length, 0) }}>
      {creditos.map((c) => (
        <div key={c.rotulo} className={`scw-creditos__grupo${c.marcas.length > 1 ? ' is-varias' : ''}`} style={{ '--n': c.marcas.length }}>
          <dt>{c.rotulo}</dt>
          {c.marcas.map((m) => <Logo key={m.src || m.nome} marca={m} porte={porte} />)}
        </div>
      ))}
    </dl>
  )
}

export function Creditos({ id, titulo, desenho = 'coracao', det = '#F10767', edicao, creditos, rodape, ancora }) {
  return (
    <section id={ancora} className="scw-creditos" aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det} className="scw-creditos__titulo">{titulo}</TituloSecao>
      {edicao && <p className="scw-creditos__edicao">{edicao}</p>}
      <GradeCreditos creditos={creditos} />
      {rodape && <p className="scw-creditos__ideia">{rodape}</p>}
    </section>
  )
}

export default Creditos
