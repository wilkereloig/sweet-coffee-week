/* A entrada do celular: o cenário, a pergunta na parede e a rosquinha para girar com o dedo. Descendo: as novas, o que
   contou quem foi, a temporada, os roteiros e como a casa entra no Guia. Nada de "aberto agora": horário quem diz é a casa. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { CardGaleria } from '../../../components/blocos/CardGaleria'
import { APP, AVAL, INICIO as T, TIPO } from '../../../data/conteudo/guiaApp'
import { ir, irAte, link } from '../nucleo'
import { recentes, useAvaliacoes } from '../notas'
import { Fala } from '../Avaliacoes'
import { Acao, Coracao, Ir, CHOCO, DET } from '../partes'
import { DaTemporada, Roteiros } from '../inicio'
import { LogoGuia } from '../Logo'
import { Chave, useBalcao } from '../Balcao'
import { Roda } from './Roda'

const ENQUADRA = { pc: {}, cel: {} }

function Abertura({ dados, endereco }) {
  const b = useBalcao(endereco, ENQUADRA)
  const daVez = (i) => link('explorar', { [b.filtro]: b.itens[i].id })
  return (
    <section className="gd-abre gc-abre" data-claro={b.claro ? '' : undefined} aria-labelledby="gd-abre-t">
      {b.cenas}
      <div className="gc-abre__alto">
        <LogoGuia escuro={!b.claro} />
        <Ir tela="explorar" params={{ foco: 1 }} className="gc-redondo ic-anima" aria-label={APP.procurar}><IconeSCW nome="busca" cor={CHOCO} cor2={DET} tamanho={26} /></Ir>
      </div>
      <h1 id="gd-abre-t">{T.titulo}</h1>
      <div className="gc-abre__balcao">
        <Chave balcao={b} />
        <Roda nome={`${b.nav}. ${T.roda}`} itens={b.itens} frente={b.i} aoEscolher={b.escolher} aoAbrir={(i) => irAte(daVez(i))}>{(i) => {
          const item = b.itens[i], n = dados.casas.filter((c) => b.tem(c).includes(item.id)).length
          return <Ir tela="explorar" params={{ [b.filtro]: item.id }} className="gc-roda__centro" aria-label={T.verLista(n, item)}><small>{T.ver}</small><b key={n}>{n}</b><span>{T.quantas(n, item)}</span></Ir>
        }}</Roda>
      </div>
      {b.aviso}
    </section>
  )
}

/** Um card só; as casas passam sozinhas nele, e tocar na foto abre a da vez. */
function Novas({ casas, total, lista, alternar }) {
  const itens = casas.map((c) => ({
    casa: c, src: c.fotos[0].mini, srcSet: `${c.fotos[0].mini} 600w, ${c.fotos[0].src} 1200w`, alt: c.fotos[0].alt,
    nome: c.nome, nota: `${c.tipo} · ${c.bairro}`, icone: <IconeSCW nome={TIPO[c.tipo].desenho} cor="#FEF0DD" cor2="#FDBB1A" tamanho={52} />,
  }))
  return (
    <section className="gc-secao gc-novas" aria-labelledby="gd-novas-t">
      <h2 id="gd-novas-t">{T.novas}</h2>
      <CardGaleria itens={itens} nome={T.novas} aoAbrir={(n) => ir('casa', { id: casas[n].id })} abrir={(x) => T.abrirCasa(x.nome)} acao={(x) => <Coracao key={x.casa.id} casa={x.casa} salva={lista.includes(x.casa.id)} alternar={alternar} />} />
      <Acao tela="explorar" desenho="vitrine">{APP.verTodas(total)}</Acao>
    </section>
  )
}

export default function Inicio({ dados, endereco, lista, alternar }) {
  const { de } = useAvaliacoes()
  return (
    <>
      <Abertura dados={dados} endereco={endereco} />
      <Novas casas={dados.novas.map((id) => dados.casas.find((c) => c.id === id))} total={dados.casas.length} lista={lista} alternar={alternar} />
      <section className="gc-secao gc-contou" aria-labelledby="gd-contou-t">
        <h2 id="gd-contou-t">{AVAL.recentes}</h2>
        {recentes(dados.casas, de, 3).map((f) => <Fala key={f.casa.id} f={f} casa={f.casa} />)}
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
