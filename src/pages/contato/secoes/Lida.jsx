/*
 * CONTATO NO CELULAR (Wilker, 24/12/2026: "não fazer muitos cliques para ver o
 * conteúdo da seção"): os seis assuntos e a busca à vista na abertura; embaixo, as
 * respostas do escolhido numa lista só, tema depois de tema, e em seguida o
 * formulário (Mensagem.jsx). Sem seletor, página nem carrossel. Tocar num assunto
 * desce até as respostas dele. CSS: telas/contato-celular.css.
 */
import React from 'react'
import { Botao } from '../../../components/Botao'
import IconeSCW from '../../../components/IconeSCW'
import { TituloSecao } from '../../../components/TituloSecao'
import { ABERTURA as A, ASSUNTOS, COMECE, RESPOSTAS as T } from '../../../data/conteudo/contato'
import { buscarRespostas, nomeDoTema, respostasDoAssunto } from '../respostas'
import { ancora, rolarPara } from '../rolar'
import { Pergunta } from './Respostas'

function Lista({ perguntas, abertas, alternar }) {
  return (
    <ul className="scw-perguntas__lista">
      {perguntas.map((q) => <Pergunta key={q.id} q={q} aberta={abertas.has(q.id)} alternar={() => alternar(q.id)} />)}
    </ul>
  )
}

/* Remonta a cada assunto. Abrir uma resposta não fecha a outra: a lista não pula
   debaixo do dedo. A primeira já vem aberta. */
function Respostas({ grupos }) {
  const [abertas, setAbertas] = React.useState(() => new Set([grupos[0][1][0].id]))
  const alternar = (id) => setAbertas((v) => { const n = new Set(v); if (!n.delete(id)) n.add(id); return n })
  return grupos.length === 1 ? <Lista perguntas={grupos[0][1]} abertas={abertas} alternar={alternar} /> : (
    <>
      <nav className="ctt-indice" aria-label={T.indice}>
        <ul>{grupos.map(([c]) => <li key={c}><a href={`#ctt-tema-${c}`} onClick={ancora(`ctt-tema-${c}`, `ctt-tema-${c}`)}>{nomeDoTema(c)}</a></li>)}</ul>
      </nav>
      {grupos.map(([c, perguntas]) => (
        <section key={c} className="ctt-tema" data-parada="" aria-labelledby={`ctt-tema-${c}`}>
          <h3 id={`ctt-tema-${c}`} tabIndex={-1}>{nomeDoTema(c)}</h3>
          <Lista perguntas={perguntas} abertas={abertas} alternar={alternar} />
        </section>
      ))}
    </>
  )
}

export function Lida({ assunto, escolher, busca, mudarBusca }) {
  const buscando = busca.trim() !== ''
  const grupos = buscando ? [['busca', buscarRespostas(busca)]]
    : assunto?.cats ? assunto.cats.map((c) => [c, respostasDoAssunto(assunto, c)])
      : [[assunto?.id || 'comece', respostasDoAssunto(assunto)]]
  const total = grupos.reduce((n, [, l]) => n + l.length, 0)
  const caminho = !buscando && assunto?.caminho

  const tocar = (id) => () => {
    escolher(id)
    /* Espera a lista nova: a altura dela decide até onde a página rola. */
    requestAnimationFrame(() => requestAnimationFrame(() => rolarPara('ctt-respostas', 'ctt-respostas-titulo')))
  }
  /* Na primeira letra, a busca sobe para o alto e o resultado aparece logo embaixo dela. */
  const digitar = (e) => {
    if (!buscando && e.target.value.trim()) rolarPara('ctt-busca-linha')
    mudarBusca(e.target.value)
  }
  const verResultado = (e) => {
    e.preventDefault()
    if (!buscando) return
    document.activeElement?.blur() // recolhe o teclado
    rolarPara('ctt-respostas', 'ctt-respostas-titulo')
  }

  return (
    <>
      <section className="ctt-inicio" data-tela="" aria-labelledby="ctt-titulo" data-mo-fora>
        <h1 id="ctt-titulo" tabIndex={-1}>{A.titulo[0]}<em>{A.titulo[1]}</em></h1>
        <p>{A.guia[0]} <a href="#mensagem" onClick={ancora('mensagem', 'ctt-form-titulo')}>{A.guia[1]}</a>.</p>
        <ul className="ctt-escolha" aria-label={A.escolha}>
          {ASSUNTOS.map((a) => (
            <li key={a.id}>
              <button type="button" aria-pressed={!buscando && a.id === assunto?.id} onClick={tocar(a.id)}>
                <IconeSCW nome={a.icone} cor="#3D1308" cor2="#F10767" tamanho={30} /><b>{a.rotulo}</b>
              </button>
            </li>
          ))}
        </ul>
        <form id="ctt-busca-linha" role="search" className="ctt-busca" onSubmit={verResultado}>
          <label className="scw-sr" htmlFor="ctt-busca">{A.buscaRotulo}</label>
          <input id="ctt-busca" type="search" value={busca} placeholder={A.buscaExemplo} onChange={digitar} autoComplete="off" enterKeyHint="search" />
          <button type="submit" className="ctt-lupa" aria-label={A.buscar}><IconeSCW nome="busca" cor="#3D1308" cor2="#F10767" tamanho={28} /></button>
        </form>
      </section>

      <section id="ctt-respostas" className="ctt-lida" data-tela="" data-vazia={total === 0 && !buscando ? '' : undefined} aria-labelledby="ctt-respostas-titulo" data-mo-fora>
        <div id="ctt-respostas-titulo" tabIndex={-1}>
          <TituloSecao desenho={buscando ? 'busca' : assunto?.icone || 'duvidas'}>{buscando ? T.tituloBusca : assunto?.titulo || COMECE.titulo}</TituloSecao>
        </div>
        {buscando && <p className="ctt-respostas__conta" role="status">{total === 0 ? T.vazio : `${total} ${total === 1 ? 'resposta' : 'respostas'} para “${busca.trim()}”.`}</p>}
        {!buscando && total === 0 && assunto?.dica && <p className="ctt-respostas__conta">{assunto.dica}</p>}
        {caminho && (
          <div className="ctt-caminho">
            <p>{caminho.texto}</p>
            {caminho.rota && <Botao desenho={caminho.icone} className={caminho.cor} href={caminho.rota}>{caminho.botao}</Botao>}
          </div>
        )}
        {total > 0 && <Respostas key={buscando ? `busca-${grupos[0][1][0].id}` : assunto?.id || 'comece'} grupos={grupos} />}
        {buscando && <button type="button" className="scw-saiba" onClick={() => mudarBusca('')}>{T.limpar}</button>}
      </section>
    </>
  )
}

export default Lida
