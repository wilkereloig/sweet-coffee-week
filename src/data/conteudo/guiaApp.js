/* GUIA DA DOÇURA como app (`/guia-da-docura?demo`): os textos das telas. A página pública
   de antes da primeira casa tem os dela em guia.js.
   Palavras do Guia: a casa "passa na prova"; "carimbo" é digital, nunca cartela de papel;
   "assina" aparece sempre junto de "passou na prova". Regra comercial (preço, contrato,
   cotas) nunca entra aqui: o repositório é público. */
const plural = (n, um, varios) => (n === 1 ? um : varios)

export const APP = {
  nome: 'Guia da Doçura',
  site: 'Sweet & Coffee Week',
  siteCurto: 'Ir ao site',
  voltar: 'Voltar',
  abas: [
    { id: 'inicio', rotulo: 'Casas', desenho: 'vitrine' },
    { id: 'mapa', rotulo: 'Mapa', desenho: 'mapa-rota' },
    { id: 'quero-ir', rotulo: 'Quero ir', desenho: 'pin-coracao' },
    { id: 'carimbos', rotulo: 'Carimbos', desenho: 'carimbo' },
    { id: 'como-avaliamos', rotulo: 'Como avaliamos', curto: 'Avaliação', desenho: 'avaliacao' },
  ],
  buscar: 'Casa, doce, bairro ou ocasião',
  verTodas: (n) => `Ver as ${n} casas`,
  peca: 'Peça:',
  guardar: 'Guardar em Quero ir',
  tirar: 'Tirar de Quero ir',
  fechar: 'Fechar',
  pausar: 'Pausar a animação',
  tocar: 'Tocar a animação',
}

/* A faixa do alto e a folha com todas as telas: só existem na demonstração. */
export const DEMO = {
  faixa: 'Casas fictícias, só para mostrar',
  curta: 'Casas fictícias',
  telas: 'Todas as telas',
  sair: 'Sair',
  folha: 'Telas do Guia',
  texto: 'Tudo aqui é exemplo: casas, fotos e endereços. Nada é enviado.',
  grupos: [
    { nome: 'Achar uma casa', telas: [['Casas', 'inicio'], ['Casas, por ocasião', 'inicio', { params: { por: 'ocasiao' } }], ['Busca e filtros', 'explorar'], ['Mapa', 'mapa'], ['Página da casa', 'casa', { id: 'mare-mansa' }], ['Roteiro', 'roteiro', { id: 'zona-sul' }], ['Temporada', 'temporada']] },
    { nome: 'Guardar e visitar', telas: [['Quero ir', 'quero-ir'], ['Meus carimbos', 'carimbos'], ['Carimbo ganho', 'carimbado', { id: 'mare-mansa' }]] },
    { nome: 'Para as casas', telas: [['Como avaliamos', 'como-avaliamos'], ['Pedir a prova', 'pedir'], ['Pedido recebido', 'pedido-recebido']] },
    { nome: 'Quando algo muda', telas: [['Casa que saiu do Guia', 'casa', { id: 'salgaderia-esquina' }], ['Endereço errado', 'casa', { id: 'nao-existe' }]] },
  ],
  exemplo: {
    pedido: { titulo: 'Fazer pedido', texto: (casa) => `Numa casa de verdade, este botão abre o canal de pedidos dela, como o WhatsApp ou o cardápio. ${casa} é fictícia.` },
    instagram: { titulo: 'Instagram', texto: (casa) => `Numa casa de verdade, este botão abre o Instagram dela. ${casa} é fictícia.` },
    horario: { titulo: 'Horário no Google', texto: (casa) => `Numa casa de verdade, este link abre a ficha dela no Google, com o horário do dia. ${casa} é fictícia.` },
    entendi: 'Entendi',
  },
}

