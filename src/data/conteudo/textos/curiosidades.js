import { CARTAS, TESTE, CONVITE } from '../curiosidades.js'

/* ---------------------------------------------------------- CURIOSIDADES */
/* As 12 cartas do site, com três ajustes: a de 2016 mais curta e com link próprio, e o ovo da Páscoa. */
const TROCA_CARTA = {
  '2016': { texto: 'Eram 13 casas e combos criados só para aqueles dias. A jornalista Eline Eulália queria aproximar a cidade das docerias e cafeterias.', link: 'Ver a primeira edição, 2016' },
  '2017.1': { texto: 'Havia um ovo escondido por casa. Quem achava levava ao caixa e ganhava um combo.' }, // IG 05 e 06/04/2017
}
const cartas = CARTAS.itens.map((c) => ({ ...c, ...TROCA_CARTA[c.edicao] }))

export const curiosidades = {
  cartas: {
    titulo: 'O que você talvez não saiba do\u00a0festival.',
    instrucao: { pc: 'Clique em uma carta para virar.', cel: 'Toque em uma carta para virar.' },
    atalho: { texto: 'Fazer o teste', para: '#teste' },
    itens: cartas, // { edicao, pergunta, titulo, texto, link? }
    noComeco: ['2016', '2020.1', '2022', '2024'], // as quatro do alto no celular; as outras oito vão para o fim
    fim: { titulo: 'Mais oito histórias.' },
    link: (e) => `Ver a edição ${e.tema}, ${e.ano}`, // a de 2016 usa o `link` dela
    leitor: { virar: (pergunta) => `Virar a carta: ${pergunta}`, voltar: 'Virar a carta de volta', fotos: (ano) => `Combos da edição de ${ano}` },
  },
  convite: {
    ancora: 'teste',
    titulo: CONVITE.titulo, // E você, quanto conhece do festival?
    apoio: { pc: 'São dez perguntas e uma nota no fim. Responda a primeira aqui mesmo.', cel: 'São dez perguntas e uma nota no fim. A primeira já está aqui.' },
  },
  casas: {
    ancora: 'casas',
    titulo: 'Ache a sua casa e veja o que ela já\u00a0criou.',
    busca: { rotulo: 'Procure uma casa', dica: 'Digite parte do nome', limpar: 'Limpar a busca' },
    lista: { abrir: 'Ver todas as casas', fechar: 'Fechar a lista de casas', contagem: (n) => (n === 1 ? '1 casa' : `${n} casas`) },
    ficha: (n) => (n === 1 ? 'Participou de 1 edição' : `Participou de ${n} edições`),
    vazio: { titulo: 'Não achamos essa casa.', texto: 'É a sua? Ela pode entrar nas próximas edições.', link: { texto: 'Quero participar', para: '/participar/casas' } },
    botao: { texto: 'Compartilhar esta casa' },
    copiado: 'Link copiado.',
    mensagem: (casa) => `Olha o que ${casa} já criou no Sweet & Coffee Week:`,
    leitor: { antes: 'Ver combos anteriores', depois: 'Ver mais combos', ilustrativa: ', imagem ilustrativa' },
  },
  participaram: {
    titulo: 'As marcas que mais participaram do\u00a0festival.',
    valor: (n) => `${n} edições`,
    chamada: { titulo: 'A sua casa também pode entrar nesta\u00a0história.', botao: { texto: 'Quero participar', para: '/participar/casas' } },
  },
  teste: {
    /* As dez perguntas do site. Só a 6ª encurta, para caber em duas linhas. */
    perguntas: { ...TESTE.perguntas, pontas: { ...TESTE.perguntas.pontas, texto: () => 'Quem esteve na estreia e na edição mais\u00a0recente?' } },
    contagem: (n, total) => `${n} de ${total}`,
    leitorContagem: (n, total) => `Pergunta ${n} de ${total}.`,
    acertou: 'Acertou!',
    errou: { titulo: 'Não foi essa.', texto: (certa) => `A resposta é ${certa}.` },
    proxima: 'Próxima pergunta',
    verNota: 'Ver a minha nota',
    sair: 'Sair do teste',
    fotoAlt: 'Foto de uma edição do festival',
  },
  nota: {
    nota: (n, total) => `Sua nota: ${n} de ${total}.`,
    niveis: TESTE.niveis, // { de, titulo, texto }: 10, 7, 4 e 0, os textos de hoje
    leitorCena: (n) => `Desenho de um bolo que cresce conforme a nota: ${n} de 10.`,
    botao: { texto: 'Mandar para um amigo' },
    mensagem: (n) => (n === 10 ? 'Acertei as 10 no teste do Sweet & Coffee Week. Quero ver você empatar.'
      : n >= 4 ? `Fiz ${n} de 10 no teste do Sweet & Coffee Week. Duvido você fazer mais.`
        : `Fiz ${n} de 10 no teste do Sweet & Coffee Week. Me ajuda a passar menos vergonha.`),
    copiado: 'Mensagem copiada. É só colar na conversa.',
    links: [{ texto: 'Fazer de novo' }, { texto: 'Ver as edições', para: '/edicoes' }],
  },
}
