# 03 · Os textos, página por página

Como ler: cada seção traz **rótulo** (a linha pequena acima do título), **título**, **apoio**, itens e
**ações** (texto do botão → destino). Não há indicação de layout de propósito. Os números são os de
16/11/2026, na forma "com a Cartoon parcial" (decisão D1); no site eles vêm da fonte.

Textos que **não mudam** e por isso não estão reescritos aqui: a história de cada uma das 17 edições
(`edicoesNarrativa.js`), as curiosidades, os cinco depoimentos das casas (transcrição real, não se edita) e os
documentos legais, exceto os acréscimos listados em `04-escuta-e-painel.md`.

---

## 0 · Peças comuns

**Cabeçalho:** Festival · Edições · Marcas · Sweet Awards · Faça parte · Dúvidas · [Painel SCW]

**Folha "Faça parte":**
- Participar — "Tenho uma casa e quero criar um combo."
- Apoiar — "Minha empresa quer estar na próxima edição."

**Rodapé, frase de assinatura:** "Sweet & Coffee Week. Desde 2016, um tema novo e Natal à mesa."
**Rodapé, linha de crédito:** "Realização: F2 Experience."

**Página não encontrada:** título "Esta página saiu do cardápio." · apoio "O endereço mudou ou não existe.
Estes caminhos funcionam:" · ações "Ir para o festival" → `/` · "Ver as edições" → `/edicoes` · "Tirar uma dúvida" → `/contato`

**Chamada final de sugestão** (usada no fim de várias páginas):
"Tem algo a dizer sobre o festival? A organização lê." · ação "Dar minha opinião" → `/contato` (assunto "Sugestão ou opinião")

---

## 1 · Festival (`/`)

**SEO.** Título: "Sweet & Coffee Week | O festival que põe Natal à mesa" · Descrição: "Desde 2016, cafeterias,
docerias e restaurantes de Natal criam um combo autoral a cada tema. 17 edições em dez anos. Conheça o
festival, as edições e o Sweet Awards."

### 1.1 Abertura
- Rótulo: Natal/RN · desde 2016
- Título: **O festival que põe Natal à mesa.**
- Apoio: A cada edição, um tema. Cafeterias, docerias e restaurantes criam um combo autoral inspirado no tema,
  e a cidade sai de casa para provar, avaliar e escolher os destaques.
- Ficha: 17 edições · 10 anos · Última edição: Cartoon, novembro de 2026
- Ações: "Conhecer as edições" → `/edicoes` · "Como funciona" → seção 1.3

### 1.2 A última edição *(sempre presente; Wilker, 12/12)*
Seção fixa da Home, em todos os momentos: mostra a última edição que aconteceu, quando foi, os números
e os vencedores. Lê `EDICAO_EM_DESTAQUE` (`resultadosEdicao.js`); trocar de edição é trocar esse código.
Edição anunciada ou acontecendo assume a abertura (1.1), e esta seção continua mostrando a última que terminou.

Ordem dentro da seção:
1. **Qual e quando:** tema e período, da base (hoje: Cartoon · 05 a 15 de novembro de 2026).
2. **Números da edição** (abaixo).
3. **Vencedores:** o 1º lugar de cada categoria do Sweet Awards (marca + categoria), lidos de
   `sweetCoffeeHistory.js`, com ação "Ver todos os premiados" → `/sweet-awards`. Só entra depois da
   divulgação no Instagram (A4); antes disso, no lugar dos vencedores: "Sweet Awards: resultados em
   apuração." · ação "Acompanhar o Sweet Awards" → `/sweet-awards`.
4. Ação: "Rever a edição Cartoon" → `/edicoes/2026.2`.

Título em apuração (o que você definiu, mantido): **Essa história ainda tem um próximo capítulo.**
Com resultado divulgado: **O capítulo final da Cartoon: os destaques da edição.**

**Vencedores da Cartoon** (artes oficiais "Sicredi apresenta", recebidas em 12/12; detalhe no acervo):
Melhor Combo · Marlon Vinicius · Melhor Doce · Mr. Cupcake Confeitaria · Melhor Salgado · Bolomania · Melhor Apresentação · Just Food&Coffee e
Marlon Vinicius (empate) · Melhor Atendimento · Sabor de Pão · Melhor Criatividade · Marlon Vinicius ·
Encantamento em Loja · Marlon Vinicius · Melhor Bebida · Marlon Vinicius.

