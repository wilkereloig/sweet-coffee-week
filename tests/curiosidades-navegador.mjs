/*
 * Curiosidades no navegador: o jogo na abertura (passa sozinho, espera na pausa, a nota no fim), as doze
 * histórias em objetos que abrem a folha, e a casa escolhida ao lado da lista. No celular, tudo se lê
 * descendo o dedo, sem carrossel nem lista escondida.
 *   SCW_DIST=<pasta> node tests/curiosidades-navegador.mjs · SCW_BASE=http://localhost:3000 node tests/curiosidades-navegador.mjs
 */
import { abrirTeste } from './apoio-navegador.mjs'

const { confere, pagina, parada, geral, terminar } = await abrirTeste('Curiosidades', 5237)

/* As fileiras de combos: foto inteira (sem corte) e mesma altura em cada fileira. No trilho, só a foto
   mais larga que a janela dele pode perder um pouco dos lados, para caber de uma vez. */
const grade = () => {
  const ruins = []
  document.querySelectorAll('.pp-cur-pares ul, .pp-cur-trilho > ul').forEach((ul, i) => {
    const cx = [...ul.querySelectorAll('.pp-cur-combo__foto')].map((f) => f.getBoundingClientRect())
    if (Math.max(...cx.map((c) => c.height)) - Math.min(...cx.map((c) => c.height)) > 2) ruins.push(`fileira ${i} desigual`)
    if (ul.closest('.pp-cur-pares') && cx.length > 1 && Math.abs(cx.at(-1).right - ul.getBoundingClientRect().right) > 2) ruins.push(`fileira ${i} não fecha a largura`)
    ul.querySelectorAll('.pp-cur-combo__foto:not([data-tema]) img').forEach((im) => { const c = im.getBoundingClientRect(); if (im.naturalWidth && !(ul.closest('.pp-cur-trilho') && c.width > ul.clientWidth * .85) && Math.abs(c.width / c.height - im.naturalWidth / im.naturalHeight) > .03) ruins.push(`foto cortada na fileira ${i}`) })
  })
  return ruins
}
const nomeDaCasa = (p, alvo) => p.waitForFunction((r) => new RegExp(r).test(document.querySelector('.pp-cur-ficha h3')?.textContent), alvo)

async function celular(tela) {
  const p = await pagina(tela, '/curiosidades')
  await geral(p, `${tela}`)
  const m = await p.evaluate(() => {
    const vis = (e) => e.getBoundingClientRect().height > 1 && getComputedStyle(e).visibility !== 'hidden'
    const pos = [...document.querySelectorAll('.pp-cur-mais__lista li')].map((e) => e.getBoundingClientRect())
    const secoes = [...document.querySelectorAll('.pp-cur [data-tela]')].map((e) => e.getBoundingClientRect())
    return {
      historias: [...document.querySelectorAll('.pp-cur-objetos button')].filter(vis).length,
      faixas: document.querySelectorAll('.pp-cur :is(.scw-faixa, .scw-faixa-controle, [role=tab], .pp-cur-trilho)').length, posicoes: pos.length,
      encavaladas: pos.filter((r, i) => i && r.top < pos[i - 1].bottom - 15 && r.left < pos[i - 1].right - 1).length, // 14 px = a entrada da lista
      invade: secoes.filter((r, i) => i && r.top < secoes[i - 1].bottom - 1).length,
    }
  })
  confere(m.historias === 12, `${tela}: ${m.historias} de 12 histórias à vista`)
  confere(m.posicoes === 10 && !m.encavaladas, `${tela}: quem mais participou fora da lista ${JSON.stringify(m)}`)
  confere(!m.faixas && !m.invade, `${tela}: carrossel ou seção que invade a outra ${JSON.stringify(m)}`)
  /* Buscar e escolher: a lista rola para baixo, fecha ao tocar e a casa aparece à vista. */
  for (const [termo, nome] of [['maestro', 'Maestro'], ['adocee', 'Adocee'], ['bocaditos', 'Bocaditos']]) {
    await p.locator('#pp-cur-busca').tap()
    await p.waitForTimeout(350)
    confere(await p.locator('.pp-cur-busca__painel').evaluate((e) => getComputedStyle(e).visibility === 'visible' && e.scrollHeight > e.clientHeight && e.scrollWidth <= e.clientWidth), `${tela}: a lista de casas não abriu rolando para baixo`)
    await p.fill('#pp-cur-busca', termo)
    await p.locator('.pp-cur-busca__lista button').first().tap()
    await nomeDaCasa(p, nome).catch(() => confere(false, `${tela}: escolher "${termo}" não trocou a casa`))
    await p.waitForTimeout(400)
    const e = await p.evaluate(() => { const c = document.querySelector('.pp-cur-ficha header').getBoundingClientRect(); return { topo: Math.round(c.top), tela: innerHeight, painel: document.querySelector('.pp-cur-busca__painel').offsetHeight, url: location.pathname } })
    confere(e.topo > 0 && e.topo < e.tela && !e.painel && e.url.startsWith('/curiosidades/casas/'), `${tela}: depois de escolher "${termo}" ${JSON.stringify(e)}`)
    const g = await p.evaluate(grade)
    confere(!g.length, `${tela}: criações de ${nome}: ${g.join(', ')}`)
  }
  await p.context().close()
}

