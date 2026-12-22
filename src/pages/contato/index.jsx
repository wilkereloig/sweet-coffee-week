/*
 * PÁGINA INSTITUCIONAL — "Contato" (22/12/2026). Um caminho só: escolher o
 * assunto → ver as respostas dele → escrever ali mesmo, com o assunto preenchido.
 *
 *   01 Abertura     — os seis assuntos, com foto, e a busca
 *   02 Respostas    — as perguntas do assunto e, ao lado, a mensagem
 *   03 Quem realiza — a F2 Experience, no sistema visual dela (Wilker 15/12)
 *
 * Casca global (App.jsx); a cor da página (magenta) vem de `body.route-contato`.
 */
import React from 'react'
import '../../styles/scw-contato.css'
import FAQ_DADOS from '../../data/faqCentral'
import { Realizadora } from '../../components/blocos/Realizadora'
import { ASSUNTOS } from '../../data/conteudo/contato'
import { buscarRespostas, respostasDoAssunto } from './respostas'
import { rolarPara } from './rolar'
import { Abertura } from './secoes/Abertura'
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

const verRespostas = () => requestAnimationFrame(() => rolarPara('ctt-respostas', 'ctt-respostas-titulo'))

export function ContatoPage() {
  const [id, setId] = React.useState(null)
  const [tema, setTema] = React.useState(null)
  const [busca, setBusca] = React.useState('')
  useSchemaFaq()

  const assunto = ASSUNTOS.find((a) => a.id === id) || null
  const escolher = (novo) => {
    setId(novo)
    setTema(ASSUNTOS.find((a) => a.id === novo)?.cats?.[0] || null)
    setBusca('')
    verRespostas()
  }

  return (
    <div className="scw-pg scw-pg--contato">
      <Abertura assunto={busca.trim() ? null : id} escolher={escolher} busca={busca} mudarBusca={setBusca} verBusca={verRespostas} />
      <Respostas
        assunto={assunto}
        tema={tema}
        mudarTema={setTema}
        busca={busca}
        limparBusca={() => setBusca('')}
        lista={busca.trim() ? buscarRespostas(busca) : respostasDoAssunto(assunto, tema)}
      />
      <Realizadora id="ctt-f2" comContato />
    </div>
  )
}

export default ContatoPage