**Números da edição:**
- 27 casas, 8 delas pela primeira vez
- 4.285 pessoas avaliaram, com 6.859 avaliações
- Nota média do festival: 9,2
- Mais de 9 mil leituras de QR Code nas casas
- 9,8 milhões de visualizações no Instagram
- Nota de rodapé: "De 05 a 15 de novembro de 2026. Vendas ainda em apuração." · link "Ver todos os números" → `/impacto`
### 1.3 Como funciona
- Rótulo: Como funciona
- Título: **Um tema, um combo por casa, a cidade inteira provando.**
- Três partes do combo: **Um doce** · **Um salgado** · **Uma bebida** — "criados pela casa para o tema da edição."
  Linha de apoio: "É o formato padrão. Algumas ações têm variações, como o Sweet Gift."
- Três frases:
  - **Para as casas:** uma vitrine. O tema dá o assunto, o festival traz o público.
  - **Para quem prova:** um roteiro. Casas novas para conhecer e uma nota para dar a cada combo.
  - **Para Natal:** movimento. A cidade circula, descobre e conversa sobre as suas casas.
- Ação: "Tirar dúvidas sobre o festival" → `/contato`

### 1.4 O festival em Natal *(resumo)*
- Rótulo: Dez anos em Natal
- Título: **O que 17 edições deixaram na cidade.**
- Números: 437 participações de casas · mais de 200 mil combos vendidos · mais de R$ 5 milhões
  movimentado nas casas · mais de 1,6 milhão de interações no Instagram
- Frase de apoio: Duas em cada três marcas voltaram para outra edição.
- Nota: "Totais das 17 edições. A edição Cartoon ainda está em apuração."
- Combos e movimento: piso validado pela F2 em 12/12/2026 sobre a estimativa por edição (cerca de 250 mil
  combos e R$ 7 mi nas 17 edições). Fonte única: `festivalFacts.js`; método em `docs/numeros-do-site.md`.
- Ação: "Ver o que o festival movimenta" → `/impacto`

### 1.5 Vozes
- Rótulo: Quem viveu conta
- Título (trecho literal do depoimento): **“…como um carnaval das docerias de Natal.”**
- Crédito: Fernando Gurgel, Paneer Pâtisserie · abaixo, a frase inteira da base
- Segundo depoimento: Carol Barreto, Jolie Café Pâtisserie (frase integral da base)
- Trechos do público entram aqui quando houver textos publicados com autorização. Antes disso, só as casas.
- Ações: "Ouvir as casas" → `/participar#depoimentos`

### 1.6 Tema a tema
- Rótulo: As edições
- Título: **Dezessete temas. Escolha por onde começar.**
- Lista (cada um leva à edição): Início · Páscoa · Doces do Mundo · Namorados · Sabores da Infância ·
  Pâtisserie Francesa · Contos de Fadas · No Ritmo da Música · Heróis & Vilões · Séries · Terras Potiguares ·
  Movies · Trip · Books · Celebration · Lovers · Cartoon
- Ações: "Ver todas as edições" → `/edicoes` · "Procurar uma marca" → `/marcas`

### 1.7 Sweet Awards
- Rótulo: Sweet Awards
- Título: **Quem prova dá a nota. O festival entrega o prêmio.**
- Apoio: A premiação existe desde 2019. São 12 edições premiadas, 300 colocações e 47 marcas no pódio.
- Ação: "Ver os premiados" → `/sweet-awards`

### 1.8 Faça parte
- Rótulo: Faça parte
- Título: **O festival é feito por quem cria, por quem apoia e por quem prova.**
- **Tem uma casa?** Crie um combo para as próximas edições. → "Registrar interesse" (`/quero-participar/`) · "Como participar" (`/participar`)
- **Tem uma empresa?** Coloque a sua marca diante de quem vai às casas provar o tema. → "Quero apoiar" (`/apoiar`)
- **É Sweet Lover?** Sugira um tema, indique uma casa, diga o que achou. → "Dar minha opinião" (`/contato` (assunto "Sugestão ou opinião"))

### 1.9 Quem faz o festival
- Rótulo: Edição Cartoon · novembro de 2026
- Título: **Obrigado a quem fez a Cartoon acontecer.**
- Créditos: Patrocinador: Sicredi · Apoio: Senac e Espaço Reduzido · Realização: F2 Experience
- Linha da realizadora: "A F2 Experience realiza o Sweet & Coffee Week desde a primeira edição." · link "Conhecer a F2 Experience"

