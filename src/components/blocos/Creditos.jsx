import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { PausaFotos } from '../HeroFotos'

/* ============================================================================
   B14 · Casas e créditos da edição (manual §15, Regra). Área das marcas sempre
   em fundo branco, logos na cor original, soltas, na mesma altura. Primeiro as
   casas (logos em círculo, duas faixas em sentidos opostos, com pausa; param no
   mouse e no foco); depois Patrocinador, Apoio e Realização, nessa ordem.
   `casas` = { titulo, texto, lista: [{ slug, nome, instagram, logo }] } (opcional).
   `creditos` = [{ rotulo, marcas: [{ src, alt, largura, altura }] }].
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
   proporção (potência 0,62), e `escala` acerta a logo de traço muito pesado, para a logo comprida não ficar maior que as outras. */
const alturaVisual = (m) => Math.round(Math.min(56, 107 * (m.escala || 1) / Math.pow(m.largura / m.altura, 0.62)))
const Logo = ({ marca }) => (
  <img className="scw-creditos__logo" src={marca.src} alt={marca.alt} style={{ height: alturaVisual(marca) }}
    width={marca.largura} height={marca.altura} loading="lazy" decoding="async" />
)

export function Creditos({ id, titulo, desenho = 'coracao', det = '#F10767', edicao, casas, creditos, rodape, ancora }) {
  const [parado, setParado] = React.useState(false)
  const metade = casas ? Math.ceil(casas.lista.length / 2) : 0
  return (
    <section id={ancora} className="scw-creditos" aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det} className="scw-creditos__titulo">{titulo}</TituloSecao>
      {edicao && <p className="scw-creditos__edicao">{edicao}</p>}
      {casas && (
        <div className={`scw-creditos__casas${parado ? ' is-parado' : ''}`}>
          <h3>{casas.titulo}</h3>
          <p>{casas.texto}</p>
          <div className="scw-faixas">
            <Faixa casas={casas.lista.slice(0, metade)} />
            <Faixa casas={casas.lista.slice(metade)} />
          </div>
          <PausaFotos pausado={parado} alternar={() => setParado((v) => !v)} oque="as logos das casas" className="scw-creditos__pausa" />
        </div>
      )}
      <dl className="scw-creditos__creditos">
        {creditos.map((c) => (
          <div key={c.rotulo}><dt>{c.rotulo}</dt><dd>{c.marcas.map((m) => <Logo key={m.src} marca={m} />)}</dd></div>
        ))}
      </dl>
      {rodape && <p className="scw-creditos__ideia">{rodape}</p>}
    </section>
  )
}

export default Creditos
