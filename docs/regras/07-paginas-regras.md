<!-- Regras vivas por página, extraídas de 07-1…07-9 (11/12/2026), conferidas em src/. Histórico: nos 07-* originais. Índice: src/pages/CLAUDE.md. -->

# 07 · Regras vivas por página

Só camada institucional (`src/pages/`); a edição Cartoon (`src/edicao/`) fica fora. Código vence documento.

## Transversais
- **Tela a tela em todas as páginas** (Wilker, 24/12): cada seção preenche e cabe na tela, rolagem de seção em seção, galeria com controle e itens inteiros. Regras em `06-sistema-visual-regras.md`; CSS de cada página em `src/styles/telas/`.
- Número nunca digitado: vem de `festivalFacts`, `AWARDS_DADOS` ou `consulta.js`. (07-1 · 04; 07-3)
- Link para `/quero-participar/` é `<a href>` com barra final, nunca `navigate()`. (07-4; 07-7)
- Âncora interna por função (`rolar.js`, `irPara`), nunca `href="#x"` cru: o roteador é por hash. (07-3; 07-6)
- Dado que o acervo não registra fica ausente, nunca preenchido (A4). (07-2; 07-3)
- **Ícones do site** (22/12/2026): conjunto novo, duas cores e um gesto por ícone. Fonte `icones/scw/`, `npm run icones:scw` gera `src/components/icones-scw/gerado/` e preenche os ícones de `public/quero-participar/index.html` (marcador `<!--scw:nome-->`). Usar `IconeSCW` (`cor` = parte forte, `cor2` = corpo) ou `IconeSite` nos controles. Painel e edição seguem no conjunto v3 (`icones/`).
- **Item de combo recortado é proibido** (Wilker, 22/12/2026): foto entra inteira, no cenário real. Foto com personagem ou marca de terceiro não abre página nem ilustra porta.

