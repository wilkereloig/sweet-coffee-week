/*
 * Curiosidades (`/curiosidades`, amarelo) — texto da página. Só curiosidades:
 * as marcas, quem mais participou e os fatos dos dez anos. A premiação inteira
 * mora no Sweet Awards (Wilker, 15/12/2026). Os números saem de
 * festivalFacts.js e de src/pages/curiosidades/consulta.js; nada digitado.
 */
export const CONVITE = {
  titulo: 'E você, quanto conhece do festival?',
  lead: 'São dez perguntas e uma nota no fim. A primeira já está aqui: toque na resposta para começar.',
}

export const TESTE = {
  passo: (n, total) => `Pergunta ${n} de ${total}.`,
  fotoAlt: 'Foto de uma edição do festival',
  /* `texto` = a pergunta; `conta` = o que a resposta ensina. */
  perguntas: {
    ano: { texto: () => 'Em que ano o festival começou?', conta: () => 'Foi em setembro, com 13 casas de Natal.' },
    tema: { texto: () => 'A primeira edição não teve tema. Qual foi o primeiro?', conta: () => 'Desde então, cada edição ganha um tema.' },
    mesa: { texto: () => 'De qual edição é esta foto?', conta: () => 'Teve até combo inspirado em Alice no País das Maravilhas.' },
    mais: { texto: (certa) => `Qual destas casas esteve em ${certa.n} edições?`, conta: () => 'Nenhuma outra casa voltou tantas vezes.' },
    coxinha: { texto: () => 'Esta coxinha é de qual edição?', conta: () => 'Carnaval, São João e aniversário viraram combo.' },
    pontas: { texto: () => 'Só uma casa esteve na primeira edição e na mais recente. Qual?', conta: () => 'Da estreia, em 2016, à Cartoon, em 2026.' },
    awards: { texto: () => 'Em qual edição nasceu o Sweet Awards?', conta: () => 'Começou com uma categoria só: Melhor Combo.' },
    falso: { texto: () => 'Três destes temas já foram edição. Qual nunca foi?', conta: () => 'Ainda não teve picadeiro por aqui.' },
    gift: { texto: () => 'O que é o Sweet Gift?', conta: () => 'Ele estreou na edição de Páscoa, em 2017.' },
    combos: { texto: () => 'Quantos combos diferentes as casas já criaram?', conta: () => 'É uma criação por casa, a cada edição.' },
  },
  acertou: 'Acertou!',
  errou: (nome) => `A resposta é ${nome}.`,
  proxima: 'Próxima pergunta',
  verNota: 'Ver a minha nota',
  nota: (n, total) => `Sua nota: ${n} de ${total}.`,
  de: (total) => `de ${total}`,
  /* Do mais alto para o mais baixo: vale o primeiro que a nota alcança. */
  niveis: [
    { de: 10, titulo: 'Você sabe tudo do festival.', texto: 'Nenhum erro. Veja se alguma história ainda te surpreende.' },
    { de: 7, titulo: 'Sweet Lover de verdade.', texto: 'Dá para ver que você acompanha. O que faltou está nas curiosidades.' },
    { de: 4, titulo: 'Você já é da casa.', texto: 'Conhece bem o caminho. As curiosidades contam o resto.' },
    { de: 0, titulo: 'Você está chegando agora.', texto: 'Bom começo: tem dez anos de história para descobrir.' },
  ],
  ver: 'Voltar às curiosidades',
  denovo: 'Fazer de novo',
}

/* Uma história por edição: a pergunta na frente da carta, a história no verso.
   Fontes: edicoesData.js, edicoesNarrativa.js, acervo/ACERVO-OFICIAL.md e, para a
   Caça ao Combo (2017), a campanha do agasalho (2020), o Sweet Carpet (2020), a
   meia-entrada (2022) e o passaporte (2023), publicações do Instagram do festival. */
