/* As avaliações do Guia: mostrar a nota, a fala de quem foi e avaliar. Regra e conta em notas.js; textos em guiaApp.js (AVAL). */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { AVAL as T } from '../../data/conteudo/guiaApp'
import { useCarimbos, ir } from './nucleo'
import { avaliar, apagarAvaliacao, criterios, emTexto, useAvaliacoes } from './notas'
import { AcaoBt, Folha, Ir, CHOCO, DET } from './partes'
import { Estrela, Estrelas } from './Estrelas'

/** O placar da casa: a nota grande e o que se achou do lugar. */
export const Placar = ({ r }) => (
  <div className="gd-placar">
    <p role="img" aria-label={T.nota(emTexto(r.nota), r.pessoas)}><b>{emTexto(r.nota)}</b><span><Estrelas nota={r.nota} tamanho={30} /><small>{T.pessoas(r.pessoas)}</small></span></p>
    <ul>{r.aCasa.map((c) => <li key={c.nome}><span>{c.nome}</span><Estrelas nota={c.nota} /><b>{emTexto(c.nota)}</b></li>)}</ul>
  </div>
)
/** A fala de quem foi. Com `casa`, vira o caminho para a página dela. */
export function Fala({ f, casa }) {
  const pe = <footer><b>{f.quem}</b><span>{casa ? casa.nome : f.item ? `${T.provou} ${f.item}` : ''}</span><small>{T.dias(f.dias)}</small></footer>
  const corpo = <><Estrelas nota={f.nota} tamanho={22} />{f.texto && <p>{f.texto}</p>}{pe}</>
  return casa
    ? <Ir tela="casa" id={casa.id} className="gd-fala gd-fala--casa"><img src={casa.fotos[0].mini} alt="" loading="lazy" decoding="async" /><span className="gd-fala__txt">{corpo}</span></Ir>
    : <article className={`gd-fala${f.minha ? ' is-minha' : ''}`}>{corpo}</article>
}

/** Dar a nota: cinco estrelas (botões de rádio de verdade: seta do teclado e leitor de tela funcionam). Tocar na mesma tira a nota. */
function DarNota({ nome, desenho, valor = 0, mudar }) {
  const grupo = React.useId()
  return (
    <fieldset className={`gd-dar${valor ? ' is-dada' : ''}`} style={{ '--v': valor }}>
      <legend>{desenho && <IconeSCW nome={desenho} cor={CHOCO} cor2={DET} tamanho={40} />}<span>{nome}</span></legend>
      <div>{T.escala.map((palavra, i) => (
        <label key={palavra} className={i < valor ? 'is-cheia' : ''} style={{ '--i': i }}>
          <input type="radio" name={grupo} checked={valor === i + 1} onChange={() => mudar(i + 1)} onClick={() => { if (valor === i + 1) mudar(0) }} aria-label={`${i + 1} de 5, ${palavra}`} />
          <Estrela key={String(i < valor)} cheia={i < valor} tamanho={40} />
        </label>
      ))}</div>
      <p aria-hidden="true">{valor ? T.escala[valor - 1] : ' '}</p>
    </fieldset>
  )
}