export const TIPOS = [
  { id: 'Doceria', desenho: 'docinho-forminha', cor: 'magenta' },
  { id: 'Cafeteria', desenho: 'cafeteira', cor: 'marrom' },
  { id: 'Confeitaria', desenho: 'bolo-andares', cor: 'roxo' },
  { id: 'Bolos', desenho: 'bolo-de-rolo', cor: 'laranja' },
  { id: 'Padaria', desenho: 'cesta-paes', cor: 'amarelo' },
  { id: 'Sorveteria', desenho: 'taca-sorvete', cor: 'ciano' },
  { id: 'Chocolateria', desenho: 'barra-chocolate', cor: 'choco' },
  { id: 'Tapiocaria', desenho: 'tapioqueira', cor: 'magenta' },
]
export const TIPO = Object.fromEntries(TIPOS.map((t) => [t.id, t]))

export const OCASIOES = [
  { id: 'Café da manhã', desenho: 'cafe-da-manha' },
  { id: 'Café da tarde', desenho: 'bule' },
  { id: 'Lanche', desenho: 'sanduiche-natural' },
  { id: 'Aniversário', desenho: 'chapeu-festa' },
  { id: 'Presente', desenho: 'presente' },
  { id: 'Casamento', desenho: 'aliancas' },
]

export const SELOS = [
  { id: 'potiguar', desenho: 'caju', nome: 'Doce potiguar', texto: 'Receita ou ingrediente do Rio Grande do Norte.' },
  { id: 'nova', desenho: 'casa-nova', nome: 'Casa nova', texto: 'Entrou no Guia no primeiro ano de portas abertas.' },
  { id: 'festival', desenho: 'casa-festival', nome: 'Casa do festival', texto: 'Já participou de edições do Sweet & Coffee Week.' },
]
export const SELO = Object.fromEntries(SELOS.map((s) => [s.id, s]))
export const NOME_DO_SELO = Object.fromEntries(SELOS.map((s) => [s.id, s.nome]))

/* O que cada cenário mostra, para quem ouve a tela (na ordem de TIPOS, de OCASIOES e dos lugares), e a cor de fundo dele
   (a mesma do desenho em motion/guia-app; claro = o título escurece). */
export const CENAS = {
  hoje: [
    { cor: 'magenta', alt: 'Doceria com toldo listrado, potes de bala e um brigadeiro.' },
    { cor: 'marrom', alt: 'Cafeteria com xícaras no trilho, moedor e café coado.' },
    { cor: 'roxo', alt: 'Confeitaria com bandeirinhas, torre de macarons e bolo de andares.' },
    { cor: 'laranja', alt: 'Cozinha com formas na parede e bolo de rolo.' },
    { cor: 'amarelo', claro: true, alt: 'Padaria com forno a lenha e pães.' },
    { cor: 'ciano', claro: true, alt: 'Sorveteria na praia, com guarda-sol, jangada e taça de sorvete.' },
    { cor: 'bege', claro: true, alt: 'Chocolateria com fonte de chocolate e caixas de presente.' },
    { cor: '#015F78', alt: 'Barraca de tapioca à noite.' },
  ],
  ocasiao: [
    { cor: 'amarelo', claro: true, alt: 'Cuscuz e café ao nascer do sol.' },
    { cor: 'laranja', alt: 'Bolo com calda na varanda, no fim da tarde.' },
    { cor: 'ciano', claro: true, alt: 'Sanduíche na praça, com pipas no céu.' },
    { cor: 'magenta', alt: 'Festa de aniversário com balões e velas.' },
    { cor: 'roxo', alt: 'Caixa de presente com laço.' },
    { cor: 'bege', claro: true, alt: 'Bolo de casamento sob um arco de flores.' },
  ],
  lugar: [
    { cor: 'amarelo', claro: true, alt: 'A mesa da prova: um lápis marca os cinco pontos na prancheta, ao lado de uma fatia de bolo na balança.' },
    { cor: 'ciano', claro: true, alt: 'Uma kombi chega à praia com mala e caixa de doces no bagageiro; picolés saem da caixa térmica.' },
  ],
  guardar: [{ cor: 'roxo' }],
}

