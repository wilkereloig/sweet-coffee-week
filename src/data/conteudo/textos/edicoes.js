/* --------------------------------------------------------------- EDIÇÕES */
/* Título e história de cada edição, no lugar de "O que marcou a edição", "Histórias desta edição"
   e "O que ficou". Não repete a ficha (datas, número de casas, vencedores). Leia pelo código
   (porEdicao[codigo]); não percorra o objeto, porque o JavaScript põe 2022 antes de 2017.1.
   Fontes: NAR = src/data/edicoesNarrativa.js · CUR = src/data/handoff/edicoesData.js ›
   CURIOSIDADES · CAR = src/data/conteudo/curiosidades.js › CARTAS · PAR = src/data/parceirosEdicoes.js ·
   IG = publicação do @sweetcoffeeweek na data. */
/* `cenario` = o que se vê na capa desenhada da edição, para o leitor de tela. */
const historias = {
  '2016': {
    cenario: 'Cupcake vermelho, café e brigadeiros na mesa, diante de uma rua de casas com bandeirinhas',
    titulo: 'A primeira não tinha\u00a0tema.',
    /* CUR 2016, CAR 2016. Doce do Bem: IG 22/08/2016. */
    texto: 'A jornalista Eline Eulália queria levar o público às docerias e cafeterias que abriam em Natal. Juntou as casas num circuito só, com combos feitos para aqueles dias. Teve também o Doce do Bem, com parte do valor para o Instituto Juvino Barreto.',
  },
  '2017.1': {
    cenario: 'Ovo de chocolate de colher num prato alto, café e as orelhas de um coelho atrás da moita',
    titulo: 'O primeiro tema da\u00a0história.',
    /* NAR e CUR 2017.1. Caça ao Combo, um ovo voucher por casa: IG 05 e 06/04/2017. Sweet Gift: docs/regras/09 §9.7. */
    texto: 'Teve ovo escondido nas casas. Quem achava levava ao caixa e ganhava um combo: era a Caça ao Combo. Na mesma Páscoa estreou o Sweet Gift, o combo em versão para presentear. Depois dela, toda edição ganhou um tema.',
  },
  '2017.2': {
    cenario: 'Mil-folhas de morango, globo e moinho de vento, com um pagode e uma torre ao fundo',
    titulo: 'Um país em cada\u00a0mesa.',
    /* NAR e CUR 2017.2. */
    texto: 'Cada casa escolheu um país e foi pesquisar as receitas de lá. O sotaque aparecia no doce, no salgado e na bebida. Seis anos depois, a viagem voltou na edição Trip.',
  },
  '2018.1': {
    cenario: 'Taça em camadas, duas xícaras e velas acesas, com a lua cheia na janela',
    titulo: 'Combo para\u00a0dividir.',
    /* NAR e CUR 2018.1. */
    texto: 'Era quase Dia dos Namorados, e os combos foram pensados para dividir ou dar de presente. Os casais vieram. As turmas de amigos também, e muita gente passou a visitar várias casas na mesma edição.',
  },
  '2018.2': {
    cenario: 'Picolé, bolo de granulado, coxinhas, lancheira e lápis de cor diante da lousa',
    titulo: 'Gosto de lanche da\u00a0escola.',
    /* NAR e CUR 2018.2; início em 12/10, acervo §5. Balão com brinde numa casa: IG 14/10/2018. */
    texto: 'Começou no Dia das Crianças. Receita de avó, lanche da escola e almoço de domingo voltaram em forma de combo. Numa das casas, cada pedido vinha com um balão que podia valer brinde.',
  },
  '2019.1': {
    cenario: 'Torre de macarons, éclair, croissant e café, com a Torre Eiffel na janela',
    titulo: 'O público pediu um\u00a0prêmio.',
    /* CAR 2019.1, CUR 2019.1, PAR 2019.1 (lançamento na UnP em 13/05/2019). */
    texto: 'E ganhou: o Sweet Awards nasceu aqui, com uma categoria só, Melhor Combo. Na cozinha, as casas deram a sua versão do gâteau e da quiche Lorraine. O lançamento foi dentro da UnP, a primeira patrocinadora do festival.',
  },
  '2019.2': {
    cenario: 'Castelo de casquinha no morro, cupcake com cauda de sereia e uma cesta de pães',
    titulo: 'A loja virou\u00a0cenário.',
    /* CUR 2019.2, CAR 2019.2, NAR 2019.2. */
    texto: 'Teve gente de figurino no atendimento e embalagem de conto de fadas. Um dos combos era um Chá de Desaniversário, como o da Alice. Chapeuzinho Vermelho também virou receita.',
  },
  '2020.1': {
    cenario: 'Gramofone dourado tocando, bolo de granulado, café gelado e a caixa da entrega',
    titulo: 'O combo tocou a sua\u00a0campainha.',
    /* NAR e CUR 2020.1. Campanha do agasalho com a Cruz Vermelha RN: IG 14/07/2020, CAR 2020.1. */
    texto: 'Na pandemia, com a cidade em casa, o combo foi por entrega ou retirada. Cada um saía de um gênero, de um artista ou de uma canção. A edição ainda arrecadou agasalho com a Cruz Vermelha do RN, e o Sweet Awards passou de uma para sete categorias.',
  },
  '2020.2': {
    cenario: 'Hambúrguer preto de capa num estouro de quadrinho, com a cidade ao fundo',
    titulo: 'Teve tapete e concurso de\u00a0fantasia.',
    /* CAR 2020.2, CUR 2020.2; IG 13, 25 e 26/11/2020. */
    texto: 'O público se vestiu de herói e de vilão para concorrer. A premiação ganhou o Sweet Carpet e passou ao vivo no Instagram. Foi a primeira vez com dois resultados: o do Júri Técnico e o dos Sweet Lovers.',
  },
  '2021.1': {
    cenario: 'Televisão ligada, taça com chantilly, croissant recheado e pipoca, diante da cortina',
    titulo: 'Uma maratona de\u00a0combos.',
    /* NAR e CUR 2021.1. */
    texto: 'Todo mundo estava maratonando alguma coisa, e as casas fizeram o mesmo com a comida: episódio e personagem viraram combo. O lançamento foi ao vivo no Instagram. O melhor doce, o melhor salgado e a melhor bebida ganharam prêmio próprio.',
  },
  '2021.2': {
    cenario: 'Cajus, tapioca, café e a galinha de barro, com o Morro do Careca e o mar ao fundo',
    titulo: 'O Rio Grande do Norte na\u00a0receita.',
    /* CUR 2021.2, CAR 2021.2, PAR 2021.2. */
    texto: 'Castanha de caju, mel de jandaíra, nata e queijo artesanal entraram no combo. O Sebrae-RN foi parceiro e aproximou as casas de pequenos produtores do estado. A abertura foi ligada à Festa do Boi.',
  },
  '2022': {
    cenario: 'Balde de pipoca, claquete, drinque e éclair diante do telão',
    titulo: 'O cupom do combo valia meia-entrada.',
    /* CAR 2022; IG 09 e 21/10/2022; PAR 2022. */
    texto: 'Era só mostrar o cupom fiscal na bilheteria do Moviecom, o cinema oficial da edição. Nas casas, cenas famosas viravam doce, salgado e bebida, e descobrir o filme fazia parte da graça.',
  },
  '2023': {
    cenario: 'Mala de viagem, globo com um avião dando a volta, drinque, café e passaporte',
    titulo: 'Passaporte carimbado na\u00a0doceria.',
    /* CAR 2023, NAR 2023; IG 23/11/2023. */
    texto: 'Cada casa era um destino, do Havaí a Paris, e cada visita rendia um carimbo. A volta ao mundo cabia entre Natal e Parnamirim.',
  },
  '2024': {
    cenario: 'Estante cheia, livro aberto na mesa, morango na cesta, café e um abajur aceso',
    titulo: 'Todo combo era um\u00a0livro.',
    /* NAR 2024, CAR 2024, PAR 2024; "Livraria da Doçura": IG 02 e 05/12/2024. */
    texto: 'O nome do combo era o título, e os ingredientes contavam a trama. A edição ganhou até apelido: Livraria da Doçura. O Book Club Natal, clube de leitura da cidade, entrou como parceiro.',
  },
  '2025': {
    cenario: 'Bolo arco-íris, coxinha e drinque, com globo espelhado, balão de São João e bandeirinhas',
    titulo: 'Carnaval e São João em\u00a0novembro.',
    /* CUR 2025, NAR 2025; mesa de jantar da Espaço Reduzido: IG 06 e 13/11/2025. */
    texto: 'As festas do ano viraram combo: carnaval, São João, aniversário e até premiação. Quem avaliava concorria a uma mesa de jantar de quatro lugares da Espaço Reduzido. No ano seguinte, o festival fez dez anos.',
  },
  '2026.1': {
    cenario: 'Balão em forma de coração preso a um bolo de morango, na mesa de toalha xadrez',
    titulo: 'Os temas antigos\u00a0voltaram.',
    /* CUR e NAR 2026.1; acervo §16: Mr. Cupcake (Movies), Jolie (Celebration), Wow Cookies (Terras Potiguares), Bolomania (Trip). */
    texto: 'Para comemorar os dez anos, cada casa escolheu uma edição passada e criou de novo. O Mr. Cupcake voltou ao cinema, a Jolie voltou ao São João, a Bolomania foi ao Japão e a Wow Cookies, a Caicó.',
  },
  '2026.2': {
    cenario: 'Casinha de chocolate com um fantasma atrás, achocolatado com chantilly e pão recheado sobre livros antigos, com vela, mapa e lupa',
    titulo: 'Cada casa escolheu um\u00a0desenho.',
    /* NAR e CUR 2026.2. Sem citar os desenhos: são marcas de terceiros. */
    texto: 'O desenho animado de cada casa virou doce, salgado e bebida. Um mapa ilustrado mostrava o caminho, e toda visita rendia um carimbo no celular. Era a Caça aos Carimbos.',
  },
}

