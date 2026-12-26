import { CARTAS, TESTE } from '../curiosidades.js'

/* ---------------------------------------------------------- CURIOSIDADES */
/* As 12 cartas do site, com três ajustes: a de 2016 mais curta e com link próprio, e o ovo da Páscoa. */
const TROCA_CARTA = {
  '2016': { texto: 'Eram 13 casas e combos criados só para aqueles dias. A jornalista Eline Eulália queria aproximar a cidade das docerias e cafeterias.', link: 'Ver a primeira edição, 2016' },
  '2017.1': { texto: 'Havia um ovo escondido por casa. Quem achava levava ao caixa e ganhava um combo.' }, // IG 05 e 06/04/2017
}
const cartas = CARTAS.itens.map((c) => ({ ...c, ...TROCA_CARTA[c.edicao] }))

export const curiosidades = {
  /* O jogo abre a página (Wilker, 25/12/2026: "é para você planejar melhor a página inteira"). */
  jogo: {
    ancora: 'teste',
    titulo: 'Quanto você sabe do\u00a0festival?',
    lead: 'Dez perguntas. Cada acerto é uma camada do\u00a0bolo.',
    leitorCena: 'Desenho de uma confeiteira que monta um bolo: cada resposta certa vira uma camada.',
  },
  historias: {
    ancora: 'historias',
    titulo: 'O que você talvez não saiba do\u00a0festival.',
    itens: cartas, // { edicao, pergunta, titulo, texto, link? }: cada uma tem um objeto desenhado em public/images/curiosidades/objetos.webp
    link: (e) => `Ver a edição ${e.tema}, ${e.ano}`, // a de 2016 usa o `link` dela
    fotos: (ano) => `Combos da edição de ${ano}`,
    proxima: 'Próxima história',
    fechar: 'Fechar a história',
  },
  casas: {
    ancora: 'casas',
    titulo: 'Ache a sua casa e veja o que ela já\u00a0criou.',
    busca: { rotulo: 'Procure uma casa', dica: 'Digite parte do nome', limpar: 'Limpar a busca' },
    lista: { contagem: (n) => (n === 1 ? '1 casa' : `${n} casas`), valor: (n) => (n === 1 ? '1 edição' : `${n} edições`) },
    ordem: { rotulo: 'Ordem da lista', itens: [{ id: 'mais', rotulo: 'Mais edições' }, { id: 'az', rotulo: 'De A a Z' }] },
    ficha: (n) => (n === 1 ? 'Participou de 1 edição' : `Participou de ${n} edições`),
    vazio: { titulo: 'Não achamos essa casa.', texto: 'É a sua? Ela pode entrar nas próximas edições.', link: { texto: 'Quero participar', para: '/participar/casas' } },
    botao: { texto: 'Compartilhar esta casa' },
    copiado: 'Link copiado.',
    mensagem: (casa) => `Olha o que ${casa} já criou no Sweet & Coffee Week:`,
    ilustrativa: ', imagem ilustrativa',
    chamada: { texto: 'Falta a sua casa? Quero participar', para: '/participar/casas' },
  },
  participaram: { titulo: 'Quem mais participou.' }, // só no celular; no computador é a ordem "Mais edições" da lista
  teste: {
    /* As dez perguntas do site. A 6ª encurta, para caber em duas linhas, e a resposta da 9ª também; `mesa` e `coxinha` dependiam de uma foto e viraram texto. */
    perguntas: {
      ...TESTE.perguntas,
      mesa: { texto: () => 'Em qual edição teve combo inspirado em Alice no País das\u00a0Maravilhas?', conta: () => 'As lojas viraram cenário, com figurino e história.' },
      coxinha: { texto: () => 'Em qual edição São João e aniversário viraram combo?', conta: () => 'Teve até Carnaval em novembro.' },
      gift: { ...TESTE.perguntas.gift, conta: () => 'Estreou na Páscoa de 2017.' },
      pontas: { ...TESTE.perguntas.pontas, texto: () => 'Quem esteve na estreia e na edição mais\u00a0recente?' },
    },
    contagem: (n, total) => `${n} de ${total}`,
    leitorContagem: (n, total) => `Pergunta ${n} de ${total}.`,
    acertou: 'Acertou!',
    errou: { titulo: 'Não foi essa.', texto: (certa) => `A resposta é ${certa}.` },
    proxima: 'Próxima pergunta',
    verNota: 'Ver a minha nota',
    oQuePassa: 'a passagem para a próxima pergunta',
  },
  nota: {
    nota: (n, total) => `Sua nota: ${n} de ${total}.`,
    niveis: TESTE.niveis, // { de, titulo, texto }: 10, 7, 4 e 0, os textos de hoje
    de: TESTE.de,
    leitorCena: (n) => `Desenho da confeiteira com o bolo pronto, na altura da nota: ${n} de 10.`,
    botao: { texto: 'Mandar para um amigo' },
    mensagem: (n) => (n === 10 ? 'Acertei as 10 no teste do Sweet & Coffee Week. Quero ver você empatar.'
      : n >= 4 ? `Fiz ${n} de 10 no teste do Sweet & Coffee Week. Duvido você fazer mais.`
        : `Fiz ${n} de 10 no teste do Sweet & Coffee Week. Me ajuda a passar menos vergonha.`),
    copiado: 'Mensagem copiada. É só colar na conversa.',
    colar: 'Copiado. É só colar.',
    denovo: TESTE.denovo,
    historias: 'Ver as histórias',
  },
}
