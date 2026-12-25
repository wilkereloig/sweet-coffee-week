/* --------------------------------------------------------------- EDIÇÕES */
/* Título e história de cada edição, no lugar de "O que marcou a edição", "Histórias desta edição"
   e "O que ficou". Não repete a ficha (datas, número de casas, vencedores). Leia pelo código
   (porEdicao[codigo]); não percorra o objeto, porque o JavaScript põe 2022 antes de 2017.1.
   Fontes: NAR = src/data/edicoesNarrativa.js · CUR = src/data/handoff/edicoesData.js ›
   CURIOSIDADES · CAR = src/data/conteudo/curiosidades.js › CARTAS · PAR = src/data/parceirosEdicoes.js ·
   IG = publicação do @sweetcoffeeweek na data. */
const historias = {
  '2016': {
    titulo: 'A primeira não tinha\u00a0tema.',
    /* CUR 2016, CAR 2016. Doce do Bem: IG 22/08/2016. */
    texto: 'A jornalista Eline Eulália queria levar o público às docerias e cafeterias que abriam em Natal. Juntou as casas num circuito só, com combos feitos para aqueles dias. Teve também o Doce do Bem, com parte do valor para o Instituto Juvino Barreto.',
  },
  '2017.1': {
    titulo: 'O primeiro tema da\u00a0história.',
    /* NAR e CUR 2017.1. Caça ao Combo, um ovo voucher por casa: IG 05 e 06/04/2017. Sweet Gift: docs/regras/09 §9.7. */
    texto: 'Teve ovo escondido nas casas. Quem achava levava ao caixa e ganhava um combo: era a Caça ao Combo. Na mesma Páscoa estreou o Sweet Gift, o combo em versão para presentear. Depois dela, toda edição ganhou um tema.',
  },
  '2017.2': {
    titulo: 'Um país em cada\u00a0mesa.',
    /* NAR e CUR 2017.2. */
    texto: 'Cada casa escolheu um país e foi pesquisar as receitas de lá. O sotaque aparecia no doce, no salgado e na bebida. Seis anos depois, a viagem voltou na edição Trip.',
  },
  '2018.1': {
    titulo: 'Combo para\u00a0dividir.',
    /* NAR e CUR 2018.1. */
    texto: 'Era quase Dia dos Namorados, e os combos foram pensados para dividir ou dar de presente. Os casais vieram. As turmas de amigos também, e muita gente passou a visitar várias casas na mesma edição.',
  },
  '2018.2': {
    titulo: 'Gosto de lanche da\u00a0escola.',
    /* NAR e CUR 2018.2; início em 12/10, acervo §5. Balão com brinde numa casa: IG 14/10/2018. */
    texto: 'Começou no Dia das Crianças. Receita de avó, lanche da escola e almoço de domingo voltaram em forma de combo. Numa das casas, cada pedido vinha com um balão que podia valer brinde.',
  },
  '2019.1': {
    titulo: 'O público pediu um\u00a0prêmio.',
    /* CAR 2019.1, CUR 2019.1, PAR 2019.1 (lançamento na UnP em 13/05/2019). */
    texto: 'E ganhou: o Sweet Awards nasceu aqui, com uma categoria só, Melhor Combo. Na cozinha, as casas deram a sua versão do gâteau e da quiche Lorraine. O lançamento foi dentro da UnP, a primeira patrocinadora que o acervo do festival registra.',
  },
  '2019.2': {
    titulo: 'A loja virou\u00a0cenário.',
    /* CUR 2019.2, CAR 2019.2, NAR 2019.2. */
    texto: 'Teve gente de figurino no atendimento e embalagem de conto de fadas. Um dos combos era um Chá de Desaniversário, como o da Alice. Chapeuzinho Vermelho também virou receita.',
  },
  '2020.1': {
    titulo: 'O combo tocou a sua\u00a0campainha.',
    /* NAR e CUR 2020.1. Campanha do agasalho com a Cruz Vermelha RN: IG 14/07/2020, CAR 2020.1. */
    texto: 'Na pandemia, com a cidade em casa, o combo foi por entrega ou retirada. Cada um saía de um gênero, de um artista ou de uma canção. A edição ainda arrecadou agasalho com a Cruz Vermelha do RN, e o Sweet Awards passou de uma para sete categorias.',
  },
  '2020.2': {
    titulo: 'Teve tapete e concurso de\u00a0fantasia.',
    /* CAR 2020.2, CUR 2020.2; IG 13, 25 e 26/11/2020. */
    texto: 'O público se vestiu de herói e de vilão para concorrer. A premiação ganhou o Sweet Carpet e passou ao vivo no Instagram. Foi a primeira vez com dois resultados: o do Júri Técnico e o dos Sweet Lovers.',
  },
  '2021.1': {
    titulo: 'Uma maratona de\u00a0combos.',
    /* NAR e CUR 2021.1. */
    texto: 'Todo mundo estava maratonando alguma coisa, e as casas fizeram o mesmo com a comida: episódio e personagem viraram combo. O lançamento foi ao vivo no Instagram. O melhor doce, o melhor salgado e a melhor bebida ganharam prêmio próprio.',
  },
  '2021.2': {
    titulo: 'O Rio Grande do Norte na\u00a0receita.',
    /* CUR 2021.2, CAR 2021.2, PAR 2021.2. */
    texto: 'Castanha de caju, mel de jandaíra, nata e queijo artesanal entraram no combo. O Sebrae-RN foi parceiro e aproximou as casas de pequenos produtores do estado. A abertura foi ligada à Festa do Boi.',
  },
  '2022': {
    titulo: 'O cupom do combo valia meia-entrada.',
    /* CAR 2022; IG 09 e 21/10/2022; PAR 2022. */
    texto: 'Era só mostrar o cupom fiscal na bilheteria do Moviecom, o cinema oficial da edição. Nas casas, cenas famosas viravam doce, salgado e bebida, e descobrir o filme fazia parte da graça.',
  },
  '2023': {
    titulo: 'Passaporte carimbado na\u00a0doceria.',
    /* CAR 2023, NAR 2023; IG 23/11/2023. */
    texto: 'Cada casa era um destino, do Havaí a Paris, e cada visita rendia um carimbo. A volta ao mundo cabia entre Natal e Parnamirim.',
  },
  '2024': {
    titulo: 'Todo combo era um\u00a0livro.',
    /* NAR 2024, CAR 2024, PAR 2024; "Livraria da Doçura": IG 02 e 05/12/2024. */
    texto: 'O nome do combo era o título, e os ingredientes contavam a trama. A edição ganhou até apelido: Livraria da Doçura. O Book Club Natal, clube de leitura da cidade, entrou como parceiro.',
  },
  '2025': {
    titulo: 'Carnaval e São João em\u00a0novembro.',
    /* CUR 2025, NAR 2025; mesa de jantar da Espaço Reduzido: IG 06 e 13/11/2025. */
    texto: 'As festas do ano viraram combo: carnaval, São João, aniversário e até premiação. Quem avaliava concorria a uma mesa de jantar de quatro lugares da Espaço Reduzido. Foi a última edição antes dos dez anos.',
  },
  '2026.1': {
    titulo: 'Os temas antigos\u00a0voltaram.',
    /* CUR e NAR 2026.1; acervo §16: Mr. Cupcake (Movies), Jolie (Celebration), Wow Cookies (Terras Potiguares), Bolomania (Trip). */
    texto: 'Para comemorar os dez anos, cada casa escolheu uma edição passada e criou de novo. O Mr. Cupcake voltou ao cinema, a Jolie voltou ao São João, a Bolomania foi ao Japão e a Wow Cookies, a Caicó.',
  },
  '2026.2': {
    titulo: 'Cada casa escolheu um\u00a0desenho.',
    /* NAR e CUR 2026.2. Sem citar os desenhos: são marcas de terceiros. */
    texto: 'O desenho animado de cada casa virou doce, salgado e bebida. Um mapa ilustrado mostrava o caminho, e toda visita rendia um carimbo no celular. Era a Caça aos Carimbos.',
  },
}

