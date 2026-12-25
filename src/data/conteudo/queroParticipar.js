/*
 * QUERO PARTICIPAR: texto e listas editoriais. Desde 22/12/2026 (Wilker: "divida
 * bem essa página para ter essa diferença clara") são três endereços:
 *   /participar         → ENTRADA: a escolha
 *   /participar/casas   → CASAS: vende a participação, até o registro de interesse
 *   /participar/marcas  → MARCAS_PG: patrocínio e apoio, até a proposta
 * Desenho: manual da marca §15 e §16; blocos em src/components/blocos/.
 *
 * Nada aqui é dado: os números vêm de festivalFacts.js (os do festival e os da
 * edição Cartoon), as falas de participar.js e as respostas de faqCentral.js.
 */
import { festivalFacts as F, edicaoCartoon as C } from '../festivalFacts.js'
import FAQ from '../faqCentral.js'

const br = (n, casas = 0) => n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })

/* Entrada: um balcão, dois lados (Wilker, 25/12/2026). A participação é sobre as próximas
   edições; nenhuma data aparece antes de a edição ser anunciada. */
export const ENTRADA = {
  titulo: 'Quero participar do Sweet\u00a0&\u00a0Coffee\u00a0Week',
  cena: 'Desenho de um balcão com dois lados. De um, uma cozinheira fecha o combo com a bebida e empurra a bandeja. Do outro, um rapaz recebe o combo com um copo na mão; no copo, na sacola e no display está escrito Sua marca.',
  portas: [
    { id: 'casas', rota: '/participar/casas', titulo: ['Tenho', 'uma casa'], texto: 'Você cria o combo e a cidade vem\u00a0provar.', acao: 'Como participar', icone: 'loja' },
    { id: 'marcas', rota: '/participar/marcas', titulo: ['Quero', 'patrocinar'], texto: 'A sua marca junto de quem sai para\u00a0provar.', acao: 'Como apoiar', icone: 'megafone' },
  ],
  publico: 'Veio para provar? Não tem ingresso nem inscrição. É só ir às casas quando o festival acontece.',
}

/* Heróis das duas páginas e a troca de caminho no fim de cada uma. */
export const CASAS = {
  titulo: { antes: 'A cidade ', destaque: 'na porta', depois: ' da\u00a0sua\u00a0casa.' },
  lead: 'Você cria um combo para o tema. O festival leva o público para provar.',
  acao: 'Registrar interesse',
  secundaria: 'Como funciona',
  troca: { titulo: 'Sua empresa quer patrocinar ou apoiar?', botao: 'Como apoiar', rota: '/participar/marcas', icone: 'megafone' },
}
export const MARCAS_PG = {
  titulo: { antes: 'Sua marca onde a cidade ', destaque: 'prova', depois: '.' },
  lead: 'No celular, na mesa e na vitrine das casas do festival.',
  acao: 'Enviar proposta',
  secundaria: 'Onde a marca aparece',
  troca: { titulo: 'Você tem uma casa e quer criar um combo?', botao: 'Como participar', rota: '/participar/casas', icone: 'loja' },
}

/* Os três que importam para a marca (Wilker, 18/12): visualizações no Instagram,
   combos vendidos e o valor nas casas. Só os dados, com ícone, sem foto (24/12). */
export const ALCANCE = {
  titulo: 'O público vê, prova e compra.',
  total: { icone: 'instagram', viva: '#3D1308', antes: '+', inteiro: br(F.igViewsPerfil.value * 1e6), frase: 'de visualizações no Instagram do festival', texto: `Posts e stories, ${F.igViewsPerfil.periodo}.` },
  edicao: `Nas ${F.editions.value} edições, por estimativa da organização`,
  dados: [
    { icone: 'combo', viva: '#F10767', antes: '+', inteiro: br(F.combosSold.value * 1e3), frase: 'combos vendidos' },
    { icone: 'moedas', viva: '#FEF0DD', antes: '+R$', inteiro: br(F.revenue.value * 1e6), frase: 'movimentados nas casas' },
  ],
}

