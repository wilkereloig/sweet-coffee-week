import fs from 'node:fs'
import path from 'node:path'

/** Vite: grava as páginas para busca depois que o index.html final está pronto. */
export function paginasDeBusca() {
  let saida
  return {
    name: 'paginas-de-busca',
    apply: 'build',
    writeBundle: (opts) => { saida = opts.dir },
    async closeBundle() {
      if (!saida || !fs.existsSync(path.join(saida, 'index.html'))) return
      const { paginas, montar, sitemap, llms } = await import('./paginas.mjs')
      const base = fs.readFileSync(path.join(saida, 'index.html'), 'utf8')
      const lista = paginas()
      fs.mkdirSync(path.join(saida, '_p'), { recursive: true })
      /* Casca sem texto: endereços da edição e os antigos continuam abrindo o app. */
      fs.writeFileSync(path.join(saida, '_p', 'app.html'), base)
      /* Endereço que não existe: a hospedagem responde 404 com esta casca, e o app mostra a página não encontrada. */
      fs.writeFileSync(path.join(saida, '404.html'), base.replace(/<title>[^<]*<\/title>/, '<title>Página não encontrada | Sweet &amp; Coffee Week</title>\n<meta name="robots" content="noindex" />'))
      for (const pg of lista) fs.writeFileSync(path.join(saida, pg.arquivo), montar(base, pg))
      fs.writeFileSync(path.join(saida, 'sitemap.xml'), sitemap(lista))
      fs.writeFileSync(path.join(saida, 'llms.txt'), llms(lista))
    },
  }
}
