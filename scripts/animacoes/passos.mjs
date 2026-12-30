/* Junta os desenhos por código em módulos para o site.
   Fonte: docs/manual-marca/motion/ (scripts soltos, que as páginas de estudo carregam um a um).
   Saídas, em src/animacoes/ (nunca editar: mudar a fonte e rodar `npm run animacoes`):
   passos-lovers  os quatro passos de "Como funciona", na Home
   guia-prova     a abertura do Guia da Doçura
   guia-postura   só a conta de onde fica cada coisa nela, que o texto da página também usa
   guia-cenas     as cinco cenas do app do Guia: os cenários da entrada, carimbo, pedido recebido, caixa de docinhos e migalhas
   guia-quadro    só o enquadramento delas, que as telas também usam
   hero-servida   a abertura da Home: Natal servida em cima de um bolo e o resto da frase, contado pela rolagem
   hero-postura   só a conta de onde fica cada coisa nas duas, que o título e os botões também usam
   cena-balcao    Tenho uma casa: do interesse ao combo no balcão, em quatro momentos
   cena-bilhete   formulário enviado: a cozinha recebe o bilhete
   cena-bandeja   página não encontrada: a bandeja vazia
   cena-bolo      o jogo de Curiosidades: uma camada por acerto e a reação da nota
   bolo-quadro    só o enquadramento dele, que a página usa para pôr a imagem parada no lugar
   cena-painel    as duas portas do Painel SCW: a Eline confere as casas, a confeiteira fecha o combo e vê o pedido chegar
   cena-encontro  Quero participar: a casa fecha o combo e a bandeja chega a quem prova, com a marca no copo, na sacola e no display
   cena-orla      o rodapé: um marco de Natal por página, feito de doce, em cima do chocolate
   edicoes-mundos a capa de cada edição: 17 cenários, um por tema, com a comida dos combos dela; e o fim da página, a mesa sem tema
   edicoes-quadro só as cores e o enquadramento deles, que a página também usa
   Mudou o desenho do Guia: rodar também `quadros-prova.mjs` (abertura) e `quadros-app.mjs` (app), as imagens paradas.
   Mudou a abertura da Home: `quadros-aberturas.mjs`. Mudou o cenário de uma edição ou o objeto dela na linha dos anos: `quadros-edicoes.mjs`. */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { parseSync, traverse } from '@babel/core'
