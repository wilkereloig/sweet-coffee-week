/* Escolher a edição. Computador: as doze à vista, da mais recente para a primeira. Celular: um botão com a edição aberta, que
   traz de baixo a folha com as doze e a logo de cada uma. */
import React from 'react'
import IconeSite from '../../components/IconeSite'
import { useArrastarFechar } from '../../hooks/useArrastarFechar'
import { awards } from '../../data/conteudo/textos/awards.js'

const T = awards.escolha
const SAIDA = 260
/* Nome comprido em duas linhas, sem deixar "de", "da" ou "&" no fim da primeira: "No Ritmo / da Música", "Heróis / & Vilões". */
const EmDuas = ({ tema }) => { const p = tema.split(' '), n = p.length > 3 ? 2 : 1; return p.length > 1 ? <>{p.slice(0, n).join(' ')}<br />{p.slice(n).join(' ')}</> : tema }

export function Edicoes({ edicoes, atual, ir }) {
  return (
    <nav className="pp-awards-edicoes" aria-label={T.leitor}>
      <ol>
        {edicoes.map((e) => (
          <li key={e.code}><a href={`/sweet-awards/${e.code}`} aria-current={e.code === atual ? 'page' : undefined} onClick={ir(e.code)}><span>{e.ano}</span><b><EmDuas tema={e.tema} /></b></a></li>
        ))}
      </ol>
    </nav>
  )
}

export const BotaoEdicao = React.forwardRef(function BotaoEdicao({ edicao, abrir }, ref) {
  return (
    <button ref={ref} type="button" className="pp-awards-escolher" aria-haspopup="dialog" onClick={abrir}>
      <img src={edicao.logo} alt="" width="120" height="120" decoding="async" />
      <span><small>{T.rotulo}</small><b>{edicao.tema}, {edicao.ano}</b></span>
    </button>
  )
})

export function FolhaDasEdicoes({ edicoes, atual, ir, fechar }) {
  const caixa = React.useRef(null)
  const [saindo, setSaindo] = React.useState(false)
  const sair = React.useCallback(() => setSaindo(true), [])
  const puxador = useArrastarFechar(sair)
  React.useEffect(() => {
    caixa.current.showModal()
    const antes = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = antes }
  }, [])
  React.useEffect(() => {
    if (!saindo) return undefined
    const t = setTimeout(fechar, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : SAIDA)
    return () => clearTimeout(t)
  }, [saindo, fechar])
  return (
    <dialog ref={caixa} className={`pp-awards-folha${saindo ? ' is-saindo' : ''}`} aria-labelledby="aw-folha-t" onCancel={(e) => { e.preventDefault(); sair() }} onClick={(e) => { if (e.target === e.currentTarget) sair() }}>
      <div>
        <span className="scw-folha__puxador" aria-hidden="true" ref={puxador} />
        <header>
          <h2 id="aw-folha-t">{T.titulo}</h2>
          <button type="button" onClick={sair} aria-label={T.fechar}><IconeSite nome="fechar" tamanho={22} /></button>
        </header>
        <ol>
          {edicoes.map((e) => (
            <li key={e.code}>
              <a href={`/sweet-awards/${e.code}`} aria-current={e.code === atual ? 'page' : undefined} onClick={(ev) => { sair(); ir(e.code)(ev) }}>
                <img src={e.logo} alt="" width="160" height="160" loading="lazy" decoding="async" /><b><EmDuas tema={e.tema} /></b><span>{e.ano}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </dialog>
  )
}
