/*
 * PÁGINAS PARA O GOOGLE E AS BUSCAS DE IA (23/12/2026).
 *
 * O site é montado por JavaScript, e a maioria das IAs (e parte dos buscadores)
 * lê só o HTML. Aqui cada endereço público ganha, no fim do build, um HTML
 * próprio: título, descrição, canônico, dados estruturados e o texto da página.
 * O React substitui esse texto ao abrir; ele só aparece para quem ficou sem
 * JavaScript. Tudo sai dos mesmos dados do site: nada é escrito só para robô.
 *
 * Saídas em dist/: _p/*.html (ver os rewrites do vercel.json), index.html
 * (Home), sitemap.xml e llms.txt. Teste: tests/busca.test.mjs.
 */
import { EDICOES, detalhe } from '../../src/pages/edicoes/acervo.js'
import { AWARDS_DADOS } from '../../src/data/handoff/awardsData.js'
import { CARTAS } from '../../src/data/conteudo/curiosidades.js'
import { ABERTURA, COMO } from '../../src/data/conteudo/home.js'
import { CASAS, MARCAS_PG, PASSOS, FORMATOS } from '../../src/data/conteudo/queroParticipar.js'
import { BREVE } from '../../src/data/conteudo/guia.js'
import { festivalFacts } from '../../src/data/festivalFacts.js'
import FAQ from '../../src/data/faqCentral.js'
import { CONTATO_EMAIL, INSTAGRAM_URL } from '../../src/config/channels.js'
import { canonicoDe, metaForPath } from '../../src/lib/pageMeta.js'

export const ORIGEM = 'https://www.sweetcoffeeweek.com.br'
/* Dia da última revisão do conteúdo: mudar quando o texto ou os dados mudarem. */
export const REVISTO = '2026-12-23'

const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const p = (t) => (t ? `<p>${esc(t)}</p>` : '')
const h = (n, t) => `<h${n}>${esc(t)}</h${n}>`
const ul = (l) => `<ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul>`
const a = (href, t) => `<a href="${esc(href)}">${esc(t)}</a>`
const junta = (t) => (typeof t === 'string' ? t : t.antes + t.destaque + t.depois)

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
/** "22 de julho a 01 de agosto de 2021" → ['2021-07-22', '2021-08-01'] */
export function datas(periodo) {
  const m = /^(\d+)(?: de (\S+))? a (\d+) de (\S+) de (\d{4})$/.exec(periodo)
  if (!m) throw new Error(`busca: período fora do formato: ${periodo}`)
  const dia = (d, mes) => `${m[5]}-${String(MESES.indexOf(mes) + 1).padStart(2, '0')}-${d.padStart(2, '0')}`
  return [dia(m[1], m[2] || m[4]), dia(m[3], m[4])]
}

const pergunta = (id) => {
  const q = FAQ.perguntas.find((x) => x.id === id)
  if (!q) throw new Error(`busca: pergunta ${id} não existe na central`)
  return q
}
const perguntas = (lista) => lista.map((q) => h(3, q.p) + q.r.map(p).join('')).join('')
const ldFaq = (lista) => ({ '@type': 'FAQPage', mainEntity: lista.map((q) => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.r.join(' ') } })) })

const ORG = {
  '@type': 'Organization', '@id': `${ORIGEM}/#festival`, name: 'Sweet & Coffee Week', alternateName: ['SCW', 'Sweet and Coffee Week'],
  url: `${ORIGEM}/`, logo: `${ORIGEM}/favicon-512-maskable.png`, foundingDate: '2016', email: CONTATO_EMAIL, sameAs: [INSTAGRAM_URL],
  founder: { '@type': 'Person', name: 'Eline Eulália' }, parentOrganization: { '@type': 'Organization', name: 'F2 Experience' },
  areaServed: { '@type': 'City', name: 'Natal, Rio Grande do Norte, Brasil' },
}
const SITE = { '@type': 'WebSite', '@id': `${ORIGEM}/#site`, name: 'Sweet & Coffee Week', url: `${ORIGEM}/`, inLanguage: 'pt-BR', publisher: { '@id': ORG['@id'] } }
const SERIE = { '@type': 'EventSeries', '@id': `${ORIGEM}/#edicoes`, name: 'Sweet & Coffee Week', url: `${ORIGEM}/edicoes`, organizer: { '@id': ORG['@id'] } }
const evento = (e) => {
  const [inicio, fim] = datas(e.periodo)
  return {
    '@type': 'FoodEvent', name: `Sweet & Coffee Week ${e.tema} (${e.ano})`, url: `${ORIGEM}/edicoes/${e.code}`, startDate: inicio, endDate: fim,
    eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: 'Casas participantes em Natal', address: { '@type': 'PostalAddress', addressLocality: 'Natal', addressRegion: 'RN', addressCountry: 'BR' } },
    ...(e.capa?.src && { image: ORIGEM + e.capa.src }), organizer: { '@id': ORG['@id'] }, superEvent: { '@id': SERIE['@id'] },
  }
}
const trilha = (...passos) => ({ '@type': 'BreadcrumbList', itemListElement: [['/', 'Início'], ...passos].map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGEM + href })) })