/** Avaliar uma casa, tudo numa folha: o que provou, a casa e uma frase. Sem carimbo, explica como ganhar um. */
export function FolhaAvaliar({ casa, dados, fechar }) {
  const { minhas } = useAvaliacoes()
  const visita = useCarimbos(dados.carimbos).ultimo(casa.id)
  const antes = minhas[casa.id]
  const [itens, setItens] = React.useState(antes?.itens || {})
  const [lugar, setLugar] = React.useState(antes?.casa || {})
  const [texto, setTexto] = React.useState(antes?.texto || '')
  const [feito, setFeito] = React.useState(false)
  const [falta, setFalta] = React.useState(false)
  const F = T.folha
  const dar = (por) => (nome) => (v) => { setFalta(false); por((x) => { const { [nome]: _, ...resto } = x; return v ? { ...resto, [nome]: v } : resto }) }
  const noItem = dar(setItens), noLugar = dar(setLugar)

  if (!visita) return (
    <Folha titulo={T.trancada.titulo} fechar={fechar} rodape={<AcaoBt desenho="carimbo" onClick={() => { fechar(); ir('carimbado', { id: casa.id }) }}>{T.trancada.botao}</AcaoBt>}><p className="gd-folha__recado">{T.trancada.texto}</p></Folha>
  )
  if (feito) return (
    <Folha titulo={T.feito.titulo} fechar={fechar} rodape={<AcaoBt onClick={() => { fechar(); ir('casa', { id: casa.id, ver: 'avaliacoes' }) }}>{T.feito.botao}</AcaoBt>}>
      <div className="gd-feito"><Estrela cheia tamanho={132} /><p>{T.feito.texto(casa.nome)}</p></div>
    </Folha>
  )
  const enviar = (e) => {
    e.preventDefault()
    if (!Object.keys(itens).length && !Object.keys(lugar).length) { setFalta(true); return }
    avaliar(casa.id, { itens, casa: lugar, texto: texto.trim() })
    setFeito(true)
  }
  return (
    <Folha titulo={F.titulo(casa.nome)} fechar={fechar} rodape={<AcaoBt type="submit" form="gd-avaliar" desenho="estrela">{F.enviar}</AcaoBt>}>
      <form id="gd-avaliar" className="gd-avaliar" onSubmit={enviar}>
        <section><h3>{F.itens}</h3><p>{F.dica}</p>{casa.pedir.map(([nome, desenho]) => <DarNota key={nome} nome={nome} desenho={desenho} valor={itens[nome]} mudar={noItem(nome)} />)}</section>
        <section><h3>{F.casa}</h3>{criterios(casa).map((nome) => <DarNota key={nome} nome={nome} valor={lugar[nome]} mudar={noLugar(nome)} />)}</section>
        <label className="gd-avaliar__frase"><h3>{F.frase}</h3><small>{F.opcional}</small><textarea rows="3" maxLength="240" value={texto} placeholder={F.exemplo} onChange={(e) => setTexto(e.target.value)} /></label>
        <p className="gd-avaliar__falta" role="status">{falta ? F.falta : ''}</p>
        <p className="gd-meta">{F.demo}</p>
        {antes && <button type="button" className="gd-lk" onClick={() => { apagarAvaliacao(casa.id); fechar() }}>{F.apagar}</button>}
      </form>
    </Folha>
  )
}

/** O bloco da página da casa: placar, falas e o botão de avaliar. */
export function Avaliacoes({ casa, r, aoAvaliar }) {
  return (
    <section className="gd-avals" id="avaliacoes" aria-labelledby="gd-avals-t">
      <h2 id="gd-avals-t">{T.titulo}</h2>
      <Placar r={r} />
      <div className="gd-avals__falas">{r.falas.filter((f) => f.texto || f.minha).map((f) => <Fala key={f.quem} f={f} />)}</div>
      <AcaoBt tipo="fio" desenho="estrela" onClick={() => aoAvaliar(casa.id)}>{r.minha ? T.mudar : T.avaliar}</AcaoBt>
      <p className="gd-meta">{T.regra}</p>
    </section>
  )
}

/** Meu Guia: as casas com carimbo que ainda não foram avaliadas e o que a pessoa já avaliou. */
export function MinhasAvaliacoes({ visitadas, aoAvaliar }) {
  const { minhas, de } = useAvaliacoes()
  const faltam = visitadas.filter((c) => !minhas[c.id]), feitas = visitadas.filter((c) => minhas[c.id])
  return (
    <>
      {faltam.length > 0 && (
        <section className="gd-espera">
          <h2>{T.esperando}</h2>
          <ul>{faltam.map((c) => <li key={c.id}><img src={c.fotos[0].mini} alt="" loading="lazy" decoding="async" /><b>{c.nome}</b><AcaoBt tipo="fio" desenho="estrela" onClick={() => aoAvaliar(c.id)} aria-label={`${T.avaliar}: ${c.nome}`}>{T.avaliar}</AcaoBt></li>)}</ul>
        </section>
      )}
      {feitas.length > 0 && <section className="gd-minhas"><h2>{T.minhas}</h2>{feitas.map((c) => <Fala key={c.id} f={de(c).falas[0]} casa={c} />)}</section>}
    </>
  )
}
