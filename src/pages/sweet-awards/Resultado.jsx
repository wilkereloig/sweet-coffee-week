import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { inicialDe } from '../../components/blocos/inicial'
import { fotoDoPodio, logoDaMarca } from '../../data/imageLibrary'
import { ULTIMA_EDICAO } from '../../data/conteudo/home'
import { PODIOS } from '../../data/conteudo/sweetAwards'

/*
 * O resultado de uma edição (ou de um dos dois júris dela): à esquerda o nome
 * da edição e as categorias, que acompanham a leitura; à direita, categoria
 * por categoria, o pódio inteiro à vista. No celular, as categorias viram uma
 * faixa e cada pódio desliza com o dedo.
 *
 * Cards do mesmo tamanho; o lugar aparece no número e na cor da base: 1º
 * ouro, 2º prata, 3º cobre (`--scw-lugar-*`). Empate divide o mesmo lugar (Wilker 22/12).
 */
const CATEGORIAS = { ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }

export function Resultado({ edicao, grupo, dividido }) {
  const { code, tema, periodo, mencao } = edicao
  const id = (n) => `${grupo.trilha}-${n}`
  const [vista, setVista] = React.useState(0)
  const lista = React.useRef(null)
  const empate = grupo.cats.some((c) => c.pod.some((p) => p.nomes.length > 1))
  /* A menção honrosa de 2021.1 é do Encantamento em Loja, à parte do pódio. */
  const comMencao = mencao && grupo.ultimo

  React.useEffect(() => {
    if (!window.IntersectionObserver) return undefined
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setVista(Number(e.target.dataset.n))), { rootMargin: '-35% 0px -60% 0px' })
    lista.current.querySelectorAll('[data-n]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const ate = (n) => (e) => {
    e.preventDefault()
    const el = document.getElementById(id(n))
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    el.querySelector('h3').focus({ preventScroll: true })
  }

  return (
    <section className={`aw-grupo aw-grupo--${grupo.trilha}`} aria-labelledby={`${grupo.trilha}-t`}>
      <div className="aw-guia">
        <h2 id={`${grupo.trilha}-t`} tabIndex={-1}>{tema}{dividido && <span className="aw-guia__trilha">{PODIOS.trilhas[grupo.trilha]}</span>}</h2>
        <p>{periodo}</p>
        {grupo.cats.length > 1 && (
          <nav aria-label={PODIOS.categoriasDe(tema)}>
            <ul>
              {grupo.cats.map((c, n) => {
                const [curto, icone] = CATEGORIAS[c.nome] || [c.nome.replace(/^Melhor\s+/, ''), 'medalha']
                return (
                  <li key={c.nome}>
                    <a href={`#${id(n)}`} aria-current={vista === n ? 'true' : undefined} onClick={ate(n)}>
                      <IconeSCW nome={icone} cor="currentColor" cor2="var(--aw-det)" tamanho={26} />
                      {curto}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </div>

      <div className="aw-lista" ref={lista}>
        {grupo.cats.map((cat, n) => {
          const itens = cat.pod.flatMap((p) => p.nomes.map((marca) => ({ pos: p.pos, marca })))
          return (
            <article key={cat.nome} id={id(n)} data-n={n} className="aw-cat">
              <h3 tabIndex={-1}>{cat.nome}</h3>
              <ol className={`aw-podio is-${itens.length}${code === '2026.2' ? ' is-em-pe' : ''}`} tabIndex={0} aria-label={`${cat.nome}, ${tema}`}>
                {itens.map(({ pos, marca }) => {
                  const foto = fotoDoPodio(code, cat.nome, marca)
                  const logo = logoDaMarca(marca)
                  return (
                    <li key={marca} className={`aw-card is-lugar-${pos}`}>
                      <div className={foto ? 'aw-card__foto' : 'aw-card__foto is-sem-foto'}>
                        {foto && <img src={foto.src} srcSet={foto.srcSet} sizes="(min-width: 1001px) 26vw, 76vw" width="960" height="768" alt={foto.alt} loading="lazy" decoding="async" />}
                        {logo ? <img className="aw-card__logo" src={logo} alt="" width="320" height="320" loading="lazy" decoding="async" />
                          : <span className="aw-card__logo scw-inicial" aria-hidden="true">{inicialDe(marca)}</span>}
                      </div>
                      <p><b>{pos}º<span className="scw-sr"> lugar: </span></b><span>{marca}</span></p>
                    </li>
                  )
                })}
              </ol>
            </article>
          )
        })}

        {comMencao && (
          <article className="aw-cat aw-mencao">
            <h3>{PODIOS.mencaoTitulo(mencao.categoria)}</h3>
            <ul>
              {mencao.nomes.map((marca) => {
                const logo = logoDaMarca(marca)
                return <li key={marca}>{logo ? <img src={logo} alt="" width="320" height="320" loading="lazy" decoding="async" /> : <span className="scw-inicial" aria-hidden="true">{inicialDe(marca)}</span>}<span>{marca}</span></li>
              })}
            </ul>
          </article>
        )}

        {(empate || code === '2026.2') && (
          <p className="aw-nota">{[empate && PODIOS.nota, code === '2026.2' && PODIOS.ilustrativas].filter(Boolean).join(' ')}</p>
        )}
      </div>
    </section>
  )
}

export default Resultado