## Home — `/` e `/festival` · chocolate `#3D1308` (aprovado pelo Wilker, 12/12)
- Não alterar sem pedido explícito (A6); extrair componente só com visual idêntico. (07-1)
- Ordem em `home/index.jsx` (site cinza + manual, 12/12): Abertura · Obrigado e pódio (`UltimaEdicao`) · Como funciona (`ComoFunciona`, Wilker 22/12: o caminho de um combo real, tema, combo, mesa do público e prêmio, tudo da Lovers com O Maestro Café; fotos inteiras na mesma altura ligadas por uma onda; no celular, lista; o mosaico de fotos e cards soltos saiu da Home e segue em Quero participar) · Tema a tema (`TemaATema`, coleção dos 17 selos, Wilker 22/12: cada selo leva à sua edição; sem foto, só o selo se mexe uma vez no mouse (no toque, ao entrar na tela); no celular, só as seis mais novas; galeria passando uma a uma reprovada) · O festival em Natal (`NaCidade`, refeita 22/12: "Quanto cabe em 17 edições?", número por extenso com os zeros (+200.000, +R$ 5.000.000, 437), grande, os algarismos giram ao entrar na tela; comparação com a Arena das Dunas; os 66% de volta das marcas REPROVADOS, "não é um dado interessante"; título tem que casar com os dados; botão para Curiosidades) · Quem viveu conta (`QuemViveu`, refeita 22/12: os cinco rostos à vista, bloco `Conversa` com `rostos`; tocar abre o vídeo e o balão aponta para ele, nada troca sozinho; botão para Quero participar) · Quero participar (`Portas`, refeita 22/12: três portas do mesmo tamanho, cada uma numa cor, que alargam devagar no mouse (900 ms, 1,2×; foto e texto com largura fixa, sem zoom nem quebra nova; Wilker 22/12: a abertura brusca não); no celular, faixa. Filho direto de lista com `data-mo-grade` perde a própria `transition` para a entrada da página: declarar as duas juntas). Prévias em jogo (adivinhe, estante de troféus) e dúvidas em balão REPROVADAS na Home (Wilker 22/12): o teste mora em Curiosidades (`curiosidades/Teste.jsx`) · F2 Experience (`Realizadora`). Casas e parceiros (`Agradecimento`, B14) ficam dentro de `UltimaEdicao`, abaixo dos Super Sweet Lovers: uma seção só sobre a Cartoon (Wilker 22/12), toda no roxo: as 27 casas paradas e à vista, empilhadas (`blocos/Casas.jsx`, 8 + 9 + 10; no celular 5 e 4), e os parceiros num painel branco (`GradeCreditos`). Faixas que correm sobre branco saíram. Entre os desenhos dos Lovers e os botões, a foto real do encontro com a Eline (`registro` do bloco `Pessoas`; foto autorizada pelo Wilker para o repositório, 22/12). Registros, Trajetória, Reconhecimento, FacaParte e Realização saíram da Home (arquivos mantidos); as linhas abaixo sobre eles são histórico.
- **Telas da Home** (Wilker, 24/12: "tem muitas seções que podem estar na mesma tela"). Computador, 9: abertura · obrigado + pódio (painel creme e painel roxo) · Super Sweet Lovers + encontro com a Eline · quem fez · como funciona · selos + números (`.hm-colecao`) · quem viveu · portas + faixa da F2 (`.hm-fim`, `Realizadora faixa`) · rodapé. Celular (24/12, segunda leva): leitura descendo o dedo, sem encaixe, galeria nem aba (`data-leitura`, `telas/home-celular.css`): obrigado · só o pódio de Melhor Combo e "Ver todos os pódios" · os três Super Sweet Lovers juntos e o encontro com a Eline embaixo · quem fez · quatro passos em lista, foto ao lado do texto · seis edições mais novas e "Ver as 17 edições" · os três números, sem foto · quem viveu · três portas em linha · F2. Números sem foto também no computador. A F2 com tela própria só no Contato.
- Mosaico no mouse (Wilker 18/12): no card, a forma do selo cresce do ícone; na foto, aproxima e acompanha o cursor; a grade não se mexe. No toque, vale a casa no meio da tela.
- Análise produto 12/12: botão do mosaico = Quero participar; porta do Sweet Lover = Seguir no Instagram (próxima edição nunca anunciada antes da hora); temas sem "Procurar uma marca" enquanto Curiosidades estiver em construção; a lista dos temas só acende ao apontar (a foto passa sozinha); no celular o pódio vira abas que deslizam e as logos uma fila só. Letra mínima 15 px, toque 44 px.
- Crítica 12/12 (28/40): ícone do título acompanha a caixa (`tamanho="100%"`); as 27 casas ficam em Quem fez a Cartoon acontecer; Portas com foto real de cada público (casa grande), três botões com ícone; voltar ao topo só no rodapé (24/12); foto do tema Cartoon = Melhor Salgado (o Melhor Combo já abre o pódio).
- Botões: cor da página de destino (`<Botao className="d-edicoes|d-awards|d-participar|d-contato|d-curiosidades|d-festival">`; `d-mesma` = creme no fundo da mesma cor). Sem sobretítulo, sem sombra, título e botão com maiúscula no começo. Título de seção com o ícone do assunto antes do texto (`TituloSecao`). Botão "Ver o que o festival movimenta" e link "Conhecer quem faz o festival" do cinza ficam fora até as páginas existirem.
- Abertura decide o modo só por `destaqueValido()`, nunca por `ativo`; `.hm-abre` fica nos dois modos. (07-1 · 01)
- Sem destaque: H1 "O festival que põe *Natal à mesa*.", ações "Explorar as edições" → `/edicoes` e "Como funciona" → `#festival`. (07-1 · 01)
- Ficha: "Próxima edição" só se `proximaEdicao.js` tiver o mês; senão "Última edição" da base. (07-1 · 01)
- Modo anúncio (`.hm-abre--edicao`): só peças da edição nova; vídeo `preload="none"` sem autoplay; reel só por `REEL_LANCAMENTO`; único laço `moBoing`. (07-1 · 01)
- Abertura (12/12, manual §06 e §08): botões `<Botao>` (`.scw-bt`; amarelo = principal, creme = secundário; `escuro`: no mouse o amarelo vira creme, decisão do Wilker); herói com um combo real de cada uma das 17 edições (`heroiCombos`; Wilker, 23/12: "foto de todas as edições, de vários combos"), sem personagem de terceiro em destaque nem imagem gerada; começa numa foto sorteada, troca a cada 4,5 s, com pausa; a forma gira com a rolagem; texto nunca encosta na foto. As outras seções seguem com `.scw-btn` até o Wilker aprovar. (07-1 · 01)
- Reestruturação (Wilker, 12/12): seções, ordem e texto vêm de `docs/reestruturacao-2026-11/`; a abertura já usa (lead, "Conhecer as edições", ficha Edições · Anos · Última edição, sem número de marcas). Onde esta lista citar o texto antigo, vale o cinza.
- 02 A última edição (`UltimaEdicao`, 12/12): agradecimento ao público + pódio completo (1º, 2º, 3º) com a foto do item premiado e a logo redonda da casa; fecha com as 27 logos, cada uma com link do Instagram; compacta no celular: vencedores em galeria por categoria (palco de altura fixa, troca sozinha até o toque), logo Sweet Lovers no título, ilustrações dos Super Sweet Lovers e logos em faixa que corre; troca por `EDICAO_EM_DESTAQUE`; agradecimento a casas e parceiros fecha a seção (`Agradecimento`). O Capítulo Cartoon saiu da Home; as linhas sobre ele são histórico.
- Paleta da edição e Grandstander só sob `.hm-cap` (`tests/home-cartoon.test.mjs`); sem laço; não religar mapa, Caça, avaliação nem vouchers. (07-1 · Capítulo)
- Nenhum resultado, data ou cerimônia antes da divulgação oficial (A4). (07-1 · Capítulo)
- Como funciona (`#festival`): anatomia do combo sempre em UMA linha, também no celular; sem "onze dias" nem "preço único". (07-1 · 02)
- Em registros: seis fotos reais (`fotosHome('mosaico')`) com origem na legenda; voz de casa = pessoa + marca; sem laço nem autoplay. (07-1 · 03)
- Não voltar `GaleriaCarrossel`/`.hm-fita` nem `Marquee` na Home. (07-1 · 03)
- Trajetória: quatro números com o que medem (`*.mede`); prefixo/unidade de `partesDoFato`; `null` some; nota por grupo (`notasDeApuracao`). (07-1 · 04)
- Sweet Awards (roxo): total de `estatisticas()`; ação "Ver os premiados de cada edição"; a expectativa da Cartoon fica só no Capítulo. (07-1 · 05)
- Faça parte: casas → Participar (cyan), empresas → Apoiar (marrom); "Fazer pré-cadastro" só com `proximaEdicao.status === 'pre-cadastro'` e endereço. (07-1 · 06)
- Não voltar: Rotas, Ciclo de quatro etapas, cartão "preço único", "Como participar"/"Por que participar"/"Apoio" como seções. (07-1)

