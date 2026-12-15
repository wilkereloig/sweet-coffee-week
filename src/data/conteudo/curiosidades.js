/*
 * Curiosidades (`/curiosidades`, amarelo) — texto da página. Só curiosidades:
 * as marcas, quem mais voltou e os fatos dos dez anos. A premiação inteira
 * mora no Sweet Awards (Wilker, 15/12/2026). Os números saem de
 * festivalFacts.js e de src/pages/curiosidades/consulta.js; nada digitado.
 */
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
    marcas: 'marcas já participaram',
    voltam: 'das marcas voltaram em outra edição',
    novas: 'marcas novas por edição, em média',
    grupo: 'E mais',
    temas: (temas, edicoes) => ({ texto: `${temas} temas`, mede: `em ${edicoes} edições: a primeira, em 2016, não teve tema` }),
    participacoes: (n) => ({ texto: `${n}`, mede: 'participações, um combo de cada marca por edição' }),
    mencao: { texto: '1 Menção Honrosa', mede: 'em 2021.1 (Séries), em Encantamento em Loja, para quatro casas' },
    nota: 'Nenhum fato compara uma edição com outra.',
  },
  marcas: {
    titulo: 'Todas as marcas que já participaram.',
    rotuloBusca: 'Procure uma marca',
    dica: 'Digite parte do nome',
    indice: 'Letras',
    contagem: (n, total) => (n === total ? `${total} marcas` : `${n} de ${total} marcas`),
    vazio: (termo) => `Nenhuma marca com “${termo}”. Tente parte do nome.`,
    edicoes: (n) => (n === 1 ? '1 edição' : `${n} edições`),
    abrir: (nome) => `Ver as edições de ${nome}`,
  },
  chamada: {
    titulo: 'A próxima marca desta lista pode ser a sua.',
    acao: 'Quero participar',
  },
}
