import React from 'react'
import SWEET_COFFEE_HISTORY from '../../../data/sweetCoffeeHistory'
import { editionCover, fotoPremiado } from '../../../data/imageLibrary'
import { CARTOON_AWARDS } from '../../../data/cartoonAwardsResults'
import { TEMAS as T } from '../../../data/conteudo/home'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'

/* ============================================================================
   04 Tema a tema como cardápio (Wilker 12/12: a galeria que passava as 17
   edições uma a uma "não faz sentido"). Os 17 temas ficam à vista ao mesmo
   tempo, do mais novo ao mais antigo, para a pessoa escolher por onde começar;
   no mouse ou no foco, a foto real da edição aparece ao lado, na cor do tema.
   No celular, faixa que desliza com a foto de cada edição e o próximo à vista.
   Foto: capa do acervo; na Cartoon, o Melhor Combo premiado.
   ========================================================================= */

const CORES = [
  ['var(--scw-laranja)', '#3D1308'], ['var(--scw-roxo)', '#FEF0DD'], ['var(--scw-ciano)', '#3D1308'],
  ['var(--scw-magenta)', '#3D1308'], ['var(--scw-amarelo)', '#3D1308'], ['var(--scw-choco)', '#FEF0DD'],
]

const nomeTema = (e) => String(e.tema || e.nome || '').replace(/^S&C\s*\/\s*/, '')

const fotoDa = (e) => {
  if (e.id === '2026.2') {
    const vencedor = CARTOON_AWARDS.cats.find((c) => c.nome === 'Melhor Combo')?.pod.find((p) => p.pos === 1)?.nomes[0]
    const f = vencedor && fotoPremiado('2026.2', 'Melhor Combo', vencedor)
    if (f) return f
  }
  return editionCover(e.id)
}

const TEMAS = [...(SWEET_COFFEE_HISTORY.edicoes || [])]
  .map((e) => ({ codigo: e.id, tema: nomeTema(e), ano: String(e.id).slice(0, 4), foto: fotoDa(e) }))
  .filter((t) => t.foto)
  .reverse()
  .map((t, i) => ({ ...t, cor: CORES[i % CORES.length] }))

export function TemaATema({ ir }) {
  const [atual, setAtual] = React.useState(0)
  /* Só carrega a foto de quem já foi apontado: 17 fotos de uma vez pesam. */
  const [vistas, setVistas] = React.useState(() => new Set([0]))
  const escolher = (i) => {
    setAtual(i)
    setVistas((v) => (v.has(i) ? v : new Set(v).add(i)))
  }
  const t = TEMAS[atual]

  return (
    <section className="scw-secao hm-temas" aria-labelledby="hm-temas-titulo">
      <h2 id="hm-temas-titulo" className="hm-h2">{T.titulo}</h2>
      <div className="hm-cardapio" style={{ '--tc': t.cor[0], '--tt': t.cor[1] }}>
        <ol className="hm-cardapio__lista">
          {TEMAS.map((x, i) => (
            <li key={x.codigo} style={{ '--c': x.cor[0], '--cl': x.cor[1] }}>
              <a
                href={`/edicoes/${x.codigo}`}
                onClick={ir(`/edicoes/${x.codigo}`)}
                className={i === atual ? 'is-atual' : undefined}
                onPointerEnter={() => escolher(i)}
                onFocus={() => escolher(i)}
              >
                <span className="hm-cardapio__foto-cel" aria-hidden="true"><FotoAcervo foto={x.foto} papel="cartao" alt="" /></span>
                <span className="hm-cardapio__ano">{x.ano}</span>
                <span className="hm-cardapio__tema">{x.tema}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="hm-cardapio__palco" aria-hidden="true">
          {TEMAS.map((x, i) => (vistas.has(i) ? (
            <div key={x.codigo} className={'hm-cardapio__camada' + (i === atual ? ' is-ativa' : '')}>
              <FotoAcervo foto={x.foto} papel="cartao" alt="" />
            </div>
          ) : null))}
          <span className="hm-cardapio__legenda"><b>{t.ano}</b>{t.tema}</span>
        </div>
      </div>
      <div className="hm-acoes hm-temas__acoes">
        <Botao desenho="laco" className="d-edicoes" href="/edicoes" onClick={ir('/edicoes')}>{T.botoes[0]}</Botao>
        <Botao desenho="estrela" className="d-curiosidades" href="/curiosidades" onClick={ir('/curiosidades')}>{T.botoes[1]}</Botao>
      </div>
    </section>
  )
}

export default TemaATema
