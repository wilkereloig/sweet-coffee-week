/* Junta os desenhos por código dos quatro passos de "Como funciona" num módulo só para o site.
   Fonte: docs/manual-marca/motion/ (scripts soltos, que a página de estudo carrega um a um).
   Saída: src/animacoes/passos-lovers.gerado.js. Nunca editar a saída: mudar a fonte e rodar `npm run animacoes`. */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), motion = raiz + 'docs/manual-marca/motion/'
const FONTES = ['estilo-ilustracao/traco.js', 'etapas-home/pintura.js', 'etapas-home/etapas.js', 'pessoas/aprovado/v2/elenco.js', 'pessoas/aprovado/v2/retratos.js', 'pessoas/aprovado/v2/novos.js', 'pessoas/aprovado/v2/gestos.js', 'pessoas/aprovado/eline-coque.js', 'pessoas/aprovado/animados/eline.js', 'filme-home/pessoas.js', 'filme-home/pecas.js', 'filme-home/cenarios.js', 'filme-home/palco.js', 'filme-home/filme.js', 'passos-lovers/objetos.js', 'passos-lovers/gente.js', 'passos-lovers/cenas.js']

const ler = f => readFileSync(motion + f, 'utf8')
let codigo = FONTES.map(f => {
  let s = ler(f)
  if (f === 'etapas-home/pintura.js') s = s.replace(/\bolho(?=\()/g, 'olhoAntigo') // nome repetido no elenco
  return s
}).join('\n')

/* A página de estudo troca as medidas de curva do navegador pelas rápidas, em todo SVG. No site isso
   alcançaria os outros desenhos: aqui viram funções chamadas só por estes. */
const rapido = ler('filme-home/rapido.js')
  .replace('(() => {', 'const [comprimento, pontoEm] = (() => {')
  .replace('P.getTotalLength = function () {', 'const comprimento = function () {')
  .replace('P.getPointAtLength = function (s) {', 'const pontoEm = function (s) {')
  .replace(/\}\)\(\);\s*$/, 'return [p => comprimento.call(p), (p, s) => pontoEm.call(p, s)]; })();')
codigo = codigo
  .replace(/\b([A-Za-z_$]\w*)\.getTotalLength\(\)/g, 'comprimento($1)')
  .replace(/\b([A-Za-z_$]\w*)\.getPointAtLength\(/g, 'pontoEm($1, ')
  .replace(/const NATAL = [^;]+;/, 'const NATAL = false;')
if (/\.get(TotalLength|PointAtLength)\(/.test(codigo)) throw new Error('medida de curva sem trocar')

const saida = await build({
  stdin: { contents: `${rapido}\n${codigo}\nexport { palco, passoTema, passoCombo, passoMesa, passoPremio }`, resolveDir: raiz, loader: 'js' },
  bundle: true, format: 'esm', target: 'es2022', charset: 'utf8', write: false, legalComments: 'none', treeShaking: true, minifySyntax: true, minifyWhitespace: true,
})
const texto = `/* GERADO por scripts/animacoes/passos.mjs a partir de docs/manual-marca/motion/. Não editar aqui: npm run animacoes. */\n${saida.outputFiles[0].text}`
if (process.argv.includes('--conferir')) { if (readFileSync(raiz + 'src/animacoes/passos-lovers.gerado.js', 'utf8') !== texto) { console.error('passos-lovers.gerado.js defasado: npm run animacoes'); process.exit(1) } }
else { writeFileSync(raiz + 'src/animacoes/passos-lovers.gerado.js', texto); console.log('passos-lovers.gerado.js', Math.round(texto.length / 1024) + ' KB') }
