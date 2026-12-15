import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import SWEET_COFFEE_HISTORY from '../../../data/sweetCoffeeHistory'
import { editionCover, editionPhotos, fotoPremiado } from '../../../data/imageLibrary'
import { CARTOON_AWARDS } from '../../../data/cartoonAwardsResults'
import { TEMAS as T } from '../../../data/conteudo/home'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { PausaFotos } from '../../../components/HeroFotos'
import { useMovimentoReduzido } from '../../../hooks/useCrossfade'

/* ============================================================================
   04 Tema a tema como cardápio (Wilker 12/12: a galeria que passava as 17
   edições uma a uma "não faz sentido"). Os 17 temas ficam à vista ao mesmo
   tempo, do mais novo ao mais antigo, para a pessoa escolher por onde começar;
   no mouse ou no foco, a foto real da edição aparece ao lado, na cor do tema.
   Sem mouse em cima, a foto passa sozinha pelas edições a cada 3,5 s (Wilker
   12/12); a legenda da foto diz qual é; para no mouse, no foco, fora da tela e
   no botão de pausa. No celular, faixa que desliza com a foto de cada edição e o próximo à vista.
   Foto: capa do acervo; na Cartoon, o Melhor Salgado premiado; na Lovers, a 2ª foto.
   ========================================================================= */

const CORES = [
  ['var(--scw-laranja)', '#3D1308'], ['var(--scw-roxo)', '#FEF0DD'], ['var(--scw-ciano)', '#3D1308'],
  ['var(--scw-magenta)', '#3D1308'], ['var(--scw-amarelo)', '#3D1308'], ['var(--scw-choco)', '#FEF0DD'],
]

const nomeTema = (e) => String(e.tema || e.nome || '').replace(/^S&C\s*\/\s*/, '')

const fotoDa = (e) => {
  if (e.id === '2026.2') {
    /* Melhor Salgado, não o Melhor Combo: este já abre o pódio logo acima (crítica 12/12). */
    const vencedor = CARTOON_AWARDS.cats.find((c) => c.nome === 'Melhor Salgado')?.pod.find((p) => p.pos === 1)?.nomes[0]
    const f = vencedor && fotoPremiado('2026.2', 'Melhor Salgado', vencedor)
    if (f) return f
  }
  /* A capa da Lovers também gira no Como funciona: aqui vai a segunda foto da edição. */
  if (e.id === '2026.1' && editionPhotos(e.id)[1]) return editionPhotos(e.id)[1]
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
  const [vistas, setVistas] = React.useState(() => new Set([0, 1]))
  /* Tema aceso na lista só quando a pessoa aponta (análise produto 12/12): a foto
     passa sozinha, mas a lista não parece escolher nada por ela. */
  const [aceso, setAceso] = React.useState(null)
  const mostrar = (i) => {
    setAtual(i)
    /* Já pede a próxima, para a fusão não mostrar a foto chegando. */
    const prox = (i + 1) % TEMAS.length
    setVistas((v) => (v.has(i) && v.has(prox) ? v : new Set(v).add(i).add(prox)))
  }
  const escolher = (i) => { setAceso(i); mostrar(i) }
  const reduzido = useMovimentoReduzido()
  const [segurado, setSegurado] = React.useState(false)
  const [pausado, setPausado] = React.useState(false)
  const [naTela, setNaTela] = React.useState(false)
  const caixa = React.useRef(null)
  React.useEffect(() => {
    const el = caixa.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const roda = !reduzido && !segurado && !pausado && naTela
  React.useEffect(() => {
    if (!roda) return undefined
    const id = setTimeout(() => mostrar((atual + 1) % TEMAS.length), 3500)
    return () => clearTimeout(id)
  }, [roda, atual])
  const t = TEMAS[atual]

  return (
    <section className="scw-secao hm-temas" aria-labelledby="hm-temas-titulo">
      <TituloSecao id="hm-temas-titulo" desenho="laco" det={'#FF4810'}>{T.titulo}</TituloSecao>
      <div
        className="hm-cardapio"
        ref={caixa}
        style={{ '--tc': t.cor[0], '--tt': t.cor[1] }}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setSegurado(true) }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') { setSegurado(false); setAceso(null) } }}
        onFocus={() => setSegurado(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setSegurado(false); setAceso(null) } }}
      >
        <ol className="hm-cardapio__lista">
          {TEMAS.map((x, i) => (
            <li key={x.codigo} style={{ '--c': x.cor[0], '--cl': x.cor[1] }}>
              <a
                href={`/edicoes/${x.codigo}`}
                onClick={ir(`/edicoes/${x.codigo}`)}
                className={i === aceso ? 'is-atual' : undefined}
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
        <div className="hm-cardapio__palco">
          <span className="scw-sr">{`Na foto, a edição ${t.tema}, ${t.ano}.`}</span>
          {TEMAS.map((x, i) => (vistas.has(i) ? (
            <div key={x.codigo} className={'hm-cardapio__camada' + (i === atual ? ' is-ativa' : '')}>
              <FotoAcervo foto={x.foto} papel="cartao" alt="" />
            </div>
          ) : null))}
          <span className="hm-cardapio__legenda" aria-hidden="true"><b>{t.ano}</b>{t.tema}</span>
          {!reduzido && <PausaFotos pausado={pausado} alternar={() => setPausado((p) => !p)} />}
        </div>
      </div>
      <div className="scw-acoes hm-temas__acoes">
        <Botao desenho="laco" className="d-edicoes" href="/edicoes" onClick={ir('/edicoes')}>{T.botoes[0]}</Botao>
      </div>
    </section>
  )
}

export default TemaATema