async function computador(tela) {
  const p = await pagina(tela, '/curiosidades')
  await geral(p, `${tela}`)
  confere(await p.locator('.pp-cur-objetos button').count() === 12 && !(await p.locator('.pp-cur-pares, .pp-cur-mais').count()), `${tela}: o computador perdeu as histórias ou ganhou lista do celular`)
  confere(await p.locator('.pp-cur-busca__lista .is-lugar-1').count() === 1, `${tela}: a lista não abre por quem mais participou`)
  await p.locator('.pp-cur-busca__ordem [role=tab]').nth(1).click()
  await p.waitForFunction(() => !document.querySelector('.pp-cur-busca__lista .pp-cur-pos')).catch(() => confere(false, `${tela}: a ordem de A a Z não entrou`))
  await p.fill('#pp-cur-busca', 'maestro')
  await p.locator('.pp-cur-busca__lista button').first().click()
  await nomeDaCasa(p, 'Maestro').catch(() => confere(false, `${tela}: a busca não trocou a casa`))
  await p.waitForTimeout(400)
  const g = await p.evaluate(grade)
  confere(!g.length, `${tela}: criações: ${g.join(', ')}`)
  await p.fill('#pp-cur-busca', 'xyzxyz')
  confere(await p.locator('.pp-cur-busca .pp-estado').count() === 1, `${tela}: busca sem resultado não avisa`)
  await p.context().close()
}