---

## 2 · O festival em Natal (`/impacto`) — página nova

**SEO.** Título: "O festival em Natal | Sweet & Coffee Week" · Descrição: "O que o Sweet & Coffee Week movimenta
em Natal: 131 marcas, 437 participações, mais de 200 mil combos e dez anos de temas. Números com fonte."

### 2.1 Abertura
- Rótulo: O festival em Natal
- Título: **O que o festival movimenta em Natal.**
- Apoio: Em dez anos, 17 edições levaram a cidade para dentro de 131 marcas. Aqui estão os números, as
  histórias e as fontes de cada um.
- Índice: Nas casas · Na cidade · Na cultura · Quem prova · Nas redes · Na imprensa · De onde vêm os números

### 2.2 Nas casas
- Título: **Movimento que entra pela porta da casa.**
- Texto: O combo é o convite. Quem vem por ele conhece a casa, o balcão e o cardápio. As casas contam o que
  acontece depois.
- Números: mais de 200 mil combos vendidos · mais de R$ 5 milhões movimentados nas casas · 437 participações ·
  duas em cada três marcas voltaram · em média, 7 marcas novas a cada edição
- Depoimentos (frases integrais da base): Carol Barreto, Jolie Café Pâtisserie · César e Tiago, Mr. Cupcake Confeitaria
- Ação: "Quero a minha casa no festival" → `/participar`

### 2.3 Na cidade
- Título: **Natal vira roteiro.**
- Texto: Durante a edição, o público monta roteiro, divide combos para provar mais e cruza a cidade de casa em casa.
- Na edição Cartoon: mais de 9 mil leituras de QR Code nas casas · 2.824 mapas da Caça aos Carimbos e 2.163
  carimbos · mais de 13 mil visitantes no site, nove em cada dez pelo celular

### 2.4 Na cultura
- Título: **Um tema novo. Uma cidade inteira criando.**
- Texto: O tema muda a cada edição e cada casa responde do seu jeito. Já foram contos de fadas, cinema, livros,
  música, viagem e desenho animado.
- Três registros:
  - **Terras Potiguares (2021).** Uma edição dedicada ao Rio Grande do Norte, com ingredientes potiguares nos
    combos e apoio de uma instituição de fomento ao pequeno negócio e de fornecedores locais.
  - **Lovers (2026).** A edição dos dez anos: as casas escolheram reviver oito temas de edições anteriores.
  - **Na universidade.** O festival foi tema de trabalho acadêmico na UFRN (2022).
- Ação: "Ver os 17 temas" → `/edicoes`

### 2.5 Quem prova
- Título: **Quem prova é quem avalia.**
- Texto: Desde 2022, a nota do Sweet Awards é só dos Sweet Lovers.
- Na edição Cartoon: 4.285 pessoas avaliaram · 6.859 avaliações · nota média do festival 9,2 · seis em cada
  dez notas foram 10 · 1.001 comentários e 565 sugestões enviados junto da avaliação
- Ação: "Como a nota é dada" → `/sweet-awards`

### 2.6 Nas redes
- Título: **O festival também acontece no feed.**
- Números: mais de 42 milhões de visualizações desde 2024 · mais de 1,6 milhão de interações · mais de 1.700
  publicações e 13 mil stories · mais de 70 mil seguidores
- Nota: "Instagram oficial, até 16/11/2026. O Instagram só informa visualizações a partir de outubro de 2024;
  interações e publicações contam desde 2016. Seguidores e publicações: perfil em 12/12/2026."

### 2.7 Na imprensa
- Título: **Já noticiaram o festival.**
- Texto: 17 matérias em 13 veículos.
- Lista: as 17 matérias da base, com veículo, ano, título e link.
- Linha: "É da imprensa? Escreva para a organização." → `/contato` (assunto "Imprensa e entrevistas")

### 2.8 De onde vêm os números
- Título: **De onde vêm os números.**
- Texto:
  - **Edições, marcas e participações** saem do acervo do festival. Uma rede com várias lojas conta como uma marca.
  - **Combos e movimento** são informados pelas casas. Até a 16ª edição (Lovers), a apuração é de junho de 2026.
    A edição Cartoon ainda está em apuração: o total vai subir.
  - **Avaliações, QR Code e Caça aos Carimbos** são registros do sistema da edição Cartoon, de 05 a 15/11/2026.
  - **Instagram** vem dos relatórios do perfil oficial. Visualizações, interações e seguidores são medidas
    diferentes e não se somam.
  - O festival não divulga venda nem nota de cada casa.

