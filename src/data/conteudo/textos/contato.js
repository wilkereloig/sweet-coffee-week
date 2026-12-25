import { br, INSTAGRAM, CASAS_CARTOON, PERIODO_CARTOON, AVALIACOES, PESSOAS, ESCALA } from './comum.js'
import { festivalFacts as F, edicaoCartoon as C } from '../../festivalFacts.js'
import { REALIZADORA } from '../realizadora.js'

/* --------------------------------------------------------------- CONTATO */
/* Publicações com link conferido em 24/12/2026 (todos abrem). Lista que já esteve na Home até 12/12,
   mais duas da Cartoon (acervo §17). O texto é resumo nosso, não a manchete. A contagem sai da lista. */
const MATERIAS = [
  { veiculo: 'Via Certa Natal', ano: 2026, texto: 'Combos para quem tem restrição alimentar', para: 'https://www.viacertanatal.com.br/2026/11/gastronomia-inclusiva-sweet-coffee-week.html' },
  { veiculo: 'Agora RN', ano: 2026, texto: 'Cafeterias com tema de desenho animado', para: 'https://agorarn.com.br/cultura/sweet-coffee-week-cafeterias-desenhos-animados/' },
  { veiculo: '96 FM', ano: 2026, texto: 'Os dez anos do festival', para: 'https://96fm.com.br/post/sweet-coffee-week-celebra-10-anos' },
  { veiculo: 'Diário do RN', ano: 2026, texto: 'Dez anos de festival e economia criativa', para: 'https://diariodorn.com.br/sweet-coffee-week-chega-aos-10-anos-e-reforca-forca-da-economia-criativa-em-natal/' },
  { veiculo: '98 FM Natal', ano: 2026, texto: 'O festival movimenta a economia criativa', para: 'https://98fmnatal.com.br/ultimas/sweet-coffee-week-comeca-hoje-e-movimenta-a-economia-criativa-em-natal/339772/' },
  { veiculo: 'Tribuna do Norte', ano: 2026, texto: 'A edição de dez anos, em junho', para: 'https://blog.tribunadonorte.com.br/territoriolivre/de-04-a-14-de-junho-ocorre-o-sweet-coffee-week-2026-edicao-10-anos/' },
  { veiculo: 'O Potengi', ano: 2025, texto: 'A edição Celebration', para: 'https://opotengi.com.br/sweet-coffee-celebration-chega-aos-15o-ano-reunindo-mais-de-25-estabelecimentos/' },
  { veiculo: 'Blog do BG', ano: 2025, texto: 'A 15ª edição', para: 'https://www.blogdobg.com.br/sweet-coffee-week-2025-a-maior-celebracao-da-docura-do-brasil-chega-a-15a-edicao/' },
  { veiculo: 'TV Ponta Negra', ano: 2025, texto: 'Entrevista com Eline Eulália', para: 'https://www.youtube.com/watch?v=1lPd434s3rk' },
  { veiculo: 'Agora RN', ano: 2024, texto: 'O festival na capital potiguar', para: 'https://agorarn.com.br/ultimas/sweet-coffee-week-evento-mais-doce-natal/' },
  { veiculo: 'NOVO Notícias', ano: 2024, texto: 'A semana dos Sweet Lovers', para: 'https://novonoticias.com.br/atencao-sweet-lovers-a-semana-mais-doce-do-ano-vai-comecar/' },
  { veiculo: 'Conversa Gastronômica', ano: 2024, texto: 'A 14ª edição em Natal e Parnamirim', para: 'https://conversagastronomica.com/14a-sweet-coffee-week-acontece-entre-os-dias-14-e-24-de-novembro-em-natal-e-parnamirim/' },
  { veiculo: 'NOVO Notícias', ano: 2023, texto: 'Uma volta ao mundo em 11 dias', para: 'https://novonoticias.com.br/sweet-coffee-week-proporciona-uma-volta-ao-mundo-em-11-dias/' },
  { veiculo: 'UFRN', ano: 2022, texto: 'Pesquisa sobre o festival', para: 'https://repositorioslatinoamericanos.uchile.cl/handle/2250/8603735' },
  { veiculo: 'Agência Sebrae', ano: 2021, texto: 'Ingredientes potiguares em destaque', para: 'https://rn.agenciasebrae.com.br/arquivo/produtos-terroir-serao-destaques-na-sweet-coffee-week-2021/' },
  { veiculo: 'Conversa Gastronômica', ano: 2020, texto: 'Heróis & Vilões chegam aos combos', para: 'https://conversagastronomica.com/herois-e-viloes-trazem-combos-a-r2090-de-12-a-22-de-novembro-em-natal/' },
  { veiculo: 'Hilneth Correia', ano: 2019, texto: 'O sabor dos contos de fadas', para: 'https://hilnethcorreia.com.br/2019/09/07/7a-sweet-coffee-week-traz-o-sabor-dos-contos-de-fadas/' },
  { veiculo: 'Conversa Gastronômica', ano: 2018, texto: 'Os sabores da infância', para: 'https://conversagastronomica.com/5a-sweet-coffee-resgata-sabores-da-infancia/' },
  { veiculo: 'Conversa Gastronômica', ano: 2018, texto: 'A edição dos namorados', para: 'https://conversagastronomica.com/sweet-e-coffee-celebra-o-amor-em-combos-a-r1890/' },
]
const VEICULOS = new Set(MATERIAS.map((m) => m.veiculo)).size

