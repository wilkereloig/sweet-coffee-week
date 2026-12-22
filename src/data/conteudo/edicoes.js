/*
 * Edições — identidade editorial das 17 edições e textos de interface da página.
 *
 * Aqui só mora o que é EDITORIAL: o tema como a página o apresenta, a etapa
 * (a frase curta que acompanha o ano no detalhe). Dado histórico (período, marcas, premiação, fotos) continua
 * vindo das fontes de sempre — src/data/handoff/edicoesData.js,
 * src/data/handoff/awardsData.js e src/data/imageLibrary.js — e o texto longo
 * (lead, marco, curiosidade, legado) de src/data/edicoesNarrativa.js.
 *
 * A capa de cada edição é uma foto de combo completo, escolhida em
 * src/data/imageLibrary.js (editionComboCover; Wilker, 15/12/2026).
 */
export const CENAS = [
  { code: '2016',   tema: 'Início',              etapa: 'O primeiro circuito' },
  { code: '2017.1', tema: 'Páscoa',              etapa: 'Chocolate e presente' },
  { code: '2017.2', tema: 'Doces do Mundo',      etapa: 'Viagem gastronômica' },
  { code: '2018.1', tema: 'Namorados',           etapa: 'Afeto à mesa' },
  { code: '2018.2', tema: 'Sabores da Infância', etapa: 'Memória afetiva' },
  { code: '2019.1', tema: 'Pâtisserie Francesa', etapa: 'Técnica e elegância' },
  { code: '2019.2', tema: 'Contos de Fadas',     etapa: 'Imaginação' },
  { code: '2020.1', tema: 'No Ritmo da Música',  etapa: 'Trilha sonora' },
  { code: '2020.2', tema: 'Heróis & Vilões',     etapa: 'Cultura pop' },
  { code: '2021.1', tema: 'Séries',              etapa: 'Maratona de sabores' },
  { code: '2021.2', tema: 'Terras Potiguares',   etapa: 'Identidade local' },
  { code: '2022',   tema: 'Movies',              etapa: 'Cinema' },
  { code: '2023',   tema: 'Trip',                etapa: 'Rota pelo mundo' },
  { code: '2024',   tema: 'Books',               etapa: 'Literatura e café' },
  { code: '2025',   tema: 'Celebration',         etapa: 'Festa e rito' },
  { code: '2026.1', tema: 'Lovers',              etapa: 'Especial 10 anos' },
  /* `ilustrativa`: as fotos de combo da Cartoon trazem o cenário criado para o
     tema de cada casa — a galeria diz isso (§6.12: imagem que não é registro
     cru se identifica). */
  { code: '2026.2', tema: 'Cartoon',             etapa: 'Universo da animação', ilustrativa: true },
]

/* Vídeo de lançamento da edição no Instagram oficial (link limpo, sem parâmetro
   de rastreio). O arquivo e a capa vêm de imageLibrary.videoLancamentoEdicao().
   Cartoon: reel de 07/10/2026 — saiu da abertura da Home em 16/11/2026. */
export const LANCAMENTOS = {
  '2026.2': 'https://www.instagram.com/reel/DeNRdZvBubh/',
}

export const PREMIACAO = {
  'nao-teve': 'Sem premiação nesta edição',
  'nao-encontrada': 'Sem registro no acervo',
  completa: 'Premiação registrada',
  completa_em_publicacoes_oficiais: 'Premiação registrada',
  parcial: 'Premiação parcial',
  'em-apuracao': 'Premiação em apuração',
}

/* Textos de interface. Nada aqui é dado do festival. */
export const TEXTOS = {
  galeria: 'Fotos da edição',
  galeriaCombos: 'Os combos da edição',
  galeriaPendente: 'Galeria pendente',
  marcasPendentes: 'Lista de participantes pendente.',
  /* O acervo não identifica qual foto é de qual marca (2016–2025): a galeria é
     o registro da EDIÇÃO, e a lista de marcas segue textual. Dizer isso evita
     que alguém leia a foto como sendo de uma casa da lista. */
  notaFotos: 'As fotos são registros da edição e não identificam a marca de cada combo.',
  /* Galeria por marca: um combo de cada participante. Quando nem toda marca tem
     foto no acervo, a nota diz quantas têm — a ausência fica dita. */
  notaCombos: (fotos, marcas) => (marcas && fotos < marcas
    ? `Um combo de cada marca participante. ${fotos} das ${marcas} marcas têm foto no acervo.`
    : 'Um combo de cada marca participante.'),
  /* Galeria com cenário ilustrativo (CENAS[].ilustrativa). */
  notaIlustrativa: 'Imagens ilustrativas: os combos aparecem em cenário criado para o tema de cada casa.',
  lancamento: {
    titulo: 'O lançamento da edição',
    texto: 'O vídeo que anunciou o tema e as datas, publicado no Instagram do festival.',
    video: (tema) => `Vídeo de lançamento da edição ${tema}`,
    instagram: 'Ver no Instagram',
  },
}

/* ---------------------------------------------------------------------------
   A página é uma linha do tempo que se percorre, e cada edição conta a sua
   história em capítulos (Wilker, 22/12/2026).
   ------------------------------------------------------------------------- */
export const PAGINA = {
  heroi: {
    titulo: ['Dez anos, ', 'uma história', ' por edição.'],
    lead: 'Tudo começou com 13 casas, em 2016. Percorra a linha e veja o que cada tema fez a cidade provar.',
    comecar: 'Começar em 2016',
    ultima: (tema) => `Ir para a ${tema}`,
  },
  linha: {
    navegar: 'Anos do festival',
    ver: (tema) => `Entrar na edição ${tema}`,
    entrar: 'Entrar nesta edição',
    marcas: (n) => (n === 1 ? '1 marca' : `${n} marcas`),
  },
  chamada: {
    titulo: 'A próxima história começa com uma casa.',
    acao: 'Quero participar',
  },
  /* A história de uma edição, capítulo a capítulo. */
  detalhe: {
    todas: 'Voltar à linha do tempo',
    ler: 'Ler a história',
    marcou: 'O que marcou a edição',
    historias: 'Histórias desta edição',
    venceu: 'Quem venceu',
    ficou: 'O que ficou',
    segue: 'E a história continua em',
    verProxima: 'Ir para a próxima edição',
    sugestao: (tema) => `Esteve na ${tema}? Conte para a organização.`,
    escrever: 'Escrever para a organização',
  },
}
