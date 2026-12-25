/*
 * Edições — os contratos da visão geral e do detalhe, contra a base real
 * (src/pages/edicoes/acervo.js). Lógica pura, sem navegador; o comportamento
 * na tela (links diretos, voltar/avançar, galeria, foco) está em
 * tests/edicoes-navegador.mjs.
 *
 *   node --test tests/edicoes.test.mjs
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const A = await import('../src/pages/edicoes/acervo.js')
const { EDICOES_DADOS } = await import('../src/data/handoff/edicoesData.js')
const { SWEET_COFFEE_HISTORY } = await import('../src/data/sweetCoffeeHistory.js')
const { festivalFacts } = await import('../src/data/festivalFacts.js')

const HIST = SWEET_COFFEE_HISTORY.edicoes

test('as 17 edições do acervo, na ordem do acervo, com a Cartoon já encerrada', () => {
  assert.deepEqual(A.EDICOES.map((e) => e.code), HIST.map((e) => e.id))
  assert.equal(A.EDICOES.length, festivalFacts.editions.value)
  assert.equal(A.EDICOES.length, 17)
  // Cartoon entrou no acervo em 16/11/2026, depois de encerrada (5 a 15 de novembro).
  assert.equal(A.EDICOES.at(-1).code, '2026.2')
  assert.equal(A.EDICOES.at(-1).tema, 'Cartoon')
})

test('tema, período e contagem vêm da base, sem cópia', () => {
  for (const e of A.EDICOES) {
    const h = HIST.find((x) => x.id === e.code)
    if (h.tema) assert.equal(e.tema, h.tema, `${e.code}: tema`)
    assert.equal(e.periodo, h.periodo, `${e.code}: período`)
    assert.equal(e.n, EDICOES_DADOS[e.code].participantes.length, `${e.code}: contagem`)
    assert.ok(e.mes && e.periodo.includes(e.mes), `${e.code}: mês "${e.mes}" lido do período`)
  }
  assert.equal(A.mesDeInicio('22 de julho a 01 de agosto de 2021'), 'julho', 'o mês é o do começo')
  assert.equal(A.mesDeInicio(''), null)
})

test('coleção por ano: do mais recente à estreia, 1ª antes da 2ª dentro do ano', () => {
  const g = A.anos()
  assert.deepEqual(g.map((x) => x.ano), ['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016'])
  for (const x of g) {
    assert.ok(x.edicoes.every((e) => e.ano === x.ano))
    assert.deepEqual(x.edicoes.map((e) => e.code), [...x.edicoes.map((e) => e.code)].sort())
  }
  assert.equal(g.flatMap((x) => x.edicoes).length, 17, 'nenhuma edição some nem repete')
})

test('a grade fecha sem buraco em 4 e em 2 colunas', () => {
  const span = (x, cols) => (x.largura === 'inteira' ? cols : x.largura === 'dupla' ? 2 : x.edicoes.length)
  for (const cols of [4, 2]) {
    let linha = 0
    for (const x of A.anos()) {
      const s = Math.min(span(x, cols), cols)
      assert.ok(linha + s <= cols, `${cols} colunas: o ano ${x.ano} (${s}) não cabe na linha (${linha} ocupadas) e deixaria buraco`)
      linha = (linha + s) % cols
    }
    assert.equal(linha, 0, `${cols} colunas: a última linha ficou incompleta`)
  }
})

test('anos com duas edições se explicam sem ".1"/".2"', () => {
  const porCodigo = Object.fromEntries(A.EDICOES.map((e) => [e.code, e]))
  assert.equal(A.identificacao(porCodigo['2016']), 'A estreia, em 2016')
  assert.equal(A.identificacao(porCodigo['2017.1']), '1ª edição de 2017')
  assert.equal(A.identificacao(porCodigo['2021.2']), '2ª edição de 2021')
  assert.equal(A.identificacao(porCodigo['2023']), 'Edição de 2023')
  assert.equal(A.quando(porCodigo['2017.1']), '1ª do ano · abril')
  assert.equal(A.quando(porCodigo['2016']), 'A estreia · setembro')
  for (const e of A.EDICOES) {
    assert.doesNotMatch(A.quando(e), /\.\d/, `${e.code}: o cartão não depende do código`)
  }
})

test('cada edição tem capa do próprio acervo e marca oficial', async () => {
  const { editionCombos, editionPhotos } = await import('../src/data/imageLibrary.js')
  for (const e of A.EDICOES) {
    const daEdicao = [...editionCombos(e.code), ...editionPhotos(e.code)].map((f) => f.src)
    assert.ok(e.capa && daEdicao.includes(e.capa.src), `${e.code}: capa de outra edição`)
    assert.ok(e.marca.logo, `${e.code}: marca da edição`)
  }
})

test('rota: código válido abre o detalhe; o resto é a visão geral', () => {
  assert.equal(A.codigoDaRota('/edicoes/2017.1'), '2017.1')
  assert.equal(A.codigoDaRota('/edicoes/2016/'), '2016')
  assert.equal(A.codigoDaRota('/edicoes/2016?x=1'), '2016')
  assert.equal(A.codigoDaRota('/edicoes'), null)
  assert.equal(A.codigoDaRota('/edicoes/'), null)
  assert.equal(A.codigoDaRota('/edicoes/2026.2'), '2026.2', 'Cartoon encerrada tem página de histórico')
  assert.equal(A.codigoDaRota('/edicoes/2027.1'), null, 'edição que não está no acervo não tem página')
  assert.equal(A.codigoDaRota('/edicoes/1999'), null)
  assert.equal(A.codigoDaRota('/edicoes/2016/fotos'), null)
  for (const e of A.EDICOES) assert.equal(A.codigoDaRota(e.href), e.code)
})

test('detalhe: fotos, história, marcas e vizinhas de cada edição', () => {
  for (const [i, e] of A.EDICOES.entries()) {
    const d = A.detalhe(e.code)
    if (d.porMarca) {
      // Um combo por marca: cada foto diz a marca, a marca é desta edição e
      // não se repete; nunca mais fotos do que marcas.
      const nomes = d.fotos.map((f) => f.marca)
      assert.ok(nomes.every((m) => d.participantes.includes(m)), `${e.code}: foto de marca que não participou`)
      assert.equal(new Set(nomes).size, nomes.length, `${e.code}: marca repetida na galeria`)
      assert.ok(d.fotos.every((f) => f.src.startsWith(`/images/edicoes/${e.code}/combos/`) || (e.code === '2026.1' && f.src.startsWith('/images/combos/'))), `${e.code}: foto de outra edição`)
    } else {
      // 2018.2 só tem seis fotos com o combo inteiro (Wilker, 25/12: "é pra mostrar a foto do combo completo").
      assert.ok(d.fotos.length >= (e.code === '2018.2' ? 6 : 8), `${e.code}: galeria`)
      assert.ok(!d.fotos.some((f) => f.src === d.capa.src), `${e.code}: foto grande da edição repetida na galeria`)
      assert.ok(d.fotos.every((f) => f.src.startsWith(`/images/edicoes/${e.code}/`)), `${e.code}: foto de outra edição`)
    }
    assert.equal(d.participantes.length, d.n)
    assert.equal(d.anterior && d.anterior.code, i ? A.EDICOES[i - 1].code : null)
    assert.equal(d.proxima && d.proxima.code, A.EDICOES[i + 1] ? A.EDICOES[i + 1].code : null)
    assert.ok(d.curiosidades.every((c) => !/R\$/.test(`${c.x} ${c.v || ''}`)), `${e.code}: preço não entra`)
    assert.ok(d.narrativa.lead, `${e.code}: lead`)
  }
  // Revisão editorial de 14/10/2026: a explicação geral do festival é da Home,
  // não se repete no detalhe da estreia.
  assert.ok(!('abertura' in A.detalhe('2016')), 'a estreia não repete a explicação geral do festival')
  assert.equal(A.detalhe('2027.1'), null)
  // Cartoon: os 27 combos aprovados, um por marca, e nenhuma foto de outra edição.
  const cartoon = A.detalhe('2026.2')
  assert.ok(cartoon.porMarca && cartoon.fotos.length === 27 && cartoon.n === 27)
  assert.equal(cartoon.proxima, null)
  assert.equal(A.detalhe('2026.1').proxima.code, '2026.2')
})

test('premiação: com e sem registro ficam diferentes', () => {
  const sem = A.detalhe('2018.1').premiacao
  assert.equal(sem.teve, false)
  assert.equal(sem.categorias.length, 0)
  assert.equal(sem.resumo, 'Sem premiação nesta edição')
  const com = A.detalhe('2020.2').premiacao
  assert.equal(com.teve, true)
  assert.match(com.resumo, /^\d+ categorias?$/)
  assert.ok(com.categorias.some((c) => c.nome === 'Melhor Combo · Júri Técnico'), 'trilha só quando a categoria repete')
  assert.ok(com.categorias.every((c) => c.primeiro === null || c.primeiro.length >= 1))
  const lovers = A.detalhe('2026.1').premiacao
  assert.ok(lovers.teve && lovers.categorias.length === 8, 'Lovers: oito categorias')
  // Cartoon: pódio oficial publicado em 12/12/2026.
  const cartoon = A.detalhe('2026.2').premiacao
  assert.ok(cartoon.teve && cartoon.categorias.length === 8, 'Cartoon: oito categorias')
  // As edições premiadas são as do acervo do Awards, nem mais nem menos.
  const premiadas = A.EDICOES.filter((e) => A.detalhe(e.code).premiacao.teve).map((e) => e.code)
  assert.deepEqual(premiadas, ['2019.1', '2019.2', '2020.1', '2020.2', '2021.1', '2021.2', '2022', '2023', '2024', '2025', '2026.1', '2026.2'])
})

test('a página não captura teclas nem gestos na janela', () => {
  const pasta = 'src/pages/edicoes'
  const arquivos = ['index.jsx', 'secoes/Abertura.jsx', 'secoes/Regua.jsx', 'secoes/Troca.jsx', 'secoes/Edicao.jsx', 'secoes/AEdicao.jsx', 'secoes/Lancamento.jsx', 'secoes/Participantes.jsx', 'secoes/GaleriaEdicao.jsx']
  for (const f of arquivos) {
    // só o código: o comentário que diz "sem autoplay" não conta
    const fonte = readFileSync(`${pasta}/${f}`, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
    assert.doesNotMatch(fonte, /window\.addEventListener\(\s*['"]key/, `${f}: teclado na janela`)
    assert.doesNotMatch(fonte, /onPointerDown|onTouchStart/, `${f}: arraste`)
    assert.doesNotMatch(fonte, /setInterval|autoplay/i, `${f}: troca automática`)
  }
})

test('abas: só as que a edição tem, e todo endereço antigo chega na aba certa', async () => {
  const { abasDe, destinoDe, enderecoDe } = await import('../src/pages/edicoes/abas.js')
  for (const e of A.EDICOES) {
    const d = A.detalhe(e.code)
    const abas = abasDe(d)
    assert.deepEqual(abas.slice(0, 2), ['edicao', 'combos'])
    assert.ok(abas.includes('marcas'))
    assert.equal(abas.includes('podio'), d.premiacao.teve, `${e.code}: aba do pódio`)
    assert.equal(abas.includes('lancamento'), !!d.lancamento, `${e.code}: aba do lançamento`)
    // o endereço que a página escreve é o que ela sabe ler
    for (const aba of abas) {
      const url = new URL(enderecoDe(e.code, aba), 'http://x')
      const lido = destinoDe(url.pathname, url.search, '')
      assert.equal(lido.code, e.code)
      assert.equal(lido.aba || 'edicao', aba)
    }
  }
  // âncoras de quando cada capítulo era uma tela
  for (const [hash, aba] of [['#podio-2023', 'podio'], ['#marcas-2023', 'marcas'], ['#apoio-2023', 'marcas'], ['#gal-2023', 'combos'], ['#historias-2023', 'edicao'], ['#ficou-2023', 'edicao'], ['#lancamento-2026.2', 'lancamento']]) {
    assert.equal(destinoDe('/edicoes', '', hash).aba, aba, hash)
  }
  assert.deepEqual(destinoDe('/edicoes', '', '#podio-1999'), { code: null, aba: null })
  assert.equal(destinoDe('/edicoes/2023', '?aba=xpto', '').aba, null)
  assert.equal(enderecoDe('2023', 'podio', '?utm=a'), '/edicoes/2023?utm=a&aba=podio')
})

test('cada edição tem o que a história pede: marco, histórias e o que ficou', () => {
  for (const e of A.EDICOES) {
    const d = A.detalhe(e.code)
    assert.ok(d.narrativa.lead && d.narrativa.marco, `${e.code}: lead e marco`)
    assert.ok(d.curiosidades.length > 0, `${e.code}: histórias`)
    // A Cartoon acabou de encerrar: o que ficou ainda não foi escrito.
    if (e.code !== '2026.2') assert.ok(d.narrativa.legado, `${e.code}: o que ficou`)
  }
})

test('cor da edição: conhecida, e nunca igual à da vizinha', () => {
  A.EDICOES.forEach((e, i) => {
    assert.ok(['laranja', 'amarelo', 'ciano', 'magenta', 'roxo', 'choco'].includes(e.cor), `${e.code}: cor`)
    if (i) assert.notEqual(e.cor, A.EDICOES[i - 1].cor, `${e.code}: repete a cor da anterior`)
  })
})

test('toda foto de combo do acervo tem ponto focal marcado (menos as quadradas)', async () => {
  const { focoDoCombo } = await import('../src/data/focoCombos.js')
  const { readFileSync } = await import('node:fs')
  const fotos = [...readFileSync('src/data/editionCombos.js', 'utf8').matchAll(/src: "([^"]+)"/g)].map((m) => m[1])
  const sem = fotos.filter((src) => !focoDoCombo(src))
  assert.ok(fotos.length > 340)
  assert.ok(sem.length <= 2, `sem ponto focal em src/data/focoCombos.js: ${sem.join(', ')}`)
})
