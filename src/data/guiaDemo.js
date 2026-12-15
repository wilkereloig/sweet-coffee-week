/* ============================================================================
   GUIA DA DOÇURA · DEMONSTRAÇÃO (Wilker, 15/12/2026)
   TUDO AQUI É FICTÍCIO: casas, endereços, horários, avaliações, notícias e fotos
   (fotos geradas por IA para a demonstração, em public/images/guia-demo/).
   Só aparece com `?demo` no endereço, com a faixa "Demonstração" na tela.
   Nunca usar como dado real (A4). Quando a primeira casa real entrar, os dados
   reais vêm do banco/painel, não deste arquivo.
   ========================================================================= */

const F = (nome) => ({ src: `/images/guia-demo/${nome}.webp`, mini: `/images/guia-demo/${nome}-600.webp` })

export const CASAS_DEMO = [
  {
    id: 'mare-mansa', nome: 'Maré Mansa Doceria', tipo: 'Doceria', bairro: 'Ponta Negra', cidade: 'Natal',
    lat: -5.8789, lng: -35.1752, foto: F('casa-mare-mansa'), alt: 'Fatia de torta de cocada queimada no balcão de uma doceria com azulejo azul',
    pedir: ['Torta de cocada queimada', 'Cocada de forno', 'Café coado'],
    ocasioes: ['Café da tarde', 'Presente'], restricoes: [], selos: ['potiguar'],
    porque: 'Doceria pequena, de balcão, que faz poucas coisas e faz bem. A torta de cocada queimada tem a massa fina e o coco tostado na hora certa, sem açúcar demais.',
    horario: 'Terça a domingo, 13h às 20h', endereco: 'Rua Fictícia das Ondas, 120',
  },
  {
    id: 'areia-fina', nome: 'Café Areia Fina', tipo: 'Cafeteria', bairro: 'Petrópolis', cidade: 'Natal',
    lat: -5.7905, lng: -35.1963, foto: F('casa-areia-fina'), alt: 'Espresso tônica com gelo e fatia de bolo de milho numa bancada clara',
    pedir: ['Espresso tônica de caju', 'Bolo de milho cremoso'],
    ocasioes: ['Café da tarde', 'Café da manhã'], restricoes: ['Sem lactose'], selos: ['nova'],
    porque: 'Abriu este ano e já acerta no café: grão torrado em Natal, extração cuidadosa e um bolo de milho que pede a segunda fatia.',
    horario: 'Segunda a sábado, 8h às 19h', endereco: 'Avenida Exemplo, 455',
  },
  {
    id: 'dona-celeste', nome: 'Confeitaria Dona Celeste', tipo: 'Confeitaria', bairro: 'Tirol', cidade: 'Natal',
    lat: -5.7978, lng: -35.2057, foto: F('casa-dona-celeste'), alt: 'Bolo de chocolate com ganache e morangos numa boleira de vidro',
    pedir: ['Bolo de chocolate com ganache', 'Torta de morango', 'Brigadeiro de colher'],
    ocasioes: ['Aniversário', 'Encomenda'], restricoes: [], selos: ['festival'],
    porque: 'Confeitaria de família, de encomenda. O bolo de chocolate é úmido de verdade e a ganache não esconde o sabor do cacau.',
    horario: 'Segunda a sábado, 9h às 18h', endereco: 'Rua Modelo, 78',
  },
  {
    id: 'bolos-da-vila', nome: 'Bolos da Vila', tipo: 'Bolos', bairro: 'Pipa', cidade: 'Tibau do Sul',
    lat: -6.2287, lng: -35.0466, foto: F('casa-bolos-da-vila'), alt: 'Bolo de macaxeira com coco numa mesa de varanda com toalha de chita',
    pedir: ['Bolo de macaxeira com coco', 'Bolo de rolo de goiaba'],
    ocasioes: ['Café da tarde', 'Encomenda'], restricoes: ['Sem glúten'], selos: ['potiguar'],
    porque: 'Varanda de casa, bolo saindo do forno a tarde inteira. A macaxeira vem de produtor da região e o bolo é sem glúten por natureza.',
    horario: 'Todos os dias, 14h às 21h', endereco: 'Beco Inventado, 9',
  },
  {
    id: 'atelie-cajui', nome: 'Ateliê Cajuí', tipo: 'Doceria', bairro: 'Lagoa Nova', cidade: 'Natal',
    lat: -5.8222, lng: -35.2113, foto: F('casa-atelie-cajui'), alt: 'Caixa de presente aberta com brigadeiros cobertos de castanha de caju',
    pedir: ['Brigadeiro de castanha de caju', 'Caixa presente com 12'],
    ocasioes: ['Presente', 'Aniversário', 'Encomenda'], restricoes: ['Vegano'], selos: ['nova', 'potiguar'],
    porque: 'Doce fino com ingrediente daqui. A castanha de caju aparece em quase tudo, e a linha vegana não fica devendo à tradicional.',
    horario: 'Terça a sábado, 10h às 19h', endereco: 'Rua da Demonstração, 301',
  },
  {
    id: 'torra-do-sertao', nome: 'Torra do Sertão', tipo: 'Cafeteria', bairro: 'Candelária', cidade: 'Natal',
    lat: -5.8410, lng: -35.2135, foto: F('casa-torra-do-sertao'), alt: 'Xícara de café coado e queijadinhas num balcão de madeira com sacos de café',
    pedir: ['Café coado no pano', 'Queijadinha'],
    ocasioes: ['Café da manhã', 'Café da tarde'], restricoes: [], selos: ['festival', 'potiguar'],
    porque: 'Torra o próprio café e serve no coador de pano, como em casa de vó. A queijadinha é a melhor companhia do coado.',
    horario: 'Segunda a sábado, 7h às 18h', endereco: 'Avenida de Teste, 1020',
  },
  {
    id: 'padoca-ribeira', nome: 'Padoca Ribeira', tipo: 'Padaria', bairro: 'Ribeira', cidade: 'Natal',
    lat: -5.7783, lng: -35.2009, foto: F('casa-padoca-ribeira'), alt: 'Bandeja de sonhos com açúcar no balcão de uma padaria antiga',
    pedir: ['Sonho de doce de leite', 'Pão doce trançado'],
    ocasioes: ['Café da manhã'], restricoes: [], selos: ['festival'],
    porque: 'Padaria antiga do centro histórico. O sonho sai quente às 7h e o recheio vai até a ponta.',
    horario: 'Todos os dias, 6h às 12h', endereco: 'Rua Imaginária, 44',
  },
  {
    id: 'gelato-ventania', nome: 'Gelato Ventania', tipo: 'Sorveteria', bairro: 'Capim Macio', cidade: 'Natal',
    lat: -5.8593, lng: -35.1990, foto: F('casa-gelato-ventania'), alt: 'Casquinha com sorvete de mangaba e de cajá diante de uma vitrine de sorvetes',
    pedir: ['Sorvete de mangaba', 'Sorvete de cajá'],
    ocasioes: ['Café da tarde', 'Presente'], restricoes: ['Sem lactose', 'Vegano'], selos: ['nova', 'potiguar'],
    porque: 'Sorvete feito com fruta do Nordeste no ponto certo. Os de fruta são todos sem leite, e a mangaba é a razão da visita.',
    horario: 'Todos os dias, 12h às 22h', endereco: 'Rua Simulada, 610',
  },
]

