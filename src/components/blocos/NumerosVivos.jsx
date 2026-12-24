import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { ControleFaixa } from '../ControleFaixa'
import IconeSCW from '../IconeSCW'
import { PausaFotos } from '../HeroFotos'
import { useCiclo } from '../../hooks/useCiclo'
import { useContagem } from '../../hooks/useContagem'
import { combosDoBalcao, fotoAte } from '../../data/imageLibrary'

/* ============================================================================
   Números vivos (Wilker, 18 e 23/12: visualizações no Instagram, combos vendidos
   e o valor movimentado nas casas). Cada número tem uma cena com foto real:
   vistas = o mural de fotos que anda como quem passa o dedo no feed; combos =
   um combo de cada edição chegando à frente; valor = a nota do combo, com o
   doce, o salgado e a bebida, saindo do caixa e sendo destacada.
   Tudo anda aos passos do mesmo relógio (`useCiclo`), com peso e descanso.
   `vistas` | `combos` | `valor` = { antes, valor, depois, mede }.
   ========================================================================= */
const COMBOS = combosDoBalcao()
const ITENS = ['Doce', 'Salgado', 'Bebida']
const mod = (a, b) => ((a % b) + b) % b

function Texto({ n, valor, children }) {
  return (
    <p className="scw-nv__texto">
      {children}
      <strong><span aria-hidden="true">{n.antes}{valor.toLocaleString('pt-BR')}{n.depois}</span><span className="scw-sr">{n.antes}{n.valor.toLocaleString('pt-BR')}{n.depois}</span></strong>
      <span>{n.mede}</span>
    </p>
  )
}

export function NumerosVivos({ id, titulo, desenho = 'alcance', vistas, combos, valor, fotos, notas, nota }) {
  const { ref, passo, parado, pausado, alternar, reduzido, segurar } = useCiclo(COMBOS.length * 20, 2200)
  const alvos = React.useMemo(() => [vistas.valor, combos.valor, valor.valor], [vistas, combos, valor])
  const [a, b, c] = useContagem(alvos, ref)
  const colunas = [0, 1, 2].map((k) => fotos.filter((_, i) => i % 3 === k))
  const combo = passo % COMBOS.length
  const vez = Math.floor(passo / 2)
  return (
    <section className="scw-secao scw-numeros scw-numeros--pagina" data-tela="coluna" aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} cor="#3D1308" det="#FEF0DD">{titulo}</TituloSecao>
      <div className="scw-nv-palco">
      <div className={`scw-nv scw-faixa${parado ? ' is-parado' : ''}`} ref={ref} data-mo-fora {...segurar}>
        <article className="scw-nv__card scw-nv__card--vistas">
          <div className="scw-nv__feed" aria-hidden="true">
            {colunas.map((col, k) => (
              <div key={k}>
                {col.map((src, i) => {
                  const lugar = mod(i - passo, col.length) - 1
                  return <img key={src} className={lugar === col.length - 2 ? 'is-volta' : ''} style={{ '--l': lugar }} src={fotoAte(src, 480)} alt="" loading="lazy" decoding="async" />
                })}
              </div>
            ))}
          </div>
          <Texto n={vistas} valor={a}><IconeSCW nome="instagram" cor="currentColor" cor2="#3D1308" tamanho={40} /></Texto>
        </article>
        <article className="scw-nv__card scw-nv__card--combos">
          <Texto n={combos} valor={b} />
          <div className="scw-nv__balcao" aria-hidden="true">
            {COMBOS.map((src, i) => {
              const lugar = mod(i - combo + 3, COMBOS.length) - 3
              return Math.abs(lugar) <= 3 && <img key={src} className={lugar === 0 ? 'is-frente' : ''} style={{ '--l': lugar }} src={fotoAte(src, 480)} alt="" decoding="async" />
            })}
          </div>
        </article>
        <article className="scw-nv__card scw-nv__card--valor">
          <Texto n={valor} valor={c} />
          <div className="scw-nv__caixa" aria-hidden="true">
            {[vez - 1, vez].filter((v) => v >= 0).map((v) => (
              <div key={v} className={`scw-nv__nota${v < vez ? ' is-saindo' : ''}`}>
                <img src="/images/scw-lettering.svg" alt="" />
                {notas[v % notas.length].map((src, i) => <span key={src}><img src={fotoAte(src, 480)} alt="" decoding="async" /><b>{ITENS[i]}</b></span>)}
              </div>
            ))}
            <i className="scw-nv__fenda" />
          </div>
        </article>
      </div>
        {!reduzido && <PausaFotos pausado={pausado} alternar={alternar} oque="as animações" />}
      </div>
      <ControleFaixa alvo={ref} nome="números" />
      {nota && <p className="scw-numeros__nota">{nota}</p>}
    </section>
  )
}

export default NumerosVivos