export const CARTAS = {
  titulo: 'O que você talvez não saiba do festival.',
  lead: 'Toque em uma foto para virar a carta e descobrir a história.',
  edicao: (e) => `Ver a edição ${e.tema}, ${e.ano}`,
  voltar: 'Virar a carta de volta',
  itens: [
    { edicao: '2016', pergunta: 'Qual foi o tema da primeira edição?', titulo: 'Nenhum. Ela nasceu sem tema.', texto: 'Eram 13 casas e combos criados só para aqueles dias. A jornalista Eline Eulália queria aproximar a cidade das docerias e cafeterias que estavam surgindo.' },
    { edicao: '2017.1', pergunta: 'O que se caçava na Páscoa do festival?', titulo: 'Combos.', texto: 'A edição de 2017 fez a Caça ao Combo, com direito a ovo voucher.' },
    { edicao: '2017.2', pergunta: 'E quem quer dar o festival de presente?', titulo: 'Leva o Sweet Gift.', texto: 'A versão para presentear estreou na Páscoa e já estava de volta na edição seguinte.' },
    { edicao: '2019.1', pergunta: 'De quem foi a ideia do prêmio?', titulo: 'Do público.', texto: 'As pessoas pediram, e assim nasceu o Sweet Awards, com uma categoria só: Melhor Combo.' },
    { edicao: '2019.2', pergunta: 'O que se serve num Chá de Desaniversário?', titulo: 'Um combo inspirado em Alice.', texto: 'As lojas viraram cenário, com figurino, embalagem e história.' },
    { edicao: '2020.1', pergunta: 'O que o festival fez quando ninguém podia sair?', titulo: 'Foi até a casa das pessoas.', texto: 'Na pandemia, o combo viajou por entrega e retirada. A edição também fez campanha do agasalho com a Cruz Vermelha do RN.' },
    { edicao: '2020.2', pergunta: 'Já ouviu falar no Sweet Carpet?', titulo: 'Era o tapete da premiação.', texto: 'A cerimônia do Sweet Awards teve tapete e transmissão ao vivo, e a edição ainda fez concurso de fantasia.' },
    { edicao: '2021.2', pergunta: 'Que gosto tem o Rio Grande do Norte?', titulo: 'De sertão e de mar.', texto: 'Castanha de caju, mel de jandaíra e queijo artesanal entraram na receita, numa edição com o Sebrae-RN.' },
    { edicao: '2022', pergunta: 'Como um combo virava ingresso de cinema?', titulo: 'Com o cupom fiscal na mão.', texto: 'Quem guardava o cupom do combo pagava meia no Moviecom. A edição era sobre filmes, claro.' },
    { edicao: '2023', pergunta: 'Quem carimbava o passaporte?', titulo: 'As próprias casas.', texto: 'Cada uma era um destino, e cada visita rendia um carimbo.' },
    { edicao: '2024', pergunta: 'Dá para provar um livro?', titulo: 'Em 2024, todo combo era um.', texto: 'O nome era o título, e os ingredientes contavam a trama.' },
    { edicao: '2026.1', pergunta: 'Qual foi o tema dos dez anos?', titulo: 'A memória.', texto: 'Cada casa escolheu uma edição antiga e criou de novo.' },
  ],
}

export const CURIOSIDADES = {
  /* Só o ranking: sem linha de apoio nem nota de método (Wilker, 22/12/2026). */
  participaram: {
    titulo: 'As marcas que mais participaram do festival.',
    valor: (n) => `${n} edições`,
  },
  casas: {
    titulo: 'Ache a sua casa e veja o que ela já criou.',
    rotuloBusca: 'Procure uma casa',
    dica: 'Digite parte do nome',
    abrir: 'Ver todas as casas',
    fechar: 'Fechar a lista de casas',
    contagem: (n) => (n === 1 ? '1 casa' : `${n} casas`),
    vazio: (termo) => `Nenhuma casa com “${termo}”. Tente parte do nome.`,
    edicoes: (n) => (n === 1 ? 'Participou de 1 edição' : `Participou de ${n} edições`),
    ilustrativa: ', imagem ilustrativa',
    antes: 'Ver combos anteriores',
    depois: 'Ver mais combos',
  },
  chamada: {
    titulo: 'A próxima marca desta lista pode ser a sua.',
    acao: 'Quero participar',
  },
}