export const contato = {
  assuntos: {
    titulo: 'Sobre o que você quer\u00a0falar?',
    partes: { antes: 'Sobre o que você quer\u00a0', destaque: 'falar', depois: '?' },
    /* `id` casa com ASSUNTOS (src/data/conteudo/contato.js), que diz as respostas e o assunto do banco. */
    lista: [
      { id: 'provar', rotulo: 'Vou provar', dentro: 'Datas, preço, restrições' }, { id: 'casa', rotulo: 'Tenho uma casa', dentro: 'Como participar' }, { id: 'marca', rotulo: 'Quero patrocinar', dentro: 'Parceria e uso da marca' },
      { id: 'imprensa', rotulo: 'Sou da imprensa', dentro: 'Texto, números, entrevista' }, { id: 'problema', rotulo: 'Tive um problema', dentro: 'Pedido, entrega, troca' }, { id: 'opiniao', rotulo: 'Quero opinar', dentro: 'Elogio, crítica, ideia' },
    ],
    busca: { rotulo: 'Buscar nas respostas', dica: 'Ou busque: ingresso, lactose', limpar: 'Limpar a busca', vazio: 'Nenhuma resposta com essas palavras. Tente outra ou escreva para a organização.' },
    /* As seis à vista. Fatos de src/data/faqCentral.js (mesmo `id`), com menos palavras. */
    perguntas: [
      /* ⚠️ Confirmar com a F2 que o anúncio sai primeiro no Instagram. */
      { id: 'quando-acontece-a-proxima-edicao', aberta: true, p: 'Quando acontece a próxima edição?', r: 'Ainda não tem data. Quando tiver, sai primeiro no Instagram do festival.', link: { texto: 'Seguir no Instagram', para: INSTAGRAM } },
      { id: 'preciso-comprar-ingresso', p: 'Preciso comprar ingresso?', r: 'Não. Você paga só o que consumir em cada casa.' },
      { id: 'qual-e-o-valor-do-combo', p: 'Quanto custa o combo?', r: 'O valor é anunciado antes de cada edição e é o mesmo em todas as casas. Adicional e taxa de entrega são à parte.' },
      { id: 'como-encontro-participantes-e-horarios', p: 'Onde vejo as casas, os endereços e os horários?', r: 'Nos canais oficiais de cada edição. Antes de sair, confirme o horário com a casa.' },
      { id: 'opcoes-sem-lactose-gluten-veganas', p: 'Tem opção sem lactose, sem glúten ou vegana?', r: 'Algumas casas oferecem, outras não. Confirme direto com a casa antes de pedir.' },
      { id: 'problema-com-meu-pedido', p: 'Tive um problema com o meu pedido. E agora?', r: 'Fale primeiro com a casa que fez a venda. Cobrança, entrega e troca são com ela.' },
    ],
    leitor: { assuntos: 'Escolher o assunto' },
  },
  imprensa: {
    ancora: 'imprensa',
    titulo: 'Para quem vai contar essa\u00a0história.',
    apoio: 'Copie o texto, cite os números com a fonte e veja o que já foi publicado.',
    /* 2016, Eline e F2: acervo §1 e conteudo/realizadora.js. Cartoon: acervo §17. */
    paragrafos: [
      'O Sweet & Coffee Week é o festival que faz Natal, no Rio Grande do Norte, sair de casa para provar. A cada edição, um tema: cafeterias, docerias e restaurantes criam um combo inédito para ele, e o público monta o próprio roteiro, prova e dá nota.',
      `A jornalista Eline Eulália criou o festival em 2016 e, em toda edição, percorre as casas e prova todos os combos. De lá para cá foram ${F.editions.value} edições, com realização da F2 Experience. A mais recente, Cartoon, reuniu ${CASAS_CARTOON} casas ${PERIODO_CARTOON} e recebeu ${AVALIACOES} avaliações de ${PESSOAS} pessoas.`,
    ],
    botao: { texto: 'Copiar o texto', copiado: 'Texto copiado.' },
    link: { texto: 'Pedir entrevista', para: '/contato?assunto=imprensa#mensagem' },
    numeros: {
      titulo: 'Números para citar',
      lista: [
        { valor: `${F.editions.value} edições`, texto: 'De setembro de 2016 a novembro de 2026.', fonte: 'Acervo do festival.' },
        { valor: `${br(F.participations.value)} combos diferentes`, texto: 'Um por casa, a cada edição.', fonte: 'Acervo do festival.' },
        { valor: '+200 mil combos vendidos', texto: 'Nas 17 edições.', fonte: 'Estimativa da organização.' },
        { valor: '+R$ 5 milhões nas casas', texto: 'Nas 17 edições.', fonte: 'Estimativa da organização.' },
        { valor: `${AVALIACOES} avaliações`, texto: `De ${PESSOAS} pessoas, na Cartoon. Nota média ${br(C.notaMedia.value, 1)}, ${ESCALA}.`, fonte: 'Sistema de avaliação da edição.' },
        { valor: '+42 milhões de visualizações', texto: 'Posts e stories do perfil oficial, de outubro de 2024 a 16 de novembro de 2026.', fonte: 'Instagram do festival.' },
      ],
    },
    /* ⚠️ "17 matérias em 13 veículos" é a soma de 2018 a 2026, não da Cartoon: a lista já tinha 17 itens em junho. */
    materias: { titulo: 'O que já saiu', apoio: `${MATERIAS.length} publicações de ${VEICULOS} veículos e instituições, de 2018 a 2026.`, lista: MATERIAS, leitor: (m) => `${m.veiculo}, ${m.ano}: ${m.texto}. Abre em outra aba.` },
  },
  mensagem: {
    ancora: 'mensagem',
    titulo: 'Escreva para a\u00a0organização.',
    apoio: 'A equipe responde por e-mail, em dias úteis.', // conteudo/contato.js › FORMULARIO.prazo
    campos: {
      subject: { rotulo: 'Assunto', vazio: 'Escolha o assunto', erro: 'Escolha um assunto.' },
      message: { rotulo: 'Mensagem', erro: 'Escreva a sua mensagem.' },
      name: { rotulo: 'Seu nome', erro: 'Precisamos do seu nome.' },
      email: { rotulo: 'E-mail', erro: 'Confira o e-mail. Falta alguma coisa nele.' },
    },
    /* Dica do campo Mensagem, por assunto. */
    dicas: {
      imprensa: 'Diga o veículo, a pauta e o prazo.',
      problema: 'Conte qual foi a casa, a data, o horário e o que aconteceu.',
      opiniao: 'O que você gostou, o que mudaria, que tema quer ver.',
    },
    nota: 'Usamos seus dados só para responder esta mensagem.',
    botao: { texto: 'Enviar mensagem', enviando: 'Enviando…' },
    erro: { antes: 'O envio não passou. Sua mensagem continua aqui: tente de novo em alguns minutos ou fale com a gente no', link: { texto: '@sweetcoffeeweek', para: INSTAGRAM } },
    direto: { texto: 'Prefere mensagem direta?', link: { texto: '@sweetcoffeeweek', para: INSTAGRAM } },
    enviado: {
      titulo: 'Seu recado\u00a0chegou.', texto: 'A equipe responde por e-mail, em dias úteis.',
      botao: { texto: 'Ir para o festival', para: '/' }, link: { texto: 'Enviar outra mensagem' }, leitor: 'Desenho de um bilhete que chega ao balcão.',
    },
  },
  quemFaz: {
    titulo: 'Quem faz o festival é a F2\u00a0Experience.',
    partes: { antes: REALIZADORA.titulo[0], destaque: 'F2\u00a0Experience', depois: '.' },
    texto: REALIZADORA.texto, contato: REALIZADORA.contato, numeros: REALIZADORA.numeros,
    botao: { texto: 'Conhecer a F2 Experience', para: REALIZADORA.link.href },
  },
}