import { build } from 'esbuild'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), motion = raiz + 'docs/manual-marca/motion/'
const TRACO = ['estilo-ilustracao/traco.js', 'etapas-home/pintura.js', 'etapas-home/etapas.js', 'pessoas/aprovado/v2/elenco.js', 'pessoas/aprovado/v2/retratos.js', 'pessoas/aprovado/v2/novos.js', 'pessoas/aprovado/v2/gestos.js']
const PALCO = ['filme-home/pessoas.js', 'filme-home/pecas.js', 'filme-home/cenarios.js', 'filme-home/palco.js', 'filme-home/filme.js']
const FILME = [...PALCO, 'passos-lovers/objetos.js']
/* A Eline aprovada e a atriz: roupas, cabelo e expressões para cada cena (ATRIZ vem depois de PALCO) */
const ELINE = ['pessoas/aprovado/eline-coque.js', 'pessoas/aprovado/animados/eline.js', 'pessoas/eline/boca.js', 'pessoas/eline/boca-svg.js', 'pessoas/eline/brincos.js', 'pessoas/eline/retoque.js'], ATRIZ = 'pessoas/eline/atriz.js', COMER = 'pessoas/comer.js'
const HERO = ['hero/comum.js', 'hero/servida.js', 'hero/gente.js', 'hero/sentados.js']
/* As cenas do meio das páginas (components/blocos/CenaDesenhada.jsx): cada arquivo põe a sua em CENAS. */
const cena = (nome, ...antes) => ({ nome: `cena-${nome}`, exporta: 'palco, criar', fontes: [...TRACO, ...PALCO, ...HERO, ...antes, `cenas-site/${nome}.js`], abre: 'const CENAS = {};', fecha: `const criar = CENAS.${nome};` })
/* Os cenários das edições: só objeto e lugar, sem o elenco (as mãos de pecas.js ficam sem uso) */
const EDICOES = ['estilo-ilustracao/traco.js', 'etapas-home/pintura.js', 'filme-home/pecas.js', 'filme-home/cenarios.js', 'filme-home/palco.js', 'passos-lovers/objetos.js', 'hero/comum.js', 'hero/temas.js', 'cenas-site/lugares.js', 'edicoes/comidas.js', 'edicoes/quadro.js', 'edicoes/cores.js', 'edicoes/mundos-a.js', 'edicoes/mundos-b.js', 'edicoes/mundos-c.js', 'edicoes/mundo-proxima.js', 'edicoes/cena.js']
const SAIDAS = [
  { nome: 'passos-lovers', exporta: 'palco, passoTema, passoCombo, passoMesa, passoPremio', fontes: [...TRACO, 'pessoas/aprovado/eline-coque.js', 'pessoas/aprovado/animados/eline.js', 'pessoas/eline/boca.js', 'pessoas/eline/boca-svg.js', 'pessoas/eline/brincos.js', 'pessoas/eline/retoque.js', ...FILME, 'passos-lovers/gente.js', 'passos-lovers/cenas.js'] },
  { nome: 'guia-prova', exporta: 'palco, provaGuia', fontes: [...TRACO, ...ELINE, ...FILME, ATRIZ, COMER, 'guia-prova/gente.js', 'guia-prova/postura.js', 'guia-prova/prova.js'] },
  { nome: 'guia-postura', exporta: 'posturaProva, QUADRO_PROVA', fontes: ['guia-prova/postura.js'], solto: true },
  { nome: 'guia-cenas', exporta: 'palco, hojeGuia, ocasiaoGuia, lugarGuia, carimboGuia, pedidoGuia, guardarGuia, saiuGuia', fontes: [...TRACO, ...FILME, 'guia-app/quadro.js', 'guia-app/palco-guia.js', 'guia-app/rosquinha.js', 'guia-app/doces.js', 'guia-app/bancada.js', 'guia-app/cenarios-hoje.js', 'guia-app/ocasioes.js', 'guia-app/lugares.js', 'guia-app/hoje.js', 'guia-app/carimbo.js', 'guia-app/pedido.js', 'guia-app/guardar.js', 'guia-app/saiu.js'] },
  { nome: 'guia-quadro', exporta: 'enquadraGuia', fontes: ['guia-app/quadro.js'], solto: true },
  { nome: 'hero-servida', exporta: 'palco, heroServida', fontes: [...TRACO, ...ELINE, ...PALCO, ATRIZ, COMER, 'hero/comum.js', 'hero/cenario.js', 'hero/servida.js', 'hero/temas.js', 'hero/provam.js', 'hero/historia.js'] },
  { nome: 'hero-postura', exporta: 'postura', fontes: ['hero/comum.js'], solto: true },
  cena('balcao', ...ELINE, ATRIZ, 'pessoas/eline/roupas.js', 'cenas-site/lugares.js'), cena('bilhete', 'cenas-site/dupla.js'), cena('bandeja', 'cenas-site/dupla.js'), cena('bolo', 'cenas-site/bolo-quadro.js'),
  { nome: 'bolo-quadro', exporta: 'quadroBolo, POS_BOLO, RECORTE_BOLO', fontes: ['cenas-site/bolo-quadro.js'], solto: true },
  cena('painel', ...ELINE, ATRIZ, 'cenas-site/lugares.js', 'cenas-site/dupla.js'),
  { ...cena('encontro', 'cenas-site/lugares.js', 'cenas-site/dupla.js'), vazada: true }, // o fundo é o da página
  { nome: 'cena-orla', exporta: 'palco, criar', fontes: ['estilo-ilustracao/traco.js', 'etapas-home/pintura.js', 'filme-home/pecas.js', 'filme-home/cenarios.js', 'filme-home/palco.js', 'passos-lovers/objetos.js', 'hero/comum.js', 'cenas-site/orla.js'], abre: 'const MAO = {}, CENAS = {};', fecha: 'const criar = CENAS.orla;' },
  { nome: 'edicoes-mundos', exporta: 'palco, mundoEdicao', fontes: EDICOES, abre: 'const MAO = {};' },
  { nome: 'edicoes-quadro', exporta: 'enquadraEdicao, RECORTE_EDICAO, CORES_EDICAO, LOUSA_PROXIMA', fontes: ['edicoes/quadro.js', 'edicoes/cores.js'], solto: true },
]

const ler = f => readFileSync(motion + f, 'utf8')
/* A página de estudo troca as medidas de curva do navegador pelas rápidas, em todo SVG. No site isso
   alcançaria os outros desenhos: aqui viram funções chamadas só por estes. */
