// Título e descrição dinâmicos por rota (hash routing).
// Melhora a aba do navegador e deixa os relatórios do GA4 legíveis
// (cada página com page_title próprio em vez de tudo igual).
//
// Observação: previews de compartilhamento social (WhatsApp/Instagram/Facebook)
// leem o HTML estático e NÃO executam JS — esses crawlers usam as meta tags
// fixas de index.html, não as definidas aqui.

import { CENAS } from '../data/conteudo/edicoes.js'
import { CARTOON_PUBLICA, ENTRADA_PRINCIPAL } from '../edicao/config.js'

const BASE = 'Sweet & Coffee Week'

// Retorna { title, description } para um caminho (sem o '#').
export function metaForPath(path) {
  const p = path || '/'

  const edicao = /^\/edicoes\/([^/?#]+)/.exec(p)
  const cena = edicao && CENAS.find((c) => c.code === edicao[1])
  if (cena)
    return { title: `${BASE} ${cena.tema} (${cena.code.slice(0, 4)}): fotos, casas e vencedores`, description: `A edição ${cena.tema} do Sweet & Coffee Week, em Natal/RN: a história do tema, as fotos dos combos e as casas participantes.` }
  /* Só com a edição no ar. Encerrada (16/11/2026), /cartoon/* mostra a Home:
     título e descrição são os dela — nada de datas de campanha vencida. */
  if (CARTOON_PUBLICA && (p === '/cartoon' || p.startsWith('/cartoon/')))
    return { title: `Cartoon · 5 a 15 de novembro | ${BASE}`, description: 'A edição Cartoon do Sweet & Coffee Week: as casas participantes, os combos e onde encontrar cada uma, de 5 a 15 de novembro em Natal.' }
  if (p.startsWith('/edicoes'))
    return { title: `As 17 edições do ${BASE}, de 2016 a 2026`, description: 'Veja a linha do tempo das edições do Sweet & Coffee Week, com temas, períodos, participantes e memórias do festival desde 2016.' }
  if (p.startsWith('/curiosidades/teste'))
    return { title: `Quanto você conhece do festival? | ${BASE}`, description: 'Dez perguntas sobre dez anos de Sweet & Coffee Week, com a sua nota no fim.' }
  if (p.startsWith('/curiosidades'))
    return { title: `Curiosidades do ${BASE}, o festival de doces e cafés de Natal`, description: 'As histórias que pouca gente conhece do Sweet & Coffee Week, o que cada casa já criou em cada edição e um teste para saber quanto você conhece do festival.' }
  if (p.startsWith('/guia-da-docura'))
    return { title: `Guia da Doçura: docerias e cafés do Rio Grande do Norte | ${BASE}`, description: 'O guia de doce, café e bolo do Sweet & Coffee Week. Toda casa passa por uma prova antes de entrar. As primeiras ainda não entraram.' }
  const premiada = /^\/sweet-awards\/([^/?#]+)/.exec(p)
  const cenaPremiada = premiada && CENAS.find((c) => c.code === premiada[1])
  if (cenaPremiada)
    return { title: `Vencedores do Sweet Awards ${cenaPremiada.tema} (${cenaPremiada.code.slice(0, 4)}) | ${BASE}`, description: `Quem venceu o Sweet Awards na edição ${cenaPremiada.tema} do Sweet & Coffee Week: 1º, 2º e 3º lugares de cada categoria, com foto.` }
  if (p.startsWith('/sweet-awards') || p.startsWith('/historico-sweet-awards'))
    return { title: `Sweet Awards: os melhores combos de cada edição | ${BASE}`, description: 'Quem venceu o Sweet Awards em cada edição do Sweet & Coffee Week: 1º, 2º e 3º lugares de cada categoria, com a foto do que foi premiado.' }
  if (p.startsWith('/participar/casas'))
    return { title: `Minha casa no festival | Quero participar | ${BASE}`, description: 'O que a sua cafeteria, doceria, confeitaria ou restaurante ganha ao participar do Sweet & Coffee Week, como funciona e como registrar o interesse.' }
  if (p.startsWith('/participar/marcas'))
    return { title: `Patrocinar ou apoiar | Quero participar | ${BASE}`, description: 'Onde a sua marca aparece no Sweet & Coffee Week, o que outras empresas já fizeram e como enviar uma proposta de patrocínio ou apoio.' }
  if (p.startsWith('/participar'))
    return { title: `Quero participar | Casas e marcas nas próximas edições do ${BASE}`, description: 'Cafeterias, docerias, confeitarias e restaurantes registram o interesse em participar das próximas edições do Sweet & Coffee Week. Marcas conhecem os formatos de patrocínio e apoio.' }
  if (p.startsWith('/quero-participar'))
    return { title: `Registre o interesse da sua casa | ${BASE}`, description: 'Cafeteria, doceria, confeitaria ou restaurante com vontade de fazer parte das próximas edições do Sweet & Coffee Week? São sete perguntas.' }
  if (p.startsWith('/nao-encontrada'))
    return { title: `Página não encontrada | ${BASE}`, description: 'Este endereço mudou ou não existe.' }
  if (p.startsWith('/privacidade'))
    return { title: `Política de Privacidade | ${BASE}`, description: 'Como o Sweet & Coffee Week trata os dados enviados nos formulários e a análise de acesso, e como pedir acesso, correção ou exclusão.' }
  if (p.startsWith('/cookies'))
    return { title: `Política de Cookies | ${BASE}`, description: 'O que o site do Sweet & Coffee Week guarda no seu navegador e como aceitar, recusar ou mudar a sua escolha.' }
  if (p.startsWith('/uso-de-imagem'))
    return { title: `Uso de imagem | ${BASE}`, description: 'Fotos de pessoas no site do Sweet & Coffee Week e como pedir a retirada da sua imagem.' }
  if (p.startsWith('/termos'))
    return { title: `Termos de Uso | ${BASE}`, description: 'Regras de uso do site institucional do Sweet & Coffee Week.' }
  if (p.startsWith('/contato'))
    return { title: `Contato | ${BASE}`, description: 'Fale com a organização do Sweet & Coffee Week para dúvidas, imprensa, participação, patrocínio, parcerias e informações gerais.' }
  return { title: `${BASE} | Festival de doces e cafés em Natal/RN`, description: 'O festival gastronômico que transforma Natal na cidade mais doce do Brasil: cafeterias, docerias e restaurantes criam combos exclusivos a cada tema. Conheça as 17 edições.' }
}

// Aplica title + meta description no documento.
export function applyPageMeta(path) {
  if (typeof document === 'undefined') return
  const { title, description } = metaForPath(path)
  document.title = title
  let tag = document.querySelector('meta[name="description"]')
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', 'description')
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', description)
  let canon = document.querySelector('link[rel="canonical"]')
  if (!canon) {
    canon = document.createElement('link')
    canon.setAttribute('rel', 'canonical')
    document.head.appendChild(canon)
  }
  canon.setAttribute('href', ORIGEM + canonicoDe(path))
}

// Endereço canônico (11/11/2026, Search Console): todas as rotas servem o mesmo index.html, então sem isto o Google trata
// /cartoon como cópia de / e não escolhe sozinho entre a ficha em /participantes/<casa> e /combos/<casa>.
const ORIGEM = 'https://www.sweetcoffeeweek.com.br'
const ANTIGOS_DA_HOME = ['/cartoon', '/mapa', '/rota', '/participantes']
export function canonicoDe(path = '/') {
  const p = ('/' + String(path).replace(/^#?\/*/, '').split(/[?#]/)[0]).replace(/\/+$/, '') || '/'
  if (ANTIGOS_DA_HOME.includes(p) || p.startsWith('/lovers')) return '/'
  // Edição fora do ar (encerrada, 16/11/2026): /cartoon/* mostra a Home, então o canônico é a Home. O mesmo para
  // /festival quando a Home institucional já mora em /.
  if (!CARTOON_PUBLICA && p.startsWith('/cartoon/')) return '/'
  if (ENTRADA_PRINCIPAL !== 'cartoon' && p === '/festival') return '/'
  if (p.startsWith('/curiosidades/casas/')) return '/curiosidades' // a mesma página, aberta numa casa
  const ficha = p.match(/^\/cartoon\/participantes\/([a-z0-9-]+)$/)
  return ficha ? `/cartoon/combos/${ficha[1]}` : p
}
