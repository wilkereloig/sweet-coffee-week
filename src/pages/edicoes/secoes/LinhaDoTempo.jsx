import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { detalhe } from '../acervo'

/*
 * LINHA DO TEMPO — as 17 edições, uma a uma, da mais recente a 2016.
 * No celular, grade de cards curtos (foto, código e tema); o texto fica na
 * página da edição.
 *
 * À esquerda (só no computador), o trilho com o ano e o tema de cada
 * edição: fica preso ao rolar e acende a edição que está no meio da tela.
 * Tocar num ano leva ao capítulo dele. Cada capítulo traz a capa, o tema, o
 * período, o número de marcas, a frase da edição e a porta para o detalhe
 * (os combos e as marcas). A capa é a foto de um combo completo.
 *
 * Só anda por escolha de quem lê: nada troca sozinho, nada captura teclado.
 * O trilho segue a rolagem por IntersectionObserver.
 */
const T = PAGINA.linha
const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function LinhaDoTempo({ edicoes, abrir }) {
  const capitulos = React.useMemo(() => edicoes.map((e) => ({ ...e, lead: detalhe(e.code).narrativa.lead })), [edicoes])
  const [atual, setAtual] = React.useState(capitulos[0]?.code)
  const trilho = React.useRef(null)

  React.useEffect(() => {
    const vistos = new Map()
    const obs = new IntersectionObserver((itens) => {
      itens.forEach((i) => vistos.set(i.target.dataset.edicao, i.isIntersecting))
      const primeiro = capitulos.find((c) => vistos.get(c.code))
      if (primeiro) setAtual(primeiro.code)
    }, { rootMargin: '-40% 0px -55% 0px' })
    document.querySelectorAll('.scw-ed-cap[data-edicao]').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [capitulos])

  /* O ano aceso fica à vista dentro do trilho, sem rolar a página. */
  React.useEffect(() => {
    const t = trilho.current
    const b = t && t.querySelector(`[data-ano="${CSS.escape(atual || '')}"]`)
    if (!t || !b) return
    const caixa = t.getBoundingClientRect()
    const item = b.getBoundingClientRect()
    t.scrollTo({
      left: t.scrollLeft + item.left - caixa.left - (caixa.width - item.width) / 2,
      top: t.scrollTop + item.top - caixa.top - (caixa.height - item.height) / 2,
      behavior: reduz() ? 'auto' : 'smooth',
    })
  }, [atual])

  const irPara = (code) => (e) => {
    e.preventDefault()
    const alvo = document.getElementById(`ed-${code}`)
    if (!alvo) return
    alvo.scrollIntoView({ behavior: reduz() ? 'auto' : 'smooth', block: 'start' })
    alvo.querySelector('h3')?.focus({ preventScroll: true })
  }

  return (
    <section id="linha" className="scw-secao scw-secao--bege scw-ed-linha" aria-labelledby="ed-linha-titulo">
      <TituloSecao id="ed-linha-titulo" desenho="edicao">{T.titulo}</TituloSecao>
      <div className="scw-ed-linha__grade">
        <nav className="scw-ed-trilho" aria-label={T.navegar}>
          <ol ref={trilho}>
            {capitulos.map((c) => (
              <li key={c.code}>
                <a href={`#ed-${c.code}`} data-ano={c.code} aria-current={atual === c.code ? 'step' : undefined} onClick={irPara(c.code)}>
                  <b>{c.code}</b><span>{c.tema}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <ol className="scw-ed-caps">
          {capitulos.map((c) => (
            <li key={c.code} id={`ed-${c.code}`} data-edicao={c.code} className={`scw-ed-cap${atual === c.code ? ' is-vivo' : ''}`}>
              <a className="scw-ed-cap__foto" href={c.href.replace('#', '')} onClick={abrir(c.code)} tabIndex={-1} aria-hidden="true">
                <FotoAcervo foto={c.capa} papel="cartao" />
              </a>
              <div className="scw-ed-cap__texto">
                <p className="scw-ed-cap__quando"><b>{c.code}</b> · {c.etapa}</p>
                <h3 tabIndex={-1}>{c.tema}</h3>
                <p className="scw-ed-cap__ficha">{c.periodo}{c.n != null ? ` · ${T.marcas(c.n)}` : ''}</p>
                {c.lead && <p className="scw-ed-cap__lead">{c.lead}</p>}
                <a className="scw-saiba" href={c.href.replace('#', '')} onClick={abrir(c.code)} aria-label={`${T.ver(c.tema)}: ${T.conhecer(c.n)}`}>{T.conhecer(c.n)}</a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default LinhaDoTempo
