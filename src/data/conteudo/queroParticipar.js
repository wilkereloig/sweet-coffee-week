/*
 * QUERO PARTICIPAR (rota /participar): texto e listas editoriais da página que
 * junta as casas e as marcas que patrocinam ou apoiam (Wilker, 12/12/2026).
 * Estrutura e texto aprovados: docs/reestruturacao-2026-11/site-cinza/quero-participar.html.
 * Desenho: manual da marca §15 e §16; blocos em src/components/blocos/.
 *
 * Nada aqui é dado: os números vêm de festivalFacts.js (os do festival e os da
 * edição Cartoon), as falas de participar.js e as respostas de faqCentral.js.
 */
import { festivalFacts as F, edicaoCartoon as C, textoDoFato } from '../festivalFacts.js'
import FAQ from '../faqCentral.js'

const br = (n, casas = 0) => n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })
const escrito = (f) => `${f.antes || ''}${br(f.value, f.decimais)}${f.depois || ''}`

/* 01 Herói. "Próximas edições" (Wilker, 03/11/2026): a participação é sobre as
   que vêm; nenhuma data aparece antes de a edição ser anunciada. O lead é a
   voz da página no manual §02 (de dono para dono). */
export const HEROI = {
  titulo: { antes: 'Faça parte das ', destaque: 'próximas edições', depois: '.' },
  lead: 'Você cria o combo. O festival leva a cidade até a sua porta.',
  acao: 'Quero participar',
  secundaria: 'Como funciona',
}

/* 02 Duas portas (B18): cada uma leva ao seu trecho da página. */
export const PORTAS = {
  titulo: 'Quem é você nessa história?',
  lista: [
    { id: 'casa', pergunta: 'Tenho uma casa', texto: 'Crie um combo para o tema e entre na vitrine do festival.', botao: 'Ver como funciona', botaoIcone: 'loja', alvo: 'casas',
      cena: 'Desenho animado de uma casa participante: atrás do balcão, a confeiteira monta o combo do tema e uma cliente chega.' },
    { id: 'marca', pergunta: 'Quero patrocinar ou apoiar', texto: 'Coloque a sua marca diante de quem sai de casa para provar.', botao: 'Ver formatos', botaoIcone: 'megafone', alvo: 'marcas',
      cena: 'Desenho animado de uma marca apoiadora: a faixa com a marca na rua, gente passando com o combo e a marca no Instagram do festival.' },
  ],
}

/* 03 Números (B6). Em destaque, a última edição nas redes e no site; embaixo,
   os dez anos. Nunca na mesma conta: os da Cartoon são da edição. */
export const ALCANCE = {
  titulo: 'Uma edição põe a cidade para olhar.',
  /* Cards com gráfico (Wilker, 15/12): Instagram em "+9 milhões" (são 9,82 mi de
     visualizações; 244.827 é outra métrica, interações); site pelo dia de pico. */
  numeros: [
    { chave: 'igViews', antes: '+', valor: 9, depois: ' milhões', mede: 'de visualizações no Instagram da edição', icone: 'instagram' },
    { chave: 'sitePorDia', valor: C.sitePorDia.value, mede: C.sitePorDia.mede,
      grafico: { tipo: 'barras', serie: C.sitePorDia.serie.map(([rotulo, valor]) => ({ rotulo, valor })), destaque: 2, pico: 'sáb.', legenda: 'Pessoas no site por dia, de 5 a 15 de novembro. 94% pelo celular.' } },
    { chave: 'igInteractions', valor: C.igInteractions.value, mede: 'curtidas, comentários, salvamentos e compartilhamentos', icone: 'coracao' },
  ],
  grupo: {
    titulo: 'Em dez anos',
    itens: [
      { texto: `${F.editions.value}`, mede: 'edições' },
      { texto: `${F.participations.value}`, mede: 'combos diferentes criados pelas casas' },
      { texto: textoDoFato(F.combosSold, { longo: true }), mede: 'combos vendidos' },
      { texto: textoDoFato(F.revenue, { longo: true }), mede: 'movimentados nas casas' },
    ].filter((i) => i.texto),
  },
  nota: `Em destaque, a edição Cartoon, de novembro de 2026. Dez anos: as ${F.editions.value} edições, de ${F.firstYear} a 2026.`,
}

