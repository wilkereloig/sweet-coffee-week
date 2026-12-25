/*
 * Quero participar no navegador: a escolha, as duas páginas e o caminho até cada formulário.
 *   … participar-navegador.mjs telas | caminhos  (uma parte só)
 * O registro das casas tem teste próprio (registro-navegador.mjs). NENHUMA proposta chega ao banco.
 *   SCW_DIST=<pasta> node tests/participar-navegador.mjs · SCW_BASE=http://localhost:3000 node tests/participar-navegador.mjs
 */
import { abrirTeste } from './apoio-navegador.mjs'

const { confere, falhas, pagina, parada, geral, terminar } = await abrirTeste('Quero participar', 5217)

/* Texto que passa da caixa que o recorta. */
const cortados = () => {
  const fora = []
  document.querySelectorAll('.scw-pg :is(h1, h2, h3, p, dt, dd, b, strong, .scw-bt)').forEach((e) => {
    const r = e.getBoundingClientRect()
    if (r.width < 2 || getComputedStyle(e).visibility === 'hidden' || e.closest('[inert], .scw-sr')) return
    for (let a = e.parentElement; a && !a.matches('.scw-pg'); a = a.parentElement) {
      const o = getComputedStyle(a).overflowX
      if (/auto|scroll/.test(o)) return
      const q = a.getBoundingClientRect()
      if (o !== 'visible' && (r.right > q.right + 1 || r.bottom > q.bottom + 1 || r.left < q.left - 1)) { fora.push(e.textContent.trim().slice(0, 30)); return }
    }
    /* Mede as letras: ícone que gira na ponta do botão não é texto cortado. */
    if (getComputedStyle(e).display === 'inline') return
    const letras = document.createRange(); letras.selectNodeContents(e)
    const t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT)
    while (t.nextNode()) { if (!t.currentNode.data.trim() || t.currentNode.parentElement.closest('.scw-sr')) continue; letras.selectNodeContents(t.currentNode); if (letras.getBoundingClientRect().right > r.right + 2) { fora.push(e.textContent.trim().slice(0, 30)); return } }
  })
  return fora
}
/* A escolha: os dois lados inteiros na primeira tela, sem encostar na logo, e a metade toda leva ao caminho dela. */
const escolha = () => {
  const erros = [], r = (e) => e.getBoundingClientRect(), bate = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
  const barra = document.querySelector('.scw-abas'), chao = barra && r(barra).height && innerWidth <= 900 ? r(barra).top : innerHeight, logo = r(document.querySelector('.scw-header :is(img, svg)'))
  document.querySelectorAll('.qp-porta').forEach((m) => {
    const b = m.querySelector('.scw-bt'), h = m.querySelector('h2'), g = r(m), nome = h.textContent.trim(), rota = b.getAttribute('href')
    if (r(b).bottom > chao + 1) erros.push(`"${nome}": botão abaixo da primeira tela (${Math.round(r(b).bottom)} de ${Math.round(chao)})`)
    if (bate(r(h), logo)) erros.push(`"${nome}": título em cima da logo`)
    if (r(b).height < 44) erros.push(`"${nome}": botão menor que o toque`)
    for (const [x, y] of [[.5, .5], [.9, .35], [.2, .8]]) { const q = document.elementFromPoint(g.left + g.width * x, Math.min(g.top + g.height * y, chao - 6)); if (!q?.closest(`a[href="${rota}"]`) && !q?.closest('.scw-header, .cookie-consent')) erros.push(`"${nome}": a metade não leva ao caminho em ${x},${y} (${q?.className})`) }
  })
  return erros
}
async function telas([w, h, reduz]) {
  await Promise.all(['', '/casas', '/marcas'].map(async (r) => {
    const p = await pagina([w, h], `/participar${r}`, { reducedMotion: reduz ? 'reduce' : undefined })
    await p.waitForTimeout(600)
    const rot = `${w}×${h}${reduz ? ' reduzido' : ''} /participar${r}`
    await geral(p, rot)
    const fora = await p.evaluate(cortados)
    confere(!fora.length, `${rot}: texto cortado: ${fora.join(' | ')}`)
    if (!r) for (const f of await p.evaluate(escolha)) falhas.push(`${rot}: ${f}`)
    await p.context().close()
  }))
}

