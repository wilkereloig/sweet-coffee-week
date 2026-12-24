import React from 'react'
import IconeSCW from '../IconeSCW'
import { useMidia } from './useMidia'
import '../../styles/telas/dupla.css'

/* ============================================================================
   TELA DUPLA (Wilker, 24/12/2026: "tem muitas seções que podem estar na mesma
   tela"). Dois assuntos vizinhos dividem a tela: no computador, dois painéis
   encostados, cada um na sua cor; no celular, um por vez, com as duas abas no
   alto. A aba tem o nome do painel e a cor dele, então o título não se repete.
   `partes` = [{ ancora, nome, icone, cor, conteudo }] (cor = o fundo do painel).
   `inicial` = a aba aberta no celular. `children` = faixa no pé da tela.
   `leitura` = no celular, sem aba: os dois assuntos inteiros, um embaixo do outro,
   cada um com o seu título (página de leitura, 24/12).
   Um link para a âncora de um painel fechado chama `mostrarParte(id)` antes.
   ========================================================================= */
const MOSTRAR = 'scw:mostrar-parte'
export const mostrarParte = (id) => window.dispatchEvent(new CustomEvent(MOSTRAR, { detail: id }))

export function TelaDupla({ id, rotulo, className = '', partes, inicial = 0, leitura = false, children }) {
  const celular = useMidia('(max-width: 900px)') && !leitura
  const [aberta, setAberta] = React.useState(inicial)
  const ancoras = partes.map((p) => p.ancora).join()
  React.useEffect(() => {
    const abrir = (e) => { const n = ancoras.split(',').indexOf(e.detail); if (n >= 0) setAberta(n) }
    addEventListener(MOSTRAR, abrir)
    return () => removeEventListener(MOSTRAR, abrir)
  }, [ancoras])
  const tecla = (e) => {
    const n = { ArrowRight: aberta + 1, ArrowLeft: aberta - 1, Home: 0, End: partes.length - 1 }[e.key]
    if (n === undefined) return
    e.preventDefault()
    const k = (n + partes.length) % partes.length
    setAberta(k)
    e.currentTarget.children[k].focus()
  }
  return (
    <div id={id} className={`scw-dupla${leitura ? ' is-leitura' : ''} ${className}`.trim()} data-tela="" role="group" aria-label={rotulo}>
      {celular && (
        <div className="scw-dupla__abas" role="tablist" aria-label={rotulo} onKeyDown={tecla}>
          {partes.map((p, i) => (
            <button key={p.ancora} type="button" role="tab" id={`${p.ancora}-aba`} aria-controls={p.ancora} aria-selected={i === aberta} tabIndex={i === aberta ? 0 : -1} style={{ '--cor': p.cor }} onClick={() => setAberta(i)}>
              <IconeSCW nome={p.icone} cor="currentColor" cor2={i === aberta ? '#F10767' : '#FDBB1A'} tamanho={26} />
              <span>{p.nome}</span>
            </button>
          ))}
        </div>
      )}
      <div className="scw-dupla__lados">
        {partes.map((p, i) => (
          <div key={p.ancora} id={p.ancora} className="scw-dupla__lado" style={{ '--cor': p.cor }} hidden={celular && i !== aberta} {...(celular ? { role: 'tabpanel', 'aria-labelledby': `${p.ancora}-aba` } : {})}>
            {p.conteudo}
          </div>
        ))}
      </div>
      {children}
    </div>
  )
}

export default TelaDupla