/* 04 Mosaico (B5): o público na porta. Os números dos cards são da Cartoon. */
export const PUBLICO = {
  titulo: 'Gente que sai de casa para provar.',
  /* Doce + salgado + bebida é o padrão, não regra absoluta: ações como o
     Sweet Gift variam (CEREBRO, Marca). */
  destaque: { titulo: 'Um combo criado para o tema.', texto: 'Em geral, um doce, um salgado e uma bebida.' },
  cards: [
    { area: 'casas', desenho: 'pessoas', numero: escrito(C.avaliadores), frase: C.avaliadores.mede, texto: 'Na edição Cartoon.' },
    { area: 'prova', desenho: 'estrela', numero: escrito(C.notaMedia), frase: 'de nota média', texto: 'Com 63% de notas 10.' },
    { area: 'natal', desenho: 'pin', numero: escrito(C.leiturasQr), frase: C.leiturasQr.mede, texto: 'Na edição Cartoon.' },
  ],
}

/* 05 Linha da campanha: como a casa aparece, do mistério do tema ao relatório
   (passo a passo contado pelo Wilker em 12/12; os dois compromissos, campanha
   e relatório, confirmados por ele em 18/11/2026). Ativações como a Caça aos
   Carimbos variam por edição e não entram como promessa. */
export const CAMPANHA = {
  titulo: 'Como a sua casa aparece.',
  apoio: 'Toda casa participante aparece na campanha da edição.',
  momentos: [
    { desenho: 'descobrir', titulo: 'Antes do tema', texto: 'Posts no Instagram deixam o público tentando descobrir o tema.' },
    { desenho: 'megafone', titulo: 'Confirmada', texto: 'A sua casa ganha um post próprio com uma dica do tema, mais o post da sua marca e um em colaboração.' },
    { desenho: 'play', titulo: 'Lançamento', texto: 'Um vídeo temático com a Eline Eulália, fundadora do festival, mostra todos os combos.' },
    { desenho: 'foto', titulo: 'O seu combo', texto: 'Um fotógrafo contratado pelo festival vai à sua casa. Saem os posts do combo, de cada item e dos detalhes.' },
    { desenho: 'mapa', titulo: 'Na Rota da Doçura', texto: 'A sua casa entra no mapa interativo da edição, com endereço e informações.' },
    { desenho: 'imprensa', titulo: 'Press kit', texto: 'Influenciadores e pessoas conhecidas da região recebem um kit criado para o tema e mostram o festival nas redes.' },
    { desenho: 'loja', titulo: 'Durante o festival', texto: 'A Eline visita a sua casa e grava um reel explicando o seu combo.' },
    { desenho: 'trofeu', titulo: 'Sweet Awards', texto: 'Depois da edição, a organização apura as avaliações do público e divulga os melhores.' },
    { desenho: 'documento', titulo: 'Relatório', texto: 'A sua casa recebe o relatório das avaliações que recebeu.' },
  ],
  anterior: 'Momento anterior',
  proximo: 'Próximo momento',
}

/* 06 Depoimentos (B11): as falas vêm de participar.js (FALAS). */
export const DEPOIMENTOS_TXT = {
  titulo: 'Quem já participou conta.',
  escolher: 'Escolher quem fala',
  verVideo: 'Assistir ao depoimento',
}

/* 07 Passo a passo (B10): do interesse ao combo no balcão. */
export const PASSOS = {
  titulo: 'Do interesse ao combo no balcão.',
  lista: [
    { desenho: 'lapis', titulo: 'Registre o interesse', texto: 'Leva dois minutos e não é inscrição: é o começo da conversa.' },
    { desenho: 'curadoria', titulo: 'A organização entra em contato', texto: 'A participação passa por curadoria.' },
    { desenho: 'manga-confeitar', titulo: 'Crie o combo', texto: 'O tema é anunciado e a casa cria o seu combo, no formato da edição (em geral, doce, salgado e bebida).' },
    { desenho: 'operacao', titulo: 'Tudo pelo Painel SCW', texto: 'Cadastro, combo, fotos e materiais num lugar só.' },
    { desenho: 'avaliacao', titulo: 'A edição', texto: 'O público prova e avalia; a casa acompanha.' },
    { desenho: 'trofeu', titulo: 'Depois', texto: 'A organização apura, o Sweet Awards premia e a casa recebe o relatório das avaliações.' },
  ],
}

/* 08 Marcas (B14): quem esteve com o festival na última edição. Números da
   ação do Sicredi só entram com autorização dele. */
export const MARCAS = {
  titulo: 'Sua marca diante de quem sai de casa para provar.',
  edicao: 'Quem esteve com o festival na edição Cartoon, de 05 a 15 de novembro de 2026.',
  creditos: { patrocinador: 'Patrocinador', apoio: 'Apoio', realizacao: 'Realização' },
}