export const PRODUTOS_DEMO = [
  { id: 'bolo-celeste', nome: 'Bolo de chocolate com ganache', casa: 'dona-celeste', foto: F('produto-bolo-celeste'), alt: 'Bolo de chocolate inteiro com ganache e morangos', texto: 'O bolo de aniversário que a cidade encomenda: úmido, com cacau de verdade.' },
  { id: 'torta-cocada', nome: 'Torta de cocada queimada', casa: 'mare-mansa', foto: F('produto-torta-cocada'), alt: 'Torta de cocada queimada inteira com uma fatia retirada', texto: 'Massa fina, coco tostado na hora e o doce na medida.' },
  { id: 'bolo-macaxeira', nome: 'Bolo de macaxeira com coco', casa: 'bolos-da-vila', foto: F('produto-bolo-macaxeira'), alt: 'Bolo de macaxeira com coco com uma fatia cortada', texto: 'Receita potiguar, sem glúten por natureza, saindo do forno a tarde inteira.' },
]

export const ROTEIROS_DEMO = [
  { id: 'zona-sul', nome: 'Um sábado de doce na Zona Sul', resumo: 'Do café da tarde ao sorvete do fim do dia, sem sair da Zona Sul.', casas: ['torra-do-sertao', 'gelato-ventania', 'mare-mansa'] },
  { id: 'centro', nome: 'Café da manhã no Centro', resumo: 'Sonho quente na Ribeira, café em Petrópolis e a encomenda do bolo no Tirol.', casas: ['padoca-ribeira', 'areia-fina', 'dona-celeste'] },
]

export const NOTICIAS_DEMO = [
  { data: '12 dez', titulo: 'Três casas novas entram no Guia', texto: 'Café Areia Fina, Ateliê Cajuí e Gelato Ventania passaram na prova este mês.' },
  { data: '05 dez', titulo: 'Onde encomendar o bolo do Natal', texto: 'As confeitarias do Guia que aceitam encomenda até o dia 20.' },
  { data: '28 nov', titulo: 'O doce potiguar além da cocada', texto: 'Macaxeira, castanha, mangaba e cajá: o que as casas do Guia fazem com o que é daqui.' },
]

/* Cartela de exemplo: 3 de 5 casas visitadas (marcos ainda não decididos). */
export const CARTELA_DEMO = { visitadas: ['mare-mansa', 'areia-fina', 'torra-do-sertao'], marco: 5 }