export const edicoes = {
  titulo: 'As 17 edições do festival', // só para o leitor de tela: a página já abre dentro da primeira
  historia: {
    porEdicao: historias,
    botao: { texto: 'Ver os combos', para: '#combos' },
    /* 2016 não teve tema: "Início" é só o nome na lista. */
    outras: 'A edição de antes e a de depois', portaAnterior: 'Edição anterior', portaProxima: 'Próxima edição',
    avaliacoes: (n) => `${n}\u00a0avaliações dos combos`, nota: (n) => `Nota média ${n}, numa escala de 5 a\u00a010`, // só na 2026.2
  },
  combos: {
    titulo: 'O que as casas\u00a0criaram.',
    nota: 'As imagens da Cartoon são ilustrativas.', // só na 2026.2
    leitor: { faixa: (tema) => `Combos da edição ${tema}`, antes: 'Ver combos anteriores', depois: 'Ver mais combos', pausar: 'Pausar as fotos', tocar: 'Passar as fotos' },
  },
  venceu: {
    titulo: 'Quem\u00a0venceu.',
    colunas: { categoria: 'Categoria', casa: '1º lugar' },
    botao: { texto: 'Ver o pódio inteiro', para: (codigo) => `/sweet-awards/${codigo}` },
    /* De 2016 a 2018 não houve prêmio: o bloco não aparece. */
  },
  quemFez: {
    titulo: 'Quem fez esta\u00a0edição.',
    casas: 'As casas', apoio: 'Quem apoiou',
    link: { texto: 'Quero patrocinar', para: '/participar/marcas' },
  },
  /* A sugestão sem cadastro (Wilker, 25/12). Vai para a organização, no painel. Não promete tema nem data. */
  fecho: {
    escolha: 'O que você quer sugerir',
    tipos: [{ id: 'tema', rotulo: 'Um tema', icone: 'tema' }, { id: 'casa', rotulo: 'Uma casa', icone: 'loja' }],
    tema: { titulo: 'Que tema você quer ver na\u00a0mesa?', campo: 'O seu tema', exemplo: 'Novela, praia, anos 90…', detalhe: 'O que servir?', erro: 'Escreva o tema.' },
    casa: { titulo: 'Que casa falta no\u00a0festival?', campo: 'O nome da casa', exemplo: 'Como está na fachada', detalhe: 'Bairro ou Instagram', erro: 'Escreva o nome da casa.' },
    botao: 'Enviar', enviando: 'Enviando…',
    nota: 'Sem nome, sem e-mail.',
    falhou: 'O envio não passou. Tente de novo: o que você escreveu continua aqui.',
    enviado: { titulo: 'Anotado!', texto: (dito) => `A organização recebeu: ${dito}.`, agora: { tema: 'Sugerir uma casa', casa: 'Sugerir um tema' }, mais: { tema: 'Mandar outro tema', casa: 'Mandar outra casa' } },
    link: { texto: 'A casa é minha', para: '/participar/casas' },
    cenario: 'Uma mesa posta com três campânulas fechadas e, na parede, uma lousa em branco',
  },
}
