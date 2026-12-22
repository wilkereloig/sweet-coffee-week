/*
 * SWEET AWARDS (`/sweet-awards`, roxo) — só os resultados, edição por edição
 * (Wilker, 22/12/2026). Nada de números, passo a passo ou ranking geral.
 *
 *   /sweet-awards          → a edição premiada mais recente
 *   /sweet-awards/<código> → a premiação daquela edição (link próprio)
 *
 * Abertura · estante com as edições premiadas · cada categoria com o 1º, o 2º
 * e o 3º (Resultado.jsx) · na Cartoon, os Super Sweet Lovers · troca de edição.
 * Onde houve Júri Técnico e Sweet Lovers, cada um tem o seu bloco.
 *
 * DADOS: pódios de awardsData.js; foto do item premiado por fotoDoPodio()
 * (scripts/awards-fotos.json); logos em imageLibrary.js; texto em
 * src/data/conteudo/sweetAwards.js; contas em consulta.js.
 * Entrada compatível: src/pages/institutional/HistoricoAwards.jsx.
 */
import React from 'react'
import '../../styles/scw-awards-resultados.css'
import { Botao } from '../../components/Botao'
import { Pessoas } from '../../components/blocos/Pessoas'
import { AWARDS_DADOS } from '../../data/handoff/awardsData'
import { MARCA_SWEET_AWARDS, fotoSuperLover } from '../../data/imageLibrary'
import { ULTIMA_EDICAO } from '../../data/conteudo/home'
import { ABRE, ESTANTE, LOVERS, PODIOS, TROCA } from '../../data/conteudo/sweetAwards'
import { EDICOES as ACERVO } from '../edicoes/acervo'
import { edicaoDaRota, gruposDaEdicao } from './consulta'
import { Resultado } from './Resultado'

/* Da mais recente para a mais antiga. */
const EDICOES = AWARDS_DADOS.edicoes.slice().reverse().map((e) => {
  const a = ACERVO.find((x) => x.code === e.code)
  return { ...e, ano: e.code.slice(0, 4), logo: a?.marca?.logo || null }
})
const RECENTE = EDICOES[0].code
const LOVERS_FOTOS = ULTIMA_EDICAO.lovers.pessoas.map(([nome, slug]) => fotoSuperLover(slug, nome))
const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function HistoricoAwardsPage({ path = '/sweet-awards', navigate }) {
  const code = edicaoDaRota(path, EDICOES) || RECENTE
  const i = EDICOES.findIndex((e) => e.code === code)
  const ed = EDICOES[i]
  const grupos = gruposDaEdicao(ed.cats)
  const resultado = React.useRef(null)
  const estante = React.useRef(null)
  const depois = React.useRef(null)
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  /* O roteador leva toda navegação ao topo; aqui a troca de edição escolhe
     onde parar: a estante fica no lugar, a troca do fim abre o resultado. */
  const escolher = (c) => (e) => { const y = window.scrollY; depois.current = () => window.scrollTo(0, y); ir(`/sweet-awards/${c}`)(e) }
  const trocar = (c) => (e) => {
    depois.current = () => {
      resultado.current.scrollIntoView({ behavior: 'instant' })
      resultado.current.querySelector('h2').focus({ preventScroll: true })
    }
    ir(`/sweet-awards/${c}`)(e)
  }

  /* A estante mantém a edição aberta à vista. */
  React.useEffect(() => {
    const t = estante.current
    const a = t.querySelector('[aria-current]')
    if (t.scrollWidth > t.clientWidth) {
      const c = t.getBoundingClientRect()
      const r = a.getBoundingClientRect()
      t.scrollTo({ left: t.scrollLeft + r.left - c.left - (c.width - r.width) / 2, behavior: reduz() ? 'auto' : 'smooth' })
    }
    if (!depois.current) return undefined
    const quadro = requestAnimationFrame(() => { depois.current?.(); depois.current = null })
    return () => cancelAnimationFrame(quadro)
  }, [code])

  const nova = EDICOES[i - 1]
  const antiga = EDICOES[i + 1]

  return (
    <div className="scw-pg scw-pg--awards">
      <header className="aw-abre">
        <h1><span>{ABRE.antes}</span> <em>{ABRE.destaque}</em>{ABRE.depois}</h1>
        <img src={MARCA_SWEET_AWARDS.src} width={MARCA_SWEET_AWARDS.largura} height={MARCA_SWEET_AWARDS.altura} alt={MARCA_SWEET_AWARDS.alt} />
      </header>

      <nav className="aw-estante" aria-label={ESTANTE.rotulo}>
        <ul ref={estante}>
          {EDICOES.map((e) => (
            <li key={e.code}>
              <a href={`/sweet-awards/${e.code}`} aria-current={e.code === code ? 'page' : undefined} onClick={escolher(e.code)}>
                {e.logo && <img src={e.logo} alt="" decoding="async" />}
                <b>{e.tema}</b>
                <span>{e.ano}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={resultado} key={code} className="aw-resultado">
        {grupos.map((g) => (
          <Resultado key={g.trilha} edicao={ed} grupo={g} dividido={grupos.length > 1} />
        ))}

        {code === '2026.2' && (
          <section className="aw-lovers" aria-labelledby="aw-lovers-t">
            <Pessoas id="aw-lovers-t" nivel={2} titulo={LOVERS.titulo} texto={LOVERS.texto} pessoas={LOVERS_FOTOS} />
          </section>
        )}
      </div>

      <section className="aw-troca" aria-labelledby="aw-troca-t">
        <h2 id="aw-troca-t">{TROCA.titulo}</h2>
        <div className="aw-troca__acoes">
          {antiga && <Botao desenho="medalha" href={`/sweet-awards/${antiga.code}`} onClick={trocar(antiga.code)}>{TROCA.ver(antiga.tema, antiga.ano)}</Botao>}
          {nova && <Botao claro={Boolean(antiga)} desenho="medalha" href={`/sweet-awards/${nova.code}`} onClick={trocar(nova.code)}>{TROCA.ver(nova.tema, nova.ano)}</Botao>}
          <a className="scw-saiba" href={`/edicoes/${code}`} onClick={ir(`/edicoes/${code}`)}>{PODIOS.historia(ed.tema)}</a>
        </div>
      </section>
    </div>
  )
}

export default HistoricoAwardsPage