const rota = (p) => new URL(p.url()).pathname
const foco = async (p) => { await p.waitForTimeout(150); return String(await p.evaluate(() => [document.activeElement?.tagName, scrollY])) }
const vistos = (p, sel) => p.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.getClientRects().length && !e.closest('[inert]') && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).opacity !== '0').length, sel)

async function casas(tela) {
  const p = await pagina(tela, '/participar'), cel = tela[0] <= 900
  await p.locator('.qp-porta--casas .scw-bt').click()
  await p.waitForSelector('.pp-casas')
  confere(rota(p) === '/participar/casas' && await foco(p) === 'H1,0', `${tela}: a porta das casas levou a ${rota(p)}, foco e topo ${await foco(p)}`)
  confere(!(await p.locator('.pp-form, .scw-creditos').count()), `${tela}: conteúdo de marca na página das casas`)
  confere(await p.locator('.pp-casas .scw-bt[href="/quero-participar/#formulario"]').count() >= 2, `${tela}: botão de registro fora do formulário`)
  await p.goBack()
  await p.waitForSelector('.qp-entrada').catch(() => falhas.push(`${tela}: voltar não trouxe a escolha`))
  await p.goForward()
  await p.waitForSelector('.pp-casas')
  confere(await vistos(p, '.pp-casas-passos :is(li, article) p') === 4, `${tela}: passo com texto escondido`)
  confere(!(await p.locator('.pp-casas :is([role=tab], .scw-faixa, .scw-faixa-controle)').count()), `${tela}: aba ou carrossel na página das casas`)
  const dados = await p.evaluate(() => ({ fotos: document.querySelectorAll('.pp-casas-numeros img').length, n: [...document.querySelectorAll('.pp-casas-numeros li')].map((e) => /\d/.test(e.textContent)) }))
  confere(!dados.fotos && dados.n.length === 3 && dados.n.every(Boolean), `${tela}: números com foto ou vazios ${JSON.stringify(dados)}`)
  confere(await vistos(p, '.pp-casas-lado li') === 6, `${tela}: falta item no que fica com cada um`)
  /* O link da abertura para nos passos. No celular ele sai: a tela seguinte já vem depois. */
  if (!cel) {
    await p.locator('.scw-larga a[href*="#passos"]').click()
    await p.waitForTimeout(300)
    const y = await parada(p, '#passos')
    confere(Math.abs(y) < 4, `${tela}: o link dos passos parou a ${y}px`)
  }
  /* Dúvidas: uma aberta por vez; a fechada sai do teclado. */
  const bt = p.locator('.pp-casas-duvidas button')
  for (let i = 0; i < await bt.count(); i++) {
    if (await bt.nth(i).getAttribute('aria-expanded') !== 'true') await bt.nth(i).click()
    await p.waitForTimeout(450)
    await p.evaluate(() => Promise.all(document.querySelector('.pp-casas-duvidas').getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {}))))
    confere(await vistos(p, '.pp-casas-dobra p') === 1, `${tela}: dúvida ${i + 1} não abriu sozinha`)
    const fora = await p.evaluate(cortados)
    confere(!fora.length, `${tela}: dúvida ${i + 1} cortada: ${fora.join(' | ')}`)
  }
  /* Depoimentos: tocar em outro troca (computador) ou abre junto (celular). */
  const falas = p.locator('.pp-casas-falas h3 button')
  await falas.nth(1).click()
  await p.waitForTimeout(400)
  confere(await p.locator('.pp-casas-falas [aria-expanded=true]').count() === (cel ? 2 : 1), `${tela}: depoimento não abriu`)
  await p.locator('.pp-casas-troca a').click()
  await p.waitForSelector('.pp-marcas')
  confere(rota(p) === '/participar/marcas' && await foco(p) === 'H1,0', `${tela}: a troca levou a ${rota(p)}, ${await foco(p)}`)
  await p.context().close()
}