### 2.9 Fechamento
- Título: **Faça parte da próxima edição.**
- Ações: "Sou uma casa" → `/participar` · "Sou uma empresa" → `/apoiar` · "Sou Sweet Lover" → "Seguir no Instagram" (perfil oficial)

---

## 3 · Edições (`/edicoes`)

**SEO.** Título: "Edições | Sweet & Coffee Week" · Descrição: "As 17 edições do Sweet & Coffee Week, de 2016 a
2026: tema, marcas, combos e premiados de cada uma."

### 3.1 Abertura
- Rótulo: O acervo
- Título: **Cada edição, uma nova história à mesa.**
- Apoio: De 2016 a 2026, 17 edições e 17 temas. Escolha por ano, por tema ou pela marca.
- Três entradas: **Por ano** · **Por tema** · **Por marca**

### 3.2 Por ano
- Título: **As edições, ano a ano.**
- Cartão: tema · quando ("2ª de 2026 · novembro") · "27 marcas" · "Explorar"

### 3.3 Por tema
- Título: **Os temas, um a um.**
- Apoio: Lembra do tema e não do ano? Comece por aqui.

### 3.4 Por marca
- Sem busca própria: a entrada "Por marca" abre o diretório (`/marcas`). Uma busca só no site.

### 3.5 Detalhe da edição (`/edicoes/<código>`) — rótulos
- Voltar: "Todas as edições"
- Ficha: Período · Marcas · Sweet Awards ("Premiação em apuração" / "N categorias premiadas" / "Sem premiação nesta edição")
- Seções: "A história da edição" · "Os combos da edição" (ou "Fotos da edição") · "As N marcas da edição" ·
  "Sweet Awards desta edição" · "O lançamento da edição" · "Quem apoiou esta edição" · "Edição anterior" / "Próxima edição"
- Marca estreante: "primeira vez"
- Galeria sem foto por marca: "Registros da edição. Os combos desta edição não têm foto identificada por marca."
- Galeria parcial: "X das N marcas têm foto no acervo."
- Imagens ilustrativas (Cartoon): manter o aviso atual.
- Foto ampliada: "Marca · Edição" · "Ver a marca" · "Pedir a retirada desta imagem"

---

## 4 · Marcas (`/marcas`) — página nova

**SEO.** Título: "Marcas | Sweet & Coffee Week" · Descrição: "As 131 marcas que já participaram do Sweet &
Coffee Week: em quais edições estiveram, que combos criaram e que prêmios receberam."

### 4.1 Abertura
- Rótulo: As marcas
- Título: **As 131 marcas que fizeram o festival.**
- Apoio: Cafeterias, docerias e restaurantes que já criaram um combo para o Sweet & Coffee Week. Procure pelo
  nome e veja a história de cada uma.
- Busca: "Procurar uma marca"
- Filtros: Todas · Na última edição · Já subiram ao pódio · Desde a 1ª edição
- Linha de cada marca: nome · "N edições" · "premiada" (quando for o caso)
- Nota: "Uma rede com várias lojas aparece uma vez. Marcas que mudaram de nome estão no nome atual."

### 4.2 Ficha da marca (`/marcas/<marca>`)
- Rótulo: Marca participante
- Título: {nome da marca}
- Linha: "Esteve em N edições, de {primeira} a {mais recente}."
- Seções: "As edições" · "Os combos" · "No Sweet Awards" · "Onde acompanhar" (Instagram, quando consta)
- Sem prêmio: a seção não aparece.
- Sem foto: "O acervo ainda não tem foto dos combos desta marca."
- Mudou de nome: "Participou como {nome anterior}."
- Chamadas finais: "Esta é a sua casa? Sua opinião sobre a edição está no Painel SCW." → `/painel/` ·
  "Achou um erro nesta ficha? Avise a organização." → `/contato`

---

## 5 · Sweet Awards (`/sweet-awards`)

**SEO.** Título: "Sweet Awards | Sweet & Coffee Week" · Descrição: "O prêmio do Sweet & Coffee Week: quem
avalia, como a nota é dada e todos os pódios desde 2019."