## Edições — `/edicoes`, `/edicoes/<código>` · `#FF4810`
- Rota única `'edicoes'` (`resolverRota`); `codigoDaRota()` só aceita código do acervo, senão abre no começo; analytics registra `/edicoes`. (07-2 · Rota)
- **Uma página só, contínua** (Wilker, 22/12: "não é para cada edição ter uma página exclusiva… tudo na própria página da linha do tempo"): abertura (as 17 edições de pé sobre os anos) → as 17 edições inteiras, da estreia à mais recente → convite para participar. `secoes/Abertura.jsx`, `secoes/Edicao.jsx`, CSS `scw-edicoes-linha.css` (`.ed-`), texto em `PAGINA` (`conteudo/edicoes.js`). Sem bloco de números.
- **Quem apoiou a edição** (Wilker, 23/12): depois de quem participou, só nas edições com registro. Fundo branco, logo original solta, um grupo por papel (Patrocinador, Apoio, Cinema oficial…), nome em Nexa Slab quando não há arquivo da logo, sem nota explicativa. Fonte: `src/data/parceirosEdicoes.js`; 2019.1 leva a foto do lançamento na UnP.
- `/edicoes/<código>` é o endereço de um ponto da mesma página: abre já na edição, com foco no nome; o endereço acompanha a rolagem por `replaceState` (não cria entrada no histórico). Salto longo apaga e acende (280 ms); salto curto desliza.
- **Edições, como se anda** (24/12): escolher edição na régua ou num link entra no histórico (o Voltar desfaz); rolar e trocar de aba, não. A categoria escolhida no pódio vale para todas as edições. "Registrar interesse" abre direto em `/quero-participar/#formulario`.
- **Porta de cada edição**: uma tela só; a foto abre em 1 s quando a edição chega, o ano encolhe e ela fica aberta (24/12). Movimento reduzido: já aberta. No computador os capítulos se juntam dois a dois; no celular cada um é uma tela.
- **Cor da edição**: campo `cor` em `CENAS`; vizinhas nunca repetem; `magenta` = bege com o ano em magenta (texto não vai sobre magenta). Só na porta, na linha e em "O que ficou".
- Capítulos (`h3`): O que marcou · Histórias desta edição · Os combos · Quem venceu · marcas · lançamento (se houver vídeo) · O que ficou, com o link da seguinte. Capítulo sem registro não aparece. Ids levam o código da edição.
- **Régua dos anos** (`secoes/Regua.jsx`): um ponto por edição, presa na base (acima das abas no celular); reserva a altura com `useReservaDaBase`. Margem da página é `--ed-margem`.
- Galeria: um combo por marca (`editionCombos()`), nota só quando falta foto ("X das N marcas têm foto") ou é ilustrativa, visor 5:4 (quadrado nas edições de foto em pé: 2021.1, 2022 e 2026.2) `cover`, com o doce, o salgado e a bebida à vista: ponto focal de cada foto em `src/data/focoCombos.js`, marcado a olho; foto nova entra lá (Wilker 23/12), sem autoplay; ao lado, nome da marca, @ e mural de todas as fotos na cor cheia, terminando na linha da foto; no celular, fotos grandes que passam com o dedo, sem miniaturas (Wilker 23/12); ampliada em `<dialog>` (foco, Tab preso, ←/→, Esc). (07-2)
- Teclado: a página NÃO captura setas/PageUp/PageDown/Home/End; `teclaDaGaleria` só com foco em `data-teclas-proprias`. (07-2)
- Marcas: todas à vista, sem botão de abrir (Wilker 23/12); no celular em duas colunas alinhadas, logo em cima do nome (Wilker 23/12).

