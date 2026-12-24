import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { Botao } from '../../../components/Botao'
import SWEET_COFFEE_HISTORY from '../../../data/sweetCoffeeHistory'
import { editionMark } from '../../../data/editionAssets'
import { TEMAS as T } from '../../../data/conteudo/home'
import { FotoAcervo } from '../../../components/FotoAcervo'
import IconeSCW from '../../../components/IconeSCW'
import { ControleFaixa } from '../../../components/ControleFaixa'
import { useCelular } from '../useHome'
import '../../../../docs/manual-marca/scw-forma.js'

/* ============================================================================
   04 Prévia de Edições: a coleção dos selos (Wilker 22/12). Os 17 selos
   oficiais à vista, do mais novo ao mais antigo; cada um leva à sua edição.
   Sem foto: no mouse ou no foco, só o selo se mexe, uma vez, e termina parado
   (Wilker 22/12). Em tela de toque, faz o mesmo gesto ao entrar na tela.
   A 18ª casa da grade leva à página; no celular, páginas de seis selos
   inteiros (3 × 2), lidas por linha, com controle e botão embaixo. Selo = editionAssets.editionMark. CSS: `.hm-selos*` em
   scw-home.css.
   ========================================================================= */
const nomeTema = (e) => String(e.tema || e.nome || '').replace(/^S&C\s*\/\s*/, '')

const EDICOES = [...(SWEET_COFFEE_HISTORY.edicoes || [])]
  .map((e) => ({ codigo: e.id, tema: nomeTema(e), ano: String(e.id).slice(0, 4), marca: editionMark(e.id) }))
  .reverse()

/* Página de 3 × 2 no celular: coluna e linha de cada selo, na ordem de leitura. */
const casa = (i) => ({ '--c': Math.floor(i / 6) * 3 + (i % 3) + 1, '--l': Math.floor((i % 6) / 3) + 1 })

/* A classe sai só no fim da animação: tirar o mouse no meio não corta o gesto. */
const tocar = (a) => a.classList.add('is-tocando')
const GESTO = {
  onPointerEnter: (e) => { if (e.pointerType === 'mouse') tocar(e.currentTarget) },
  onFocus: (e) => { if (e.currentTarget.matches(':focus-visible')) tocar(e.currentTarget) },
  onAnimationEnd: (e) => e.currentTarget.classList.remove('is-tocando'),
}

export function TemaATema({ ir }) {
  const celular = useCelular()
  const lista = React.useRef(null)
  React.useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(hover: hover)').matches) return undefined
    const io = new IntersectionObserver((vistos) => vistos.forEach((v) => {
      if (v.isIntersecting) { tocar(v.target); io.unobserve(v.target) }
    }), { threshold: 0.6 })
    lista.current.querySelectorAll('a').forEach((a) => io.observe(a))
    return () => io.disconnect()
  }, [])

  return (
    <section className="scw-secao hm-temas" data-tela={celular ? 'coluna' : undefined} aria-labelledby="hm-temas-titulo">
      <TituloSecao id="hm-temas-titulo" desenho="edicao" det="#FF4810">{T.titulo}</TituloSecao>
      <ol className="hm-selos scw-faixa" ref={lista}>
        {EDICOES.map((e, i) => (
          <li key={e.codigo} style={casa(i)}>
            <a href={`/edicoes/${e.codigo}`} onClick={ir(`/edicoes/${e.codigo}`)} {...GESTO}>
              <span className="hm-selos__peca" aria-hidden="true">
                <span className={`hm-selos__selo${e.marca.apresentacao.alto ? ' is-alto' : ''}`} style={{ '--e': e.marca.apresentacao.escala }}>
                  <FotoAcervo foto={{ src: e.marca.logo }} papel="miniatura" alt="" />
                </span>
              </span>
              <span className="hm-selos__tema">{e.tema}</span>
              <span className="hm-selos__ano">{e.ano}</span>
            </a>
          </li>
        ))}
        <li className="hm-selos__todas" style={casa(EDICOES.length)}>
          <a href="/edicoes" onClick={ir('/edicoes')} className="ic-anima">
            <span className="hm-selos__peca" aria-hidden="true">
              <scw-forma cor="#FF4810" ondas="24" />
              <IconeSCW nome="seta-direita" cor="#3D1308" cor2="#FEF0DD" tamanho="34%" />
            </span>
            <span className="hm-selos__tema">{T.botoes[0]}</span>
          </a>
        </li>
      </ol>
      <ControleFaixa alvo={lista} nome="edições" />
      <div className="scw-acoes hm-selos__acao"><Botao desenho="edicao" className="d-edicoes" href="/edicoes" onClick={ir('/edicoes')}>{T.botoes[0]}</Botao></div>
    </section>
  )
}

export default TemaATema