/* 04 O público na porta: só os dados, sem foto nem card (Wilker, 24/12). O total é das
   edições; os outros três são da mais recente. Número por extenso, com os zeros. */
export const PUBLICO = {
  titulo: 'Gente que sai de casa para provar.',
  total: { icone: 'moedas', viva: '#FDBB1A', antes: '+R$', inteiro: br(F.revenue.value * 1e6), frase: 'movimentados nas casas', texto: `Estimativa da organização para as ${F.editions.value} edições.` },
  edicao: 'Só na edição Cartoon',
  dados: [
    { icone: 'avaliacao', viva: '#01AFCC', inteiro: br(C.avaliacoes.value), frase: 'avaliações dos combos', texto: `Feitas por ${br(C.avaliadores.value)} pessoas.` },
    { icone: 'estrela', viva: '#F10767', inteiro: br(C.notaMedia.value, 1), frase: 'de nota média, de 0 a 10', texto: `${C.notas10.value}% das notas foram 10.` },
    { icone: 'pin', viva: '#FF4810', antes: '+', inteiro: br(C.leiturasQr.value * 1e3), frase: C.leiturasQr.mede },
  ],
}

/* 05 Como a casa aparece: quatro momentos com foto (Wilker, 18/12: o percurso de
   nove tópicos era longo e só texto). Os dois compromissos, campanha e relatório,
   foram confirmados por ele em 18/11/2026. Ativações variam por edição e não entram
   como promessa. */
export const CAMPANHA = {
  titulo: 'Como a sua casa aparece.',
  apoio: 'Toda casa participante aparece na campanha da edição.',
  momentos: [
    { foto: 'antes', titulo: 'Antes da edição', texto: 'O público tenta descobrir o tema. A sua casa ganha um post com uma dica, o post da sua marca e um em colaboração.' },
    { foto: 'combo', titulo: 'O seu combo', texto: 'Um fotógrafo contratado pelo festival vai à sua casa. Saem posts do combo, de cada item e dos detalhes, e o combo entra no vídeo de lançamento.' },
    { foto: 'durante', titulo: 'Durante o festival', texto: 'A Eline Eulália, fundadora, visita a sua casa e grava um reel do combo. A casa entra no mapa da edição, e influenciadores recebem o press kit e mostram o festival.' },
    { foto: 'depois', titulo: 'Depois', texto: 'O Sweet Awards divulga os melhores pelas avaliações do público, e a sua casa recebe o relatório das avaliações que recebeu.' },
  ],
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
  titulo: 'Quem já esteve com o festival.',
  edicao: 'Na edição Cartoon, de 05 a 15 de novembro de 2026.',
  creditos: { patrocinador: 'Patrocinador', apoio: 'Apoio', realizacao: 'Realização' },
}

/* 09 Foto e texto (B4): onde a marca aparece e os formatos que já aconteceram
   (exemplos reais, sem nome de parceiro: docs/regras/09-dado-do-festival.md §9.6). */
