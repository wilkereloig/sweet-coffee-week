import { ULTIMA_EDICAO } from '../home.js'

/* ---------------------------------------------------------- SWEET AWARDS */
export const awards = {
  partes: { antes: 'Quem venceu ', destaque: 'em cada\u00a0edição', depois: '.' },
  leitorTitulo: 'Sweet Awards: quem venceu em cada edição.',
  escolha: { leitor: 'Escolher a edição do Sweet Awards', rotulo: 'Edição', titulo: 'Escolha a edição', fechar: 'Fechar', outra: 'Escolher outra edição' },
  /* Título de cada bloco. Júri Técnico: só 2020.2, 2021.1 e 2021.2 (awardsData.js). */
  venceu: { edicao: (tema) => `1º lugar na edição ${tema}`, sweet_lovers: '1º lugar para os Sweet Lovers', juri_tecnico: '1º lugar para o Júri Técnico' },
  todos: { edicao: '1º, 2º e 3º de cada categoria', sweet_lovers: '1º, 2º e 3º para os Sweet Lovers', juri_tecnico: '1º, 2º e 3º para o Júri Técnico' },
  /* 2019.1 e 2019.2: CUR 2019.1, "com uma categoria só: Melhor Combo". */
  unica: (categoria, tema) => `${categoria} da edição ${tema}`,
  unicaDoJuri: (categoria) => `${categoria} para o Júri Técnico`,
  lugar: (n) => `${n}º lugar`,
  decidiu: { sweet_lovers: 'Avaliação dos Sweet Lovers, o público que provou os combos.', juri_tecnico: 'Avaliação do Júri Técnico.' },
  empate: 'Empate divide a mesma colocação.',
  /* Única menção honrosa registrada: 2021.1. A base não diz qual júri deu (awa-57): fica à parte dos dois. */
  mencao: (categoria) => `Menção honrosa em ${categoria}`,
  ilustrativas: 'As imagens da Cartoon são ilustrativas.',
  historia: { texto: (tema) => `Ver a edição ${tema}`, para: (codigo) => `/edicoes/${codigo}` },
  lovers: {
    ancora: 'super-sweet-lovers',
    titulo: 'Super Sweet Lovers: quem mais visitou as\u00a0casas.',
    texto: 'Os três nomes da Cartoon na Caça aos Carimbos: cada visita a uma casa rendia um carimbo no celular.',
    pessoas: ULTIMA_EDICAO.lovers.pessoas, // [nome, arquivo da foto], sem ordem de colocação
    encontro: ULTIMA_EDICAO.lovers.entrega, // { titulo, texto, alt }: vem da Home, igual
  },
}