const LUGAR = ['', '1º lugar', '2º lugar', '3º lugar']
const TRILHA = { sweet_lovers: 'Sweet Lovers', juri_tecnico: 'Júri Técnico' }
/* Só diz quem avaliou quando a edição teve mais de um grupo. */
const podios = (ed) => ed.cats.map((c) => h(3, TRILHA[c.trilha] && new Set(ed.cats.map((x) => x.trilha)).size > 1 ? `${c.nome}, ${TRILHA[c.trilha]}` : c.nome) + ul(c.pod.filter((x) => x.nomes?.length).map((x) => esc(`${LUGAR[x.pos] || x.pos}: ${x.nomes.join(', ')}`)))).join('')
const listaEdicoes = () => ul(EDICOES.slice().reverse().map((e) => `${a(`/edicoes/${e.code}`, `${e.tema} (${e.ano})`)}: ${esc(e.periodo)}, ${e.n} casas`))

/** Todos os endereços públicos do site: { rota, arquivo, corpo, ld, foto } */
export function paginas() {
  const da = (cats) => FAQ.perguntas.filter((q) => cats.includes(q.cat))
  const sobre = ['o-que-e-o-sweet-coffee-week', 'como-funciona-o-festival', 'quem-idealizou-o-festival', 'quando-acontece-a-proxima-edicao', 'preciso-comprar-ingresso', 'o-que-e-o-sweet-awards'].map(pergunta)
  const casas = da(['participacao'])
  const guia = BREVE.perguntas.map((q) => ({ p: q.pergunta, r: q.resposta }))
  const marcas = ['como-patrocinar-ou-apoiar', 'tipos-de-parceria', 'uso-da-marca-do-festival'].map(pergunta)
  const f = festivalFacts
  const lista = [
    { rota: '/', titulo: junta(ABERTURA.titulo), corpo:
      p(ABERTURA.lead) + p('Quando tem Sweet & Coffee Week, Natal vira a cidade mais doce do Brasil.')
      + h(2, COMO.titulo) + COMO.passos.map((x) => h(3, x.titulo) + p(x.texto)).join('')
      + h(2, 'O festival em números') + p(`Totais das ${f.editions.value} edições, de 2016 a 2026.`) + ul([f.combosSold.label + ' vendidos', f.revenue.label + ' movimentados nas casas', `${f.participations.value} combos autorais criados`].map(esc))
      + h(2, 'As edições') + listaEdicoes() + h(2, 'Perguntas sobre o festival') + perguntas(sobre),
    ld: [SERIE, ldFaq(sobre)] },
    { rota: '/edicoes', titulo: 'As edições do Sweet & Coffee Week', corpo: p(`${f.editions.value} edições em Natal, de 2016 a 2026, cada uma com o seu tema.`) + listaEdicoes(),
      ld: [SERIE, { '@type': 'ItemList', itemListElement: EDICOES.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: `${e.tema} (${e.ano})`, url: `${ORIGEM}/edicoes/${e.code}` })) }, trilha(['/edicoes', 'Edições'])] },
    ...EDICOES.map((e) => {
      const d = detalhe(e.code)
      const premio = AWARDS_DADOS.edicoes.find((x) => x.code === e.code)
      const n = d.narrativa || {}
      return { rota: `/edicoes/${e.code}`, titulo: `Sweet & Coffee Week ${e.tema} (${e.ano})`, foto: e.capa?.src, corpo:
        p(`${e.periodo}, em Natal, com ${e.n} casas participantes.`) + [n.lead, n.marco, n.curiosidade, n.legado].map(p).join('')
        + (d.participantes?.length ? h(2, 'Casas participantes') + ul(d.participantes.map(esc)) : '')
        + (premio ? h(2, `Sweet Awards ${e.tema}`) + podios(premio) : '')
        + p('Outras edições:') + listaEdicoes(),
      ld: [SERIE, evento(e), trilha(['/edicoes', 'Edições'], [`/edicoes/${e.code}`, e.tema])] }
    }),
    { rota: '/sweet-awards', titulo: 'Sweet Awards: os vencedores de cada edição', corpo: pergunta('o-que-e-o-sweet-awards').r.map(p).join('')
      + AWARDS_DADOS.edicoes.slice().reverse().map((e) => `<h2>${a(`/sweet-awards/${e.code}`, `${e.tema} (${e.code.slice(0, 4)})`)}</h2>${podios(e)}`).join(''),
    ld: [trilha(['/sweet-awards', 'Sweet Awards'])] },
    ...AWARDS_DADOS.edicoes.map((e) => ({ rota: `/sweet-awards/${e.code}`, titulo: `Vencedores do Sweet Awards ${e.tema} (${e.code.slice(0, 4)})`, foto: EDICOES.find((x) => x.code === e.code)?.capa?.src,
      corpo: p(`Premiação da edição ${e.tema}, ${e.periodo}, em Natal.`) + podios(e) + `<p>${a(`/edicoes/${e.code}`, `Ver a edição ${e.tema}`)}</p>`,
      ld: [trilha(['/sweet-awards', 'Sweet Awards'], [`/sweet-awards/${e.code}`, e.tema])] })),
    { rota: '/curiosidades', titulo: 'Curiosidades do Sweet & Coffee Week', corpo: CARTAS.itens.map((c) => h(2, c.pergunta) + p(c.titulo) + p(c.texto)).join(''), ld: [trilha(['/curiosidades', 'Curiosidades'])] },
    { rota: '/curiosidades/teste', titulo: 'Quanto você conhece do festival?', corpo: p('Dez perguntas sobre dez anos de Sweet & Coffee Week, com a sua nota no fim.'), ld: [trilha(['/curiosidades', 'Curiosidades'], ['/curiosidades/teste', 'Teste'])] },
    { rota: '/participar', titulo: 'Participe das próximas edições', corpo: ul([a('/participar/casas', 'Tenho uma casa'), a('/participar/marcas', 'Quero patrocinar ou apoiar')]), ld: [trilha(['/participar', 'Quero participar'])] },
    { rota: '/participar/casas', titulo: junta(CASAS.titulo), corpo: p(CASAS.lead) + h(2, PASSOS.titulo) + PASSOS.lista.map((x) => h(3, x.titulo) + p(x.texto)).join('') + h(2, 'Perguntas de quem tem uma casa') + perguntas(casas),
      ld: [ldFaq(casas), trilha(['/participar', 'Quero participar'], ['/participar/casas', 'Casas'])] },
    { rota: '/participar/marcas', titulo: junta(MARCAS_PG.titulo), corpo: p(MARCAS_PG.lead) + perguntas(marcas), ld: [ldFaq(marcas), trilha(['/participar', 'Quero participar'], ['/participar/marcas', 'Marcas'])] },
    { rota: '/quero-participar', titulo: 'Registre o interesse da sua casa', corpo: p('Cafeteria, doceria, confeitaria ou restaurante com vontade de fazer parte das próximas edições do Sweet & Coffee Week. São sete perguntas.'), ld: [trilha(['/participar', 'Quero participar'], ['/quero-participar', 'Registrar interesse'])] },
    { rota: '/contato', titulo: 'Contato do Sweet & Coffee Week', corpo: `<p>${a(`mailto:${CONTATO_EMAIL}`, CONTATO_EMAIL)} · ${a(INSTAGRAM_URL, 'Instagram')}</p>` + perguntas(FAQ.perguntas), ld: [ldFaq(FAQ.perguntas), trilha(['/contato', 'Contato'])] },
    { rota: '/guia-da-docura', titulo: `Guia da Doçura: ${BREVE.titulo.join(' ').toLowerCase()}`, corpo: p(BREVE.lead.join(' ')) + h(2, BREVE.como.titulo) + BREVE.como.lista.map((x) => h(3, x.titulo) + p(x.texto)).join('') + h(2, 'Perguntas') + perguntas(guia), ld: [ldFaq(guia), trilha(['/guia-da-docura', 'Guia da Doçura'])] },
    ...['privacidade', 'cookies', 'termos', 'uso-de-imagem'].map((r) => ({ rota: `/${r}`, titulo: metaForPath(`/${r}`).title.split(' | ')[0], corpo: p(metaForPath(`/${r}`).description), ld: [], legal: true })),
  ]
  return lista.map((x) => {
    if (canonicoDe(x.rota) !== x.rota) throw new Error(`busca: ${x.rota} não é o endereço canônico`)
    return { ...x, ...metaForPath(x.rota), arquivo: x.rota === '/' ? 'index.html' : `_p/${x.rota.slice(1).replace(/\//g, '--')}.html` }
  })
}