const pergunta = (p) => p.textContent('.pp-cur-fala h2')
const mudou = (p, antes, tempo = 10000) => p.waitForFunction((t) => document.querySelector('.pp-cur-fala h2').textContent !== t, antes, { timeout: tempo }).then(() => true, () => false)
/* A resposta inteira na tela, sem encostar na barra dos passos nem passar da largura. */
const cabe = (p) => p.evaluate(() => {
  const r = (s) => document.querySelector(s).getBoundingClientRect()
  const texto = r('.pp-cur-resposta p'), botao = r('.pp-cur-seguir'), cena = document.querySelector('.pp-cur-mesa')?.getBoundingClientRect(), base = document.querySelector('.scw-abas')?.offsetHeight || 0
  const barra = innerWidth > 900 ? r('.pp-cur-passos ol').top : innerHeight - base, topo = innerWidth > 900 ? r('.pp-cur-opcoes').bottom : r('.pp-cur-pergunta').bottom
  const erros = []
  if (texto.bottom > barra + 1 || botao.bottom > barra + 1) erros.push(`passa do pé (${Math.round(Math.max(texto.bottom, botao.bottom) - barra)} px)`)
  if (r('.pp-cur-resposta b').top < topo - 1) erros.push(`encosta em cima (${Math.round(topo - r('.pp-cur-resposta b').top)} px)`)
  if (innerWidth <= 900 && texto.bottom > botao.top + 1) erros.push('o texto entra no botão')
  if (innerWidth <= 900 && cena && botao.bottom > cena.top + cena.height * .2) erros.push('o botão cobre a cena')
  if (document.documentElement.scrollWidth > innerWidth) erros.push('mais larga que a tela')
  return erros
})
/* As dez, sempre na opção que não é a certa (é a resposta mais comprida); a nota no fim, que recomeça. */
async function jogo(tela) {
  const p = await pagina(tela, '/curiosidades')
  for (let i = 0; i < 10; i++) {
    const antes = await pergunta(p)
    await p.locator('.pp-cur-opcoes button').nth(i % 2 ? 0 : 1).click()
    await p.locator('.pp-cur-seguir .scw-bt').waitFor()
    await p.waitForTimeout(tela[0] > 900 ? 500 : 1700)
    const e = await cabe(p)
    confere(!e.length, `${tela}: pergunta ${i + 1}, resposta: ${e.join(', ')}`)
    await p.locator('.pp-cur-seguir .scw-bt').click()
    confere(await mudou(p, antes), `${tela}: a pergunta ${i + 1} não passou no botão`)
  }
  confere(await p.locator('.pp-cur-nota__valor b').count() === 1, `${tela}: a nota não apareceu`)
  await p.waitForTimeout(900)
  await geral(p, `${tela} nota`)
  await p.locator('.pp-cur-nota__acoes button.pp-link').click()
  await p.waitForSelector('.pp-cur-abre').catch(() => confere(false, `${tela}: não recomeça`))
  await p.context().close()
}
/* Respondeu: passa sozinho depois de um tempo; na pausa, espera; com movimento reduzido, só no clique. */
async function sozinho(tela) {
  const p = await pagina(tela, '/curiosidades')
  let antes = await pergunta(p)
  await p.locator('.pp-cur-opcoes button').first().click()
  await p.mouse.move(2, 2)
  confere(!(await mudou(p, antes, 2500)), `${tela}: a resposta sumiu antes de dar para ler`)
  confere(await mudou(p, antes, 8000), `${tela}: não passou sozinho para a próxima pergunta`)
  antes = await pergunta(p)
  await p.locator('.pp-cur-opcoes button').first().click()
  await p.locator('.pp-cur-seguir .pp-controle').click()
  await p.mouse.move(2, 2)
  confere(!(await mudou(p, antes, 7000)), `${tela}: a pausa não segurou a pergunta`)
  await p.context().close()
}
async function parado(tela) {
  const p = await pagina(tela, '/curiosidades', { reducedMotion: 'reduce' })
  const antes = await pergunta(p)
  await p.locator('.pp-cur-opcoes button').first().click()
  await p.waitForSelector('.pp-cur-seguir .scw-bt')
  confere(!(await p.locator('.pp-cur-tempo').count()) && !(await mudou(p, antes, 6900)), `${tela}: movimento reduzido passou sozinho`)
  await p.context().close()
}
/* A folha: abre no objeto tocado, anda para a próxima, fecha no Esc e devolve o foco. */
async function historias(tela) {
  const p = await pagina(tela, '/curiosidades')
  await p.locator('.pp-cur-objetos button').nth(3).click()
  const folha = p.locator('.pp-cur-folha')
  await folha.waitFor()
  await p.waitForTimeout(700)
  const um = await folha.locator('h2').textContent()
  confere(await folha.evaluate((e) => { const r = e.getBoundingClientRect(); return r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 && e.scrollWidth <= e.clientWidth && e.contains(document.activeElement) }), `${tela}: a folha não coube ou ficou sem o foco`)
  await geral(p, `${tela} folha`)
  await folha.locator('.scw-bt').click()
  await p.waitForFunction((t) => document.querySelector('.pp-cur-folha h2').textContent !== t, um).catch(() => confere(false, `${tela}: a próxima história não veio`))
  await p.keyboard.press('Escape')
  await folha.waitFor({ state: 'detached' }).catch(() => confere(false, `${tela}: a folha não fechou no Esc`))
  confere(await p.evaluate(() => [...document.querySelectorAll('.pp-cur-objetos button')].indexOf(document.activeElement)) === 4, `${tela}: o foco não voltou ao objeto`)
  await p.context().close()
}

/* Endereço que alguém recebeu: cai na casa e no teste. */
async function links(tela) {
  const p = await pagina(tela, '/curiosidades/casas/bolomania')
  await nomeDaCasa(p, 'Bolomania').catch(() => confere(false, `${tela}: o link da casa abriu outra`))
  await p.waitForTimeout(700)
  const y = await parada(p, '#casas')
  confere(Math.abs(y) < 60, `${tela}: o link da casa parou a ${y}px`)
  await p.context().close()
  const q = await pagina(tela, '/curiosidades/teste')
  confere(await q.locator('.pp-cur-abre').count() === 1 && Math.abs(await parada(q, '#teste')) < 4, `${tela}: o link do teste não abre no jogo`)
  await q.context().close()
}

/* Uma parte só: `node tests/curiosidades-navegador.mjs jogo`. Sem argumento, todas. */
const PARTES = {
  pagina: () => Promise.all([celular([320, 568]), celular([390, 664]), celular([768, 1024]), computador([1440, 810]), computador([1024, 768])]),
  jogo: () => Promise.all([jogo([390, 664]), jogo([375, 553]), jogo([1366, 640]), jogo([1024, 768]), jogo([1440, 810])]),
  tempo: () => Promise.all([sozinho([390, 664]), sozinho([1440, 810]), parado([390, 664])]),
  historias: () => Promise.all([historias([390, 664]), historias([375, 553]), historias([1440, 810]), links([390, 664]), links([1440, 900])]),
}
await terminar(async () => {
  for (const parte of PARTES[process.argv[2]] ? [process.argv[2]] : Object.keys(PARTES)) await PARTES[parte]()
}, 'Curiosidades: jogo, histórias, casas e links, no celular e no computador')
