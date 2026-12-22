/*
 * PÁGINA INSTITUCIONAL — "Contato". Função: resolver a dúvida e, quando ela não
 * se resolve, encaminhar o contato para a porta certa.
 *
 *   01 Abertura   — Herói B2; a busca é a ação principal, escrever é a segunda
 *   02 Quem é você? — Portas B18 na cor da página; cada uma abre um assunto
 *   03 Dúvidas    — central de perguntas por assunto (faqCentral.js)
 *   04 Mensagem   — triagem ("Antes de escrever") + formulário, lado a lado
 *   05 Quem realiza — a F2 Experience, no sistema visual dela (Wilker 15/12)
 *
 * Blocos do sistema desde 15/12/2026; a faixa de palavras saiu (como no resto do site).
 *
 * O estado da central mora aqui porque a busca (uma só, no herói), as portas e
 * o "Ver dúvidas de suporte" da triagem escrevem nele.
 *
 * Casca (cabeçalho, rodapé, abas) é global (App.jsx); a cor da página (magenta)
 * vem de `body.route-contato` → `--scw-pagina`/`--scw-heroi`.
 */
import React from 'react'
import '../../styles/scw-contato.css'
import FAQ_DADOS from '../../data/faqCentral'
import { Portas } from '../../components/blocos/Portas'
import { Realizadora } from '../../components/blocos/Realizadora'
import { heroPhotos } from '../../data/imageLibrary'
import { QUEM } from '../../data/conteudo/contato'
import { useCentralDuvidas } from './useCentralDuvidas'
import { rolarPara } from './rolar'
import { Abertura } from './secoes/Abertura'
import { Duvidas } from './secoes/Duvidas'
import { Mensagem } from './secoes/Mensagem'

/* Schema FAQPage — da MESMA fonte que a tela, com todas as perguntas (inclusive as
   que a lista ainda não mostrou: "Mostrar mais" é apresentação, não conteúdo). */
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

const [provar, casa, marca, problema] = heroPhotos('contatoPortas')
const FOTOS_PORTAS = { provar, casa, marca, problema }

export function ContatoPage() {
  const central = useCentralDuvidas()
  useSchemaFaq()

  // Triagem → um assunto da central (ex.: "Ver dúvidas de suporte").
  const verAssunto = (id) => {
    central.escolherCat(id)
    requestAnimationFrame(() => rolarPara('ctt-resultados', 'ctt-resultados-titulo'))
  }

  return (
    <>
      <Abertura central={central} />
      <Portas
        id="ctt-quem-titulo"
        titulo={QUEM.titulo}
        desenho="pessoas"
        par
        pagina
        portas={QUEM.portas.map((p) => ({
          ...p, cor: 'scw-bt--claro', foto: FOTOS_PORTAS[p.id], href: '#ctt-resultados',
          aoClicar: (e) => { e.preventDefault(); verAssunto(p.cat) },
        }))}
      />
      <Duvidas central={central} />
      <Mensagem verAssunto={verAssunto} />
      <Realizadora id="ctt-f2" comContato />
    </>
  )
}

export default ContatoPage