export const edicoes = {
  abertura: {
    titulo: 'Dez anos, uma história por\u00a0edição.',
    partes: { antes: 'Dez anos, uma história ', destaque: 'por\u00a0edição', depois: '.' },
    apoio: 'São 17. Escolha pela foto.', apoioCelular: 'São 17. Escolha pelo tema.',
    botao: { texto: 'Ir para a Cartoon', para: '/edicoes/2026.2' },
    leitor: { grade: 'Escolher a edição', cartao: (tema, ano) => `Abrir a edição ${tema}, ${ano}` },
  },
  historia: {
    porEdicao: historias,
    botao: { texto: 'Ver os combos', para: '#combos' },
    /* 2016 não teve tema: "Início" é só o nome na lista. */
    anterior: (tema) => `Edição anterior: ${tema}`,
    proxima: (tema) => `Próxima edição: ${tema}`,
    leitor: { capa: (tema, ano) => `Combo da edição ${tema}, ${ano}` },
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
  fecho: {
    titulo: 'Que tema você quer ver na\u00a0mesa?',
    apoio: 'Conte para a organização. Pode ser filme, bairro, festa ou lembrança de infância.',
    botao: { texto: 'Dar minha ideia', para: '/contato?assunto=opiniao' }, // id em conteudo/contato.js › ASSUNTOS
    link: { texto: 'Tenho uma casa', para: '/participar/casas' },
  },
}