## Sweet Awards — `/sweet-awards`, `/historico-sweet-awards` · `#4D257E`
- `sweet-awards/index.jsx` (`HistoricoAwardsPage`); contas puras em `consulta.js` (`tests/sweet-awards.test.mjs`); não criar `SweetAwards.jsx`. (07-3)
- **Só os resultados, edição por edição** (Wilker, 22/12): sem números, passo a passo, ranking geral nem chamada. **Uma tela só** (Wilker, 24/12: trocar a edição na mesma tela, sem ir e voltar): as 12 edições num painel à esquerda (`Estante.jsx`; no celular, botão que abre a folha), o júri e as categorias em abas (`Abas.jsx`; no celular, setas e lista, `Categoria.jsx`) e o pódio (`Resultado.jsx`), que troca no lugar e mantém a categoria e o júri escolhidos. Menção honrosa e Super Sweet Lovers (só na Cartoon) são opções da lista. `/sweet-awards/<código>` abre cada edição. CSS `scw-awards-resultados.css` e `telas/awards.css` (`.aw-`); texto `conteudo/sweetAwards.js`.
- Sweet Lovers e Júri Técnico em blocos separados onde a edição teve os dois; duas categorias com o mesmo nome voltam ao `nomeOriginal` (`catsComNome`); menção honrosa à parte do pódio. Cards iguais, lugar no número e na cor da base; empate divide o lugar. (22/12)
- **Foto do que venceu** (`fotoDoPodio()`, também nas páginas das edições): Doce, Salgado e Bebida = foto do item; as outras = combo da casa. Escolha e recorte em `scripts/awards-fotos.json` → `python scripts/awards-fotos.py` gera `public/images/awards-podio/` e `awardsFotos.js`. No card a foto aparece inteira (5:4; Cartoon 4:5) e a logo fica no alto, à esquerda (Wilker 23/12). Sem foto, a logo redonda (hoje todas têm foto). (22/12)
- Classes dos blocos no site (CSS em `src/styles/scw-blocos.css`): B2 `.scw-abre.scw-heroi-forma` · B4 `scw-foto-texto` · B5 `scw-mosaico` · B6 `scw-numeros` (`--pagina`, `--clara`; cada número num card `scw-num__card` com gráfico: `barras`, `anel`, `pontos`, `medidor` ou ícone; Wilker 15/12: impacto sem fonte gigante, sem "+130 marcas", Instagram como "+9 milhões de visualizações", site pelo dia de pico) · B8 `scw-ranking` · B9 `scw-podio` (cards do mesmo tamanho para todos os lugares; número grande e nome na base colorida: 1º ouro, 2º prata, 3º cobre (`--scw-lugar-1..3`); no celular um card por linha; alturas e larguras diferentes reprovadas; Wilker 22/12) · B10 `scw-passos` · B11 `scw-conversa` · B12 `scw-perguntas` · B14 `scw-creditos` + `scw-casas` · B15 `scw-chamada` · B18 `scw-portas` · novos: `scw-linha`, `scw-pessoas` · título `scw-tit` (clamp 30–52 da Home). (15/12)
- `src/data/conteudo/sweet-awards.js` e `src/styles/scw-awards.css` são da versão anterior: o texto segue só porque `tests/sweet-awards.test.mjs` o confere; o CSS não é mais importado. (15/12)
- Dados: pódios 2026.1 de `loversAwardsResults.js`; demais de `sweetCoffeeHistory.js`; agregado em `handoff/awardsData.js`; 2º/3º não registrados ficam ausentes. (07-3)

## Logo e Instagram das marcas (Wilker, 15/12)
- Logo: `logoDaMarca()` procura no cadastro, na Cartoon e em `src/data/logosAcervo.js` (66 logos achadas nos arquivos das edições no Dropbox, conferidas uma a uma, arquivo de origem ao lado). Sem logo → card com a inicial (`components/blocos/inicial.js`, classe `.scw-inicial`), nunca logo inventada.
- Instagram: `instagramDaMarca()` (cadastro ou painel da Cartoon) aparece onde a marca aparece (Curiosidades A–Z, participantes da edição); sem cadastro, nada.

## Curiosidades — `/curiosidades` · `#FDBB1A`
- **A página são as curiosidades; o teste tem o seu espaço nela** (Wilker, 23/12). Ordem: `Cartas` (12 cartas, uma história de edição em cada; a frente pergunta com foto, o toque vira e conta) · ranking das marcas que mais participaram (B8; no celular, os quatro primeiros e os demais em galeria) · `AcheACasa` (busca uma marca e vê o combo dela em cada edição; no celular a lista abre sobre a história) · `Convite` (a 1ª pergunta do teste já respondível; responder abre `/curiosidades/teste` com ela contada) com a Chamada B15 ao lado, na mesma tela. `/curiosidades/teste` = `Teste`, dez perguntas, uma por tela, nota no fim; a foto dele não descreve a resposta. `/curiosidades/todas` abre a mesma página. Contas em `consulta.js` (`tests/curiosidades.test.mjs`); texto em `data/conteudo/curiosidades.js`; fotos em `fotosCuriosidades()`; CSS `scw-curiosidades.css`. A premiação mora no Sweet Awards. Nunca número comparando edições.

