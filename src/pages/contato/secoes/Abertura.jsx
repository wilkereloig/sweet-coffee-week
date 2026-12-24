/*
 * 01 O alto da central: o assunto e a busca. No computador, os seis assuntos são
 * abas (setas, Home e End) ligadas ao painel das respostas, logo abaixo. No
 * celular, um seletor e o botão da busca numa linha só. Escolher troca as
 * respostas ali mesmo, sem rolar a página (Wilker, 24/12/2026).
 */
import React from 'react'
import { fotosContato } from '../../../data/imageLibrary'
import { FotoAcervo } from '../../../components/FotoAcervo'
import IconeSCW from '../../../components/IconeSCW'
import { ABERTURA as T, ASSUNTOS } from '../../../data/conteudo/contato'

function Abas({ assunto, escolher }) {
  const atual = ASSUNTOS.findIndex((a) => a.id === assunto)
  const tecla = (e) => {
    const i = [...e.currentTarget.children].indexOf(document.activeElement)
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ASSUNTOS.length - 1 }[e.key]
    if (n === undefined) return
    e.preventDefault()
    const k = (n + ASSUNTOS.length) % ASSUNTOS.length
    escolher(ASSUNTOS[k].id)
    e.currentTarget.children[k].focus()
  }
  return (
    <div className="ctt-assuntos" role="tablist" aria-label={T.escolha} onKeyDown={tecla}>
      {ASSUNTOS.map((a, i) => (
        <button key={a.id} type="button" role="tab" id={`ctt-aba-${a.id}`} aria-controls="ctt-respostas" aria-selected={i === atual} tabIndex={i === Math.max(atual, 0) ? 0 : -1} onClick={() => escolher(a.id)}>
          <span className="ctt-assuntos__foto"><FotoAcervo foto={fotosContato(a.id)} papel="miniatura" alt="" prioridade /></span>
          <b>{a.rotulo}</b>
        </button>
      ))}
    </div>
  )
}

export function Abertura({ celular, assunto, escolher, busca, mudarBusca, verBusca }) {
  const [comBusca, setComBusca] = React.useState(false)
  const campo = React.useRef(null)
  const alternar = () => {
    if (comBusca) mudarBusca('')
    else requestAnimationFrame(() => campo.current?.focus({ preventScroll: true }))
    setComBusca(!comBusca)
  }
  const verCampo = !celular || comBusca || busca !== ''
  return (
    <div className="ctt-abre">
      <h1 id="ctt-titulo" tabIndex={-1}>{T.titulo[0]}<em>{T.titulo[1]}</em></h1>
      {celular && !verCampo && (
        <select className="ctt-seletor" aria-label={T.escolha} aria-controls="ctt-respostas" value={assunto || ''} onChange={(e) => escolher(e.target.value || null)}>
          <option value="">{T.escolha}</option>
          {ASSUNTOS.map((a) => <option key={a.id} value={a.id}>{a.rotulo}</option>)}
        </select>
      )}
      {verCampo && (
        <form role="search" className="ctt-busca" onSubmit={(e) => { e.preventDefault(); verBusca() }}>
          <label className="scw-sr" htmlFor="ctt-busca">{T.buscaRotulo}</label>
          <input
            ref={campo} id="ctt-busca" type="search" value={busca} placeholder={T.buscaExemplo}
            onChange={(e) => mudarBusca(e.target.value)} autoComplete="off" enterKeyHint="search"
          />
          {!celular && <button type="submit" className="ctt-lupa" aria-label={T.buscar}><IconeSCW nome="busca" cor="#3D1308" cor2="#F10767" tamanho={30} /></button>}
        </form>
      )}
      {celular && (
        <button type="button" className={`ctt-lupa${verCampo ? ' is-fechar' : ''}`} aria-expanded={verCampo} aria-label={verCampo ? T.buscaFechar : T.buscaRotulo} onClick={alternar}>
          {verCampo ? <i aria-hidden="true" /> : <IconeSCW nome="busca" cor="#3D1308" cor2="#F10767" tamanho={30} />}
        </button>
      )}
      {!celular && <Abas assunto={assunto} escolher={escolher} />}
    </div>
  )
}

export default Abertura
