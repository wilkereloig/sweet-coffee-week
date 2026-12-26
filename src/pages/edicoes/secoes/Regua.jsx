import React from 'react'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { ANOS, EDICOES } from '../acervo'
import { cenarioDaEdicao } from '../../../data/imageLibrary'
import { Objeto } from './Objeto'
import { BarraDosAnos } from './BarraDosAnos'

/*
 * LINHA DO TEMPO, no computador (Wilker, 25/12/2026: "deixar claro que é uma linha do tempo que está sendo seguida
 * ano a ano e colocar uma barra de progresso"). A barra é o festival inteiro, de 2016 até hoje: um trecho por ano,
 * todas as edições com a mesma largura, e ela enche junto com a rolagem (`--p`, escrito por ../index.jsx). O objeto
 * desenhado de cada edição fica em pé na barra; à esquerda, onde se está. Nos outros objetos, o mouse e o teclado
 * mostram o tema com o cenário da edição antes de ir. Presa na base da tela.
 * No celular quem faz esse papel é Troca.jsx, com a mesma barra (BarraDosAnos).
 * O Sweet Awards usa as duas com as edições premiadas: `anos`, `edicoes`, `rota` e `rotulo` (e `quieta`, sem o nome à esquerda).
 */
const CHEGA = 140 // o mouse só de passagem não abre a prévia
const SAI = 90

export const Regua = React.forwardRef(function Regua({ atual, ir, anos = ANOS, edicoes: todas = EDICOES, rota = '/edicoes', rotulo = PAGINA.linha.navegar, quieta = false }, ref) {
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
  const n = todas.findIndex((x) => x.code === atual)
  const e = todas[n]
  /* Em outra edição, cai no mesmo assunto; na que já está aberta, volta à capa. */
  const clicar = (code) => (ev) => { clearTimeout(relogio.current); setAberta(false); ir(code, code !== atual)(ev) }

  return (
    <nav ref={ref} className="ed-regua" aria-label={rotulo} onPointerLeave={esconder} onKeyDown={(ev) => { if (ev.key === 'Escape') esconder() }}>
      {!quieta && <p className="ed-regua__onde" aria-hidden="true" key={e.code}>
        <b>{e.tema}</b><span>{PAGINA.linha.onde(n + 1, todas.length)}</span>
      </p>}
      <ol className="ed-linha">
        {anos.map(({ ano, edicoes }) => (
          <li key={ano} style={{ '--n': edicoes.length }} data-aqui={edicoes.some((x) => x.code === atual) ? '' : undefined} data-depois={todas.indexOf(edicoes[0]) > n ? '' : undefined}>
            {edicoes.map((e) => (
              <a key={e.code} href={`${rota}/${e.code}`} aria-current={atual === e.code ? 'step' : undefined} aria-label={`${e.tema}, ${e.ano}`} onClick={clicar(e.code)} onPointerEnter={mostrar(e)} onFocus={mostrar(e)} onBlur={esconder}>
                <Objeto code={e.code} />
              </a>
            ))}
            <span aria-hidden="true">{ano}</span>
          </li>
        ))}
        <BarraDosAnos as="li" ponta anos={anos} edicoes={todas} />
      </ol>
      {vista && (
        <div className="ed-previa" data-aberta={aberta ? '' : undefined} style={{ '--x': `${vista.x}px` }} aria-hidden="true">
          <figure><img key={vista.e.code} src={cenarioDaEdicao(vista.e.code, 'mini')} alt="" width="480" height="360" decoding="async" /></figure>
          <b>{vista.e.tema}</b>
        </div>
      )}
    </nav>
  )
})

export default Regua
