import React from 'react'
import { fotosHome } from '../../../data/imageLibrary'
import { COMO as T } from '../../../data/conteudo/home'
import IconeSCW from '../../../components/IconeSCW'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { PausaFotos } from '../../../components/HeroFotos'
import { useCrossfade } from '../../../hooks/useCrossfade'

/* ============================================================================
   03 Como funciona (site cinza, 12/12). Manual B4 + B10: foto real dos combos
   em fusão à esquerda; à direita o combo (três itens) e o que cada um ganha,
   com o ícone na forma fluida em chocolate (cor da Home). Sem caixas.
   ========================================================================= */

const Marcador = ({ icone, cor = 'var(--scw-choco)', tinta = '#FEF0DD', det = '#FDBB1A', tam = 30 }) => (
  <scw-forma class="hm-como__forma" cor={cor}><IconeSCW nome={icone} cor={tinta} cor2={det} tamanho={tam} /></scw-forma>
)

export function ComoFunciona({ ir }) {
  const combos = fotosHome('combos')
  const { ativa, pedidas, reduzido, pausado, alternarPausa, temRotacao } = useCrossfade(combos.length)
  const camadas = reduzido ? combos.slice(0, 1) : combos
  return (
    <section id="festival" className="scw-secao scw-secao--bege hm-como" aria-labelledby="hm-como-titulo">
      <h2 id="hm-como-titulo" className="hm-h2">{T.titulo}</h2>
      <div className="hm-como__grade">
        <div className="hm-como__fotos">
          {camadas.map((foto, i) => (
            <div key={foto.src} className={'hm-como__foto' + (i === ativa ? ' is-ativa' : '')} aria-hidden={i === ativa ? undefined : 'true'}>
              {pedidas[i] && <FotoAcervo foto={foto} papel="cartao" alt={i === ativa ? foto.alt : ''} />}
            </div>
          ))}
          {temRotacao && <PausaFotos pausado={pausado} alternar={alternarPausa} />}
        </div>
        <div className="hm-como__texto">
          <ul className="hm-como__combo">
            {T.combo.map(([nome, icone]) => (
              <li key={nome}><Marcador icone={icone} cor="var(--scw-magenta)" tinta="#3D1308" det="#FEF0DD" /><b>{nome}</b></li>
            ))}
          </ul>
          <p className="hm-como__combo-texto">{T.comboTexto}</p>
          <ul className="hm-como__ganhos">
            {T.ganhos.map(([quem, o, texto, icone]) => (
              <li key={quem}>
                <Marcador icone={icone} />
                <div><h3>{quem}: <em>{o}</em></h3><p>{texto}</p></div>
              </li>
            ))}
          </ul>
          <Botao desenho="envelope" className="d-contato" href="/contato" onClick={ir('/contato')}>{T.botao}</Botao>
        </div>
      </div>
    </section>
  )
}

export default ComoFunciona
