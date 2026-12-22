import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { PausaFotos } from '../HeroFotos'
import IconeSCW from '../IconeSCW'

/* ============================================================================
   B14 · Casas e créditos da edição (manual §15, Regra). Área das marcas sempre
   em fundo branco, logos na cor original, soltas, na mesma altura. Primeiro as
   casas (logos em círculo, duas faixas em sentidos opostos, com pausa; param no
   mouse e no foco); depois Patrocinador, Apoio e Realização, nessa ordem.
   `casas` = { titulo, texto, lista: [{ slug, nome, instagram, logo }] } (opcional).
   `creditos` = [{ rotulo, marcas: [{ src, alt, largura, altura, href }] }]: uma grade, cada
   logo na sua casa, o rótulo em cima do grupo, filete entre os grupos (Wilker 15/12).
   `nivel` 3 = o bloco entra dentro de outra seção (Home, a Cartoon; Wilker 22/12).
   ========================================================================= */

/* A segunda cópia só fecha o laço da animação: fora da leitura e do teclado. */
function Faixa({ casas }) {
  return (
    <div className="scw-faixa">
      {[false, true].map((copia) => (
        <ul key={String(copia)} className={copia ? 'scw-faixa__trilho is-copia' : 'scw-faixa__trilho'} aria-hidden={copia || undefined}>
          {casas.map((c) => (
            <li key={c.slug}>
              <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer"
                tabIndex={copia ? -1 : undefined} title={c.nome} aria-label={`${c.nome} no Instagram (abre em nova aba)`}>
                <img src={c.logo} alt="" width="320" height="320" loading="lazy" decoding="async" />
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

/* Peso visual parecido entre as logos (Wilker, 15/12/2026): a altura cai com a
   proporção (potência 0,62), e `escala` acerta a logo de traço muito pesado. */
const alturaVisual = (m) => Math.round(Math.min(60, 118 * (m.escala || 1) / Math.pow(m.largura / m.altura, 0.62)))

/* Cada logo numa casa da grade, com link para o parceiro (Wilker, 15/12: "todas as
   logos devem ter link"). A seta aparece no mouse e no foco. */
const Logo = ({ marca }) => {
  const img = (
    <img className="scw-creditos__logo" src={marca.src} alt={marca.href ? '' : marca.alt} style={{ height: alturaVisual(marca) }}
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

export function Creditos({ id, titulo, desenho = 'coracao', det = '#F10767', edicao, casas, creditos, rodape, ancora, nivel = 2 }) {
  const Raiz = nivel > 2 ? 'div' : 'section'
  const SubTit = `h${nivel + 1}`
  const [parado, setParado] = React.useState(false)
  const metade = casas ? Math.ceil(casas.lista.length / 2) : 0
  return (
    <Raiz id={ancora} className="scw-creditos" role={nivel > 2 ? 'group' : undefined} aria-labelledby={id}>
      <TituloSecao nivel={nivel} id={id} desenho={desenho} det={det} className="scw-creditos__titulo">{titulo}</TituloSecao>
      {edicao && <p className="scw-creditos__edicao">{edicao}</p>}
      {casas && (
        <div className={`scw-creditos__casas${parado ? ' is-parado' : ''}`}>
          <SubTit>{casas.titulo}</SubTit>
          <p>{casas.texto}</p>
          <div className="scw-faixas">
            <Faixa casas={casas.lista.slice(0, metade)} />
            <Faixa casas={casas.lista.slice(metade)} />
          </div>
          <PausaFotos pausado={parado} alternar={() => setParado((v) => !v)} oque="as logos das casas" className="scw-creditos__pausa" />
        </div>
      )}
      <dl className="scw-creditos__creditos" style={{ '--casas': creditos.reduce((n, c) => n + c.marcas.length, 0) }}>
        {creditos.map((c) => (
          <div key={c.rotulo} className={`scw-creditos__grupo${c.marcas.length > 1 ? ' is-varias' : ''}`} style={{ '--n': c.marcas.length }}>
            <dt>{c.rotulo}</dt>
            {c.marcas.map((m) => <Logo key={m.src} marca={m} />)}
          </div>
        ))}
      </dl>
      {rodape && <p className="scw-creditos__ideia">{rodape}</p>}
    </Raiz>
  )
}

export default Creditos
