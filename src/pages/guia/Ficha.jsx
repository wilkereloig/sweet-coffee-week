import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { Botao } from '../../components/Botao'
import { FICHA, SELOS } from '../../data/conteudo/guia'

/* Ficha da casa em FOLHA (manual §13): sobe de baixo no celular e entra pela
   direita no computador; fecha no botão, tocando fora, com Esc ou arrastando
   para baixo. Foco preso dentro enquanto aberta e devolvido ao fechar. */
const SELO = Object.fromEntries(SELOS.tematicos.map((s) => [s.id, s]))

export function SelosDaCasa({ selos, pequeno = false }) {
  if (!selos?.length) return null
  return (
    <ul className={`gd-selos-casa${pequeno ? ' gd-selos-casa--p' : ''}`}>
      {selos.map((id) => (
        <li key={id}><IconeSCW nome={SELO[id].desenho} cor="#3D1308" cor2="#F10767" tamanho={pequeno ? 18 : 22} />{SELO[id].nome}</li>
      ))}
    </ul>
  )
}

export function Ficha({ casa, produto, salva, alternarSalva, fechar }) {
  const painel = React.useRef(null)
  const volta = React.useRef(null)
  const [arrasto, setArrasto] = React.useState(0)
  const inicio = React.useRef(null)

  React.useEffect(() => {
    volta.current = document.activeElement
    const t = setTimeout(() => painel.current?.querySelector('.gd-ficha__fechar')?.focus(), 30)
    const tecla = (e) => {
      if (e.key === 'Escape') fechar()
      if (e.key === 'Tab') {
        const f = [...painel.current.querySelectorAll('a[href], button:not([disabled])')]
        if (!f.length) return
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
      }
    }
    document.addEventListener('keydown', tecla)
    const rolagem = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => { clearTimeout(t); document.removeEventListener('keydown', tecla); document.documentElement.style.overflow = rolagem; volta.current?.focus?.() }
  }, [fechar])

  const pegar = (e) => { inicio.current = e.clientY; e.currentTarget.setPointerCapture?.(e.pointerId) }
  const mover = (e) => { if (inicio.current != null) setArrasto(Math.max(0, e.clientY - inicio.current)) }
  const soltar = () => { if (arrasto > 110) fechar(); setArrasto(0); inicio.current = null }

  const chegar = `https://www.google.com/maps/search/?api=1&query=${casa.lat},${casa.lng}`
  return (
    <div className="gd-folha" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) fechar() }}>
      <div
        ref={painel}
        className="gd-ficha"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gd-ficha-nome"
        style={arrasto ? { transform: `translateY(${arrasto}px)`, transition: 'none' } : undefined}
      >
        <div className="gd-ficha__alca" onPointerDown={pegar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar} aria-hidden="true"><span /></div>
        <button type="button" className="gd-ficha__fechar" onClick={fechar} aria-label={FICHA.fechar}>
          <IconeSCW nome="fechar" cor="#3D1308" tamanho={22} />
        </button>
        <div className="gd-ficha__rolagem">
          <img className="gd-ficha__foto" src={casa.foto.src} alt={casa.alt} />
          <div className="gd-ficha__corpo">
            <p className="gd-ficha__meta">{casa.tipo} · {casa.bairro}, {casa.cidade}</p>
            <h2 id="gd-ficha-nome" className="gd-ficha__nome">{casa.nome}</h2>
            <SelosDaCasa selos={casa.selos} />
            <div className="scw-acoes gd-ficha__acoes">
              <Botao desenho="pin" className="d-mesma gd-bt-guia" href={chegar} target="_blank" rel="noopener noreferrer">{FICHA.chegar}</Botao>
              <button type="button" className={`gd-quero${salva ? ' is-on' : ''}`} aria-pressed={salva} onClick={alternarSalva}>
                <IconeSCW nome="coracao" cor="#3D1308" cor2="#F10767" tamanho={22} contorno={!salva} />
                {salva ? FICHA.salva : FICHA.salvar}
              </button>
            </div>
            <h3>{FICHA.porque}</h3>
            <p>{casa.porque}</p>
            <h3>{FICHA.pedir}</h3>
            <ul className="gd-ficha__pedir">{casa.pedir.map((p) => <li key={p}>{p}</li>)}</ul>
            {produto && (
              <div className="gd-ficha__produto">
                <img src={produto.foto.mini} alt={produto.alt} />
                <div><span>{FICHA.produto}</span><b>{produto.nome}</b></div>
              </div>
            )}
            <dl className="gd-ficha__dados">
              <div><dt><IconeSCW nome="relogio" cor="#3D1308" cor2="#F10767" tamanho={20} />{FICHA.quando}</dt><dd>{casa.horario}</dd></div>
              <div><dt><IconeSCW nome="pin" cor="#3D1308" cor2="#F10767" tamanho={20} />{FICHA.onde}</dt><dd>{casa.endereco}, {casa.bairro}, {casa.cidade}</dd></div>
            </dl>
            <p className="gd-ficha__carimbo"><IconeSCW nome="guia-docura" cor="#3D1308" cor2="#F10767" tamanho={26} />{FICHA.carimbo}</p>
            <p className="gd-ficha__nota">{FICHA.assinante}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Ficha
