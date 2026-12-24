import React from 'react'
import { semEncaixe } from '../../hooks/semEncaixe'
import { Botao } from '../../components/Botao'
import { PodioLista } from '../../components/blocos/PodioLista'
import { fotoDoPodio, logoDaMarca } from '../../data/imageLibrary'
import { LOVERS, PODIOS } from '../../data/conteudo/sweetAwards'
import { catsComNome, edicaoDaRota } from './consulta'
import { Lovers, Mencao } from './Resultado'

/*
 * SWEET AWARDS NO CELULAR (Wilker, 24/12/2026: "não fazer muitos cliques para ver o
 * conteúdo da seção"): as doze edições à vista na abertura; embaixo, a premiação da
 * escolhida, com todas as categorias uma depois da outra, sem aba nem folha. Tocar
 * numa edição desce até o resultado dela. CSS: telas/awards-celular.css.
 */
const TRILHAS = { sweet_lovers: PODIOS.trilhas.sweet_lovers, juri_tecnico: PODIOS.trilhas.juri_tecnico } // o público primeiro
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function Lida({ abre, estante: Estante, edicoes, ed, path, lovers, ir, navigate }) {
  const { code } = ed
  const resultado = React.useRef(null)
  const inicio = React.useRef(null)
  const de = React.useRef(null) // a altura de onde a pessoa tocou
  const topo = () => Math.round(resultado.current.getBoundingClientRect().top + window.scrollY)
  const levar = (jeito) => {
    semEncaixe()
    window.scrollTo({ top: topo(), behavior: jeito === 'direto' || calmo() ? 'instant' : 'smooth' })
    resultado.current.querySelector('h2').focus({ preventScroll: true })
  }
  const escolher = (c) => (e) => {
    e.preventDefault()
    if (c === code) { levar(); return }
    de.current = window.scrollY
    navigate?.(`/sweet-awards/${c}`)
  }
  /* O roteador leva toda navegação ao topo: volta ao ponto do toque e desce dali. */
  React.useEffect(() => {
    if (de.current == null) return undefined
    const y = de.current
    de.current = null
    const quadro = requestAnimationFrame(() => { window.scrollTo({ top: y, behavior: 'instant' }); levar() })
    return () => cancelAnimationFrame(quadro)
  }, [code]) // eslint-disable-line react-hooks/exhaustive-deps
  /* Link direto de uma edição abre no resultado; voltar e recarregar, onde se estava. */
  React.useEffect(() => {
    if (!edicaoDaRota(path, edicoes) || window.history.state?.altura > 0) return undefined
    let vivo = true
    let y = null
    requestAnimationFrame(() => requestAnimationFrame(() => { if (vivo) { levar('direto'); y = window.scrollY } }))
    document.fonts?.ready.then(() => setTimeout(() => { if (vivo && y != null && Math.abs(window.scrollY - y) < 4) levar('direto') }, 60))
    return () => { vivo = false }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const aoInicio = (e) => {
    e.preventDefault()
    semEncaixe()
    inicio.current.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: calmo() ? 'instant' : 'smooth' })
  }
  const cats = catsComNome(ed.cats)
  const notas = [cats.some((c) => c.pod.some((p) => p.nomes.length > 1)) && PODIOS.nota, code === '2026.2' && PODIOS.ilustrativas].filter(Boolean)
  return (
    <>
      <section className="aw-inicio" data-tela="" aria-labelledby="aw-t">
        {abre(inicio)}
        <Estante edicoes={edicoes} code={code} escolher={escolher} />
      </section>
      <section ref={resultado} className="aw-lida" data-tela="" data-edicao={code} aria-labelledby="aw-lida-t">
        <header key={code} className="aw-lida__topo">
          {ed.logo && <img src={ed.logo} alt="" decoding="async" />}
          <div>
            <h2 id="aw-lida-t" tabIndex={-1}>{ed.tema}</h2>
            <p>{ed.periodo}</p>
          </div>
        </header>
        <PodioLista key={`p-${code}`} nivel={3} deitada={code !== '2026.2'} cats={cats} trilhas={TRILHAS} fotoDe={(cat, marca) => fotoDoPodio(code, cat.nome, marca)} logoDe={logoDaMarca} />
        {ed.mencao && <div className="aw-lida__extra"><h3>{PODIOS.mencaoTitulo(ed.mencao.categoria)}</h3><Mencao nomes={ed.mencao.nomes} /></div>}
        {code === '2026.2' && <div className="aw-lida__extra"><h3>{LOVERS.titulo}</h3><Lovers pessoas={lovers} /></div>}
        {notas.length > 0 && <p className="aw-lida__nota">{notas.join(' ')}</p>}
        <div className="aw-lida__pe">
          <Botao desenho="medalha" claro href="/sweet-awards" onClick={aoInicio}>{PODIOS.outra}</Botao>
          <a className="scw-saiba" href={`/edicoes/${code}`} onClick={ir(`/edicoes/${code}`)}>{PODIOS.historia(ed.tema)}</a>
        </div>
      </section>
    </>
  )
}

export default Lida
