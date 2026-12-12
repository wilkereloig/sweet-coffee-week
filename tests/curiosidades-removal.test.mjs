import assert from 'node:assert/strict'
import { lerFonte } from './_fonte-pagina.mjs'
import test from 'node:test'

const read = (relativePath) => lerFonte(relativePath)

/* Curiosidades voltou ao menu (Wilker, 12/12/2026: menu de seis páginas do
   manual B1). Até a página existir, a rota mostra "em construção". */
test('Curiosidades está no menu e tem rota própria (em construção)', () => {
  const nav = read('src/components/nav.jsx')
  const rotas = read('src/lib/rotas.js')
  const app = read('src/App.jsx')
  assert.match(nav, /id:\s*'curiosidades'[^\n]*label:\s*'Curiosidades'/)
  assert.match(rotas, /path\.startsWith\('\/curiosidades'\)\) return 'curiosidades'/)
  assert.match(app, /RETIRED_PUBLIC_PATHS\s*=\s*\[\]/)
  assert.match(read('src/pages/carregadores.js'), /curiosidades: \(\) => import\('\.\/em-construcao'\)/)
})

test('Guia da Doçura fecha o menu, em destaque, com página em construção', () => {
  const nav = read('src/components/nav.jsx')
  assert.match(nav, /id:\s*'guia'[^\n]*href:\s*'#\/guia-da-docura'[^\n]*ic:\s*'guia-docura', destaque: true/)
  assert.match(read('src/lib/rotas.js'), /path\.startsWith\('\/guia-da-docura'\)\) return 'guia'/)
})