const MENU = [['/', 'O festival'], ['/edicoes', 'Edições'], ['/curiosidades', 'Curiosidades'], ['/sweet-awards', 'Sweet Awards'], ['/participar', 'Quero participar'], ['/contato', 'Contato'], ['/guia-da-docura', 'Guia da Doçura']]
/* O texto espera 4 s para aparecer: com JavaScript, o site já tomou o lugar dele. */
const CSS = '<style>.busca{visibility:hidden;animation:busca 1ms 4s forwards!important;max-width:760px;margin:0 auto;padding:32px 24px;color:#3D1308;font:400 17px/1.55 system-ui,sans-serif}.busca h1{font-size:34px;line-height:1.1}.busca a{color:#3D1308;text-decoration:underline}@keyframes busca{to{visibility:visible}}</style>'

const troca = (html, regra, novo) => {
  if (!regra.test(html)) throw new Error(`busca: index.html mudou, não achei ${regra}`)
  return html.replace(regra, () => novo)
}
export function montar(html, pg) {
  const url = ORIGEM + pg.rota
  const foto = pg.foto ? ORIGEM + pg.foto : null
  let s = troca(html, /<title>[^<]*<\/title>/, `<title>${esc(pg.title)}</title>\n<link rel="canonical" href="${url}" />`)
  const meta = (atributo, nome, valor) => { s = troca(s, new RegExp(`<meta ${atributo}="${nome}" content="[^"]*" ?/?>`), `<meta ${atributo}="${nome}" content="${esc(valor)}" />`) }
  meta('name', 'description', pg.description)
  for (const [at, pre] of [['property', 'og'], ['name', 'twitter']]) {
    meta(at, `${pre}:title`, pg.title); meta(at, `${pre}:description`, pg.description)
    if (foto) meta(at, `${pre}:image`, foto)
  }
  meta('property', 'og:url', url)
  if (foto) s = s.replace(/<meta property="og:image:(width|height)"[^>]*>\n?/g, '')
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORG, SITE, ...pg.ld] }).replace(/</g, '\\u003c')
  s = troca(s, /<\/head>/, `<script type="application/ld+json">${ld}</script>\n${CSS}\n</head>`)
  const nav = `<nav>${MENU.map(([r, t]) => a(r, t)).join(' · ')}</nav>`
  return troca(s, /<div id="root"><\/div>/, `<div id="root"><main class="busca">${h(1, pg.titulo)}${pg.corpo}${nav}<p>Realização: F2 Experience.</p></main></div>`)
}

