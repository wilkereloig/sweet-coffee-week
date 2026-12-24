import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { PODIOS } from '../../data/conteudo/sweetAwards'
import { Folha } from './Folha'

/* A categoria no celular, numa linha só para o pódio ficar grande: as setas passam
   uma a uma; o nome abre a lista completa. No computador são abas (Abas.jsx). */
export function Categoria({ rotulo, opcoes, opcao, escolher }) {
  const n = opcoes.indexOf(opcao)
  const passar = (d) => () => escolher(opcoes[(n + d + opcoes.length) % opcoes.length].id)
  return (
    <div className="aw-passo" role="group" aria-label={rotulo}>
      <button type="button" className="aw-passo__seta" aria-label={PODIOS.categoriaAntes} onClick={passar(-1)}><IconeSCW nome="seta-direita" tamanho={22} /></button>
      <Folha
        id="aw-categorias-t"
        titulo={rotulo}
        className="aw-passo__atual"
        abrir={<><span aria-live="polite">{opcao.mencao ? opcao.rotulo : opcao.titulo}</span><IconeSCW nome="seta-direita" tamanho={20} /></>}
      >
        {(fechar) => (
          <ul className="aw-folha__cats">
            {opcoes.map((o) => (
              <li key={o.id}>
                <button type="button" aria-pressed={o === opcao} onClick={() => { escolher(o.id); fechar() }}>
                  <IconeSCW nome={o.icone} cor="var(--scw-choco)" cor2="var(--scw-magenta)" tamanho={26} />{o.rotulo}
                </button>
              </li>
            ))}
          </ul>
        )}
      </Folha>
      <button type="button" className="aw-passo__seta" aria-label={PODIOS.categoriaDepois} onClick={passar(1)}><IconeSCW nome="seta-direita" tamanho={22} /></button>
    </div>
  )
}

export default Categoria