### 5.1 Abertura *(em apuração — textos de hoje, mantidos)*
- Rótulo: Sweet Awards · Cartoon 2026.2
- Título: **O reconhecimento da Cartoon está a caminho.**
- Estado: Resultados em apuração
- Apoio: 4.285 pessoas avaliaram os combos da edição. As notas estão em conferência e o resultado sai primeiro
  no Instagram do festival.
- Ações: "Acompanhar no Instagram" · "Ver resultados anteriores"

### 5.1b Abertura *(resultado divulgado)*
- Título: **O prêmio que o público entrega.**
- Apoio: Quem prova dá a nota. Estes são os destaques da edição {tema}.
- Ação: "Conheça os vencedores"

### 5.2 Resultados
- Rótulo, enquanto a edição mais recente está em apuração: "Último resultado publicado · 2026.1 Lovers"
- Título: "Os vencedores da edição {tema}"

### 5.3 Como a nota é dada
- Rótulo: Como funciona
- Título: **Quem prova dá a nota.**
- Texto: Quem consome o combo avalia a casa em cada critério. A organização confere as avaliações e apura o
  resultado. Desde 2022, só os Sweet Lovers avaliam. (As regras de apuração não mudam com este plano.)
- Categorias: as da última edição premiada, lidas da fonte (mudam por edição: já houve Sabor, Delivery,
  Takeaway). Cada edição do histórico mostra as suas. Onde o acervo grava "Envolvimento", o site exibe
  "Encantamento em Loja" (§8.2); o dado é corrigido na fase 3
- Linha do tempo (três marcos, como hoje): 2019, a primeira premiação · de 2020.2 a 2021.2, júri técnico
  e Sweet Lovers · de 2022 em diante, só os Sweet Lovers
- Link: "Dúvidas sobre a avaliação" → `/contato` (assunto Sweet Awards)

### 5.4 Hall
- Título: **Quem mais subiu ao pódio.**
- Apoio: 47 marcas, 300 colocações, 12 edições premiadas. Cada nome leva à ficha da marca.

### 5.5 Histórico
- Título: **Todos os pódios, edição por edição.**
- Notas mantidas: "As cinco primeiras edições não tiveram premiação." · ausência de 2º ou 3º lugar dita, nunca preenchida.

### 5.6 Fechamento
- Ação: "Ver as marcas premiadas" → `/marcas`, filtro "Já subiram ao pódio"

---

## 6 · Participar (`/participar`)

**SEO.** Título: "Participar | Sweet & Coffee Week" · Descrição: "Tem uma cafeteria, doceria ou restaurante em
Natal? Veja como funciona participar do Sweet & Coffee Week e registre o interesse da sua casa."

### 6.1 Abertura
- Rótulo: Para casas
- Título: **Você cria o combo. O festival leva a cidade até a sua porta.**
- Apoio: Em dez anos, 131 marcas de Natal já passaram pelo Sweet & Coffee Week. Duas em cada três voltaram.
  Registre o interesse da sua casa para as próximas edições.
- Ações: "Registrar interesse" → `/quero-participar/` · "Ver como funciona" → 6.4

### 6.2 Quem já participou conta
- Rótulo: Depoimentos
- Título (trecho literal do depoimento): **“Para a Jolie, foi um divisor de águas.”**
- Os cinco depoimentos em vídeo, com as frases da base: Jolie Café Pâtisserie · O Maestro Café · Paneer
  Pâtisserie · Mr. Cupcake Confeitaria · Casa 1190

### 6.3 O que a sua casa ganha
- Rótulo: Por que participar
- Título: **Quatro coisas que a casa leva da edição.**
  1. **Público novo na porta.** Na edição Cartoon, 4.285 pessoas avaliaram combos nas casas participantes.
  2. **Vitrine.** O perfil do festival soma mais de 42 milhões de visualizações desde 2024, e cada casa aparece na campanha da edição.
  3. **Assunto.** O tema dá à casa uma história para contar no balcão, na vitrine e nas redes. A imprensa de
     Natal cobre o festival: são 17 matérias em 13 veículos.
  4. **Reconhecimento.** O público avalia e o Sweet Awards premia. 47 marcas já subiram ao pódio.
- Nota: "Números do festival. O resultado de cada casa depende do combo, do atendimento e da operação."
- Link: "Ver o que o festival movimenta em Natal" → `/impacto`

