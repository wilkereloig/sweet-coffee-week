/* Quem patrocinou e apoiou cada edição (Wilker, 23/12/2026: "incluir na história das
   edições as marcas que fizeram parte"). Aparece em Edições, no bloco "Quem apoiou".

   Só entra o que tem registro, com o papel escrito na peça da época:
   2019.1 — convite de lançamento e display ("Patrocínio: UnP") · fotos do lançamento.
   2019.2 — legendas do Instagram (acervo/ACERVO-OFICIAL.md §7). Sem arquivo de logo: nome.
   2020.2 — convite da premiação ("Patrocínio: Sicoob", "Apoios") e telas do evento.
   2021.2 — tela do evento ("Apoio: Sebrae"); fornecedores pelo acervo §11: nome.
   2022   — lâmina e cartaz ("Apoio: Nordestão", "Cinema oficial: Moviecom").
   2024   — acervo §14; logo e texto do perfil @bookclubnatal (print do Wilker, 23/12/2026).  2025 — card da edição ("Apoio: Espaço Reduzido").
   2026.2 — MARCAS_PARCEIROS (imageLibrary.js).
   Edição sem registro não aparece aqui, e o bloco some da página dela. Logo é a da
   época, tirada da arte original; `href` só do endereço oficial conferido. */
import { MARCAS_PARCEIROS } from './imageLibrary.js'

const L = (arquivo, alt, largura, altura, mais) => ({ src: `/images/marcas-edicoes/parceiros/${arquivo}`, alt, largura, altura, ...mais })
const nomes = (...lista) => lista.map((nome) => ({ nome }))

export const PARCEIROS_EDICOES = {
  '2019.1': {
    grupos: [{ rotulo: 'Patrocinador', marcas: [L('unp.webp', 'UnP, Universidade Potiguar', 775, 147, { href: 'https://www.unp.br/' })] }],
    foto: { src: '/images/marcas-edicoes/2019.1-lancamento-unp.jpg', alt: 'Eline Eulália Santos no palco do lançamento, com a marca da UnP no telão', position: 'center 50%' },
    texto: 'O lançamento foi dentro da UnP, na unidade da Roberto Freire, em 13 de maio de 2019.',
  },
  '2019.2': { grupos: [
    { rotulo: 'Patrocinadores', marcas: nomes('Eloi Chaves', 'Romance Brazil') },
    { rotulo: 'Apoio', marcas: nomes('Adega Perlage', 'Cia Era uma Vez') },
    { rotulo: 'Cerimônia', marcas: nomes('Espaço Festejar') },
  ] },
  '2020.2': { grupos: [
    { rotulo: 'Patrocinador', marcas: [L('sicoob.svg', 'Sicoob', 918, 307, { href: 'https://www.sicoob.com.br/' })] },
    { rotulo: 'Apoio', marcas: [
      L('espaco-festejar.webp', 'Espaço Festejar Garden', 489, 320),
      L('festejando-com-arte.webp', 'Festejando com Arte', 560, 304),
      L('nossa-festa.webp', 'Nossa Festa', 320, 320),
      L('stella-artois.webp', 'Stella Artois', 450, 320),
      L('adega-perlage.webp', 'Adega Perlage', 475, 320),
      L('easy-menu.webp', 'Easy Menu', 560, 292),
      L('helen-leite.webp', 'Helen Leite Confeitaria', 249, 320),
    ] },
  ] },
  '2021.2': { grupos: [
    { rotulo: 'Apoio', marcas: [L('sebrae.svg', 'Sebrae', 214, 104, { href: 'https://sebrae.com.br/' })] },
    { rotulo: 'Fornecedores', marcas: nomes('Cecafés RN', 'Primar Orgânica', 'Ybiira', 'Fazenda Caju') },
  ] },
  '2022': { grupos: [
    { rotulo: 'Apoio', marcas: [L('nordestao.svg', 'Supermercado Nordestão', 383, 192)] },
    { rotulo: 'Cinema oficial', marcas: [L('moviecom.svg', 'Moviecom', 329, 312, { href: 'https://moviecom.com.br/' })] },
  ] },
  '2024': {
    grupos: [{ rotulo: 'Parceiro temático', marcas: [L('book-club-natal.webp', 'Book Club Natal', 300, 300, { href: 'https://www.instagram.com/bookclubnatal/', escala: 1.4 })] }],
    texto: 'Clube de leitura de Natal, fundado por Isadora Sampaio, com leituras em grupo e encontros para conversar sobre os livros. No perfil, a apresentação é “romantizando a vida com livros & amigas”.',
    instagram: 'bookclubnatal',
  },
  '2025': { grupos: [{ rotulo: 'Apoio', marcas: [MARCAS_PARCEIROS.espacoReduzido] }] },
  '2026.2': { grupos: [
    { rotulo: 'Patrocinador', marcas: [MARCAS_PARCEIROS.sicredi] },
    { rotulo: 'Apoio', marcas: [MARCAS_PARCEIROS.senac, MARCAS_PARCEIROS.espacoReduzido] },
  ] },
}
