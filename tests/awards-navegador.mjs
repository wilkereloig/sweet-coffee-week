/*
 * Sweet Awards no navegador: a galeria dos ganhadores. Escolher a edição mostra tudo, sem aba: uma foto por casa em 1º, nunca
 * repetida, e 1º, 2º e 3º de cada categoria. Computador: as doze edições à vista. Celular (WebKit): um botão abre a folha.
 *   SCW_DIST=<pasta> node tests/awards-navegador.mjs [--parte=computador|celular|toques]
 *   SCW_BASE=http://localhost:3000 node tests/awards-navegador.mjs
 */
import { abrirTeste } from './apoio-navegador.mjs'
import { AWARDS_DADOS } from '../src/data/handoff/awardsData.js'

const { confere, pagina, geral, terminar } = await abrirTeste('Sweet Awards', 5218)
const EDICOES = AWARDS_DADOS.edicoes.map((e) => e.code)
const nomesDe = (code) => { const e = AWARDS_DADOS.edicoes.find((x) => x.code === code); return [...new Set([...e.cats.flatMap((c) => c.pod.flatMap((p) => p.nomes)), ...(e.mencao?.nomes || [])])] }

/* O que toda edição tem que mostrar, no computador e no celular. */
async function resultado(p, onde, code) {
  /* As fotos de baixo carregam ao chegar perto delas. */
  await p.evaluate(() => document.querySelectorAll('.pp-awards img').forEach((i) => { i.loading = 'eager' }))
  await p.waitForFunction(() => [...document.querySelectorAll('.pp-awards img')].every((i) => i.complete && i.naturalWidth), null, { timeout: 20000 }).catch(() => confere(false, `${onde}: foto que não abre`))
  const r = await p.evaluate(() => {
    const T = document.querySelector('.pp-awards'), galerias = [...T.querySelectorAll('.pp-awards-galeria')]
    return {
      texto: T.textContent, abas: T.querySelectorAll('[role=tab]').length, desenho: T.querySelectorAll('canvas, .scw-cena, .ed-regua').length,
      repete: galerias.some((g) => { const s = [...g.querySelectorAll('img')].map((i) => i.currentSrc); return new Set(s).size !== s.length }),
      corta: [...T.querySelectorAll('.pp-awards-galeria img')].filter((i) => { const c = i.getBoundingClientRect(); return Math.abs(c.width / c.height - i.naturalWidth / i.naturalHeight) > 0.02 }).map((i) => i.alt),
      colocacoes: [...T.querySelectorAll('.pp-awards-colocacoes > li:not(.pp-awards-mencao)')].filter((l) => l.querySelector('.is-lugar-1')).length,
    }
  })
  const faltam = nomesDe(code).filter((n) => !r.texto.includes(n))
  const cats = AWARDS_DADOS.edicoes.find((e) => e.code === code).cats
  const listadas = ['sweet_lovers', 'juri_tecnico'].map((t) => cats.filter((c) => (c.trilha === 'juri_tecnico') === (t === 'juri_tecnico')).length).filter((n) => n > 1).reduce((a, b) => a + b, 0)
  confere(!faltam.length, `${onde}: faltam ${faltam}`)
  confere(!r.abas && !r.desenho, `${onde}: ${r.abas} abas, ${r.desenho} desenhos`)
  confere(!r.repete, `${onde}: a mesma foto duas vezes na galeria`)
  confere(!r.corta.length, `${onde}: foto cortada: ${r.corta}`)
  confere(r.colocacoes === listadas, `${onde}: ${r.colocacoes} categorias escritas, o dado tem ${listadas}`)
}

async function computador(tela, codigos) {
  const p = await pagina(tela, `/sweet-awards/${codigos[0]}`)
  for (const code of codigos) {
    const link = p.locator(`.pp-awards-edicoes a[href$="/${code}"]`)
    if (await link.getAttribute('aria-current') === null) await link.click()
    await p.waitForSelector(`.pp-awards-edicoes a[href$="/${code}"][aria-current]`)
    const r = await p.evaluate(() => {
      const L = [...document.querySelectorAll('.pp-awards-edicoes a')].map((a) => a.getBoundingClientRect()), H = document.querySelector('.pp-awards h1 [aria-hidden]').getBoundingClientRect(), M = [...document.querySelectorAll('.pp-cab a, .pp-cab button')].map((a) => a.getBoundingClientRect()).filter((m) => m.width), foto = document.querySelector('.pp-awards-galeria img').getBoundingClientRect()
      return { n: L.length, fora: L.filter((l) => l.right > innerWidth || l.bottom > innerHeight).length, monta: L.some((a, i) => L.some((b, j) => j > i && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1)), menu: !M.length || M.some((m) => H.right > m.left && H.left < m.right && H.top < m.bottom && H.bottom > m.top), foto: foto.top < innerHeight * 0.62 }
    })
    confere(r.n === 12 && !r.fora && !r.monta && !r.menu && r.foto, `${tela} ${code}: edições ${JSON.stringify(r)}`)
    await resultado(p, `${tela} ${code}`, code)
    await geral(p, `${tela} ${code}`)
  }
  await p.context().close()
}

