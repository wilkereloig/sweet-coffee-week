/*
 * Curiosidades no navegador: no celular tudo se lê descendo o dedo (sem carta para virar,
 * carrossel ou lista escondida); no computador, cartas que viram e a casa escolhida ao lado da busca.
 * E o teste inteiro, da primeira pergunta à nota.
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
    const pos = [...document.querySelectorAll('.pp-cur-lugares li, .pp-cur-resto li')].map((e) => e.getBoundingClientRect())
    const secoes = [...document.querySelectorAll('.pp-cur [data-tela]')].map((e) => e.getBoundingClientRect())
    return {
      historias: [...document.querySelectorAll('.pp-cur-lidas > li')].filter((li) => [...li.querySelectorAll('h2, h3, .pp-cur-lidas__resposta, .pp-cur-lidas__texto, a')].filter(vis).length === 4).length,
      faixas: document.querySelectorAll('.pp-cur :is(.scw-faixa, .scw-faixa-controle, [role=tab], .pp-cur-trilho)').length, posicoes: pos.length,
      encavaladas: pos.filter((r, i) => i && r.top < pos[i - 1].bottom - 15 && r.left < pos[i - 1].right - 1).length, // 14 px = a entrada da lista
      invade: secoes.filter((r, i) => i && r.top < secoes[i - 1].bottom - 1).length,
    }
  })
  confere(m.historias === 12, `${tela}: ${m.historias} de 12 histórias abertas`)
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
  confere(await p.locator('.pp-cur-carta').count() === 12 && !(await p.locator('.pp-cur-lidas, .pp-cur-pares').count()), `${tela}: o computador perdeu as cartas ou o trilho`)
  await p.waitForTimeout(700)
  await p.locator('.pp-cur-carta__frente').first().click()
  await p.waitForTimeout(900)
  confere(await p.evaluate(() => { const v = document.querySelector('.pp-cur-carta__verso'); return getComputedStyle(v).visibility === 'visible' && v.contains(document.activeElement) }), `${tela}: a carta não virou`)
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

/* O convite responde a primeira; as outras nove em /teste; a nota no fim, que recomeça. */
async function teste(tela) {
  const p = await pagina(tela, '/curiosidades')
  await p.locator('.pp-cur-convite .pp-cur-jogo__opcoes button').first().click()
  await p.locator('.pp-cur-convite .pp-cur-jogo__fim button').click()
  await p.waitForSelector('.pp-cur-teste')
  confere(!(await p.locator('.pp-cur[data-leitura]').count()), `${tela}: o teste entrou no modo leitura`)
  for (let i = 1; i < 10; i++) {
    const antes = await p.textContent('h1')
    await p.locator('.pp-cur-jogo__opcoes button').first().click()
    const fim = p.locator('.pp-cur-jogo__fim button')
    await fim.waitFor()
    const caixa = await fim.evaluate((b) => { const r = b.getBoundingClientRect(); return [Math.round(r.bottom), innerHeight, document.documentElement.scrollWidth - innerWidth] })
    confere(caixa[0] <= caixa[1] && caixa[2] <= 0, `${tela}: pergunta ${i + 1}, o botão ficou a ${caixa}`)
    await fim.click()
    await p.waitForFunction((t) => document.querySelector('h1').textContent !== t, antes)
  }
  confere(await p.locator('.pp-cur-nota__valor b').count() === 1, `${tela}: a nota não apareceu`)
  await geral(p, `${tela} nota`)
  await p.locator('.pp-cur-nota__acoes button.pp-link').click()
  await p.waitForSelector('.pp-cur-jogo').catch(() => confere(false, `${tela}: não recomeça`))
  await p.goBack()
  await p.waitForSelector('.pp-cur[data-leitura]').catch(() => confere(false, `${tela}: o Voltar não trouxe a página`))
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
  confere(await q.locator('.pp-cur-teste').count() === 1, `${tela}: o link do teste não abre nele`)
  await q.context().close()
}

await terminar(async () => {
  await Promise.all([celular([320, 568]), celular([390, 664]), computador([1440, 810]), teste([390, 664])])
  await Promise.all([celular([768, 1024]), computador([1024, 768]), teste([1366, 650]), links([390, 664]), links([1440, 900])])
}, 'Curiosidades: leitura no celular, telas no computador, busca, teste e links')
