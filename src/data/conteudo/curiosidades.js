/*
 * Curiosidades (`/curiosidades`, amarelo) — texto da página. Só curiosidades:
 * as marcas, quem mais voltou e os fatos dos dez anos. A premiação inteira
 * mora no Sweet Awards (Wilker, 15/12/2026). Os números saem de
 * festivalFacts.js e de src/pages/curiosidades/consulta.js; nada digitado.
 */
export const JOGOS = {
  titulo: 'Você conhece bem o festival?',
  passo: (n, total) => `Pergunta ${n} de ${total}.`,
  perguntas: {
    mais: (certa, total) => `Uma casa esteve em ${certa.n} das ${total} edições. Qual?`,
    primeira: () => 'Qual destas casas já estava na primeira edição, em 2016?',
    tema: () => 'A primeira edição não teve tema. Qual foi o primeiro?',
  },
  respostas: { mais: (o) => `${o.n} edições`, primeira: (o) => `Desde ${o.ano}`, tema: (o) => `${o.ano}` },
  dica: 'Toque na sua aposta.',
  acertou: (nome) => `Acertou: ${nome}!`,
  errou: (nome) => `Quase! A resposta é ${nome}.`,
  placar: (n, total) => (n === total ? 'Você acertou todas.' : `Você acertou ${n} de ${total}.`),
  proxima: 'Próxima pergunta',
  denovo: 'Jogar de novo',
}

export const CURIOSIDADES = {
  heroi: {
    titulo: ['Curiosidades ', 'do festival', '.'],
    lead: 'Todas as marcas que já passaram pelo Sweet & Coffee Week, quem mais voltou e o que dez anos de festival contam.',
    procurar: 'Procurar uma marca',
    voltaram: 'Quem mais voltou',
  },
  voltaram: {
    titulo: 'As marcas que mais voltaram.',
    apoio: (total) => `Entre as ${total} edições, de 2016 a 2026.`,
    valor: (n) => `${n} edições`,
    detalhe: (m) => `Desde ${m.edicoes[0]}`,
    nota: (total) => `Nenhuma marca esteve nas ${total} edições. Uma marca conta uma vez por edição, mesmo com várias lojas; empate fica na mesma posição.`,
  },
  fatos: {
    titulo: 'Dez anos em fatos.',
    criacoes: 'combos diferentes criados pelas casas',
    voltam: 'das marcas voltaram em outra edição',
    novas: 'marcas novas por edição, em média',
    grupo: 'E mais',
    temas: (temas, edicoes) => ({ texto: `${temas} temas`, mede: `em ${edicoes} edições: a primeira, em 2016, não teve tema` }),
    edicoes: (n) => ({ texto: `${n}`, mede: 'edições desde 2016' }),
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
