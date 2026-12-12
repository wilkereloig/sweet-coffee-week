import React from 'react'
import SWEET_COFFEE_HISTORY from '../../../data/sweetCoffeeHistory'
import { editionCover, fotoPremiado } from '../../../data/imageLibrary'
import { CARTOON_AWARDS } from '../../../data/cartoonAwardsResults'
import { TEMAS as T } from '../../../data/conteudo/home'
import IconeSCW from '../../../components/IconeSCW'
import { Botao } from '../../../components/Botao'
import { useMovimentoReduzido } from '../../../hooks/useCrossfade'

/* ============================================================================
   04 Tema a tema (site cinza, 12/12). Manual B17, galeria em lâminas: cada
   edição numa lâmina da cor da marca, etiqueta creme com o ano, o tema
   grande e a foto real numa forma fluida grande cortada pela borda; cupcake
   na forminha creme flutuando. Barrinhas: a atual enche em 5 s; clique pula;
   pausa no mouse, no foco e no toque; arrastar no celular.
   Foto: capa do acervo da edição; na Cartoon, o Melhor Combo premiado (as
   fotos da Cartoon no acervo são ilustrativas).
   ========================================================================= */

const CORES = [
  ['var(--scw-laranja)', 'var(--scw-choco)'], ['var(--scw-roxo)', 'var(--scw-creme)'],
  ['var(--scw-ciano)', 'var(--scw-choco)'], ['var(--scw-magenta)', 'var(--scw-choco)'],
  ['var(--scw-amarelo)', 'var(--scw-choco)'], ['var(--scw-choco)', 'var(--scw-creme)'],
]

const nomeTema = (e) => String(e.tema || e.nome || '').replace(/^S&C\s*\/\s*/, '')

const fotoDa = (e) => {
  if (e.id === '2026.2') {
    const vencedor = CARTOON_AWARDS.cats.find((c) => c.nome === 'Melhor Combo')?.pod.find((p) => p.pos === 1)?.nomes[0]
    const f = vencedor && fotoPremiado('2026.2', 'Melhor Combo', vencedor)
    if (f) return f.src
  }
  return editionCover(e.id)?.src || null
}

const LAMINAS = [...(SWEET_COFFEE_HISTORY.edicoes || [])]
  .map((e) => ({ codigo: e.id, tema: nomeTema(e), ano: String(e.id).slice(0, 4), foto: fotoDa(e) }))
  .filter((l) => l.foto)
  .reverse()
  .map((l, i) => ({ ...l, cor: CORES[i % CORES.length] }))

export function TemaATema({ ir }) {
  const reduzido = useMovimentoReduzido()
  const [atual, setAtual] = React.useState(0)
  const [parado, setParado] = React.useState(false)
  const [naTela, setNaTela] = React.useState(false)
  const palco = React.useRef(null)
  const toque = React.useRef(null)
  const l = LAMINAS[atual]

  React.useEffect(() => {
    const el = palco.current
    if (!el || typeof IntersectionObserver === 'undefined') { setNaTela(true); return undefined }
    const io = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const ir2 = (n) => setAtual((n + LAMINAS.length) % LAMINAS.length)
  const pausa = reduzido || parado || !naTela

  return (
    <section className="hm-temas" aria-labelledby="hm-temas-titulo">
      <h2 id="hm-temas-titulo" className="hm-h2 hm-temas__titulo">{T.titulo}</h2>
      <div
        ref={palco}
        className={'hm-gl' + (pausa ? ' is-parada' : '')}
        style={{ '--g': l.cor[0], '--gt': l.cor[1] }}
        role="region"
        aria-roledescription="galeria"
        aria-label="Edições do festival"
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setParado(true) }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') setParado(false) }}
        onFocus={() => setParado(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setParado(false) }}
        onTouchStart={(e) => { toque.current = e.touches[0].clientX; setParado(true) }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - (toque.current ?? 0)
          if (Math.abs(dx) > 48) ir2(atual + (dx < 0 ? 1 : -1))
        }}
      >
        <div className="hm-gl__texto" key={l.codigo} aria-live="polite">
          <span className="hm-gl__etiqueta"><IconeSCW nome="laco" cor="#3D1308" cor2="#F10767" tamanho={24} />{T.etiqueta(l.ano)}</span>
          <a className="hm-gl__tema" href={`/edicoes/${l.codigo}`} onClick={ir(`/edicoes/${l.codigo}`)}>{l.tema}</a>
        </div>
        <scw-forma class="hm-gl__forma" foto={l.foto} recorte=".hm-gl" />
        <scw-forma class="hm-gl__mascote" cor="var(--scw-creme)"><IconeSCW nome="cupcake" cor="#3D1308" cor2="#F10767" tamanho={40} /></scw-forma>
        <div className="hm-gl__barras" role="tablist" aria-label="Escolher a edição">
          {LAMINAS.map((x, i) => (
            <button
              key={x.codigo}
              type="button"
              role="tab"
              aria-selected={i === atual}
              aria-label={`${x.tema}, ${x.ano}`}
              className={i < atual ? 'feita' : undefined}
              onClick={() => setAtual(i)}
              onAnimationEnd={i === atual ? () => ir2(atual + 1) : undefined}
            />
          ))}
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
