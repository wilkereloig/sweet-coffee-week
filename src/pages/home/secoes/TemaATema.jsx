import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import SWEET_COFFEE_HISTORY from '../../../data/sweetCoffeeHistory'
import { editionComboCover } from '../../../data/imageLibrary'
import { editionMark } from '../../../data/editionAssets'
import { TEMAS as T } from '../../../data/conteudo/home'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { PausaFotos } from '../../../components/HeroFotos'
import IconeSCW from '../../../components/IconeSCW'
import { useCiclo } from '../../../hooks/useCiclo'
import '../../../../docs/manual-marca/scw-forma.js'

/* ============================================================================
   04 Prévia de Edições: a coleção dos selos (Wilker 22/12: "melhorar essa"; a
   lista de temas com uma foto ao lado parecia tabela e repetia a página
   Edições). Os 17 selos oficiais à vista, do mais novo ao mais antigo: o selo
   fica, o tema o veste. No mouse ou no foco, o selo se abre e mostra o combo
   daquela edição; sem ninguém em cima, um selo se abre por vez, em ordem
   salteada, com pausa. A 18ª casa da grade leva à página; no celular,
   três filas que deslizam e o botão embaixo. Selo =
   editionAssets.editionMark; foto = imageLibrary.editionComboCover (combo
   completo). CSS: `.hm-selos*` em scw-home.css.
   ========================================================================= */
const nomeTema = (e) => String(e.tema || e.nome || '').replace(/^S&C\s*\/\s*/, '')

const EDICOES = [...(SWEET_COFFEE_HISTORY.edicoes || [])]
  .map((e) => ({ codigo: e.id, tema: nomeTema(e), ano: String(e.id).slice(0, 4), foto: editionComboCover(e.id), marca: editionMark(e.id) }))
  .reverse()

/* Salto de 7 em 7 (sem divisor comum com 17): visita todas, nunca a vizinha. */
const naVez = (passo) => (passo * 7 + 2) % EDICOES.length

export function TemaATema({ ir }) {
  const ciclo = useCiclo(EDICOES.length, 2800)
  const [alvo, setAlvo] = React.useState(null)
  const aberto = alvo ?? (ciclo.parado ? null : naVez(ciclo.passo))
  /* Só carrega a foto de quem abre e da próxima: 17 de uma vez pesam. */
  const vistas = React.useRef(new Set())
  if (ciclo.naTela) [naVez(ciclo.passo), naVez(ciclo.passo + 1)].forEach((i) => vistas.current.add(i))
  if (alvo != null) vistas.current.add(alvo)

  return (
    <section className="scw-secao hm-temas" aria-labelledby="hm-temas-titulo">
      <div className="hm-selos__cabeca">
        <TituloSecao id="hm-temas-titulo" desenho="edicao" det="#FF4810">{T.titulo}</TituloSecao>
        {!ciclo.reduzido && <PausaFotos pausado={ciclo.pausado} alternar={ciclo.alternar} oque="as fotos dos selos" />}
      </div>
      <ol className="hm-selos" ref={ciclo.ref} {...ciclo.segurar}>
        {EDICOES.map((e, i) => (
          <li key={e.codigo}>
            <a
              href={`/edicoes/${e.codigo}`}
              onClick={ir(`/edicoes/${e.codigo}`)}
              className={i === aberto ? 'is-aberto' : undefined}
              onPointerEnter={(ev) => { if (ev.pointerType === 'mouse') setAlvo(i) }}
              onPointerLeave={() => setAlvo(null)}
              onFocus={(ev) => { if (ev.currentTarget.matches(':focus-visible')) setAlvo(i) }}
              onBlur={() => setAlvo(null)}
            >
              <span className="hm-selos__peca" aria-hidden="true">
                <span className={`hm-selos__selo${e.marca.apresentacao.superficie ? ' is-choco' : ''}${e.marca.apresentacao.alto ? ' is-alto' : ''}`} style={{ '--e': e.marca.apresentacao.escala }}>
                  <FotoAcervo foto={{ src: e.marca.logo }} papel="miniatura" alt="" />
                </span>
                {vistas.current.has(i) && <span className="hm-selos__foto"><FotoAcervo foto={e.foto} papel="miniatura" alt="" /></span>}
              </span>
              <span className="hm-selos__tema">{e.tema}</span>
              <span className="hm-selos__ano">{e.ano}</span>
            </a>
          </li>
        ))}
        <li className="hm-selos__todas">
          <a href="/edicoes" onClick={ir('/edicoes')} className="ic-anima">
            <span className="hm-selos__peca" aria-hidden="true">
              <scw-forma cor="#FF4810" ondas="24" />
              <IconeSCW nome="seta-direita" cor="#3D1308" cor2="#FEF0DD" tamanho="34%" />
            </span>
            <span className="hm-selos__tema">{T.botoes[0]}</span>
          </a>
        </li>
      </ol>
      <div className="scw-acoes hm-selos__acao"><Botao desenho="edicao" className="d-edicoes" href="/edicoes" onClick={ir('/edicoes')}>{T.botoes[0]}</Botao></div>
    </section>
  )
}

export default TemaATema