export const INICIO = {
  titulo: 'O que vai ser hoje?',
  por: { rotulo: 'Escolher por', tipo: 'Tipo de casa', ocasiao: 'Ocasião' },
  tipos: 'Tipos de casa',
  ocasioes: 'Ocasiões',
  cena: 'Um balcão com oito cenários que se revezam: baleiro e brigadeiro, café coado, bolo de andares, bolo de rolo na cozinha, pão no forno a lenha, sorvete na praia, fonte de chocolate e barraca de tapioca à noite.',
  cenaOcasiao: 'Um balcão com seis cenários que se revezam: cuscuz e café ao nascer do sol, bolo com calda na varanda, sanduíche na praça, festa de aniversário com balões, caixa de presente com laço e bolo de casamento sob um arco de flores.',
  passar: 'Ver o próximo cenário',
  novas: 'Novas no Guia',
  abrirCasa: (nome) => `Abrir a página: ${nome}`,
  anterior: 'Casas anteriores',
  proxima: 'Próximas casas',
  roteiros: 'Roteiros para um dia',
  verTemporada: 'Ver tudo',
  prova: { titulo: 'Toda casa daqui passou na prova.', texto: 'E as casas pagam para ficar. Veja quem prova, quem paga a conta e por que não tem nota.', botao: 'Como avaliamos' },
}

export const EXPLORAR = {
  titulo: (n, filtrado) => (n === 0 ? 'Nenhuma casa.' : filtrado ? `${n} ${plural(n, 'casa', 'casas')}.` : `As ${n} casas do Guia.`),
  quantas: (n) => (n ? `${n} ${plural(n, 'casa', 'casas')} no Guia` : 'Nenhuma casa'),
  filtros: 'Filtros',
  limpar: 'Limpar tudo',
  limparBusca: 'Limpar a busca',
  perto: 'Mais perto de mim',
  encomenda: 'Faz encomenda',
  tipo: 'Tipo de casa',
  para: 'Para quando',
  restricao: 'Restrição',
  restricoes: [['Sem glúten', 'sem-gluten'], ['Sem lactose', 'sem-lactose'], ['Vegano', 'broto']],
  notaRestricao: 'Segundo a própria casa. Se você tem alergia, confirme antes de pedir.',
  ambiente: 'Ambiente',
  ambientes: [['Para sentar', 'cadeira'], ['Balcão', 'balcao'], ['Ao ar livre', 'guarda-sol'], ['Pet friendly', 'pata'], ['Wi-fi', 'wifi']],
  selo: 'Selos',
  ver: (n) => (n ? `Ver ${n} ${plural(n, 'casa', 'casas')}` : 'Nenhuma casa'),
  semGeo: 'Não deu para saber onde você está. A lista segue por bairro.',
  nadaBusca: (termo) => `Nada com "${termo}" no Guia.`,
  dicaBusca: 'Tente o bairro, o tipo de casa ou só parte do nome.',
  nadaFiltro: 'Nenhuma casa junta tudo isso.',
  dicaFiltro: 'Tire um dos filtros e a lista volta.',
}

export const CASA = {
  chegar: 'Como chegar',
  pedido: 'Fazer pedido',
  instagram: 'Instagram',
  compartilhar: 'Compartilhar',
  copiado: 'Link copiado',
  porque: 'Por que está no Guia',
  passou: 'Passou na prova e assina o Guia',
  pedir: 'O que pedir',
  onde: 'Onde fica',
  horario: 'Ver horário no Google',
  bom: 'Bom para',
  encomenda: 'Faz encomenda.',
  ambiente: { 'Para sentar': 'Tem mesa para sentar.', 'Balcão': 'Atende no balcão.', 'Ao ar livre': 'Tem mesa ao ar livre.', 'Pet friendly': 'Aceita bicho de estimação.', 'Wi-fi': 'Tem Wi-fi.', 'Só encomenda': 'Só atende por encomenda.' },
  restricao: { 'Sem glúten': 'opção sem glúten', 'Sem lactose': 'opção sem lactose', 'Vegano': 'opção vegana' },
  carimbo: { titulo: 'Já está na loja?', ja: 'Esta casa já tem carimbo', texto: 'Leia o QR do selo do Guia e ganhe o carimbo desta casa.', simular: 'Simular a visita', feito: (dia) => `Sua última visita foi em ${dia}.` },
  perto: 'Perto daqui',
  de: (tipo, bairro, cidade) => `${tipo} em ${bairro}${bairro === 'Pipa' ? `, ${cidade}` : cidade === 'Natal' ? ', Natal' : `, ${cidade}`}`,
  pausar: 'Pausar as fotos',
  passar: 'Passar as fotos sozinhas',
}

