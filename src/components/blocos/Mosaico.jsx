import React, { useEffect, useRef } from 'react'
import { TituloSecao } from '../TituloSecao'
import IconeSCW, { IconeDuplo } from '../IconeSCW'
import { FotoAcervo } from '../FotoAcervo'
import { PausaFotos } from '../HeroFotos'
import { useCrossfade } from '../../hooks/useCrossfade'

/* ============================================================================
   B5 · Mosaico (manual §15 e §11, Regra). Foto e card de cor na mesma grade,
   canto 24, respiro 16, cerca de 2/3 de foto. Movimento do manual: as casas
   entram em cascata e a foto se abre de baixo para cima; no mouse, a forma do
   selo cresce do ícone do card e a foto se aproxima acompanhando o cursor (no
   toque, vale para a casa no meio da tela); as fotos
   da casa principal trocam devagar, em fusão, com pausa. A grade nunca se mexe.
   Um mosaico por página.
   `principal` = fotos da casa grande; `acao` = botão dentro dela (nó).
   `destaque` = card de abertura { cor, tinta, icones: [nome], titulo, texto }.
   `cards` = três cards { area: casas|prova|natal, cor, tinta, det, icone, titulo (nó), texto }.
   `fotos` = { gente, combo, publico: [], grupo }.
   ========================================================================= */

function useMosaico(ref, reduzido) {
  useEffect(() => {
    const grade = ref.current
    if (!grade || reduzido) return undefined
    const casas = [...grade.children]
    grade.classList.add('is-cascata')
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return
      casas.forEach((c, i) => setTimeout(() => c.classList.add('is-in'), i * 70))
      io.disconnect()
    }, { threshold: 0.15 })
    io.observe(grade)
    let quadro = 0
    const vivo = () => {
      quadro = 0
      let melhor = null
      let d = Infinity
      casas.forEach((c) => {
        const r = c.getBoundingClientRect()
        const x = Math.hypot(r.top + r.height / 2 - innerHeight / 2, (r.left + r.width / 2 - innerWidth / 2) * 0.5)
        if (x < d) { d = x; melhor = c }
      })
      casas.forEach((c) => c.classList.toggle('is-vivo', c === melhor && d < innerHeight * 0.35))
    }
    const pede = () => { if (!quadro) quadro = requestAnimationFrame(vivo) }
    /* Foto acompanha o cursor: posição dentro da casa, de -1 a 1. */
    const segue = (e) => {
      const ft = e.pointerType === 'mouse' && e.target.closest('.scw-mosaico__ft')
      if (!ft) return
      const r = ft.getBoundingClientRect()
      ft.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(2))
      ft.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(2))
    }
    grade.addEventListener('pointermove', segue, { passive: true })
    addEventListener('scroll', pede, { passive: true })
    addEventListener('resize', pede)
    return () => {
      io.disconnect()
      cancelAnimationFrame(quadro)
      grade.removeEventListener('pointermove', segue)
      removeEventListener('scroll', pede)
      removeEventListener('resize', pede)
    }
  }, [ref, reduzido])
}

export function Mosaico({ id, ancora, className = '', titulo, desenho = 'combo', det = '#F10767', principal, acao, destaque, cards, fotos }) {
  const { ativa, pedidas, reduzido, pausado, alternarPausa, temRotacao } = useCrossfade(principal.length)
  const camadas = reduzido ? principal.slice(0, 1) : principal
  const grade = useRef(null)
  useMosaico(grade, reduzido)
  /* A foto do público troca junto com a principal, a cada duas voltas: a pausa vale para as duas. */
  const publico = reduzido ? 0 : Math.floor(ativa / 2) % fotos.publico.length

  return (
    <section id={ancora} className={`scw-secao ${className}`.trim()} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      <div className="scw-mosaico" ref={grade}>
        <div className="scw-mosaico__ft scw-mosaico--principal">
          {camadas.map((foto, i) => (
            <div key={foto.src} className={'scw-mosaico__camada' + (i === ativa ? ' is-ativa' : '')} aria-hidden={i === ativa ? undefined : 'true'}>
              {pedidas[i] && <FotoAcervo foto={foto} papel="cartao" alt={i === ativa ? foto.alt : ''} />}
            </div>
          ))}
          {temRotacao && <PausaFotos pausado={pausado} alternar={alternarPausa} />}
          {/* Botão dentro da foto principal (Wilker 12/12), no canto oposto à pausa. */}
          {acao && <div className="scw-mosaico__acao">{acao}</div>}
        </div>

        <div className="scw-mosaico__ct scw-mosaico--combo" style={{ '--mos-cor': destaque.cor, '--mos-tinta': destaque.tinta }}>
          <span className="scw-mosaico__trio" aria-hidden="true">
            {destaque.icones.map((icone, i) => (
              <IconeSCW key={icone} nome={icone} cor={destaque.tinta} cor2="#FEF0DD" tamanho={i === 0 ? 40 : 32} />
            ))}
          </span>
          <b>{destaque.titulo}</b>
          <p>{destaque.texto}</p>
        </div>

        <div className="scw-mosaico__ft scw-mosaico--gente"><FotoAcervo foto={fotos.gente} papel="cartao" /></div>

        {cards.map((c) => (
          <div key={c.area} className={`scw-mosaico__ct scw-mosaico--${c.area}`} style={{ '--mos-cor': c.cor, '--mos-tinta': c.tinta, '--mos-det': c.det }}>
            <IconeDuplo nome={c.icone} cor={c.tinta} cor2={c.det} tamanho={36} />
            <b>{c.titulo}</b>
            <p>{c.texto}</p>
          </div>
        ))}

        <div className="scw-mosaico__ft scw-mosaico--combo2"><FotoAcervo foto={fotos.combo} papel="cartao" /></div>

        <div className="scw-mosaico__ft scw-mosaico--publico">
          {fotos.publico.map((foto, i) => (
            <div key={foto.src} className={'scw-mosaico__camada' + (i === publico ? ' is-ativa' : '')} aria-hidden={i === publico ? undefined : 'true'}>
              <FotoAcervo foto={foto} papel="cartao" alt={i === publico ? foto.alt : ''} />
            </div>
          ))}
        </div>

        <div className="scw-mosaico__ft scw-mosaico--grupo"><FotoAcervo foto={fotos.grupo} papel="cartao" /></div>
      </div>
    </section>
  )
}

export default Mosaico
