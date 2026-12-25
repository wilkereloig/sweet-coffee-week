import React from 'react'
import IconeSCW, { tocarIcone } from '../IconeSCW'
import '../../styles/telas/dado.css'

/* ============================================================================
   DADO (Wilker, 24/12/2026: números fora dos cards coloridos, com ícone, "não
   gosto da animação desses números"). Número grande por extenso, com o ícone do
   assunto e uma frase curta; sem foto e sem caixa. Ao entrar na tela, uma vez:
   o ícone cai com peso e faz o gesto dele, e o número inteiro sai de trás do
   ícone. Com movimento reduzido, já nasce parado. Algarismo girando: reprovado.
   `tinta` = parte forte do ícone; `viva` = o corpo; `ordem` = a vez dele na fila.
   Tamanho do número: `--dado` (font-size) em quem usa.
   ========================================================================= */
/* '+R$' vira dois sinais: o mais no tamanho do número, a moeda menor no alto dele. */
const sinais = (antes) => (antes?.startsWith('+') ? ['+', antes.slice(1).trim()] : ['', antes])

export function Dado({ tag: Tag = 'li', icone, tinta = '#3D1308', viva, antes, inteiro, frase, texto, ordem = 0, className = '' }) {
  const ref = React.useRef(null)
  const [mais, moeda] = sinais(antes)
  const [estado, setEstado] = React.useState('pronto') // pronto | espera | visto
  React.useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    setEstado('espera')
    let gesto
    const io = new IntersectionObserver((lista) => { const e = lista.at(-1);
      if (!e.isIntersecting) return
      setEstado('visto')
      io.disconnect()
      const fila = window.innerWidth > 900 ? ordem * 240 : 0
      gesto = setTimeout(() => tocarIcone(ref.current?.querySelector('.ic')), fila + 620)
    }, { threshold: 0.35 })
    io.observe(ref.current)
    return () => { io.disconnect(); clearTimeout(gesto) }
  }, [ordem])
  return (
    <Tag ref={ref} className={`scw-dado ${className}`.trim()} data-estado={estado} style={{ '--ordem': ordem }}>
      <span className="scw-dado__icone" aria-hidden="true"><IconeSCW nome={icone} cor={tinta} cor2={viva} tamanho="100%" /></span>
      <p className="scw-dado__numero"><span>{mais && <b>{mais}</b>}{moeda && <small>{moeda}</small>}{inteiro}</span></p>
      <p className="scw-dado__frase">{frase}</p>
      {texto && <p className="scw-dado__texto">{texto}</p>}
    </Tag>
  )
}

export default Dado