export const MAPA = {
  titulo: 'Mapa das casas',
  minha: 'Minha lista',
  eu: 'Mostrar onde estou',
  semPosicao: 'Não deu para achar você no mapa. Confira a permissão de localização do navegador.',
  vazia: 'Sua lista está vazia. Toque no coração de uma casa e ela aparece aqui.',
}

export const QUERO = {
  titulo: (n) => (n ? `${n} ${plural(n, 'casa guardada', 'casas guardadas')}.` : 'Sua caixa está vazia.'),
  vazia: 'Toque no coração de uma casa e ela vem para cá, sem criar conta.',
  cheia: 'A lista fica neste aparelho, sem conta.',
  mapa: 'Ver no mapa',
  comecar: 'Para começar',
  mais: 'Que tal mais uma?',
  tirada: (nome) => `${nome} saiu da lista.`,
  desfazer: 'Desfazer',
  lista: 'Casas guardadas',
  cena: (n) => (n ? `Balcão de embrulho com ${n} ${plural(n, 'doce', 'doces')} na caixa: um para cada casa guardada.` : 'Balcão de embrulho com uma caixa de seis forminhas vazias. A cada casa guardada, um doce entra na caixa.'),
}

export const CARIMBOS = {
  titulo: (n) => (n ? `${n} ${plural(n, 'casa visitada', 'casas visitadas')}.` : 'Seu primeiro carimbo está na loja.'),
  texto: 'Na loja, leia o QR do selo do Guia. A casa ganha cor aqui.',
  faltam: (n) => (n ? `${plural(n, 'Falta', 'Faltam')} ${n} ${plural(n, 'casa', 'casas')} para colorir.` : 'Você visitou todas as casas do Guia.'),
  visitada: (dia) => `Visitada em ${dia}`,
  aVisitar: 'Ainda não visitada',
  parede: 'As casas do Guia',
  simular: {
    abrir: 'Simular uma visita',
    titulo: 'Simule uma visita',
    texto: 'Nesta demonstração, você carimba sem ir à loja.',
    casa: 'Escolha a casa',
    botao: 'Carimbar',
    erros: 'E se não der certo?',
    longe: 'Longe da loja',
    semLugar: 'Sem localização',
    recomecar: 'Zerar os carimbos',
  },
  aviso: {
    longe: 'Você parece longe da loja. O carimbo vale a até 200 metros. Chegue perto da entrada e tente de novo.',
    semLugar: 'Falta a localização. O carimbo precisa dela para conferir que você está na loja.',
    ja: (casa, hora, proxima) => `Esta visita já valeu. Você carimbou ${casa} ${hora}. A próxima vale a partir ${proxima}.`,
    zerado: 'Carimbos zerados.',
  },
}

export const CARIMBADO = {
  titulo: 'Carimbado!',
  primeira: (casa) => `${casa} é a sua primeira casa do Guia.`,
  outra: (casa, n) => `Com ${casa}, você já visitou ${n}\u00a0casas do Guia.`,
  repetida: (casa, n) => `É a sua ${n}ª visita a ${casa}.`,
  botao: 'Ver meus carimbos',
  cena: 'Uma mulher de chapéu, sentada com um café, sorri: o carimbo do Guia acabou de cair na tela do celular dela.',
}