### 6.4 Como funciona para a casa
- Rótulo: O caminho
- Título: **Do interesse ao combo no balcão.**
  1. **Registre o interesse.** Leva dois minutos e não é inscrição: é o começo da conversa.
  2. **A organização entra em contato.** A participação passa por curadoria.
  3. **O tema é anunciado.** A casa cria o seu combo. O padrão é um doce, um salgado e uma bebida; algumas
     ações, como o Sweet Gift, pedem outro formato.
  4. **Tudo pelo Painel SCW.** Cadastro, combo, fotos e materiais ficam em um lugar só.
  5. **A edição.** O público prova, avalia e a casa acompanha.
  6. **Depois.** A casa recebe o relatório das avaliações que recebeu e diz o que funcionou e o que precisa
     mudar em "Sua opinião", no painel. (Regra confirmada pelo Wilker em 18/11/2026: relatório em toda edição.)

### 6.5 Quem pode
- Título: **Casas que criam doce, salgado e café.**
- Lista de tipos de casa: a da base atual.
- Linha: "Dúvidas sobre taxa, exclusividade do combo e loja física estão respondidas na central." → `/contato` (assunto "Participação de estabelecimentos")

### 6.6 Já participou?
- Título: **Sua casa já esteve em uma edição?**
- Texto: Veja a ficha da sua marca no acervo e diga à organização o que achou da edição.
- Ações: "Procurar a minha marca" → `/marcas` · "Abrir o Painel SCW" → `/painel/`

### 6.7 Fechamento
- Título: **Comece a conversa.**
- Apoio: Registrar interesse não garante vaga. Garante que a organização saiba que a sua casa quer participar.
- Ação: "Registrar interesse" → `/quero-participar/`
- Barra fixa: "A participação passa por curadoria." · "Registrar interesse"

### 6.8 Registro de interesse (`/quero-participar/`) — acréscimos
Duas perguntas opcionais no fim do formulário:
- "O que você espera do festival?" (texto livre, até 600 caracteres)
- "Como conheceu o Sweet & Coffee Week?" (Já participei · Sou cliente das casas · Instagram · Indicação · Imprensa · Outro)

Mensagem de envio: "Recebemos o interesse da {casa}. A organização entra em contato quando a próxima edição
abrir. Registrar interesse não garante vaga."

---

## 7 · Apoiar (`/apoiar`)

**SEO.** Título: "Apoiar | Sweet & Coffee Week" · Descrição: "Apoie o Sweet & Coffee Week: dez anos de festival
em Natal, 131 marcas e um público que sai de casa para provar. Veja quem apoiou a última edição."

### 7.1 Abertura
- Rótulo: Para empresas
- Título: **Sua marca diante de quem sai de casa para provar.**
- Apoio: O Sweet & Coffee Week movimenta Natal há dez anos. Converse com a organização sobre como a sua
  empresa entra nas próximas edições.
- Ações: "Conversar sobre apoio" → 7.6 · "Ver alcance e formatos" → 7.2

### 7.2 O que o festival movimenta
- Rótulo: Em números
- Título: **Dez anos de público, nas casas e nas redes.**
- Nas casas: 17 edições · 131 marcas · mais de 200 mil combos · mais de R$ 5 milhões movimentados
- Nas redes: mais de 42 milhões de visualizações desde 2024 · mais de 1,6 milhão de interações · mais de 70 mil seguidores
- Nota: a mesma de 1.4 e 2.6 · link "De onde vêm os números" → `/impacto`

### 7.3 A última edição
- Rótulo: Edição Cartoon · novembro de 2026
- Título: **Onze dias, 27 casas, 4.285 pessoas avaliando.**
- Números: 6.859 avaliações · mais de 9 mil leituras de QR Code nas casas · mais de 13 mil visitantes no site ·
  9,8 milhões de visualizações no Instagram · 99 publicações e 428 stories

### 7.4 Quem apoiou a última edição
- Rótulo: Edição Cartoon · novembro de 2026
- Título: **Quem esteve com o festival.**
- Créditos, com logo oficial: **Patrocinador** Sicredi · **Apoio** Senac · Espaço Reduzido · **Realização** F2 Experience
- Linha: "A sua marca pode estar aqui na próxima edição." → 7.6
- ⚠ Números da ação do patrocinador só entram com autorização dele.

