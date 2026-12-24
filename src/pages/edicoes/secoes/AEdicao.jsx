import React from 'react'
import { Botao } from '../../../components/Botao'
import { ControleFaixa } from '../../../components/ControleFaixa'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { useEmPaginas } from '../useCelular'
import { Historias, Numeros } from './partes'

/*
 * ABA "A EDIÇÃO" — a foto grande do combo, o que marcou, as histórias e o que
 * ficou. No computador, tudo de uma vez. Onde não cabe, as mesmas peças viram
 * duas páginas com o controle embaixo e a foto grande na primeira (janela baixa ou
 * estreita). Celular: EdicaoLida.
 */
const D = PAGINA.detalhe
/* Foto cujo assunto não está no meio: o corte desce até o combo. */
const FOCO = { ficou: { '2022': '50% 85%', '2025': '50% 72%' } }
const comFoco = (foto, code, onde) => (foto && FOCO[onde][code] ? { ...foto, position: FOCO[onde][code] } : foto)
/* O texto que passar da página encolhe até 15 px; se nem assim couber (letra do
   sistema grande, aviso de cookies aberto), aquela página rola: nada se corta. */
function caber(faixa) {
  for (const pg of faixa.querySelectorAll('.scw-faixa > .ed-pagina, .ed-dupla > .ed-pagina')) {
    const textos = [...pg.querySelectorAll('.ed-fala, dd')]
    textos.forEach((t) => { t.style.fontSize = '' })
    pg.removeAttribute('data-rola')
    if (!pg.clientHeight) continue
    const passa = () => pg.scrollHeight > pg.clientHeight + 1
    let letra = textos.length ? Math.max(...textos.map((t) => parseFloat(getComputedStyle(t).fontSize))) : 0
    while (passa() && letra > 15) { letra = Math.max(15, letra - 1); textos.forEach((t) => { t.style.fontSize = `${letra}px` }) }
    if (passa()) pg.setAttribute('data-rola', '')
  }
}

/* Foto em pé (ou quadrada) não entra em caixa deitada, que cortaria o combo: quem
   desenha a página põe a foto de um lado e o texto do outro. */
const vePe = (marcar) => (e) => marcar(e.target.naturalWidth <= e.target.naturalHeight * 1.05)
const Foto = ({ foto, aoVer }) => (foto ? <figure className="ed-foto" onLoadCapture={aoVer}><FotoAcervo foto={foto} papel="cheia" /></figure> : null)
export function AEdicao({ d, ir, navigate }) {
  const emPaginas = useEmPaginas()
  const faixa = React.useRef(null)
  const N = d.narrativa
  const recente = !d.proxima
  const historias = d.curiosidades
  const [f2EmPe, setF2EmPe] = React.useState(false)

  React.useLayoutEffect(() => {
    const el = faixa.current
    if (!emPaginas || !el) return undefined
    const ajustar = () => { if (el.isConnected) caber(el) }
    ajustar()
    /* Os textos também: a letra da marca chega depois e o parágrafo cresce. */
    const o = new ResizeObserver(ajustar)
    o.observe(el)
    el.querySelectorAll('.ed-fala, dd').forEach((x) => o.observe(x))
    return () => o.disconnect()
  }, [emPaginas, f2EmPe])

  const marcou = <><h3 className="scw-h2">{D.marcou}</h3><p className={`ed-fala${N.marco.length < 150 ? ' is-curta' : N.marco.length > 230 ? ' is-longa' : ''}`}>{N.marco}</p></>
  const segue = d.proxima && <a className="scw-saiba" href={`/edicoes/${d.proxima.code}`} onClick={ir(d.proxima.code)}>{D.segue(d.proxima)}</a>
  const ficou = N.legado && <><h3 className="scw-h2">{D.ficou}</h3><p className="ed-fala">{N.legado}</p>{segue}</>
  const convite = recente && (
    <>
      <h3 className="scw-h2">{D.sugestao(d.tema)}</h3>
      <Botao desenho="envelope" claro={!emPaginas} href="/contato" onClick={(e) => { e.preventDefault(); navigate?.('/contato') }}>{D.escrever}</Botao>
    </>
  )
  const capa = <div className="ed-porta__foto"><FotoAcervo foto={d.capa} papel="cheia" /></div>
  const f2 = comFoco(d.fotosHeroi[1], d.code, 'ficou')

  if (!emPaginas) {
    return (
      <div className="ed-conta">
        <div className="ed-marcou">{marcou}</div>
        {capa}
        <div className="ed-pe">
          <div className={`ed-historias is-${historias.length}`}>
            <h3 className="scw-sr">{D.historias}</h3>
            <Historias itens={historias} />
            {recente && <Numeros />}
          </div>
          {ficou && <div className="ed-ficou">{ficou}</div>}
          {convite && <div className="ed-ficou is-convite">{convite}</div>}
        </div>
      </div>
    )
  }
  const paginas = (
    <>
      <li className="ed-dupla"><div className="ed-pagina">{marcou}</div><div className="ed-pagina">{capa}</div></li>
      <li className="ed-dupla">
        <div className={`ed-pagina is-${historias.length}`}><h3 className="scw-h2">{D.historias}</h3><Historias itens={historias} />{recente && <Numeros />}</div>
        <div className={`ed-pagina${f2EmPe && ficou ? ' is-lado' : ''}`}><div className="ed-pagina">{ficou || convite}</div><Foto foto={f2} aoVer={vePe(setF2EmPe)} /></div>
      </li>
    </>
  )
  return (
    <div className="ed-paginas">
      <ul ref={faixa} className="scw-faixa">{paginas}</ul>
      <ControleFaixa alvo={faixa} nome="páginas da edição" />
    </div>
  )
}

export default AEdicao
