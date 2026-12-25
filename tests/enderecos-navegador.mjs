/*
 * Endereços e menu no navegador: os antigos continuam caindo onde caíam, o que não existe mostra a página
 * certa, o Voltar funciona, e o menu do celular abre, leva e fecha. Nada sai para o banco.
 *   SCW_DIST=<pasta> node tests/enderecos-navegador.mjs · SCW_BASE=http://localhost:3000 node tests/enderecos-navegador.mjs
 */
import { abrirTeste } from './apoio-navegador.mjs'

const { confere, pagina, parada, terminar } = await abrirTeste('Endereços', 5239)
/* A classe do body é a cor da página, e três endereços pegam a cor de outra: o registro, a não encontrada e Apoiar. */
const rotaDo = (p) => p.evaluate(() => (document.querySelector('.scw-cena--bandeja') ? 'nao-encontrada' : document.querySelector('.pp-formulario-privacidade') && location.pathname.startsWith('/quero-participar') ? 'registro' : document.body.className.match(/route-([\w-]+)/)?.[1]))
/* A edição só abre em desenvolvimento e na prévia; no build ela cai na Home (as flags não mudam aqui). */
const EDICAO = process.env.SCW_BASE ? 'cartoon' : 'home'

const ENDERECOS = [
  ['/festival', 'home'], ['/mapa', 'home'], ['/rota', 'home'], ['/participantes', 'home'], ['/lovers/mapa', 'home'], ['/vencedores', 'home'], ['/cartoon', EDICAO], ['/cartoon/combos/mr-cupcake-confeitaria', EDICAO],
  ['/#/contato', 'contato'], ['/#/participar/marcas', 'participar'], ['/historico-sweet-awards', 'historico-awards'], ['/apoiar', 'participar'],
  ['/edicoes/2022', 'edicoes'], ['/sweet-awards/2022', 'historico-awards'], ['/curiosidades/casas/bolomania', 'curiosidades'], ['/guia-da-docura', 'guia'],
  ['/quero-participar/', 'registro'], ['/privacidade', 'legal'], ['/isto-nao-existe', 'nao-encontrada'], ['/lixo/qualquer/coisa', 'nao-encontrada'],
]
async function enderecos(lista) {
  for (const [rota, certa] of lista) {
    const p = await pagina([1440, 900], rota)
    const r = await rotaDo(p)
    confere(r === certa, `${rota}: abriu ${r}, era ${certa}`)
    await p.context().close()
  }
}

async function menuCelular(tela) {
  const p = await pagina(tela, '/')
  const mais = p.locator('.pp-abas [aria-haspopup=dialog]')
  await mais.tap()
  await p.waitForSelector('.pp-folha__portas a')
  await p.evaluate(() => Promise.all(document.querySelector('.pp-folha').getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {}))))
  await p.waitForTimeout(300)
  const m = await p.evaluate(() => { const f = document.querySelector('.pp-folha'), r = f.getBoundingClientRect(); return { portas: f.querySelectorAll('.pp-folha__portas :is(a, button)').length, baixo: [...f.querySelectorAll('a, button')].filter((e) => e.getClientRects().length && e.getBoundingClientRect().height < 43.5).length, cabe: r.top >= 0 && r.bottom <= innerHeight + 1, foco: f.contains(document.activeElement) } })
  confere(m.portas === 8 && !m.baixo && m.cabe && m.foco, `${tela}: a folha do menu ${JSON.stringify(m)}`)
  await p.locator('.pp-folha__fechar').tap()
  await p.waitForSelector('.pp-folha', { state: 'detached' }).catch(() => confere(false, `${tela}: o X não fechou a folha`))
  await mais.tap()
  await p.locator('.pp-folha__portas a[href*="curiosidades"]').tap()
  await p.waitForFunction(() => /route-curiosidades/.test(document.body.className)).catch(() => confere(false, `${tela}: a porta não levou a Curiosidades`))
  await p.waitForTimeout(500)
  confere(!(await p.locator('.pp-folha').count()) && await p.evaluate(() => scrollY) === 0, `${tela}: a folha ficou aberta ou a página não abriu no topo`)
  /* Barra de baixo e Voltar. */
  await p.locator('.pp-abas a.scw-aba').nth(1).tap()
  await p.waitForFunction(() => /route-edicoes/.test(document.body.className)).catch(() => confere(false, `${tela}: a barra não levou a Edições`))
  await p.goBack()
  await p.waitForFunction(() => /route-curiosidades/.test(document.body.className)).catch(() => confere(false, `${tela}: o Voltar não voltou`))
  await p.context().close()
}

async function guia(tela) {
  const p = await pagina(tela, '/guia-da-docura')
  confere(await rotaDo(p) === 'guia' && await p.locator('main h1').count() === 1, `${tela}: o Guia da Doçura não abriu`)
  await p.context().close()
  const q = await pagina(tela, '/')
  const subir = q.locator('.pp-rodape__subir')
  await q.locator('.pp-rodape').evaluate((b) => { b.scrollIntoView({ block: 'end', behavior: 'instant' }) })
  if (await subir.isVisible()) { // no celular não existe: o topo está a um toque na barra
    await subir.click()
    await parada(q, 'main')
    confere(await q.evaluate(() => scrollY) < 4, `${tela}: "Voltar ao topo" não voltou`)
  }
  confere(await q.locator('.pp-rodape__portas a').count() >= 7, `${tela}: rodapé sem as páginas`)
  await q.context().close()
}

const meio = Math.ceil(ENDERECOS.length / 2)
await terminar(async () => {
  await Promise.all([enderecos(ENDERECOS.slice(0, meio)), enderecos(ENDERECOS.slice(meio)), menuCelular([390, 664])])
  await Promise.all([menuCelular([320, 568]), guia([1440, 900]), guia([390, 664])])
}, 'Endereços antigos e novos, menu do celular, rodapé e Voltar')
