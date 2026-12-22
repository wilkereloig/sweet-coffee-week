/*
 * Curiosidades (`/curiosidades`, amarelo) — texto da página. Só curiosidades:
 * as marcas, quem mais voltou e os fatos dos dez anos. A premiação inteira
 * mora no Sweet Awards (Wilker, 15/12/2026). Os números saem de
 * festivalFacts.js e de src/pages/curiosidades/consulta.js; nada digitado.
 */
export const CONVITE = {
  titulo: 'Quanto você conhece do festival?',
  lead: 'São dez perguntas sobre dez anos de Sweet & Coffee Week. No fim, a sua nota.',
  fazer: 'Fazer o teste',
  direto: 'Ir direto às curiosidades',
  diretoTexto: 'As histórias das edições e todas as casas que já passaram por aqui.',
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
  ver: 'Ver as curiosidades',
  denovo: 'Fazer de novo',
}

/* Uma história por edição. Fontes: edicoesData.js, edicoesNarrativa.js e, para a
   meia-entrada (2022) e o passaporte (2023), publicações do Instagram do festival. */
export const MURAL = {
  titulo: 'O que você talvez não saiba do festival.',
  teste: 'Fazer o teste',
  edicao: (e) => `${e.tema}, ${e.ano}`,
  itens: [
    { edicao: '2016', titulo: 'O festival nasceu sem tema.', texto: 'Eram 13 casas, combos criados só para aqueles dias e um preço único. A jornalista Eline Eulália queria aproximar a cidade das docerias e cafeterias que estavam surgindo.' },
    { edicao: '2017.2', titulo: 'O combo aprendeu a virar presente.', texto: 'O Sweet Gift, feito para levar, estreou na Páscoa e já estava de volta na edição seguinte.' },
    { edicao: '2019.1', titulo: 'O público pediu um prêmio.', texto: 'Assim nasceu o Sweet Awards, com uma categoria só: Melhor Combo.' },
    { edicao: '2019.2', titulo: 'Teve Chá de Desaniversário.', texto: 'As lojas viraram cenário, com figurino, embalagem e história.' },
    { edicao: '2020.1', titulo: 'O festival foi até a sua casa.', texto: 'Na pandemia, o combo viajou por entrega e retirada.' },
    { edicao: '2021.2', titulo: 'O sertão e o mar entraram na receita.', texto: 'Castanha de caju, mel de jandaíra e queijo artesanal, numa edição com o Sebrae-RN.' },
    { edicao: '2022', titulo: 'O combo dava meia-entrada no cinema.', texto: 'Quem guardava o cupom fiscal do combo pagava metade no Moviecom. A edição era sobre filmes, claro.' },
    { edicao: '2023', titulo: 'Já teve passaporte.', texto: 'Cada casa era um destino, e cada visita rendia um carimbo.' },
    { edicao: '2024', titulo: 'Cada combo era um livro.', texto: 'O nome era o título, e os ingredientes contavam a trama.' },
    { edicao: '2026.1', titulo: 'Nos dez anos, o tema foi a memória.', texto: 'Cada casa escolheu uma edição antiga e criou de novo.' },
  ],
}

export const CURIOSIDADES = {
  voltaram: {
    titulo: 'As marcas que mais voltaram.',
    apoio: (total) => `Entre as ${total} edições, de 2016 a 2026.`,
    valor: (n) => `${n} edições`,
    detalhe: (m) => `Desde ${m.edicoes[0]}`,
    nota: (total) => `Nenhuma marca esteve nas ${total} edições. Uma marca conta uma vez por edição, mesmo com várias lojas; empate fica na mesma posição.`,
  },
  marcas: {
    titulo: 'Todas as marcas que já participaram.',
    rotuloBusca: 'Procure uma marca',
    dica: 'Digite parte do nome',
    indice: 'Letras',
    /* Só diz quantas achou durante a busca: contagem fixa no topo da lista,
       não (GOSTO, viver-bem 22/11). */
    contagem: (n, total) => (n === total ? '' : `${n} de ${total} marcas`),
    vazio: (termo) => `Nenhuma marca com “${termo}”. Tente parte do nome.`,
    edicoes: (n) => (n === 1 ? '1 edição' : `${n} edições`),
    abrir: (nome) => `Ver as edições de ${nome}`,
  },
  chamada: {
    titulo: 'A próxima marca desta lista pode ser a sua.',
    acao: 'Quero participar',
  },
}