export const FORMATOS = {
  titulo: 'Do feed ao balcão das casas.',
  marca: 'Sua marca',
  /* [nome na tela, chave da imagem em fotosQueroParticipar('exemplos')] */
  onde: [
    { titulo: 'No digital', exemplos: [['Posts e stories', 'posts'], ['Reels', 'reels'], ['Site e página de participantes', 'site']] },
    { titulo: 'Nas casas', exemplos: [['Display de mesa', 'display'], ['Adesivo de vitrine', 'adesivo'], ['Mapa e impressos', 'impressos']] },
    { titulo: 'Relacionamento', exemplos: [['Press kit para influenciadores', 'presskit'], ['Vouchers e brindes', 'vouchers'], ['Ações com Sweet Lovers', 'lovers']] },
    { titulo: 'Sweet Awards', exemplos: [['Premiação', 'entrega'], ['Cards de resultado', 'resultado'], ['Conteúdo dos vencedores', 'vencedores']] },
  ],
  listaTitulo: 'O que marcas já fizeram aqui.',
  lista: [
    { desenho: 'compra', cor: '#F10767', titulo: 'Benefício cruzado', texto: 'O cupom fiscal do combo dava desconto num cinema parceiro.' },
    { desenho: 'festa', cor: '#FF4810', titulo: 'Sorteio para o público', texto: 'Curtir a publicação de um participante valia a chance de ganhar uma máquina de café.' },
    { desenho: 'avaliacao', cor: '#01AFCC', titulo: 'Prêmio de avaliação', texto: 'Quem avaliava os combos concorria a uma mesa de jantar.' },
    { desenho: 'manga-confeitar', cor: '#F10767', titulo: 'Ativação temática', texto: 'Uma distribuidora de ingredientes assinou “os ingredientes mais mágicos” da edição.' },
    { desenho: 'medalha', cor: '#FF4810', titulo: 'Título oficial da edição', texto: 'Um parceiro foi apresentado como o “Cinema Oficial” da edição.' },
    { desenho: 'pin', cor: '#01AFCC', titulo: 'Parceria de origem', texto: 'Instituições e fornecedores locais apoiaram uma edição temática regional.' },
  ],
}

/* 10 Perguntas (B12): respostas da central de dúvidas (fonte única). */
const IDS = [
  'quais-tipos-de-negocios', 'e-obrigatorio-ter-loja-fisica', 'pre-cadastro-garante-participacao',
  'como-os-participantes-sao-selecionados', 'existe-taxa-de-participacao', 'precisa-criar-combo-exclusivo',
  'casa-recebe-relatorio-das-avaliacoes',
]
export const PERGUNTAS = {
  titulo: 'Antes de registrar.',
  lista: IDS.map((id) => FAQ.perguntas.find((p) => p.id === id)).filter(Boolean)
    .map((p) => ({ id: p.id, pergunta: p.p, resposta: p.r })),
  todas: 'Todas as dúvidas',
  jaParticipou: { texto: 'Sua casa já esteve em uma edição?', painel: 'Abrir o Painel SCW' },
}

/* Fecho de cada página. A casa segue para o registro de interesse (página
   própria, com a verificação anti-robô); a marca escreve aqui mesmo. Campos e
   opções da marca: src/lib/supportInterest.js. */
export const CONVERSA = {
  casa: {
    titulo: 'Registre o interesse da sua casa.',
    texto: 'Sete respostas, cerca de dois minutos. A organização chama quando a próxima seleção abrir.',
    pede: [
      { titulo: 'Sobre você', itens: 'Nome, WhatsApp e e-mail.' },
      { titulo: 'Sobre a casa', itens: 'Nome, tipo, Instagram e cidade.' },
    ],
    botao: 'Registrar interesse',
    nota: 'Registrar interesse não garante vaga.',
  },
  marca: {
    titulo: 'Conte como a sua marca quer entrar.',
    texto: 'A organização responde com os formatos possíveis.',
    campos: {
      nome: 'Seu nome', empresa: 'Empresa ou marca', email: 'E-mail', whatsapp: 'WhatsApp',
      segmento: 'Segmento', interesse: 'Tipo de apoio', mensagem: 'Conte como a sua marca quer apoiar',
    },
    escolha: 'Escolha',
    opcional: 'opcional',
    contato: 'Informe pelo menos um contato: e-mail ou WhatsApp.',
    enviar: 'Enviar proposta',
    enviando: 'Enviando…',
    erro: 'Não foi possível enviar agora. Tente de novo em instantes.',
    sucesso: { titulo: 'Recebemos.', texto: 'A organização responde pelo contato que você deixou.', outra: 'Enviar outra mensagem' },
  },
  privacidade: 'Suas respostas vão para a equipe do Sweet & Coffee Week e servem para analisar o seu interesse e falar com você.',
  politica: 'Política de Privacidade',
}
