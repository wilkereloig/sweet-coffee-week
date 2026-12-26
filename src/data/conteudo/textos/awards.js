import { ULTIMA_EDICAO } from '../home.js'

/* ---------------------------------------------------------- SWEET AWARDS */
export const awards = {
  podio: {
    partes: { antes: 'Quem venceu ', destaque: 'em cada\u00a0edição', depois: '.' },
    leitorTitulo: 'Sweet Awards: quem venceu em cada edição.',
    /* Uma frase por júri (awa-56). Júri Técnico: só 2020.2, 2021.1 e 2021.2 (awardsData.js). */
    decidiu: { sweet_lovers: 'Avaliação dos Sweet Lovers, o público que provou os combos.', juri_tecnico: 'Avaliação do Júri Técnico.' },
    trilhas: { sweet_lovers: 'Sweet Lovers', juri_tecnico: 'Júri Técnico' },
    /* Quem está em cena, para o leitor de tela. */
    cena: 'Ilustração: a Eline apresenta o resultado, de microfone na mão, atrás de um púlpito com uma estrela.',
    todas: 'Todas as categorias',
    /* 2019.1 e 2019.2: CUR 2019.1, "com uma categoria só: Melhor Combo". */
    unica: 'O Sweet Awards nasceu em 2019 com uma categoria só: Melhor\u00a0Combo.',
    ver: (categoria) => `Ver as fotos de ${categoria}`,
    empate: 'Empate divide a mesma colocação.',
    /* Única menção honrosa registrada: 2021.1. A base não diz qual júri deu (awa-57): fica fora dos dois. */
    mencao: (categoria) => `Menção honrosa em ${categoria}`,
    ilustrativas: 'As imagens da Cartoon são ilustrativas.',
    botao: { texto: (tema) => `Ver a edição ${tema}`, para: (codigo) => `/edicoes/${codigo}` },
    leitor: { edicoes: 'Linha do tempo do Sweet Awards: escolher a edição', juri: 'Escolher o júri', categorias: (tema) => `Categorias da edição ${tema}` },
  },
  lovers: {
    ancora: 'super-sweet-lovers',
    link: 'Super Sweet Lovers',
    titulo: 'Super Sweet Lovers: quem mais visitou as\u00a0casas.',
    texto: 'Os três nomes da Cartoon na Caça aos Carimbos: cada visita a uma casa rendia um carimbo no celular.',
    pessoas: ULTIMA_EDICAO.lovers.pessoas, // [nome, arquivo da foto], sem ordem de colocação
    encontro: ULTIMA_EDICAO.lovers.entrega, // { titulo, texto, alt }: vem da Home, igual
  },
}