async function toques(tela) {
  const p = await pagina(tela, '/sweet-awards/2026.2')
  /* "Escolher outra edição" volta às doze; trocar e Voltar funcionam; Super Sweet Lovers só na Cartoon. */
  confere(await p.locator('#super-sweet-lovers').count() === 1, `${tela}: sem Super Sweet Lovers na Cartoon`)
  await p.locator('.pp-awards-pe .pp-link').click()
  await p.waitForFunction(() => scrollY < 2).catch(() => confere(false, `${tela}: não voltou às edições`))
  await p.locator('.pp-awards-edicoes a[href$="/2025"]').click()
  await p.waitForSelector('.pp-awards-edicoes a[href$="/2025"][aria-current]')
  confere(await p.locator('#super-sweet-lovers').count() === 0, `${tela}: Super Sweet Lovers fora da Cartoon`)
  await p.goBack()
  await p.waitForSelector('.pp-awards-edicoes a[href$="/2026.2"][aria-current]').catch(() => confere(false, `${tela}: o Voltar não desfez a troca`))
  await p.goto(p.url().replace(/\/sweet-awards.*/, '/sweet-awards#super-sweet-lovers'))
  await p.reload()
  await p.waitForFunction(() => Math.abs(document.querySelector('#super-sweet-lovers')?.getBoundingClientRect().top ?? 99) < 4).catch(() => confere(false, `${tela}: o endereço dos Super Sweet Lovers não chega neles`))
  await p.context().close()
}

async function celular(tela, codigos) {
  const p = await pagina(tela, `/sweet-awards/${codigos[0]}`)
  for (const [i, code] of codigos.entries()) {
    if (i) {
      /* O botão da edição segue à vista do começo ao rodapé (Wilker, 26/12): cada troca sai de um ponto da página. */
      await p.evaluate((k) => { const s = [...document.querySelectorAll('.pp-awards > [data-tela]')], e = s[k % s.length]; scrollTo({ top: e.getBoundingClientRect().top + scrollY + 40, behavior: 'instant' }) }, i)
      await p.waitForTimeout(350)
      const b = await p.evaluate(() => { const r = document.querySelector('.pp-awards-escolher').getBoundingClientRect(), em = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { topo: Math.round(r.top), alto: Math.round(r.height), livre: !!em?.closest('.pp-awards-escolher') } })
      confere(b.topo >= 0 && b.topo < 30 && b.alto >= 44 && b.livre, `${tela} ${code}: o botão da edição saiu da vista ${JSON.stringify(b)}`)
      await p.locator('.pp-awards-escolher').tap()
      const alvo = p.locator(`.pp-awards-folha a[href$="/${code}"]`)
      confere(await p.locator('.pp-awards-folha a').count() === 12, `${tela}: a folha não tem as doze`)
      const pequeno = await p.evaluate(() => [...document.querySelectorAll('.pp-awards-folha a')].filter((a) => a.getBoundingClientRect().height < 44).length)
      confere(!pequeno, `${tela}: ${pequeno} edições pequenas demais para o dedo`)
      await p.waitForTimeout(450)
      await alvo.tap()
      await p.waitForFunction((c) => location.pathname.endsWith(c) && !document.querySelector('.pp-awards-folha'), code)
      await p.waitForFunction(() => scrollY < 2).catch(() => confere(false, `${tela} ${code}: a edição não abriu no alto`))
    }
    await resultado(p, `${tela} ${code}`, code)
    await geral(p, `${tela} ${code}`)
  }
  await p.context().close()
}

const par = (n) => EDICOES.filter((_, i) => i % 2 === n), parte = process.argv.find((a) => a.startsWith('--parte='))?.slice(8)
const PARTES = {
  computador: () => Promise.all([computador([1440, 810], par(0)), computador([1366, 640], par(1)), computador([1024, 768], ['2026.2', '2019.1', '2021.1'])]),
  celular: () => Promise.all([celular([390, 664], par(0)), celular([375, 553], par(1)), celular([768, 1024], ['2026.2', '2020.1'])]),
  toques: () => toques([1440, 900]),
}
await terminar(async () => { for (const [nome, faz] of Object.entries(PARTES)) if (!parte || parte === nome) await faz() }, 'Sweet Awards: 12 edições, todos os ganhadores, no computador e no celular')
