import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { GaleriaCard, useRodizio } from '../../../components/GaleriaCard'
import { fotoPremiado } from '../../../data/imageLibrary'
import { useMovimentoReduzido } from '../../../hooks/useCrossfade'
import { logoDe } from './GaleriaPremiados'

/*
 * PÓDIO NUM CARD SÓ, no celular (Wilker, 24/12/2026: "só um card com a foto, o
 * primeiro lugar ali, o nome e a logo do participante, com as fotos passando e a
 * barrinha embaixo"). Passa sozinho do 1º ao 3º; para na pausa, no toque e fora da
 * tela. O traço da barrinha leva direto ao lugar.
 */
export function PodioGaleria({ cat, code }) {
  const reduzido = useMovimentoReduzido()
  const caixa = React.useRef(null)
  const [pausado, setPausado] = React.useState(false)
  const [naTela, setNaTela] = React.useState(false)
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { threshold: 0.5 })
    io.observe(caixa.current)
    return () => io.disconnect()
  }, [])
  const [vez] = useRodizio(1, { parado: reduzido || pausado || !naTela, intervalo: 3500 })
  const itens = cat.pod.flatMap((p) => p.nomes.map((marca) => ({ ...fotoPremiado(code, cat.nome, marca), pos: p.pos, marca, rotulo: `${p.pos}º lugar: ${marca}` })))

  return (
    <div className="hm-podio" ref={caixa}>
      <div className="scw-podio__topo">
        <h3 className="scw-podio__nome">{cat.nome}</h3>
        {!reduzido && (
          <button type="button" className="scw-podio__pausa" onClick={() => setPausado(!pausado)} aria-label={pausado ? 'Passar as fotos sozinhas' : 'Pausar as fotos'}>
            <IconeSCW nome={pausado ? 'play' : 'pausa'} cor="currentColor" tamanho={24} contorno />
          </button>
        )}
      </div>
      <div className="hm-podio__card">
        <GaleriaCard fotos={itens} vez={vez} nome={`Pódio de ${cat.nome}`} aoMexer={() => setPausado(true)}
          desenhar={({ src, srcSet, alt, pos, marca }) => (
            <div className={`hm-podio__lugar is-lugar-${pos}`}>
              <div className="hm-podio__foto">
                <img src={src} srcSet={srcSet} sizes="90vw" width="960" height="1200" alt={alt} loading="lazy" decoding="async" />
                <img className="hm-podio__logo" src={logoDe(marca)} alt="" width="320" height="320" loading="lazy" decoding="async" />
              </div>
              <p className="hm-podio__quem"><b>{pos}º<span className="scw-sr"> lugar: </span></b><span>{marca}</span></p>
            </div>
          )} />
      </div>
    </div>
  )
}

export default PodioGaleria