export const sitemap = (lista) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${lista.map((x) => x.rota).map((r) => `  <url><loc>${ORIGEM}${r}</loc><lastmod>${REVISTO}</lastmod></url>`).join("\n")}\n</urlset>\n`

export function llms(lista) {
  const linha = (x) => `- [${x.titulo}](${ORIGEM}${x.rota}): ${x.description}`
  const ed = (x) => /^\/(edicoes|sweet-awards)\/./.test(x.rota)
  return `# Sweet & Coffee Week\n\n> ${pergunta('o-que-e-o-sweet-coffee-week').r[0]}\n\nIdealizado pela jornalista e diretora criativa Eline Eulália. Realização: F2 Experience. Instagram: ${INSTAGRAM_URL}\n\n## Páginas\n\n${lista.filter((x) => !ed(x) && !x.legal).map(linha).join('\n')}\n\n## Edições\n\n${EDICOES.map((e) => `- [${e.tema} (${e.ano})](${ORIGEM}/edicoes/${e.code}): ${e.periodo}, ${e.n} casas participantes`).join('\n')}\n\n## Vencedores do Sweet Awards\n\n${AWARDS_DADOS.edicoes.map((e) => `- [Sweet Awards ${e.tema}](${ORIGEM}/sweet-awards/${e.code})`).join('\n')}\n`
}