export const AVALIAMOS = {
  titulo: 'Como avaliamos.',
  lead: 'Para entrar no Guia, a casa passa por uma prova da organização do Sweet & Coffee Week. Aqui está como ela funciona, inclusive a parte do dinheiro.',
  ver: 'Ver as casas',
  quem: { titulo: 'Quem prova', texto: 'A equipe vai até a casa e prova lá. A palavra final é da Eline Eulália, jornalista e fundadora do Sweet & Coffee Week.' },
  conta: { titulo: 'Quem paga a conta', texto: 'A organização. A assinatura só é oferecida depois do resultado, e só para quem passou.' },
  olha: { titulo: 'O que a gente olha', lista: [['coracao', 'Sabor'], ['folha', 'Ingrediente'], ['relogio', 'Constância'], ['atendimento', 'Atendimento'], ['casa', 'A casa']], nota: 'Lista de exemplo: quem define os critérios é a Eline.' },
  pagam: { titulo: 'As casas pagam para ficar.', texto: 'A casa aprovada assina o Guia por um ano. Quem passa e não assina também fica de fora, então pode faltar aqui um lugar de que você gosta. A assinatura não muda o resultado da prova nem a ordem da lista.' },
  ano: { titulo: 'Todo ano, outra prova', texto: 'Antes de renovar, a casa é provada de novo. Se não passar, ou se não quiser continuar, a página sai do ar e o selo sai da loja.' },
  nota: { titulo: 'Por que não tem nota', texto: 'A casa está no Guia ou não está. Preço e horário também ficam de fora, porque mudam: confira com a casa antes de ir.' },
  selos: { titulo: 'O que cada selo diz', nota: 'Os selos descrevem a casa. Não são prêmio.' },
  convite: { titulo: 'Tem uma casa de doce, café ou bolo?', texto: 'Chame a gente para provar. Vale para o Rio Grande do Norte inteiro.', botao: 'Pedir a prova' },
}

export const PEDIR = {
  titulo: 'Chame a gente para provar.',
  texto: 'Conte sobre a sua casa. Se ela tiver o perfil do Guia, entra na fila da prova.',
  pontos: [['moedas', 'A conta da prova é nossa.'], ['duvidas', 'Pedir não garante a entrada.'], ['calendario', 'Só quem passa pode assinar, por ano.']],
  campos: {
    casa: 'Nome da casa', tipo: 'Tipo de casa', escolha: 'Escolha', outro: 'Outro', lugar: 'Cidade e bairro', instagram: 'Instagram da casa',
    provar: 'O que a gente deveria provar?', dica: 'O doce, o bolo ou o café que é a cara da casa.', nome: 'Seu nome', contato: 'WhatsApp ou e-mail',
  },
  privacidade: 'Nesta demonstração, nada é enviado nem guardado.',
  botao: 'Enviar pedido',
}

export const RECEBIDO = {
  titulo: 'Pedido recebido.',
  passos: [['A gente lê', 'e confere se o forte da casa é doce, café ou bolo.'], ['Entra na fila', 'da prova, se tiver o perfil do Guia.'], ['Você recebe a resposta', 'no contato que deixou, passando ou não.']],
  botao: 'Voltar às casas',
  cena: 'Um confeiteiro coloca a cereja na fatia de bolo que vai para a prova.',
}

export const ROTEIRO = {
  rota: 'Abrir a rota',
  guardar: 'Guardar as três casas',
  guardadas: 'As três estão em Quero ir',
  ate: (d) => `${d} até a próxima`,
  resumo: (n, d) => `${n} paradas, ${d} no total`,
  outros: 'Outros roteiros',
}

export const TEMPORADA = {
  ate: (dia) => `Pedir até ${dia}`,
  nada: { titulo: 'Nenhuma temporada agora.', texto: 'No Natal, na Páscoa e nas férias, as casas com novidade aparecem aqui.' },
}

export const FORA = {
  saiu: { titulo: 'Esta casa não está mais no Guia.', texto: 'Mas tem outras para provar agora.' },
  errado: { titulo: 'Não achamos esta casa.', texto: 'O link pode estar incompleto. Procure pelo nome.' },
  botao: 'Ver as casas',
  cena: 'Um garfo descansa num prato de bolo vazio, só com migalhas.',
}
