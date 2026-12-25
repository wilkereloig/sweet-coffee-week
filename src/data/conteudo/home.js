/*
 * Home / "O festival" — conteúdo EDITORIAL (12/10/2026).
 *
 * Só texto e listas escritas pela equipe. Dado histórico e número continuam
 * nas fontes deles (festivalFacts.js, sweetCoffeeHistory.js, handoff/*,
 * proximaEdicao.js) e são combinados nas seções — nada de contagem copiada
 * para cá (§5.2).
 *
 * Títulos com palavra destacada vêm em três partes: { antes, destaque, depois }.
 * O espaço fica FORA do destaque, e a pontuação final vai junto dele quando
 * não pode órfã (§10.5).
 */

/* --- 01 Abertura (institucional; a da edição em destaque vem de
   destaqueEdicao.js) ---------------------------------------------------- */
export const ABERTURA = {
  rotulo: 'Festival gastronômico · Natal/RN',
  /* 16/11/2026: a edição Cartoon terminou e a abertura voltou a ser a do
     FESTIVAL (o destaque de edição está desligado). Frase curta que diz o que o
     festival é para a cidade; casas e Sweet Lovers entram no lead. */
  titulo: { antes: 'O festival que põe ', destaque: 'Natal à mesa', depois: '.' },
  /* Na rolagem a frase inteira vira título, um momento por vez (Wilker, 25/12). [texto, ênfase?] = uma linha; todas do mesmo tamanho. */
  momentos: [
    [['O festival'], ['que põe'], ['Natal à\u00a0mesa.', true]],
    [['A cada'], ['edição,'], ['um\u00a0tema.', true]],
    [['As casas criam'], ['um\u00a0combo', true], ['exclusivo.', true]],
    [['E a cidade'], ['sai para'], ['provar.', true]],
  ],
  historia: 'Desenho que muda com a rolagem. Natal aparece servida em cima de um bolo; uma tampa cobre o bolo e, a cada vez que sobe, surge outro tema: livros, castelo e cinema; chegam, um de cada vez, uma fatia do bolo, coxinhas e um café gelado; anoitece, a cidade sobe atrás da mesa e três pessoas provam o combo: um rapaz come o bolo, uma senhora morde a coxinha e Eline toma o café.',
  lead: 'A cada edição, um tema. As casas criam um combo exclusivo, e a cidade sai para\u00a0provar.',
  cena: 'Desenho de Natal servida em cima de um bolo, com o mar, o Morro do Careca, as casas e os coqueiros. Na frente, uma fatia com uma jangada, duas coxinhas e um café.',
  acaoPrincipal: 'Conhecer as edições',
  acaoSecundaria: 'Como funciona',
  /* A legenda existe para ninguém ler as fotos como material da próxima
     edição: são registros da Lovers (2026.1). */
  /* Espaços inquebráveis em volta do ponto: a linha nunca começa com ele. */
  legenda: 'Registros da edição Lovers · 2026',
  /* Modo destaque: o caminho para o resto da Home continua à vista. */
  destaqueSecundaria: 'Conhecer o festival',
}

/* --- 02 A última edição (reestruturação) ----------------------------------- */
export const ULTIMA_EDICAO = {
  titulo: 'Obrigado,',
  categorias: {
    'Melhor Combo': ['Combo', 'combo'], 'Melhor Doce': ['Doce', 'cupcake'], 'Melhor Salgado': ['Salgado', 'sanduiche'],
    'Melhor Bebida': ['Bebida', 'bebida-gelada'], 'Melhor Criatividade': ['Criatividade', 'estrela'],
    'Melhor Apresentação': ['Apresentação', 'foto'], 'Encantamento em Loja': ['Encantamento', 'loja'],
    'Melhor Atendimento': ['Atendimento', 'atendimento'],
  },
  apoio: 'Vocês foram de casa em casa, provaram os combos da Cartoon e deixaram 6.859 avaliações. São elas que escolhem os vencedores do Sweet Awards.',
  lovers: {
    titulo: 'Super Sweet Lovers',
    texto: 'Quem mais visitou as casas na Caça aos Carimbos.',
    pessoas: [['Matheus Mariz', 'matheus-mariz'], ['Maira Grazielle', 'maira-grazielle'], ['Augusto Matiass', 'augusto-matiass']],
    entrega: {
      titulo: 'Um encontro com a Eline.',
      texto: 'Maira Grazielle e Matheus Mariz foram convidados para sair com a Eline Eulália, idealizadora do festival, e receberam a placa e a foto com o próprio desenho. O Marlon Vinicius preparou um lanche especial de Natal para eles.',
      alt: 'Maira Grazielle, à esquerda, e Matheus Mariz, à direita, seguram a placa de Super Sweet Lover e a foto com o próprio desenho; entre os dois, a Eline Eulália',
    },
  },
  podios: 'Ver todos os pódios',
  secundaria: 'Rever a edição Cartoon',
}