async function marcas(tela) {
  const p = await pagina(tela, '/participar/marcas')
  confere(!(await p.locator('.pp-casas-registro, .pp-casas-passos').count()), `${tela}: conteúdo de casa na página das marcas`)
  confere(/Patrocinar ou apoiar/.test(await p.title()), `${tela}: título da aba "${await p.title()}"`)
  for (const [lista, n] of [['num', 3], ['onde', 4], ['casos', 4]]) {
    await p.locator(`.pp-marcas-${lista}__lista`).evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await p.waitForTimeout(900) // a entrada da seção
    const v = await vistos(p, `.pp-marcas-${lista}__lista > li`)
    confere(v === n, `${tela}: ${lista} mostra ${v} de ${n}`)
  }
  confere(!(await p.locator('.pp-marcas :is([role=tab], .scw-faixa, .scw-faixa-controle)').count()), `${tela}: aba ou carrossel na página das marcas`)
  confere(await p.evaluate(() => { const s = [...document.querySelectorAll('.pp-marcas > section')].map((e) => e.getBoundingClientRect()); return s.every((r, i) => !i || r.top >= s[i - 1].bottom - 1) }), `${tela}: uma seção passa por cima da outra`)
  /* A proposta inteira à vista: vazia não vai, a falha guarda o texto, o envio confirma na tela. */
  const enviar = p.locator('.pp-form button[type=submit]')
  confere(await vistos(p, '.pp-form :is(input, select, textarea)') === 7, `${tela}: campo da proposta escondido`)
  await p.waitForTimeout(3100) // a porta recusa envio em menos de 3 s
  await enviar.click()
  await p.waitForTimeout(150)
  confere(await p.locator('.pp-form [aria-invalid=true]').count() >= 3 && !p.enviados.length, `${tela}: proposta vazia não foi barrada`)
  confere(await p.evaluate(() => document.activeElement?.id) === 'marcas-nome', `${tela}: o erro não levou o foco ao primeiro campo`)
  await p.fill('#marcas-nome', 'Teste'); await p.fill('#marcas-empresa', 'Empresa Teste'); await p.fill('#marcas-email', 'teste@example.com')
  p.resposta = 500
  await enviar.click()
  await p.waitForSelector('.pp-form .pp-aviso').catch(() => falhas.push(`${tela}: a falha do envio não avisa`))
  confere(await p.inputValue('#marcas-empresa') === 'Empresa Teste', `${tela}: a falha apagou o que foi escrito`)
  p.resposta = 200
  await enviar.click()
  await p.waitForSelector('.pp-marcas-prop[data-enviado]')
  await p.waitForTimeout(400)
  const ok = await p.evaluate(() => { const r = document.getElementById('marcas-proposta').getBoundingClientRect(); return [r.top >= 0 && r.bottom <= innerHeight, document.activeElement.id] })
  confere(ok[0] && ok[1] === 'marcas-proposta', `${tela}: a confirmação ficou fora da tela ou sem foco ${ok}`)
  confere(p.enviados.at(-1)?.formulario === 'apoio', `${tela}: a proposta foi para "${p.enviados.at(-1)?.formulario}"`)
  await p.context().close()
}

await terminar(async () => {
  /* Duas partes, para rodar lado a lado: `telas` e `caminhos`. Sem argumento, as duas. */
  const parte = process.argv[2]
  if (parte !== 'telas') {
    await Promise.all([casas([390, 664]), casas([1440, 900]), marcas([1440, 900])])
    await Promise.all([marcas([390, 664]), casas([375, 553])])
  }
  if (parte !== 'caminhos') for (const par of [[[1440, 900], [390, 664]], [[1024, 768], [390, 844, true]], [[768, 1024], [1366, 650]], [[320, 568], [1920, 1080]]]) await Promise.all(par.map(telas))
}, 'Quero participar: três telas em oito tamanhos e os dois caminhos')
