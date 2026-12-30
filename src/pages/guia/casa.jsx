/* A página da casa: o que é igual no celular e no computador (fotos, contas e textos). A montagem é de cada um:
   cel/Casa.jsx e pc/Casa.jsx. Casa que saiu ou endereço errado caem em Fora.jsx. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { useMovimentoReduzido } from '../../hooks/useCrossfade'
import { APP, CASA as T, DEMO, SELO, TEMPORADA } from '../../data/conteudo/guiaApp'
import { distancia, temporadaDeHoje, diaMes, useCarimbos, dia } from './nucleo'
import { useAvaliacoes } from './notas'
import { Nota } from './Rosquinhas'
import { AcaoBt, CartaoCasa, Folha, CHOCO, DET } from './partes'
import Fora from './telas/Fora'

const minusculo = (t) => t.charAt(0).toLowerCase() + t.slice(1)
const emLista = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : l[0])

/** Abre a ficha certa: a casa, ou a tela de quem saiu ou não existe. */
export const comCasa = (Ficha) => function Casa(props) {
  const casa = props.dados.casas.find((c) => c.id === props.id)
  return casa ? <Ficha {...props} casa={casa} /> : <Fora {...props} saiu={props.dados.sairam.includes(props.id)} />
}

export function useFicha({ casa, dados, endereco }) {
  const r = useAvaliacoes().de(casa)
  const visita = useCarimbos(dados.carimbos).ultimo(casa.id)
  const [exemplo, setExemplo] = React.useState(null)
  const fechar = React.useCallback(() => setExemplo(null), [])
  const temporada = temporadaDeHoje(dados.temporadas)
  /* Chegou por "Ver como ficou": a página abre nas avaliações. */
  const verAvaliacoes = endereco.q.get('ver') === 'avaliacoes'
  React.useEffect(() => { if (verAvaliacoes) requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById('avaliacoes')?.scrollIntoView({ block: 'start' }))) }, [verAvaliacoes, r.minha])
  const ocasioes = emLista(casa.ocasioes.map(minusculo))
  return {
    r, visita, exemplo: setExemplo, temporada,
    daEpoca: temporada?.itens.filter((i) => i.casa === casa.id) || [],
    perto: dados.casas.filter((c) => c.id !== casa.id).map((c) => ({ c, d: distancia(casa, c) })).filter((x) => x.d <= 8).sort((a, b) => a.d - b.d).slice(0, 3),
    bom: `${ocasioes.charAt(0).toUpperCase() + ocasioes.slice(1)}. ${[casa.encomenda && !casa.ambiente.includes('Só encomenda') && T.encomenda, ...casa.ambiente.map((a) => T.ambiente[a])].filter(Boolean).join(' ')}`,
    alergia: casa.restricoes.length > 0 && `Segundo a casa, tem ${emLista(casa.restricoes.map((x) => T.restricao[x]))}. Se você tem alergia, confirme antes de pedir.`,
    carimbo: { titulo: visita ? T.carimbo.ja : T.carimbo.titulo, texto: visita ? T.carimbo.feito(dia(visita)) : T.carimbo.texto },
    folha: exemplo && <Folha titulo={DEMO.exemplo[exemplo].titulo} fechar={fechar} rodape={<AcaoBt onClick={fechar}>{DEMO.exemplo.entendi}</AcaoBt>}><p className="gd-folha__recado">{DEMO.exemplo[exemplo].texto(casa.nome)}</p></Folha>,
  }
}

/** As fotos da casa passam sozinhas, com a barrinha do tempo e a pausa. Uma foto só: fica parada. */
export function Galeria({ casa, sizes = '100vw', children }) {
  const calmo = useMovimentoReduzido()
  const [n, setN] = React.useState(0)
  const [parada, setParada] = React.useState(false)
  const total = casa.fotos.length
  const anda = !calmo && !parada
  return (
    <div className={`gd-galeria${anda ? ' is-andando' : ''}`}>
      {casa.fotos.map((f, i) => <img key={f.src} src={f.src} srcSet={`${f.mini} 600w, ${f.src} 1200w`} sizes={sizes} alt={i === n ? f.alt : ''} className={i === n ? 'is-atual' : ''} style={i === n ? { viewTransitionName: 'gd-foto' } : undefined} decoding="async" />)}
      {total > 1 && (
        <div className="gd-galeria__pe">
          {casa.fotos.map((f, i) => <button key={f.src} type="button" aria-label={`Foto ${i + 1} de ${total}`} aria-current={i === n || undefined} onClick={() => { setParada(true); setN(i) }}><span className={i < n || (i === n && !anda) ? 'is-cheia' : ''}>{i === n && anda && <i key={n} onAnimationEnd={() => setN((n + 1) % total)} />}</span></button>)}
          {!calmo && <button type="button" className="gd-pausa" aria-label={parada ? T.passar : T.pausar} onClick={() => setParada(!parada)}><IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} /></button>}
        </div>
      )}
      {children}
    </div>
  )
}

export function Compartilhar({ casa, className = 'gd-lk', soIcone = false }) {
  const [ok, setOk] = React.useState(false)
  const enviar = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: `${casa.nome} · ${APP.nome}`, url })
      else { await navigator.clipboard.writeText(url); setOk(true); setTimeout(() => setOk(false), 2200) }
    } catch { /* a pessoa desistiu de compartilhar */ }
  }
  return <button type="button" className={className} onClick={enviar}><IconeSCW nome={ok && soIcone ? 'feito' : 'compartilhar'} cor={CHOCO} cor2={DET} tamanho={soIcone ? 26 : 22} /><span className={soIcone ? 'gd-sr' : undefined} aria-live="polite">{ok ? T.copiado : T.compartilhar}</span></button>
}

export const Selos = ({ casa }) => casa.selos.length > 0 && <ul className="gd-selos">{casa.selos.map((s) => <li key={s}><IconeSCW nome={SELO[s].desenho} cor={CHOCO} cor2={DET} tamanho={26} />{SELO[s].nome}</li>)}</ul>
/** O que pedir, com a nota de cada item. */
export const QuePedir = ({ r }) => <ul className="gd-pedir">{r.pedir.map((i) => <li key={i.nome}><IconeSCW nome={i.desenho} cor={CHOCO} cor2={DET} tamanho={48} /><span>{i.nome}</span><Nota nota={i.nota} n={i.n} tamanho={24} /></li>)}</ul>
export const DaEpoca = ({ F }) => F.daEpoca.length > 0 && (
  <section>
    <h2>{F.temporada.naCasa}</h2>
    <ul className="gd-pedir">{F.daEpoca.map((i) => <li key={i.nome}><IconeSCW nome={F.temporada.desenho} cor={CHOCO} cor2={DET} tamanho={48} /><span>{i.nome}{i.ate && <small>{TEMPORADA.ate(diaMes(i.ate))}</small>}</span></li>)}</ul>
  </section>
)
export const Perto = ({ F, linha, lista, alternar }) => F.perto.length > 0 && (
  <section className="gd-perto">
    <h2>{T.perto}</h2>
    <ul className={linha ? 'gd-linhas' : 'gd-tres'}>{F.perto.map(({ c, d }) => <li key={c.id}><CartaoCasa casa={c} linha={linha} dist={d} salva={lista.includes(c.id)} alternar={alternar} sizes="30vw" /></li>)}</ul>
  </section>
)
