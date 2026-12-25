import { SCW, CASAS_CARTOON, PERIODO_CARTOON, PESSOAS, NUMEROS } from './comum.js'
import { festivalFacts as F } from '../../festivalFacts.js'

/* ------------------------------------------------------ QUERO PATROCINAR */
export const marcas = {
  abertura: {
    titulo: 'Sua marca onde a cidade\u00a0prova.',
    partes: { antes: 'Sua marca onde a cidade ', destaque: 'prova', depois: '.' },
    apoio: 'No celular, na mesa e na vitrine das casas do festival.',
    botao: { texto: 'Enviar proposta', para: '#proposta' },
    link: { texto: 'Onde a marca aparece', para: '#onde' },
  },
  numeros: {
    titulo: 'O público vê, prova e\u00a0compra.',
    lista: [
      { chave: 'igViewsPerfil', ...NUMEROS.instagram },
      { chave: 'combosSold', ...NUMEROS.combos, texto: 'Nas 17 edições.' },
      { chave: 'revenue', ...NUMEROS.dinheiro, texto: 'Nas 17 edições.' },
    ],
    linha: `Na Cartoon: ${CASAS_CARTOON}\u00a0casas, ${F.daysPerEdition.value}\u00a0dias, ${PESSOAS} pessoas avaliaram.`,
  },
  onde: {
    ancora: 'onde',
    titulo: 'Do feed ao balcão das\u00a0casas.',
    /* Peças que já existiram (conteudo/queroParticipar.js › FORMATOS.onde). ⚠️ A organização confirma cada `entra`. */
    frentes: [
      { id: 'digital', titulo: 'No digital', itens: ['Posts e stories', 'Reels', 'Site da edição'], entra: 'A sua logo assina a publicação e aparece na página da edição.' },
      { id: 'casas', titulo: 'Nas casas', itens: ['Display de mesa', 'Adesivo de vitrine', 'Mapa, embalagens e impressos'], entra: 'A sua logo fica no pé da peça, na frente de quem está comendo.' },
      { id: 'relacionamento', titulo: 'Relacionamento', itens: ['Press kit para influenciadores', 'Vouchers e brindes', 'Ações com Sweet Lovers'], entra: 'O seu produto ou brinde vai junto, com o seu nome.' },
      { id: 'awards', titulo: 'Sweet Awards', itens: ['Premiação', 'Cards de resultado', 'Conteúdo dos vencedores'], entra: 'A sua marca apresenta o prêmio e acompanha o anúncio dos vencedores.' },
    ],
    nota: 'Os formatos mudam a cada edição. Imagens ilustrativas dos materiais.',
  },
  casos: {
    titulo: 'O que marcas já fizeram\u00a0aqui.',
    /* Só nomes que já são públicos em Edições (src/data/parceirosEdicoes.js). Foto: a melhor da edição, sem inventar o caso. */
    lista: [
      { edicao: '2022', marca: 'Moviecom', titulo: 'O cupom do combo valia meia-entrada.', texto: 'Na Movies, bastava mostrar o cupom fiscal na bilheteria. O Moviecom foi o cinema oficial da edição.' }, // IG 09 e 21/10/2022
      { edicao: '2025', marca: 'Espaço Reduzido', titulo: 'Avaliar valia uma mesa de jantar.', texto: 'Na Celebration, quem dava nota aos combos concorria a uma mesa de quatro lugares.' }, // IG 06 e 13/11/2025
      { edicao: '2021.2', marca: 'Sebrae', titulo: 'O produtor do estado entrou na receita.', texto: 'Na Terras Potiguares, as casas usaram castanha de caju, mel de jandaíra e queijo artesanal do Rio Grande do Norte.' }, // CUR 2021.2
      { edicao: '2019.1', marca: 'UnP', titulo: 'O lançamento foi dentro da universidade.', texto: 'A UnP patrocinou a Pâtisserie Francesa e abriu a unidade da Roberto Freire para o lançamento, em 13 de maio de 2019.' }, // PAR 2019.1
    ],
    /* Reserva, se faltar foto para um dos quatro. IG 18, 21, 23 e 25/11/2020. Corrige "curtir a publicação": o like era no aplicativo. */
    reserva: { edicao: '2020.2', marca: 'Easy Menu', titulo: 'Curtir a casa favorita valia uma cafeteira.', texto: 'Na Heróis & Vilões, os likes no aplicativo Easy Menu concorriam a uma máquina de café.' },
    /* Rótulos do CEREBRO, 12/12. Sem número da ação do Sicredi: precisa de autorização dele. */
    ultima: { titulo: 'Quem esteve na edição mais\u00a0recente.', edicao: `Cartoon, ${PERIODO_CARTOON}.`, creditos: { patrocinador: 'Patrocinador', apoio: 'Apoio' } },
    botao: { texto: 'Enviar proposta', para: '#proposta' },
  },
  proposta: {
    ancora: 'proposta',
    titulo: 'Conte como a sua marca quer\u00a0entrar.',
    apoio: 'A organização responde com os formatos possíveis.',
    /* Chaves e opções de src/lib/supportInterest.js. */
    campos: {
      nome: { rotulo: 'Seu nome', erro: 'Precisamos do seu nome.' },
      empresa: { rotulo: 'Empresa ou marca', erro: 'Informe o nome da empresa ou marca.' },
      email: { rotulo: 'E-mail', erro: 'Confira o e-mail. Falta alguma coisa nele.' },
      whatsapp: { rotulo: 'WhatsApp', erro: 'Informe um número com DDD.' },
      segmento: { rotulo: 'Segmento', vazio: 'Escolha' },
      interesse: { rotulo: 'Tipo de apoio', vazio: 'Escolha' },
      mensagem: { rotulo: 'Mensagem', opcional: 'opcional' },
    },
    contato: 'Deixe pelo menos um contato: e-mail ou WhatsApp.',
    privacidade: { texto: `Suas respostas vão para a equipe do ${SCW} e servem para analisar o seu interesse e falar com você.`, link: { texto: 'Política de Privacidade', para: '/privacidade' } },
    botao: { texto: 'Enviar proposta', enviando: 'Enviando…' },
    erro: 'O envio não passou. O que você escreveu continua aqui: tente de novo em instantes.',
    enviado: {
      titulo: 'Seu recado\u00a0chegou.', texto: 'A organização responde pelo contato que você deixou.',
      botao: { texto: 'Ver as edições', para: '/edicoes' }, link: { texto: 'Enviar outra proposta' }, leitor: 'Desenho de um bilhete que chega ao balcão.',
    },
    troca: { texto: 'Você tem uma casa e quer criar um combo?', link: { texto: 'Tenho uma casa', para: '/participar/casas' } },
  },
}
