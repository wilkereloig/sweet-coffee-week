import React from 'react'
import { TituloSecao } from '../TituloSecao'
import IconeSCW from '../IconeSCW'
import { PausaFotos } from '../HeroFotos'
import { useCiclo } from '../../hooks/useCiclo'
import { useContagem } from '../../hooks/useContagem'
import { RECORTES, fotoAte } from '../../data/imageLibrary'

/* ============================================================================
   Números vivos (Wilker, 18/12: os três que importam são visualizações no
   Instagram, combos vendidos e o valor movimentado nas casas). Cada número tem
   uma cena que é o próprio dado acontecendo: as fotos das edições rolando como
   o feed, os combos passando no balcão e a nota saindo do caixa.
   `vistas` | `combos` | `valor` = { antes, valor, depois, mede }.
   Um botão de pausa para as três; para sozinho fora da tela e no mouse.
   ========================================================================= */
const BALCAO = ['coracao-doce', 'cafe-bebida', 'burger', 'jardim-bebida', 'torta', 'coracao-salgado', 'suco', 'cafe-doce', 'jardim-salgado', 'coracao-bebida', 'jardim-doce']
const NOTA = ['cupcake', 'sanduiche', 'bebida-gelada']

function Texto({ n, valor, children }) {
  return (
    <p className="scw-nv__texto">
      {children}
      <strong><span aria-hidden="true">{n.antes}{valor.toLocaleString('pt-BR')}{n.depois}</span><span className="scw-sr">{n.antes}{n.valor.toLocaleString('pt-BR')}{n.depois}</span></strong>
      <span>{n.mede}</span>
    </p>
  )
}

export function NumerosVivos({ id, titulo, desenho = 'alcance', vistas, combos, valor, fotos, nota }) {
  const { ref, parado, pausado, alternar, reduzido, segurar } = useCiclo()
  const alvos = React.useMemo(() => [vistas.valor, combos.valor, valor.valor], [vistas, combos, valor])
  const [a, b, c] = useContagem(alvos, ref)
  const colunas = [0, 1, 2].map((k) => fotos.filter((_, i) => i % 3 === k))
  return (
    <section className="scw-secao scw-numeros scw-numeros--pagina" aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} cor="#3D1308" det="#FEF0DD">{titulo}</TituloSecao>
      <div className={`scw-nv${parado ? ' is-parado' : ''}`} ref={ref} {...segurar}>
        <article className="scw-nv__card scw-nv__card--vistas">
          <div className="scw-nv__feed" aria-hidden="true">
            {colunas.map((col, k) => (
              <div key={k}>{[...col, ...col].map((src, i) => <img key={i} src={fotoAte(src, 480)} alt="" loading="lazy" decoding="async" />)}</div>
            ))}
          </div>
          <Texto n={vistas} valor={a}><IconeSCW nome="instagram" cor="currentColor" cor2="#3D1308" tamanho={40} /></Texto>
        </article>
        <article className="scw-nv__card scw-nv__card--combos">
          <Texto n={combos} valor={b} />
          <div className="scw-nv__balcao" aria-hidden="true">
            <div>{[...BALCAO, ...BALCAO].map((n, i) => <img key={i} src={RECORTES[n].src} width={RECORTES[n].w} height={RECORTES[n].h} alt="" loading="lazy" decoding="async" />)}</div>
          </div>
        </article>
        <article className="scw-nv__card scw-nv__card--valor">
          <Texto n={valor} valor={c} />
          <div className="scw-nv__caixa" aria-hidden="true">
            <div className="scw-nv__nota">
              <img src="/images/scw-lettering.svg" alt="" />
              {[...NOTA, ...NOTA].map((n, i) => <span key={i}><IconeSCW nome={n} cor="#3D1308" cor2="#F10767" tamanho={26} /><i /><b /></span>)}
            </div>
          </div>
          {!reduzido && <PausaFotos pausado={pausado} alternar={alternar} oque="as animações" />}
        </article>
      </div>
      {nota && <p className="scw-numeros__nota">{nota}</p>}
    </section>
  )
}

export default NumerosVivos
