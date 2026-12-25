import { ULTIMA_EDICAO } from '../home.js'

/* ---------------------------------------------------------- SWEET AWARDS */
export const awards = {
  podio: {
    titulo: 'Quem venceu em cada\u00a0edição.',
    partes: { antes: 'Quem venceu ', destaque: 'em cada\u00a0edição', depois: '.' },
    leitorTitulo: 'Sweet Awards: quem venceu em cada edição.',
    /* Desde 2019: CUR 2019.1. */
    apoio: 'O Sweet Awards é o prêmio do festival desde 2019. Quem prova dá a nota. O festival entrega o\u00a0prêmio.',
    /* Uma frase por júri (awa-56). Júri Técnico: só 2020.2, 2021.1 e 2021.2 (awardsData.js). */
    decidiu: { sweet_lovers: 'Avaliação dos Sweet Lovers, o público que provou os combos.', juri_tecnico: 'Avaliação do Júri Técnico.' },
    trilhas: { sweet_lovers: 'Sweet Lovers', juri_tecnico: 'Júri Técnico' },
    lugares: { 1: '1º lugar', 2: '2º lugar', 3: '3º lugar' },
    empate: 'Empate divide a mesma colocação.',
    /* Única menção honrosa registrada: 2021.1. A base não diz qual júri deu (awa-57): fica fora dos dois. */
    mencao: (categoria) => `Menção honrosa em ${categoria}`,
    ilustrativas: 'As imagens da Cartoon são ilustrativas.',
    botao: { texto: (tema) => `Ver a história da edição ${tema}`, para: (codigo) => `/edicoes/${codigo}` },
    leitor: { edicoes: 'Escolher a edição premiada', juri: 'Escolher o júri', categorias: (tema) => `Categorias da edição ${tema}` },
  },
  lovers: {
    ancora: 'super-sweet-lovers',
    titulo: 'Super Sweet Lovers: quem mais visitou as\u00a0casas.',
    texto: 'Os três nomes da Cartoon na Caça aos Carimbos: cada visita a uma casa rendia um carimbo no celular.',
    pessoas: ULTIMA_EDICAO.lovers.pessoas, // [nome, arquivo da foto], sem ordem de colocação
    encontro: ULTIMA_EDICAO.lovers.entrega, // { titulo, texto, alt }: vem da Home, igual
  },
}
