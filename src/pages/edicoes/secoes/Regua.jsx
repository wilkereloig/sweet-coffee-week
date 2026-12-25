import React from 'react'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { ANOS } from '../acervo'
import { ALBUM } from '../fotos'

/*
 * RÉGUA DOS ANOS, no computador (Wilker, 25/12/2026: "melhorar"; os pontos não
 * diziam nada). Um trecho por edição, os do mesmo ano encostados sobre o ano. O da
 * edição em que se está abre e mostra o tema, na cor dela; nos outros, o mouse e o teclado
 * mostram o tema com a foto da edição antes de ir. Presa na base da tela.
 * No celular quem faz esse papel é Troca.jsx.
 */
const CHEGA = 140 // o mouse só de passagem não abre a prévia
const SAI = 90

export const Regua = React.forwardRef(function Regua({ atual, ir }, ref) {
  const [vista, setVista] = React.useState(null) // { e, x }: a última edição apontada
  const [aberta, setAberta] = React.useState(false)
  const relogio = React.useRef(0)
  React.useEffect(() => () => clearTimeout(relogio.current), [])

  const mostrar = (e) => (ev) => {
    if (ev.type === 'focus' ? !ev.currentTarget.matches(':focus-visible') : ev.pointerType !== 'mouse') return
    const alvo = ev.currentTarget.getBoundingClientRect()
    clearTimeout(relogio.current)
    relogio.current = setTimeout(() => {
      setAberta(e.code !== atual)
      if (e.code !== atual) setVista({ e, x: Math.round(alvo.left + alvo.width / 2) })
    }, aberta ? 0 : CHEGA)
  }
  const esconder = () => { clearTimeout(relogio.current); relogio.current = setTimeout(() => setAberta(false), SAI) }
  const clicar = (code) => (ev) => { clearTimeout(relogio.current); setAberta(false); ir(code)(ev) }

  return (
    <nav ref={ref} className="ed-regua" aria-label={PAGINA.linha.navegar} onPointerLeave={esconder} onKeyDown={(ev) => { if (ev.key === 'Escape') esconder() }}>
      <ol className="ed-linha">
        {ANOS.map(({ ano, edicoes }) => (
          <li key={ano} style={{ '--n': edicoes.length }} data-n={edicoes.length} data-aqui={edicoes.some((e) => e.code === atual) ? '' : undefined}>
            {edicoes.map((e) => (
              <a key={e.code} data-cor={e.cor} href={`/edicoes/${e.code}`} aria-current={atual === e.code ? 'step' : undefined} aria-label={`${e.tema}, ${e.ano}`} onClick={clicar(e.code)} onPointerEnter={mostrar(e)} onFocus={mostrar(e)} onBlur={esconder}>
                <i aria-hidden="true"><b>{e.tema}</b></i>
              </a>
            ))}
            <span aria-hidden="true">{ano}</span>
          </li>
        ))}
      </ol>
      {vista && (
        <div className="ed-previa" data-aberta={aberta ? '' : undefined} style={{ '--x': `${vista.x}px` }} aria-hidden="true">
          <figure><FotoAcervo key={vista.e.code} foto={ALBUM[vista.e.code]} papel="miniatura" alt="" prioridade /></figure>
          <b>{vista.e.tema}</b>
        </div>
      )}
    </nav>
  )
})

export default Regua