## Quero participar — `/participar` · `/participar/casas` · `/participar/marcas` · `#01AFCC`
- **Dois assuntos que não se misturam, cada um no seu endereço** (Wilker, 22/12/2026: "divida bem essa página para ter essa diferença clara"). `participar/index.jsx` escolhe a tela pelo caminho; texto em `data/conteudo/queroParticipar.js`, CSS em `scw-participar.css`.
- **Entrada** (`Entrada.jsx`): uma tela só, título e duas portas do mesmo tamanho (casas ciano, marcas amarelo, as cores que seguem na página de cada uma). A porta inteira é clicável e alarga devagar no mouse; começa abaixo do cabeçalho, para o menu não cair na foto. No celular, foto ao lado do texto.
- **Casas** (`Casas.jsx`): herói · mosaico B5 (o público e os números da Cartoon, com o valor movimentado) · como a casa aparece (`Abertas`, quatro momentos; o percurso de nove tópicos foi reprovado) · depoimentos B11 com vídeo · passos B10 com foto presa ao lado e botão de registro no fim (`Passos foto`) · perguntas B12 com o título de um lado e a lista do outro · registro de interesse, que diz o que vai ser pedido e leva a `/quero-participar/` · troca.
- **Marcas** (`Marcas.jsx`): herói · `NumerosVivos` (só visualizações, combos e valor, Wilker 18/12; mural do feed, combo de cada edição e nota do combo, 23/12) · onde a marca aparece (`Exemplos`: quatro abas, três exemplos cada, com a peça real de edições passadas; fotos em `fotosQueroParticipar('exemplos')`; motion só no post, que não tem peça guardada, Wilker 23/12) · o que marcas já fizeram (sem nome de parceiro, cada formato com o seu ícone) · créditos B14 da última edição · proposta (`Proposta.jsx`) · troca.
- Nada de uma página entra na outra; no fim de cada uma, `Troca` leva à outra. Links com intenção clara vão direto (portas da Home, depoimentos, Contato); os gerais vão para a escolha. Números da edição em `festivalFacts.js` (`edicaoCartoon`), nunca somados aos do festival. Teste: `npm run test:participar-navegador`.
- Formulário: a marca escreve na página (`usePropostaApoio`, mesmo contrato de Apoiar); a casa segue para `/quero-participar/` (registro com verificação anti-robô). `comum.jsx` e `scw-participar-apoiar.css` (`.pa-`) seguem com Apoiar. (07-4)
- Bloco usado pela segunda vez sai de `pages/<página>/` e vira `components/blocos/` com classe `scw-*` e dados por propriedade; nunca copiar `hm-*`. Tokens: só os de `docs/manual-marca/oficial/tokens.css` (importado em `main.jsx`).
- Ordem: Abertura · `Marquee` · Depoimentos · Para quem é e como funciona · O que oferece · Depois do pré-cadastro · Próximo passo + barra fixa. (07-4)
- Abertura: "Sua marca na *próxima edição.*", H1 + lead + duas ações e nada mais ("Fazer pré-cadastro", "Ver como funciona" → `#como-funciona`); edição de `proximaEdicao.js`. (07-4 · 01)
- Depoimentos: vídeo sob demanda, nunca autoplay; um por vez (`.pa-palco`), marcas em abas `role="tablist"`; só marcas com depoimento em vídeo; não voltar à faixa de cards nem à grade 3×2. (07-4)
- Oferece (`#ganhos`): mosaico de quatro ganhos (`fotoGanho()`) sem link nem hover; `.pa-numeros--quatro` com 1 → 2 (560px) → 4 (1280px) colunas, nunca 3. (07-4 · 04)
- Depois (`.pa-passos`): "Do pré-cadastro *à estreia do combo.*", cinco passos, só os que existem. (07-4 · 05)
- Uma ação, um rótulo: herói, CTA da 06 e barra fixa dizem "Fazer pré-cadastro" e levam DIRETO a `/quero-participar/`; CTA com `.scw-btn--pagina`. (07-4)
- Próximo passo (`#pre-cadastro`) NÃO tem formulário: é a chamada `.pa-cta`; cadastro grava em `quero_participar`; não devolver o formulário. (07-4 · 06)