const rapido = ler('filme-home/rapido.js')
  .replace('(() => {', 'const [comprimento, pontoEm] = (() => {')
  .replace('P.getTotalLength = function () {', 'const comprimento = function () {')
  .replace('P.getPointAtLength = function (s) {', 'const pontoEm = function (s) {')
  .replace(/\}\)\(\);\s*$/, 'return [p => comprimento.call(p), (p, s) => pontoEm.call(p, s)]; })();')

/* Nome usado e não declarado em lugar nenhum: o arquivo sai inteiro e só quebra quando a cena desenha (25/12: a toalha do passo do combo). */
const DO_NAVEGADOR = new Set(['window', 'document', 'Image', 'Path2D', 'OffscreenCanvas', 'SVGElement', 'SVGPathElement', 'XMLSerializer', 'requestAnimationFrame', 'cancelAnimationFrame', 'getComputedStyle', 'matchMedia', 'devicePixelRatio', 'innerWidth', 'innerHeight', 'MutationObserver', 'ResizeObserver', 'IntersectionObserver'])
const soltos = texto => { let nomes; traverse(parseSync(texto, { configFile: false, babelrc: false, sourceType: 'module', compact: true }), { Program(p) { nomes = Object.keys(p.scope.globals); p.stop() } }); return nomes.filter(n => !(n in globalThis) && !DO_NAVEGADOR.has(n)) }

async function junta({ exporta, fontes, solto, vazada, abre = '', fecha = '' }) {
  let codigo = fontes.map(f => {
    let s = ler(f)
    if (f === 'etapas-home/pintura.js') s = s.replace(/\bolho(?=\()/g, 'olhoAntigo') // nome repetido no elenco
    if (f === 'pessoas/aprovado/eline-coque.js') s = s.replace(/\bbeira(?=\(| =)/g, 'beiraEline') // nome repetido no bolo da hero
    return s
  }).join('\n')
  codigo = codigo
    .replace(/\b([A-Za-z_$]\w*)\.getTotalLength\(\)/g, 'comprimento($1)')
    .replace(/\b([A-Za-z_$]\w*)\.getPointAtLength\(/g, 'pontoEm($1, ')
    .replace(/const NATAL = [^;]+;/, 'const NATAL = false;')
  if (vazada) { // sem fundo próprio: a página aparece atrás do desenho, e cada quadro começa limpo
    codigo = codigo.replace('{ alpha: false }', '{ alpha: true }').replace('ctx2.setTransform(k0, 0, 0, k0, 0, 0);', 'ctx2.setTransform(1, 0, 0, 1, 0, 0); ctx2.clearRect(0, 0, tela.width, tela.height); ctx2.setTransform(k0, 0, 0, k0, 0, 0);')
    if (!codigo.includes('alpha: true') || !codigo.includes('clearRect(0, 0, tela.width')) throw new Error('palco.js mudou: a cena vazada não limpa o quadro')
  }
  if (/\.get(TotalLength|PointAtLength)\(/.test(codigo)) throw new Error('medida de curva sem trocar')
  const saida = await build({
    stdin: { contents: `${solto ? '' : rapido}\n${abre}\n${codigo}\n${fecha}\nexport { ${exporta} }`, resolveDir: raiz, loader: 'js' },
    bundle: true, format: 'esm', target: 'es2022', charset: 'utf8', write: false, legalComments: 'none', treeShaking: true, minifySyntax: true, minifyWhitespace: true,
  })
  return `/* GERADO por scripts/animacoes/passos.mjs a partir de docs/manual-marca/motion/. Não editar aqui: npm run animacoes. */\n${saida.outputFiles[0].text}`
}

for (const s of SAIDAS) {
  const texto = await junta(s), arquivo = `${raiz}src/animacoes/${s.nome}.gerado.js`, faltam = soltos(texto)
  if (faltam.length) { console.error(`${s.nome}: nome sem dono: ${faltam.join(', ')}`); process.exitCode = 1; continue }
  if (!process.argv.includes('--conferir')) { writeFileSync(arquivo, texto); console.log(`${s.nome}.gerado.js`, Math.round(texto.length / 1024) + ' KB') }
  else if (readFileSync(arquivo, 'utf8') !== texto) { console.error(`${s.nome}.gerado.js defasado: npm run animacoes`); process.exitCode = 1 }
}
