import React from 'react'
import IconeSite from '../../../components/IconeSite'
import { useArrastarFechar } from '../../../hooks/useArrastarFechar'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { EDICOES } from '../acervo'

/*
 * TROCA DE EDIÇÃO NO CELULAR (Wilker, 25/12/2026: "muito ruim de navegar"), no lugar
 * da régua dos anos: a barra diz em que edição se está, as setas levam à edição de
 * antes e à de depois no mesmo assunto, e o nome abre a folha com as 17.
 */
const SAIDA = 260
const T = PAGINA.troca

function Folha({ atual, ir, fechar }) {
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
    <dialog ref={caixa} className={`ed-folha${saindo ? ' is-saindo' : ''}`} aria-labelledby="ed-folha-t" onCancel={(e) => { e.preventDefault(); sair() }} onClick={(e) => { if (e.target === e.currentTarget) sair() }}>
      <div>
        <span className="scw-folha__puxador" aria-hidden="true" ref={puxador} />
        <header>
          <h2 id="ed-folha-t">{T.folha}</h2>
          <button type="button" onClick={sair} aria-label={T.fechar}><IconeSite nome="fechar" tamanho={22} /></button>
        </header>
        <ol>
          {EDICOES.slice().reverse().map((e) => (
            <li key={e.code}>
              <a href={`/edicoes/${e.code}`} aria-current={atual === e.code ? 'step' : undefined} aria-label={`${e.tema}, ${e.ano}`} onClick={(ev) => { sair(); if (atual === e.code) ev.preventDefault(); else ir(e.code)(ev) }}>
                <span>{e.ano}</span><b>{e.tema}</b>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </dialog>
  )
}

export const Troca = React.forwardRef(function Troca({ atual, ir }, ref) {
  const [aberta, setAberta] = React.useState(false)
  const fechar = React.useCallback(() => setAberta(false), [])
  /* Na abertura a barra está fora da tela: guarda a última edição para não sumir vazia. */
  const ultima = React.useRef(EDICOES.length - 1)
  const achada = EDICOES.findIndex((e) => e.code === atual)
  if (achada >= 0) ultima.current = achada
  const i = ultima.current
  const e = EDICOES[i]
  const seta = (outra, nome, rotulo) => (outra
    ? <a className="ed-troca__seta" href={`/edicoes/${outra.code}`} aria-label={rotulo(outra.tema, outra.ano)} onClick={ir(outra.code, true)}><i><IconeSite nome={nome} tamanho={20} /></i></a>
    : <span className="ed-troca__seta is-fim" aria-hidden="true"><i><IconeSite nome={nome} tamanho={20} /></i></span>)
  return (
    <nav ref={ref} className="ed-regua ed-troca" data-atual={achada >= 0 ? `${e.tema}, ${e.ano}` : undefined} aria-label={T.navegar}>
      {seta(EDICOES[i - 1], 'seta-esquerda', T.anterior)}
      <button type="button" className="ed-troca__nome" aria-haspopup="dialog" aria-expanded={aberta} onClick={() => setAberta(true)}>
        <b>{e.tema}</b>
        <span>{T.onde(e.ano, i + 1, EDICOES.length)}</span>
        <span className="scw-sr">. {T.folha}</span>
      </button>
      {seta(EDICOES[i + 1], 'seta-direita', T.proxima)}
      {aberta && <Folha atual={atual} ir={ir} fechar={fechar} />}
    </nav>
  )
})

export default Troca