## Apoiar — `/apoiar` · `#6A2C15`
- Ordem: Abertura · `Marquee` · Alcance · Quem vive o festival · Onde a marca aparece · Proposta + barra fixa; não voltar "Por que apoiar" em cards. (07-5)
- Abertura: "Apoie o *Sweet & Coffee Week.*" com espaço inseparável antes do "&"; ações "Conversar sobre apoio" e "Ver alcance e formatos"; sem cartão nem indicadores. (07-5 · 01)
- Alcance: dois grupos por fonte ("Nas casas participantes", "No Instagram oficial"), cada um com fonte e "apurado em …" (`festivalFacts.*.apurado`). (07-5 · 02)
- Visualizações, alcance e interações nunca somados nem confundidos; sem comparação com a população de Natal. (07-5 · 02)
- Onde aparece (`#formatos`): quatro canais + "Formatos que já aconteceram" (seis, sem nomear a marca); sem fotos com preço/data impressos. (07-5 · 04)
- Não exibe patrocinadores nem vitrine de logos (§9.6). (07-5)
- Proposta (`#proposta`, `data-mo-fora`): `submit_support_interest` via `lib/enviarFormulario.js`, lógica em `lib/supportInterest.js`; ao menos um contato (e-mail ou WhatsApp); erro junto do campo. (07-5 · 05)
- Nunca afirmar "enviado" sem o banco confirmar; "Proposta registrada." só então. (07-5 · 05)

## Contato — `/contato` · `#F10767`
- Um caminho só (22/12): escolher o assunto → ver as respostas dele → escrever ali mesmo, com o assunto já preenchido. Substitui herói com busca + quatro portas + central por assunto + triagem + formulário.
- Abertura (`.ctt-abre`): os seis assuntos em card com foto (`ASSUNTOS` em `conteudo/contato.js`, fotos em `fotosContato`), o escolhido em amarelo; busca ao lado do título. No celular os seis cabem acima da barra de abas e a busca vem depois deles.
- Respostas: só de `src/data/faqCentral.js`. Toda pergunta aparece em algum assunto (`tests/faq-central.test.mjs`); "Vou provar" tem abas por tema; antes de escolher, "Comece por aqui" (`COMECE`, seleção editorial, nunca "as mais buscadas"). Sete à vista e "Mostrar todas"; uma aberta por vez, nenhuma abre sozinha. A busca troca a lista no mesmo lugar.
- Caminho melhor que escrever vem antes das perguntas (`caminho`): casa e marca vão para o formulário próprio em Quero participar; problema com pedido, primeiro com a casa que vendeu.
- Mensagem (`#mensagem`): balão amarelo, porque quem fala é a pessoa. Assunto preenchido pela escolha, dica do que contar por assunto; erro junto do campo (`aria-invalid` + `aria-describedby`), foco no primeiro, `noValidate`; "enviada" só com a gravação confirmada; falha não apaga o texto.
- "Sugestão ou opinião" é o nome na tela, o banco recebe "Sugestão ou feedback" (`NOME_ASSUNTO`). `contactFaq.js` NÃO é morto: `CONTACT_SUBJECTS` alimenta o formulário.
- As nove da Rota da Doçura ficam ocultas em `faqCentral.js` (`OCULTOS`); `mapa`, `regulamentoRota`, `regulamentoAwards`, `areaAvaliacao`, `pressKit` ficam `null` = sem link; `FAQPage` leva todas as perguntas. (07-6)
- **Quem realiza** (Wilker, 15/12): seção da F2 Experience (`components/blocos/Realizadora.jsx`, texto em `conteudo/realizadora.js`) no sistema visual DA F2, fechando a página (com "Toda mensagem… chega à equipe da F2") e na Home. Logo e símbolo dos vetores originais.
- Teste: `npm run test:contato-navegador` (o envio é respondido no teste, nada chega ao banco).

## Em breve — `/em-breve`
- `institutional/EmBreve.jsx`; gate `COMING_SOON_PUBLICATION` (não mexer, A3); única página com `motion-system.css` + `useRevealOnScroll.js`; não tocar sem pedido. (07-7)
- Uma conversão só: "Quero participar" → `/quero-participar/` na barra presa; sem botão nas seções. (07-7)
- Barra = `.scw-casca-base` (não redeclarar cor, desfoque, `position`); botão NÃO estica no celular; `--eb-barra-h` escrita no `body` por `ResizeObserver`, medida, nunca calculada. (07-7)
- Blocos: Topo (`MARCA_SCW`; "Acesso" de `<SiteHeader apenasAcesso>`) · Herói + galeria · Prova · Marquee · Para quem é · Como funciona · Fecho · Rodapé creme. (07-7)
- Prova usa `F.revenue` de `festivalFacts` (sem "+120 marcas"); `repeat(4,1fr)`/`repeat(2,1fr)` abaixo de 900px, nunca auto-fit. (07-7)
- Galeria: pausa por mouse, foco e botão, nunca liga com `prefers-reduced-motion`; `aria-live` só na troca manual; marca com contorno no `drop-shadow`, nunca chapa. (07-7)

