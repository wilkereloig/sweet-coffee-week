/*
 * PÁGINA INSTITUCIONAL — "Contato" (24/12/2026). Um caminho só: escolher o
 * assunto e ver as respostas dele na mesma tela → escrever, com o assunto já
 * preenchido.
 *
 *   01 Central      — os assuntos, a busca e as respostas (Abertura + Respostas)
 *   02 Mensagem     — o balão com o formulário
 *   03 Quem realiza — a F2 Experience, no sistema visual dela (Wilker 15/12)
 *
 * Celular (24/12/2026): Lida.jsx no lugar da central, tudo lido de cima a baixo.
 *
 * Casca global (App.jsx); a cor da página (magenta) vem de `body.route-contato`.
 */
import React from 'react'
import '../../styles/scw-contato.css'
import '../../styles/telas/contato.css'
import '../../styles/telas/contato-celular.css'
import FAQ_DADOS from '../../data/faqCentral'
import { Realizadora } from '../../components/blocos/Realizadora'
import { useMidia } from '../../components/blocos/useMidia'
import { ASSUNTOS, PEDIDO_GUIA } from '../../data/conteudo/contato'
import { buscarRespostas, respostasDoAssunto } from './respostas'
import { semEncaixe } from '../../hooks/semEncaixe'
import { Abertura } from './secoes/Abertura'
import { Lida } from './secoes/Lida'
import { Mensagem } from './secoes/Mensagem'
import { Respostas } from './secoes/Respostas'

/* Schema FAQPage — da MESMA fonte que a tela, com todas as perguntas (inclusive as
   que a tela ainda não mostrou). */
function useSchemaFaq() {
  React.useEffect(() => {
    const anterior = document.getElementById('faq-schema')
    if (anterior) anterior.remove()
    const tag = document.createElement('script')
    tag.type = 'application/ld+json'
    tag.id = 'faq-schema'
    tag.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_DADOS.perguntas.map((q) => ({
        '@type': 'Question',
        name: q.p,
        acceptedAnswer: { '@type': 'Answer', text: (q.r || []).join(' ') },
      })),
    })
    document.head.appendChild(tag)
    return () => tag.remove()
  }, [])
}

/* Enter na busca: o resultado já está na tela; só o foco vai para ele. */
const verRespostas = () => document.getElementById('ctt-respostas-titulo')?.focus({ preventScroll: true })

/* Um link pode chegar com o assunto escolhido (`?assunto=casa`) e, do Guia, com o
   pedido começado (`&guia`): a página abre direto na mensagem. */
const lerPedido = () => {
  const q = new URLSearchParams(window.location.search)
  const a = ASSUNTOS.find((x) => x.id === q.get('assunto'))
  return a ? { id: a.id, tema: a.cats?.[0] || null, texto: q.has('guia') ? PEDIDO_GUIA : '' } : null
}

export function ContatoPage() {
  const [pedido] = React.useState(lerPedido)
  const [id, setId] = React.useState(pedido?.id || null)
  const [tema, setTema] = React.useState(pedido?.tema || null)
  const [busca, setBusca] = React.useState('')
  const celular = useMidia('(max-width: 900px)')
  useSchemaFaq()
  /* Depois do salto ao topo que o roteador dá ao trocar de página. */
  React.useEffect(() => {
    if (!pedido) return
    const quadro = requestAnimationFrame(() => {
      semEncaixe()
      document.getElementById('mensagem')?.scrollIntoView({ behavior: 'instant', block: 'start' })
      document.getElementById('ctt-form-titulo')?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(quadro)
  }, [pedido])

  const assunto = ASSUNTOS.find((a) => a.id === id) || null
  const escolher = (novo) => {
    setId(novo)
    setTema(ASSUNTOS.find((a) => a.id === novo)?.cats?.[0] || null)
    setBusca('')
  }

  return (
    <div className="scw-pg scw-pg--contato" data-leitura="">
      {celular ? <Lida assunto={assunto} escolher={escolher} busca={busca} mudarBusca={setBusca} /> : <section id="ctt-assuntos" className="ctt-central" data-tela="" aria-labelledby="ctt-titulo" data-mo-fora>
        <Abertura assunto={busca.trim() ? null : id} escolher={escolher} busca={busca} mudarBusca={setBusca} verBusca={verRespostas} />
        <Respostas
          aba={!busca.trim() && id ? `ctt-aba-${id}` : null}
          assunto={assunto}
          tema={tema}
          mudarTema={setTema}
          busca={busca}
          limparBusca={() => setBusca('')}
          lista={busca.trim() ? buscarRespostas(busca) : respostasDoAssunto(assunto, tema)}
        />
      </section>}
      <Mensagem assunto={assunto} comeco={pedido?.texto} />
      <Realizadora id="ctt-f2" comContato />
    </div>
  )
}

export default ContatoPage