/* ============================================================================
   Home do site cinza (docs/reestruturacao-2026-11/home-cinza.html), 12/12/2026.
   Visual do manual: B10 passo a passo, B17 lâminas, B6 números, B11 balão,
   B14 créditos. Texto aqui; dado em festivalFacts e na base histórica.
   ========================================================================= */
export const COMO = {
  titulo: 'O combo é um\u00a0doce, um\u00a0salgado e\u00a0uma\u00a0bebida.',
  /* Um caso real do começo ao fim (Wilker 22/12). Pódio conferido em
     awardsData.js, edição 2026.1. */
  apoio: 'Veja como foi com o combo d’O Maestro Café na edição Lovers.',
  passos: [
    { id: 'tema', desenho: 'tema', titulo: 'O festival lança um tema', texto: 'Cada edição tem o seu. A Lovers convidou as casas a recriar temas de edições passadas.',
      cena: 'Eline sente o café. O vapor traz os temas de outras edições, um livro, uma claquete e um castelo, que se juntam num coração, o tema da Lovers.' },
    { id: 'combo', desenho: 'manga-confeitar', titulo: 'Cada casa cria um combo', texto: 'Os três itens seguem o tema e são feitos só para aquela edição.',
      cena: 'Um chef rege a cozinha com um batedor, como um maestro. No ritmo dele ficam prontos o sanduíche, a torta de morango e a bebida vermelha.' },
    { id: 'mesa', desenho: 'estrela', titulo: 'A cidade prova e avalia', texto: 'O público vai de casa em casa e dá nota para cada combo que experimenta.',
      cena: 'À mesa, uma moça prova a bebida e um rapaz morde o sanduíche. Cinco estrelas acendem no balão de fala.' },
    { id: 'premio', desenho: 'trofeu', titulo: 'As notas viram prêmio', texto: 'No Sweet Awards, O Maestro levou o 1º lugar em Melhor Combo.',
      cena: 'No palco, as estrelas enchem a placa, que gira e mostra o 1º lugar. O chef ergue a placa com as duas mãos.' },
  ],
  botao: 'Quero participar',
  edicao: 'Ver a edição Lovers',
}

export const TEMAS = {
  /* Título curioso, que convida a entrar nas edições (Wilker 22/12). */
  titulo: 'Já viramos filme, livro e conto de fadas. Por qual você\u00a0começa?',
  botoes: ['Ver as 17 edições'],
}

export const NATAL = {
  titulo: 'Quanto cabe em 17 edições?',
  /* Número por extenso, com os zeros (Wilker 22/12). A comparação usa a capacidade
     da Arena das Dunas, 31.375 lugares: 200.000 ÷ 31.375 = 6,3. */
  numeros: [
    { chave: 'combosSold', icone: 'combo', cor: '#FF4810', mede: 'combos vendidos', escala: 'Daria para pôr um combo em cada cadeira da Arena das Dunas, seis\u00a0vezes.' },
    { chave: 'revenue', icone: 'moedas', cor: '#FDBB1A', mede: 'no caixa das casas', escala: 'Vendas nas docerias, cafés e restaurantes que participaram.' },
    { chave: 'participations', icone: 'manga-confeitar', cor: '#01AFCC', mede: 'combos diferentes criados pelas casas' },
  ],
  botao: 'Ver mais curiosidades',
  nota: 'Totais das 17 edições, de 2016 a 2026.',
}

export const VIVEU = {
  titulo: 'Vale a pena para as casas? Quem viveu\u00a0conta.',
  escolher: 'Escolher quem fala',
  botao: 'Quero viver isso'
}

export const PARTICIPAR = {
  titulo: 'E você, entra por qual porta?',
  portas: [
    { id: 'casa', pergunta: 'Tem uma casa?', texto: 'Crie um combo para as próximas edições.', botao: 'Quero participar', rota: '/participar/casas', botaoIcone: 'loja', cor: 'd-participar', desenho: 'loja' },
    { id: 'empresa', pergunta: 'Tem uma empresa?', texto: 'Coloque a sua marca diante de quem vai às casas provar o tema.', botao: 'Quero patrocinar', rota: '/participar/marcas', cor: 'd-participar', desenho: 'megafone', botaoIcone: 'megafone' },
    /* Porta do público (análise produto 12/12): entre edições, o que o Sweet Lover quer é acompanhar. */
    { id: 'lover', pergunta: 'É Sweet Lover?', texto: 'Acompanhe o festival e saiba primeiro quando a próxima edição for anunciada.', botao: 'Seguir no Instagram', rota: 'https://www.instagram.com/sweetcoffeeweek/', externo: true, cor: '', desenho: 'coracao', botaoIcone: 'instagram' },
  ],
}

export const QUEM_FAZ = {
  titulo: 'Quem fez a Cartoon acontecer.',
  texto: (n) => `Obrigado às ${n} casas que criaram os combos e às marcas que apoiaram a edição.`,
  dica: 'Toque na logo para seguir a casa no Instagram.',
  creditos: { patrocinador: 'Patrocinador', apoio: 'Apoio', realizacao: 'Realização' },
}
