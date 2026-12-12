import React, { useEffect, useRef } from 'react'
import { TituloSecao } from '../TituloSecao'
import { fotosHome } from '../../../data/imageLibrary'
import { COMO as T } from '../../../data/conteudo/home'
import IconeSCW, { IconeDuplo } from '../../../components/IconeSCW'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { PausaFotos } from '../../../components/HeroFotos'
import { useCrossfade } from '../../../hooks/useCrossfade'

/* ============================================================================
   03 Como funciona em mosaico (Wilker 12/12; manual B5 e §11): foto e card de
   cor na mesma grade, canto 24, respiro 16, cerca de 2/3 de foto. Cada card é
   um assunto: o combo e o que cada um ganha. Movimento do manual: as casas
   entram em cascata e a foto se abre de baixo para cima; a casa no meio da
   tela (ou no mouse) dá zoom leve na foto e enche o ícone do card; duas fotos
   trocam devagar, em fusão. A grade nunca se mexe.
   ========================================================================= */

const CARDS = [
  { area: 'casas', cor: 'choco', tinta: '#FEF0DD', det: '#FDBB1A' },
  { area: 'prova', cor: 'amarelo', tinta: '#3D1308', det: '#F10767' },
  { area: 'natal', cor: 'ciano', tinta: '#3D1308', det: '#FEF0DD' },
]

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
    addEventListener('scroll', pede, { passive: true })
    addEventListener('resize', pede)
    return () => {
      io.disconnect()
      cancelAnimationFrame(quadro)
      removeEventListener('scroll', pede)
      removeEventListener('resize', pede)
    }
  }, [ref, reduzido])
}

export function ComoFunciona({ ir }) {
  const combos = fotosHome('combos')
  const m = fotosHome('mosaicoComo')
  const { ativa, pedidas, reduzido, pausado, alternarPausa, temRotacao } = useCrossfade(combos.length)
  const camadas = reduzido ? combos.slice(0, 1) : combos
  const grade = useRef(null)
  useMosaico(grade, reduzido)
  /* A foto do público troca junto com a principal, a cada duas voltas: a pausa vale para as duas. */
  const publico = reduzido ? 0 : Math.floor(ativa / 2) % m.publico.length

  return (
    <section id="festival" className="scw-secao scw-secao--bege hm-como" aria-labelledby="hm-como-titulo">
      <TituloSecao id="hm-como-titulo" desenho="combo" det={'#F10767'}>{T.titulo}</TituloSecao>
      <div className="hm-mos" ref={grade}>
        <div className="hm-mos__ft hm-mos--principal">
          {camadas.map((foto, i) => (
            <div key={foto.src} className={'hm-mos__camada' + (i === ativa ? ' is-ativa' : '')} aria-hidden={i === ativa ? undefined : 'true'}>
              {pedidas[i] && <FotoAcervo foto={foto} papel="cartao" alt={i === ativa ? foto.alt : ''} />}
            </div>
          ))}
          {temRotacao && <PausaFotos pausado={pausado} alternar={alternarPausa} />}
          {/* Botão dentro da foto principal (Wilker 12/12), no canto oposto à pausa.
              Leva a Quero participar: quem entendeu o festival e tem casa quer entrar (análise produto 12/12). */}
          <div className="hm-mos__acao">
            <Botao desenho="loja" className="d-participar" href="/participar" onClick={ir('/participar')}>{T.botao}</Botao>
          </div>
        </div>

        <div className="hm-mos__ct hm-mos--combo" style={{ '--mos-cor': 'var(--scw-magenta)', '--mos-tinta': '#3D1308' }}>
          <span className="hm-mos__trio" aria-hidden="true">
            {T.combo.map(([nome, icone], i) => (
              <IconeSCW key={nome} nome={icone} cor="#3D1308" cor2="#FEF0DD" tamanho={i === 0 ? 40 : 32} />
            ))}
          </span>
          <b>{T.comboTitulo}</b>
          <p>{T.comboTexto}</p>
        </div>

        <div className="hm-mos__ft hm-mos--gente"><FotoAcervo foto={m.gente} papel="cartao" /></div>

        {T.ganhos.map(([quem, o, texto, icone], i) => {
          const c = CARDS[i]
          return (
            <div key={quem} className={`hm-mos__ct hm-mos--${c.area}`} style={{ '--mos-cor': `var(--scw-${c.cor})`, '--mos-tinta': c.tinta, '--mos-det': c.det }}>
              <IconeDuplo nome={icone} cor={c.tinta} cor2={c.det} tamanho={36} />
              <b>{quem}: <em>{o}</em></b>
              <p>{texto}</p>
            </div>
          )
        })}

        <div className="hm-mos__ft hm-mos--combo2"><FotoAcervo foto={m.combo} papel="cartao" /></div>

        <div className="hm-mos__ft hm-mos--publico">
          {m.publico.map((foto, i) => (
            <div key={foto.src} className={'hm-mos__camada' + (i === publico ? ' is-ativa' : '')} aria-hidden={i === publico ? undefined : 'true'}>
              <FotoAcervo foto={foto} papel="cartao" alt={i === publico ? foto.alt : ''} />
            </div>
          ))}
        </div>

        <div className="hm-mos__ft hm-mos--grupo"><FotoAcervo foto={m.grupo} papel="cartao" /></div>
      </div>
    </section>
  )
}

export default ComoFunciona