/* 09 Foto e texto (B4): onde a marca aparece e os formatos que já aconteceram
   (exemplos reais, sem nome de parceiro: docs/regras/09-dado-do-festival.md §9.6). */
export const FORMATOS = {
  titulo: 'Do feed ao balcão das casas.',
  onde: [
    { titulo: 'No digital', texto: 'Posts e stories, reels, site oficial e página de participantes.' },
    { titulo: 'Nas casas', texto: 'Display de mesa, adesivo de vitrine, mapa do festival e materiais impressos.' },
    { titulo: 'Relacionamento', texto: 'Press kit para influenciadores da região, vouchers e brindes, ações com Sweet Lovers.' },
    { titulo: 'Sweet Awards', texto: 'Premiação, cards de resultado e conteúdo dos vencedores.' },
  ],
  listaTitulo: 'Formatos que já aconteceram',
  lista: [
    { titulo: 'Benefício cruzado', texto: 'O cupom fiscal do combo dava desconto num cinema parceiro.' },
    { titulo: 'Sorteio para o público', texto: 'Curtir a publicação de um participante valia a chance de ganhar uma máquina de café.' },
    { titulo: 'Prêmio de avaliação', texto: 'Quem avaliava os combos concorria a uma mesa de jantar.' },
    { titulo: 'Ativação temática', texto: 'Uma distribuidora de ingredientes assinou “os ingredientes mais mágicos” da edição.' },
    { titulo: 'Título oficial da edição', texto: 'Um parceiro foi apresentado como o “Cinema Oficial” da edição.' },
    { titulo: 'Parceria de origem', texto: 'Instituições e fornecedores locais apoiaram uma edição temática regional.' },
  ],
  nota: 'A organização responde com os formatos possíveis.',
}

/* 10 Perguntas (B12): respostas da central de dúvidas (fonte única). */
const IDS = [
  'quais-tipos-de-negocios', 'e-obrigatorio-ter-loja-fisica', 'pre-cadastro-garante-participacao',
  'existe-taxa-de-participacao', 'precisa-criar-combo-exclusivo', 'casa-recebe-relatorio-das-avaliacoes',
  'como-patrocinar-ou-apoiar', 'tipos-de-parceria',
]
export const PERGUNTAS = {
  titulo: 'Antes de registrar.',
  lista: IDS.map((id) => FAQ.perguntas.find((p) => p.id === id)).filter(Boolean)
    .map((p) => ({ id: p.id, pergunta: p.p, resposta: p.r })),
  todas: 'Todas as dúvidas',
  jaParticipou: { texto: 'Sua casa já esteve em uma edição?', painel: 'Abrir o Painel SCW' },
}

/* 11 Formulário (B13): uma conversa, duas entradas. A casa segue para o
   registro de interesse (página própria, com a verificação anti-robô); a marca
   escreve aqui mesmo. Campos e opções da marca: src/lib/supportInterest.js. */
export const CONVERSA = {
  titulo: 'Comece a conversa.',
  voce: 'Você',
  opcoes: [
    { id: 'casa', rotulo: 'Tenho uma casa', desenho: 'loja' },
    { id: 'marca', rotulo: 'Quero patrocinar ou apoiar', desenho: 'megafone' },
  ],
  casa: {
    texto: 'O registro leva dois minutos: você, a sua casa e o contato. A organização chama quando a próxima seleção abrir.',
    botao: 'Registrar interesse',
    nota: 'Registrar interesse não garante vaga.',
  },
  marca: {
    campos: {
      nome: 'Seu nome', empresa: 'Empresa ou marca', email: 'E-mail', whatsapp: 'WhatsApp',
      segmento: 'Segmento', interesse: 'Tipo de apoio', mensagem: 'Conte como a sua marca quer apoiar',
    },
    escolha: 'Escolha',
    opcional: 'opcional',
    contato: 'Informe pelo menos um contato: e-mail ou WhatsApp.',
    enviar: 'Enviar',
    enviando: 'Enviando…',
    erro: 'Não foi possível enviar agora. Tente de novo em instantes.',
    sucesso: { titulo: 'Recebemos.', texto: 'A organização responde pelo contato que você deixou.', outra: 'Enviar outra mensagem' },
  },
  privacidade: 'Suas respostas vão para a equipe do Sweet & Coffee Week e servem para analisar o seu interesse e falar com você.',
  politica: 'Política de Privacidade',
}
