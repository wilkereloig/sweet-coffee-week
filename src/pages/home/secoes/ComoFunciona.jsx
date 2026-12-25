import React from 'react'
import { ligarPassos } from '../../../animacoes/passosLovers'
import { COMO as T } from '../../../data/conteudo/home'
import { Botao } from '../../../components/Botao'
import { TituloSecao } from '../../../components/TituloSecao'
import IconeSCW from '../../../components/IconeSCW'

/* ============================================================================
   03 Como funciona (Wilker 22/12: "vamos melhorar essa aqui"; o mosaico de
   fotos e cards soltos não explicava o festival). O caminho de um combo de
   verdade, em quatro passos: o tema, o combo, a mesa do público e o prêmio.
   O caso é real e da mesma edição: o combo d'O Maestro Café na Lovers, 1º lugar
   em Melhor Combo. Cada passo é uma animação desenhada (Wilker 24/12, no lugar
   das fotos): motor em `animacoes/passosLovers.js`. Uma onda liga um passo ao
   outro. No celular, os quatro em lista, desenho ao lado do texto (24/12).
   CSS: `.hm-caminho*` em scw-home.css.
   ========================================================================= */
export function ComoFunciona({ ir }) {
  const lista = React.useRef(null)
  const [visto, setVisto] = React.useState(() => typeof IntersectionObserver === 'undefined')
  React.useEffect(() => {
    if (visto || !lista.current) return undefined
    const io = new IntersectionObserver((lista) => { const e = lista.at(-1); if (e.isIntersecting) setVisto(true) }, { threshold: 0.25 })
    io.observe(lista.current)
    return () => io.disconnect()
  }, [visto])
  React.useEffect(() => (typeof IntersectionObserver === 'undefined' ? undefined : ligarPassos(lista.current)), [])

  return (
    <section id="festival" className="scw-secao scw-secao--bege hm-como" data-tela="coluna" aria-labelledby="hm-como-titulo">
      <TituloSecao id="hm-como-titulo" desenho="combo">{T.titulo}</TituloSecao>
      <p className="hm-caminho__apoio">{T.apoio}</p>
      <ol ref={lista} className="hm-caminho" data-visto={visto || undefined}>
        {T.passos.map((p, i) => (
          <li key={p.id} className={`hm-caminho__passo is-${p.id}`} style={{ '--i': i }}>
            <div className="hm-caminho__foto" data-cena={p.id} role="img" aria-label={p.cena} />
            <div className="hm-caminho__fio" aria-hidden="true"><span className="hm-caminho__marco"><IconeSCW nome={p.desenho} cor="#3D1308" cor2="#FEF0DD" tamanho={30} /></span></div>
            <h3>{i + 1}. {p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
      <div className="scw-acoes hm-caminho__acoes">
        <Botao desenho="loja" className="d-participar" href="/participar" onClick={ir('/participar')}>{T.botao}</Botao>
        <a className="scw-saiba" href="/edicoes/2026.1" onClick={ir('/edicoes/2026.1')}>{T.edicao}</a>
      </div>
    </section>
  )
}

export default ComoFunciona
