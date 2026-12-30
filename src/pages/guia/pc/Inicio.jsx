/* A entrada do computador: uma tela larga, com o cenário inteiro, a pergunta grande na parede e a barra do balcão, onde o mouse
   num item traz o cenário dele. Descendo: as novas em fila, o que contou quem foi, a temporada, os roteiros e a prova. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, AVAL, INICIO as T } from '../../../data/conteudo/guiaApp'
import { semMovimento } from '../nucleo'
import { recentes, useAvaliacoes } from '../notas'
import { Fala } from '../Avaliacoes'
import { Acao, CartaoCasa, Ir, DET } from '../partes'
import { DaTemporada, Roteiros } from '../inicio'
import { Chave, useBalcao } from '../Balcao'

const ENQUADRA = { pc: { lado: 0.715, vaga: 0.57 }, cel: {} }

function Abertura({ endereco }) {
  const b = useBalcao(endereco, ENQUADRA)
  return (
    <section className="gd-abre gp-abre" data-claro={b.claro ? '' : undefined} aria-labelledby="gd-abre-t">
      {b.cenas}
      <h1 id="gd-abre-t">{T.titulo}</h1>
      <div className="gp-escolha">
        <Chave balcao={b} />
        <nav key={b.por} className={`gp-tipos gp-tipos--${b.por}`} aria-label={b.nav} onPointerLeave={() => b.mandar(-1)} onBlur={() => b.mandar(-1)}>
          {b.itens.map((t, i) => (
            <Ir key={t.id} tela="explorar" params={{ [b.filtro]: t.id }} className="ic-anima" style={{ '--i': i }} data-frente={i === b.i ? '' : undefined}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') b.mandar(i) }} onFocus={() => b.mandar(i)}>
              <IconeSCW nome={t.desenho} cor="currentColor" cor2={DET} tamanho={40} />{t.id}
            </Ir>
          ))}
        </nav>
      </div>
      {b.aviso}
    </section>
  )
}

/** Quatro casas por vez, com setas. */
function Novas({ casas, total, lista, alternar }) {
  const trilho = React.useRef(null)
  const [ponta, setPonta] = React.useState('inicio')
  const ler = () => { const t = trilho.current; setPonta(t.scrollLeft < 8 ? 'inicio' : t.scrollLeft > t.scrollWidth - t.clientWidth - 8 ? 'fim' : '') }
  const andar = (d) => trilho.current.scrollBy({ left: d * trilho.current.clientWidth, behavior: semMovimento() ? 'instant' : 'smooth' })
  return (
    <section className="gp-novas" aria-labelledby="gd-novas-t">
      <div className="gp-cab">
        <h2 id="gd-novas-t">{T.novas}</h2>
        <Ir tela="explorar" className="gd-lk">{APP.verTodas(total)}</Ir>
        <div className="gp-setas">
          <button type="button" aria-label={T.anterior} disabled={ponta === 'inicio'} onClick={() => andar(-1)}><IconeSCW nome="seta-esquerda" cor="currentColor" tamanho={22} /></button>
          <button type="button" aria-label={T.proxima} disabled={ponta === 'fim'} onClick={() => andar(1)}><IconeSCW nome="seta-direita" cor="currentColor" tamanho={22} /></button>
        </div>
      </div>
      <ul ref={trilho} className="gp-trilho" onScroll={ler}>{casas.map((c) => <li key={c.id}><CartaoCasa casa={c} salva={lista.includes(c.id)} alternar={alternar} sizes="23vw" /></li>)}</ul>
    </section>
  )
}

export default function Inicio({ dados, endereco, lista, alternar }) {
  const { de } = useAvaliacoes()
  return (
    <>
      <Abertura endereco={endereco} />
      <Novas casas={dados.novas.map((id) => dados.casas.find((c) => c.id === id))} total={dados.casas.length} lista={lista} alternar={alternar} />
      <section className="gp-contou" aria-labelledby="gd-contou-t">
        <h2 id="gd-contou-t">{AVAL.recentes}</h2>
        <div>{recentes(dados.casas, de, 3).map((f) => <Fala key={f.casa.id} f={f} casa={f.casa} />)}</div>
      </section>
      <DaTemporada dados={dados} />
      <Roteiros dados={dados} />
      <section className="gd-prova" aria-labelledby="gd-prova-t">
        <h2 id="gd-prova-t">{T.prova.titulo}</h2>
        <p>{T.prova.texto}</p>
        <Acao tela="como-avaliamos" desenho="avaliacao">{T.prova.botao}</Acao>
      </section>
    </>
  )
}