### 7.5 Onde a marca aparece
- Título: **Do feed ao balcão das casas.**
- Quatro canais (os atuais): No digital · Nas casas · Relacionamento · Sweet Awards
- "Formatos que já aconteceram": os seis exemplos atuais, sem nomear as marcas de edições anteriores.

### 7.6 Formulário
- Título: **Conte como a sua marca quer apoiar.**
- Apoio: A organização responde com os formatos possíveis para a próxima edição. Não há tabela de cotas no site.
- Campos: os atuais (nome, empresa, e-mail ou WhatsApp, segmento, interesse, mensagem)
- Envio: "Recebemos. A organização responde pelo contato que você deixou."

---

## 8 · Dúvidas (`/contato`)

**SEO.** Título: "Dúvidas e contato | Sweet & Coffee Week" · Descrição: "Respostas sobre o festival, os combos,
o Sweet Awards, a participação de casas e o apoio de empresas. E o caminho para falar com a organização."

### 8.1 Abertura
- Rótulo: Dúvidas
- Título: **Sua dúvida, respondida aqui.**
- Busca: "Escreva a sua dúvida" · link "Escrever para a organização"

### 8.2 Quem é você?
A central passa a abrir por público. Os dez assuntos de hoje ficam dentro de quatro portas:

| Porta | Assuntos que reúne |
|---|---|
| **Vou provar** | Sobre o festival · Próxima edição · Combos e casas · Atendimento e consumo · Ingredientes e acessibilidade · Sweet Awards |
| **Tenho uma casa** | Participação de casas |
| **Quero apoiar ou sou da imprensa** | Parcerias, imprensa e criadores |
| **Tive um problema** | Suporte e problemas |

As nove perguntas da Rota da Doçura ficam ocultas até o produto existir. As respostas atuais das 84 perguntas
restantes ficam como estão; mudam só as abaixo.

### 8.3 Perguntas novas
1. **Como dou a minha opinião ou sugiro um tema?** Em "Escreva para a organização", no assunto "Sugestão ou
   opinião".
2. **Vocês leem o que eu escrevo?** Sim. A organização lê as mensagens e usa o que ouve para planejar a
   próxima edição. Na edição Cartoon, chegaram 1.001 comentários e 565 sugestões junto das avaliações.
3. **Meu texto pode aparecer no site?** Não sem pedir antes. Se a organização quiser publicar um trecho, ela
   escreve para você e só publica com a sua autorização.
4. **Como indico uma casa para participar?** Em "Escreva para a organização", no assunto "Sugestão ou opinião". A indicação ajuda,
   mas quem registra o interesse é a própria casa, na página Participar.
5. **Quem apoiou a última edição?** A edição Cartoon, em novembro de 2026, teve o Sicredi como patrocinador, apoio
   do Senac e do Espaço Reduzido e realização da F2 Experience.
6. **Onde vejo os números do festival?** Na página O festival em Natal, com a fonte e o período de cada um.
7. **Tenho uma casa participante. Onde dou a minha opinião sobre a edição?** No Painel SCW, em "Sua opinião".
   Só a organização lê.
8. **Onde encontro a história da minha casa no festival?** Na página Marcas. Procure pelo nome e veja as
   edições, os combos e os prêmios. Achou um erro? Avise a organização.

### 8.4 Perguntas que mudam de resposta
- "Quem são os Sweet Lovers?": acrescentar ao fim "Sweet Lover também opina: escreva para a organização."
- "Como patrocinar?": acrescentar "Veja quem apoiou a última edição na página Apoiar."
- "Como entro em contato?": listar os quatro caminhos de 8.5.

### 8.5 Escreva para a organização
- Título: **Escreva para a organização.**
- Antes de escrever, quatro caminhos: "Tenho uma casa" → `/participar` · "Quero apoiar" → `/apoiar` ·
  "Quero opinar ou sugerir" → formulário abaixo, assunto "Sugestão ou opinião" · "Tive um problema" → dúvidas de suporte
- Formulário: "Sugestões, imprensa e demais assuntos"
- Assuntos: Dúvida sobre a edição · Sugestão ou opinião · Problema com informação no site · Imprensa e
  entrevistas · Retirar um texto ou uma imagem · Outro assunto
  (saem "Estabelecimento interessado" e "Parceria ou patrocínio": cada um tem página própria. "Sugestão ou
  opinião" fica: é a porta de escuta do público, D4)
- Envio: "Recebemos. A organização responde pelo e-mail que você deixou."