## Documentos legais — `/privacidade`, `/cookies`, `/termos`, `/uso-de-imagem`
- Uma página: `legal/index.jsx`; texto `data/conteudo/legal.js`; CSS `scw-legal.css` (`.lg-`). (07-9)
- Rota resolve em `lib/rotas.js` ANTES de qualquer flag: os quatro abrem sob qualquer gate, só eles (`tests/consentimento.test.mjs`, item 12). (07-9)
- Links no rodapé (também com `semLinks`) e na folha "mais", nunca no menu principal. (07-9)
- Contato, Apoiar e `/quero-participar/` levam nota de finalidade (`NotaPrivacidade.jsx`): sem checkbox, envio nunca depende do aviso de cookies. (07-9)
- Não preencher por suposição as pendências internas (LIA, prazo de retirada, DPO, bases legais, guarda, servidores, contratos, Turnstile, revisão jurídica). (07-9)

## Guia da Doçura — `/guia-da-docura/*` · app dentro do site · chocolate (cor própria ainda não definida)
- **Sem casa aprovada, é página do site** (Wilker, 23/12): `EmBreve.jsx` (`scw-guia-breve.css`), com cabeçalho e rodapé: bússola que aponta um tipo de casa por vez (fotos reais, sem nome de casa), o que dá para fazer, como uma casa entra, perguntas e "Pedir a avaliação". O app abaixo só abre com `?demo` até existir casa real.
- **É um app** (Wilker, 15/12/2026): no Guia a casca do site sai (`ehGuia` em `src/App.jsx`: sem cabeçalho, rodapé, abas e botão de topo) e entra a do Guia: barra de cima ("Voltar ao site", marca, abas no computador) e abas fixas embaixo no celular: Início · Explorar · Mapa · Quero ir · Carimbos.
- Telas com endereço próprio: `/guia-da-docura`, `/explorar` (filtros no endereço: `q`, `tipo`, `para`, `rest`, `amb`, `selo`, `aberto`, `perto`, `encomenda`), `/mapa`, `/quero-ir`, `/carimbos`, `/sobre`, `/casa/<id>`. Código: `src/pages/guia/` (`index.jsx` casca, `nucleo.js` endereço/dados/lista/horário, `partes.jsx` peças, `telas/`), texto `src/data/conteudo/guia.js` (`APP`), CSS `src/styles/scw-guia.css` (tudo sob `.gd-app-casca`, senão o reset `.scw-raiz a` vence).
- Dois estados: **real** (sem casas: espera, como funciona, carimbos) e **demonstração** com `?demo` (18 casas, produtos, roteiros e notícias FICTÍCIOS de `src/data/guiaDemo.js`; fotos em `public/images/guia-demo/`, 11 da API OpenAI e 10 do Gemini). Sem link para o `?demo` no site; casa real entra no lugar do demo, nunca misturada.
- Início no jeito de app de entrega: busca, tipos de casa, "Para quê?" (ocasiões em cor), aberto agora, roteiros, novas, produtos, notícias. Ordem das listas: bairro, ou mais perto com "Perto de mim" (localização só no toque). Nunca por nota: sem ranking nem níveis. Filtro = botão que abre folha.
- Mapa: **Google Maps** (`MapaGoogle.jsx`, mesma chave e carregador da edição; o marcador é o botão). Sem chave ou chave recusada: reserva MapLibre (`MapaGuia.jsx`, precisa de `setWorkerUrl(...?worker&url)`).
- Dado da casa: `horas {dias, abre, fecha}` dá o "Aberto · fecha às 20h"; `encomenda`, `ambiente`, `ocasioes`, `restricoes`, `selos`. "Quero ir" guarda no aparelho (`scw-guia-lista`).
- **Natal no Guia** (temporada, Wilker 15/12): `/guia-da-docura/natal` com prazos de encomenda, "Para a ceia", "Presentes doces" e o roteiro de presentes; chamada vermelha (#BE121C, só na época) no Início e bloco "No Natal" na casa. Tudo sai do campo `natal {itens, ate, grupos, dia24}` da casa; sem ele, nada aparece.
- **Ícones próprios do Guia** (Wilker 15/12: "pare de reutilizar ícones"): `vitrine` (Início), `pin-coracao` (Quero ir), `carimbo`, `presente`, `arvore-natal`, `panetone`, desenhados no conjunto do manual (`docs/manual-marca/icones/source/`). Categorias: `docinho-forminha`, `coador`, `bolo-andares`, `bolo-de-rolo`, `pao-frances`, `taca-sorvete`, `barra-chocolate`, `bandeja-salgados`, `tapioqueira`. Ocasiões: `balao`, `nascer-do-sol`, `bule`, `caixa-bolo`, `aliancas`, `copo-viagem`. Abas: `binoculos` (Explorar), `mapa-rota` (Mapa). Do conjunto antigo ficam só os de função (busca, setas, fechar, compartilhar) e os selos temáticos, que esperam a identidade do Guia.
- **Movimento de app** (Wilker 15/12: "construída como aplicativo"): troca de tela por View Transitions em `useEndereco` (`nucleo.js`): entrar na casa/Natal/Sobre avança para o lado, voltar recua, aba para aba funde; a foto do cartão vira a foto da casa (`gd-foto`). Marcador das abas desliza até a aba aberta; topo some ao rolar para baixo no celular; toque no ícone toca o gesto (`tocarGesto`). Sem suporte ou com movimento reduzido: troca direta.
- **Mapa**: pino = círculo com o ícone do tipo da casa, ponto verde = aberta, nome em balão no escolhido; longe (zoom < 14) os pinos viram pontos; botão "onde estou" no canto; o enquadramento deixa folga para a faixa de casas. Computador (Wilker 15/12): filtros e lista à esquerda, mapa livre à direita; mouse no cartão acende o pino.
- **Explorar**: celular = busca e filtros rápidos (com ícone) fixos no alto, folha com o resto. Computador (Wilker 15/12) = busca e todos os filtros à esquerda, sem folha; casas em grade com foto à direita. Sem contagem de casas no topo (só para leitor de tela).
- **Quero ir**: "Ver no mapa" ao lado do título; casas separadas em Abertas agora / Fechadas agora; no computador, grade com foto como o Explorar; tirar uma casa mostra aviso com Desfazer (5 s).
- Ícone `guia-docura` = bússola: círculo com agulha em losango cujas pontas passam do círculo, norte na 2ª cor (gesto `bussola`, gira pelo centro). Selo do Guia, ícones dos selos temáticos e cor da página: pendência da marca. Em dado de texto o ícone vai em `desenho:` (o teste de ícones lê `icone:` contra o conjunto antigo).

## Descartado por não existir no código
- `acervo/plano-site-institucional.md` (alvo de oito seções da Home): arquivo não existe. (07-1)
- "Única página pública hoje" (`PARTICIPAR_ONLY_PUBLICATION`) e Em breve "é o que está no ar": ambas as flags estão `false`. (07-4, 07-7)
- `src/data/anatomia-combo.js`: não existe (anatomia em `ComoFunciona.jsx`). (07-1)
- `EDICAO_RECENTE` (hoje `ultimaComResultado`) e `TONS` por cena: removidos. (07-3, 07-2)
- Tabela `participation_interests`: sem referência em `src/`. (07-4)
- Barras fixas "Falar sobre apoio" e "Inscrições passam por curadoria.": hoje `PROPOSTA.barra` + "Conversar sobre apoio" e "A participação passa por curadoria.". (07-5, 07-4)
- Números digitados (271 prêmios, 93 perguntas, 16 edições, R$ 712 mil): omitidos de propósito, vêm da fonte. (07-1, 07-6, 07-7)

## Vai mudar na fase 3
Fonte: `docs/reestruturacao-2026-11/`. Nada decidido aqui.
- Home: "Em registros" e "Trajetória" fundem-se em "O festival em Natal"; "Na imprensa" vai para `/impacto`. (01 §9, D7)
- Home: "Realização F2" e o agradecimento da Cartoon viram "Quem faz o festival"; nova ordem (03 §1) substitui as sete seções + Capítulo. (01 §9)
- Home: abertura muda por "momento do site" (entre edições, anunciada, acontecendo, apuração, divulgado). (01 §5)
- Chamada "Tem algo a dizer?" (assunto "Sugestão ou opinião") no fim de Home, edições e Awards. (01 §3)
- Menu de seis itens e rotas `/impacto`, `/marcas`, `/marcas/:marca`; "Faça parte" abre Participar e Apoiar. (D3, D5, D6)
- Edições: entradas "Por tema" e "Por marca", foto → ficha da marca, "Quem apoiou"; "logo só na Lovers" contradiz a ficha com logo oficial. (01 §6–7)
- Apoiar: "não exibe patrocinadores" cai; apoiadores da última edição, datados (D2).
- Totais somam a Cartoon parcial, com aviso (D1); Participar/Apoiar leem o mesmo conjunto de fatos. (01 §9)
- Participar: "Registrar interesse" contradiz "Fazer pré-cadastro"; trilha de seis passos contradiz os cinco. (03 §6)
- Sweet Awards: nova abertura em apuração, Hall ligado às fichas, "Envolvimento" exibido como "Encantamento em Loja". (03 §5)
- Contato vira "Dúvidas": central reagrupada por público, nove da Rota da Doçura ocultas, "Sugestão ou opinião" em `CONTACT_SUBJECTS`. (01 §9, 03 §8)
- `/quero-participar/`: duas perguntas a mais (contradiz "sete campos"). (03 §6.8)

## Fotos: não repetir (Wilker, 23/12/2026)
- Cada foto tem um lugar no site; antes de usar uma, procurar o caminho em `src/data/imageLibrary.js`. Repetição aceita: palco e miniatura da mesma galeria, foto do item premiado (Home, Sweet Awards, Edições) e o combo da marca que ela busca em Curiosidades.
- Edições: as duas fotos do texto não se repetem na galeria; a capa vai para o fim dela.
- `/apoiar` leva a `/participar/marcas`.
