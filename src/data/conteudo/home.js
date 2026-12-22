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
  casas: {
    titulo: (n) => `Obrigado às ${n} casas participantes.`,
    texto: 'Toque na logo para seguir no Instagram.',
  },
}

/* --- 07 Agradecimento ------------------------------------------------------ */
export const AGRADECIMENTO = {
  titulo: 'Obrigado a quem fez a Cartoon acontecer.',
  creditos: { patrocinador: 'Patrocinador', apoio: 'Apoio', realizacao: 'Realização' },
}

/* ============================================================================
   Home do site cinza (docs/reestruturacao-2026-11/home-cinza.html), 12/12/2026.
   Visual do manual: B10 passo a passo, B17 lâminas, B6 números, B11 balão,
   B14 créditos. Texto aqui; dado em festivalFacts e na base histórica.
   ========================================================================= */
export const COMO = {
  titulo: 'Um tema, um combo por casa, a cidade inteira provando.',
  combo: [['Um doce', 'cupcake'], ['Um salgado', 'sanduiche'], ['Uma bebida', 'bebida-gelada']],
  /* Padrão, não regra: ações como o Sweet Gift variam (Wilker 15/12). */
  comboTitulo: 'Um combo criado para o tema.',
  comboTexto: 'Em geral, um doce, um salgado e uma bebida, feitos pela casa.',
  ganhos: [
    ['Para as casas', 'Uma vitrine.', 'O tema dá o assunto, o festival traz o público.', 'loja'],
    ['Para quem prova', 'Um roteiro.', 'Casas novas para conhecer e uma nota para dar a cada combo.', 'trajeto'],
    ['Para Natal', 'Movimento.', 'A cidade circula, descobre e conversa sobre as suas casas.', 'pin'],
  ],
  botao: 'Quero participar',
}

export const TEMAS = {
  /* Histórico, não chamada de ação (Wilker 15/12): cada tema abre a edição. */
  titulo: 'Dezessete edições, com os combos e as casas de cada uma.',
  etiqueta: (ano) => `Edição ${ano}`,
  ver: 'Ver a edição',
  botoes: ['Ver todas as edições'],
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
  titulo: 'Quem viveu conta.',
  escolher: 'Escolher quem fala'
}

export const PARTICIPAR = {
  titulo: 'Feito por quem cria, quem apoia e quem prova.',
  portas: [
    { id: 'casa', pergunta: 'Tem uma casa?', texto: 'Crie um combo para as próximas edições.', botao: 'Quero participar', rota: '/participar', botaoIcone: 'loja', cor: 'd-participar', desenho: 'loja' },
    { id: 'empresa', pergunta: 'Tem uma empresa?', texto: 'Coloque a sua marca diante de quem vai às casas provar o tema.', botao: 'Quero patrocinar', rota: '/participar', cor: 'd-participar', desenho: 'megafone', botaoIcone: 'megafone' },
    /* Porta do público (análise produto 12/12): entre edições, o que o Sweet Lover quer é acompanhar. */
    { id: 'lover', pergunta: 'É Sweet Lover?', texto: 'Acompanhe o festival e saiba primeiro quando a próxima edição for anunciada.', botao: 'Seguir no Instagram', rota: 'https://www.instagram.com/sweetcoffeeweek/', externo: true, cor: '', desenho: 'coracao', botaoIcone: 'instagram' },
  ],
}

export const QUEM_FAZ = {
  titulo: 'Quem fez a Cartoon acontecer.',
  edicao: 'Edição Cartoon · novembro de 2026',
  idealizacao: 'O Sweet & Coffee Week foi idealizado pela Eline Eulália e é realizado pela F2 Experience desde a primeira edição.',
}
