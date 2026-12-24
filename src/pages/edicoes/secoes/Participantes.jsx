import React from 'react'
import { ControleFaixa } from '../../../components/ControleFaixa'
import { resolveParticipant } from '../../../data/participantAssets'
import { TEXTOS } from '../../../data/conteudo/edicoes'
import { rotuloMarcas } from '../acervo'
import { instagramDaMarca } from '../../../data/imageLibrary'

/*
 * MARCAS PARTICIPANTES — nomes canônicos em ordem alfabética (edicoesData.js),
 * em colunas que enchem a altura livre da tela. Lista que não cabe vira páginas
 * de colunas inteiras, com o controle embaixo (24/12/2026).
 *
 * Logo só onde o vínculo marca × edição está confirmado no acervo: a Lovers
 * (2026.1), a única edição com pasta por participante (imageLibrary.js). Nas
 * outras, o nome em tipografia — nunca a logo de hoje colada numa edição de
 * anos atrás, que pode ter tido outra marca.
 */
const COM_LOGO = new Set(['2026.1'])
const CONTROLE = 56 // altura do ControleFaixa com o respiro
/* Entre colunas (vai para o CSS em --vao) e largura média de uma letra do @. */
const medidas = (largura) => (largura < 420 ? { vao: 12, letra: 7.2 } : { vao: 20, letra: 7.8 })

/* Reparte os nomes em páginas de colunas inteiras: o menor número de páginas e, no
   empate, menos colunas. A linha tem a altura do nome mais longo dela. Devolve
   [{ itens, linhas: [alturas] }] por página. */
export function dividir (itens, largura, altura, logos) {
  let melhor = null
  const celular = largura < 420
  const { vao, letra } = medidas(largura)
  const minimo = celular && logos ? 1 : largura > 1000 ? Math.min(5, Math.round(largura / 340)) : 2 // tela inteira: colunas que a ocupem
  for (let cols = minimo; cols <= (celular && logos ? 1 : 5); cols++) {
    const col = (largura - vao * (cols - 1)) / cols
    if (cols > 2 && col < 185) break
    const util = col - (logos ? 56 : 0)
    const cabe = (x) => x.ig && x.ig.arroba.length * letra <= util
    if (cols > minimo && cols > 2 && itens.some((x) => x.ig && !cabe(x))) break
    const pede = (x) => Math.max(44, Math.ceil((x.nome.length * 8.5) / util) * 19 + (cabe(x) ? 19 : 0) + 8)
    for (let n = 1; n <= itens.length && (!melhor || n < melhor.paginas.length); n++) {
      const linhas = Math.ceil(itens.length / n / cols)
      const paginas = []
      for (let i = 0; i < itens.length; i += linhas * cols) {
        const pg = itens.slice(i, i + linhas * cols)
        paginas.push({ itens: pg, linhas: Array.from({ length: linhas }, (_, l) => Math.max(44, ...pg.filter((_, k) => k % linhas === l).map(pede))) })
      }
      const livre = altura - (paginas.length > 1 ? CONTROLE : 0)
      if (linhas === 1 || paginas.every((g) => g.linhas.reduce((a, b) => a + b, 0) <= livre)) {
        if (!melhor || paginas.length < melhor.paginas.length) melhor = { cols, paginas, vao, sem: new Set(itens.filter((x) => x.ig && !cabe(x)).map((x) => x.nome)) }
        break
      }
    }
  }
  return melhor
}

const chave = (d) => `${d.cols}|${d.paginas.map((g) => g.linhas).join('|')}`

export function Participantes({ participantes, n, code }) {
  const logos = COM_LOGO.has(code)
  const caixa = React.useRef(null)
  const lista = React.useRef(null)
  const itens = React.useMemo(() => participantes.map((nome) => ({ nome, ig: instagramDaMarca(nome), p: logos ? resolveParticipant(nome) : null })), [participantes, logos])
  /* Até medir (aba fechada), todos os nomes numa página só: ficam no HTML. */
  const [d, setD] = React.useState(() => ({ cols: 2, vao: 20, sem: new Set(), paginas: itens.length ? [{ itens, linhas: Array(Math.ceil(itens.length / 2)).fill(44) }] : [] }))

  React.useLayoutEffect(() => {
    const el = caixa.current
    if (!el || !itens.length) return undefined
    const medir = () => {
      if (!el.clientHeight) return
      const novo = dividir(itens, el.clientWidth, el.clientHeight, logos)
      setD((v) => (chave(v) === chave(novo) ? v : novo))
    }
    medir()
    const o = new ResizeObserver(medir)
    o.observe(el)
    return () => o.disconnect()
  }, [itens, logos])

  return (
    <div className="ed-marcas">
      <h3 className="scw-h2">
        {n != null ? `${rotuloMarcas(n)} participantes` : 'Marcas participantes'}
      </h3>
      {itens.length ? (
        <div ref={caixa} className="ed-marcas__caixa">
          <ul ref={lista} className="scw-faixa ed-marcas__paginas">
            {d.paginas.map((g) => (
              <li key={g.itens[0].nome}>
                <ul className={`ed-marcas__lista${d.paginas.length === 1 ? ' is-inteira' : ''}`} style={{ '--cols': d.cols, '--vao': `${d.vao}px`, '--linhas': g.linhas.length, gridTemplateRows: g.linhas.map((h) => `minmax(0, ${h}fr)`).join(' ') }}>
                  {g.itens.map(({ nome, ig, p }) => (
                    <li key={nome}>
                      {p && (p.logo
                        ? <img className="edx-marcas__logo" src={p.logo} alt="" loading="lazy" decoding="async" />
                        : <span className="edx-marcas__logo edx-marcas__iniciais" aria-hidden="true">{p.fallback}</span>)}
                      <span className="ed-marcas__quem">
                        {/* @ que não cabe na coluna: em vez de quebrar no meio, o nome é o link. */}
                        {ig && d.sem.has(nome)
                          ? <a className="is-nome" href={ig.href} target="_blank" rel="noopener noreferrer">{nome}<span className="scw-sr"> {ig.arroba}</span></a>
                          : <><span>{nome}</span>{ig && <a href={ig.href} target="_blank" rel="noopener noreferrer">{ig.arroba}</a>}</>}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <ControleFaixa key={chave(d)} alvo={lista} nome="marcas" />
        </div>
      ) : (
        <p className="scw-corpo">{TEXTOS.marcasPendentes}</p>
      )}
    </div>
  )
}
