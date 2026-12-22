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
  lead:
    'A cada edição, um tema. Cafeterias, docerias e restaurantes criam um combo autoral inspirado no tema, e a cidade sai de casa para provar, avaliar e escolher os destaques.',
  acaoPrincipal: 'Conhecer as edições',
  acaoSecundaria: 'Como funciona',
  /* A legenda existe para ninguém ler as fotos como material da próxima
     edição: são registros da Lovers (2026.1). */
  /* Espaços inquebráveis em volta do ponto: a linha nunca começa com ele. */
  legenda: 'Registros da edição Lovers · 2026',
  ficha: { edicoes: 'Edições', anos: 'Anos', ultima: 'Última edição', proxima: 'Próxima edição' },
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
  titulo: 'Um tema, um combo por casa, a cidade inteira provando.',
  /* Um caso real do começo ao fim (Wilker 22/12). Pódio conferido em
     awardsData.js, edição 2026.1. */
  apoio: 'Veja como foi com o combo d’O Maestro Café na edição Lovers.',
  passos: [
    { id: 'tema', desenho: 'tema', titulo: 'O festival lança um tema', texto: 'Cada edição tem o seu. A Lovers convidou as casas a recriar temas de edições passadas.' },
    /* Padrão, não regra: ações como o Sweet Gift variam (Wilker 15/12). */
    { id: 'combo', desenho: 'manga-confeitar', titulo: 'Cada casa cria um combo', texto: 'Em geral, um doce, um salgado e uma bebida, feitos só para aquela edição.' },
    { id: 'mesa', desenho: 'estrela', titulo: 'A cidade prova e avalia', texto: 'O público vai de casa em casa e dá nota para cada combo que experimenta.' },
    { id: 'premio', desenho: 'trofeu', titulo: 'As notas viram prêmio', texto: 'No Sweet Awards, O Maestro levou o 1º lugar em Melhor Combo.' },
  ],
  botao: 'Quero participar',
  edicao: 'Ver a edição Lovers',
}

export const TEMAS = {
  /* Título curioso, que convida a entrar nas edições (Wilker 22/12). */
  titulo: 'Já viramos filme, livro e conto de fadas. Por\u00a0qual\u00a0você começa?',
  botoes: ['Ver as 17 edições'],
}

/* Prévias das outras páginas (Wilker 22/12): título que dá vontade de entrar. */
export const ADIVINHE = {
  titulo: (n, total) => `Uma casa esteve em ${n} das ${total} edições. Qual?`,
  dica: 'Toque na logo em que você aposta.',
  edicoes: (n) => `${n} edições`,
  acertou: (nome) => `Acertou! É a ${nome}.`,
  errou: (nome) => `Quase! É a ${nome}.`,
  botao: 'Ver mais curiosidades',
}

export const ESTANTE = {
  titulo: 'Quem tem a estante mais cheia de troféus?',
  legenda: 'Cada troféu é um lugar no pódio.',
  lugar: (l) => `${l}º lugar`,
  total: (n) => `${n} vezes no pódio`,
  detalhe: (r) => `: ${r.p1} em 1º, ${r.p2} em 2º e ${r.p3} em 3º lugar.`,
  botao: 'Ver todos os vencedores',
}

export const PERGUNTE = {
  titulo: 'O que você quer saber?',
  perguntas: [
    ['quando-acontece-a-proxima-edicao', 'Quando acontece a próxima edição?'],
    ['o-combo-fica-disponivel-depois', 'O combo fica disponível depois do encerramento?'],
    ['quem-pode-votar', 'Quem avalia os combos?'],
    ['preciso-comprar-ingresso', 'Preciso comprar ingresso?'],
    ['posso-montar-um-roteiro', 'Posso montar um roteiro com vários participantes?'],
    ['criancas-podem-participar', 'Crianças podem participar?'],
  ],
  botao: 'Escrever para a organização',
}

export const NATAL = {
  titulo: 'O que 17 edições deixaram na cidade.',
  /* [chave, o que mede, ícone]. Cada um num card (Wilker 15/12); a volta das
     marcas virou o anel do último card. */
  numeros: [
    ['combosSold', 'combos vendidos', 'combo'],
    ['revenue', 'movimentados nas casas', 'loja'],
    ['participations', 'combos diferentes criados pelas casas', 'manga-confeitar'],
  ],
  voltam: 'das marcas voltaram para outra edição',
  nota: 'Totais das 17 edições, de 2016 a 2026.',
}

export const VIVEU = {
  titulo: 'E para as casas, vale a pena? Quem viveu conta.',
  escolher: 'Escolher quem fala'
}

export const PARTICIPAR = {
  titulo: 'E você, entra por qual porta?',
  portas: [
    { id: 'casa', pergunta: 'Tem uma casa?', texto: 'Crie um combo para as próximas edições.', botao: 'Quero participar', rota: '/participar', botaoIcone: 'loja', cor: 'd-participar', desenho: 'loja' },
    { id: 'empresa', pergunta: 'Tem uma empresa?', texto: 'Coloque a sua marca diante de quem vai às casas provar o tema.', botao: 'Quero patrocinar', rota: '/participar', cor: 'd-participar', desenho: 'megafone', botaoIcone: 'megafone' },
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
