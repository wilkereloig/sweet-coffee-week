<!-- Regras vivas do sistema visual, destiladas de 06a, 06b e 10-1-a-10-7 (11/12/2026), conferidas contra src/. Histórico e justificativas ficam nos originais. -->

# 06 · Sistema visual — regras vivas

Origem: 06a = cor/tipo/heróis · 06b = componentes/imagens/movimento · 10 = armadilhas. O código em `src/` vence documento.

## Cor

- Usar só os 9 tokens: `--scw-creme #FEF0DD`, `--scw-bege #F8E4C1`, `--scw-choco #3D1308`, `--scw-marrom #6A2C15`, `--scw-amarelo #FDBB1A`, `--scw-cyan #01AFCC`, `--scw-roxo #4D257E`, `--scw-magenta #F10767`, `--scw-laranja #FF4810`; nunca hex solto onde há token. (06a · Paleta)
- Proibido `#E52C4B`, verde, cinza frio, preto puro e qualquer hex fora da tabela; trocar cor por PAPEL, não por aparência. (06a · Paleta)
- Ranking e pódio (Wilker, 22/12/2026): 1º ouro `--scw-lugar-1`, 2º prata `--scw-lugar-2`, 3º cobre `--scw-lugar-3`, numeral chocolate; metal só em ranking. Substitui 06a · 6.4.
- Amarelo, cyan, laranja e magenta em texto pequeno reprovam: a tinta é `#6A2C15` ou `#3D1308` e a cor vira filete de 4px ao lado. (06a · Cor de acento)
- Anel de foco global = `--scw-cyan` (única cor de estado); hover e active usam a cor da página. (06a · Foco)
- Magenta só em texto grande (sobre choco a partir de 24px/700); laranja sobre creme só como superfície; cyan e laranja em link com filete: a cor vai no filete. (06a · 6.3, 10 · 10.6)
- Exceções escopadas, com teste que reprova vazamento: `.ct-edicao` (`scw-cartoon.css`, tokens `--ct-*`, Grandstander), `.hm-cap` (`scw-home-cartoon.css`, tokens `--hc-*`, botão com sombra dura, sem laço), `.f2-realiza*` (Archivo, `#0B0B0C`/`#E50053`/`#F5F5F5`) e `#25D366` só em `.pa-whats`; marca de terceiro nunca entra na paleta. (06a · Exceções)

## Cor por página

- `body.route-*`: home amarelo/choco · edicoes laranja/choco · historico-awards roxo/creme · participar cyan/choco · apoiar marrom/creme · contato bege/choco (`--scw-pagina` / `--scw-pagina-tinta`; Contato também `--scw-pagina-sobre-creme`). (06a · 6.2)
- Nenhuma página repete a cor da vizinha. (06a · 6.2)
- A cor da página aparece em dois pontos: pill ativa do menu e chapa do herói; não recriar a barra de 5px sob o cabeçalho. (06a · 6.2)
- **Rodapé** (Wilker, 23/12; `scw-rodape.css`): borda na curva fluida do selo (senoide na proporção do vetor, nunca meia bolinha; Wilker, 24/12), a frase "Quando tem Sweet & Coffee Week, Natal vira a cidade mais doce do Brasil.", portas na cor de cada página e a assinatura. Entre a frase e as portas, **um marco de Natal feito de doce, um por página** (Wilker, 25/12: "cada rodapé em página diferente poderia ter um elemento da cidade diferente, para não ficar muita coisa junta"; cena `orla` com `marco`, desenho em `motion/cenas-site/orla.js`, escolha em `MARCO` de `components/casca/index.jsx`): Home, páginas legais e 404 = Morro do Careca · Edições = Forte · Curiosidades = farol · Sweet Awards = Arena · Quero participar = ponte · Contato = jangada · Guia = dunas com buggy. O chocolate do rodapé é o bolo e a calda é o mar; sem gente. No computador o rodapé ocupa uma tela. **Aviso de cookies** (`scw-cookies.css`): caixa amarela de uma linha no computador; no celular, tira colada na barra de abas, sem cobrir botão da página.
- Superfície escura fixa (rodapé, folha do menu) usa `pageColorDark()` de `nav.jsx`; a barra de abas do celular usa `--scw-pagina`/`--scw-pagina-tinta`. (06a · 6.2)
- `PAGE_COLORS` / `MENU_ESCURO` em `src/components/nav.jsx` espelham o CSS: mudou um, muda o outro no mesmo commit. (06a · 6.2, 10 · 10.7)
- Herói usa `--scw-heroi` / `--scw-heroi-tinta`; só a Home segue chocolate. (06a · 6.2)
- Chapa clara (cyan de Participar) exige selo, CTA e anel de foco em chocolate; chapa escura usa creme. (06a · 6.2)
- `--base` do `scwDestaque` = tinta real do título, senão o destaque some. (06a · 6.2, 10 · 10.6)
- Card ou CTA que navega usa a cor do DESTINO; chapa que não separa (<3:1) ganha anel de 2px na tinta do card. (06a · 6.2)
- Irmãos nunca repetem cor; ciclo `amarelo → cyan → magenta → roxo → laranja → marrom`, filtrado pelo fundo. (06a · 6.3)
- Sem cores suficientes no fundo, mover a cor para o grafismo: numeral chocolate e cor no `.scw-disco` (`--c`, `--tinta`). (06a · 6.3)
- Métrica = `.scw-disco` + ícone + `.scw-numeral` chocolate (`white-space: nowrap`) + rótulo; número sem ícone não existe. (06b · 6.10)

## Tipografia

- Três tokens: `--scw-font-slab` / `--scw-font-black` (Nexa Slab: H1–H3, numeral, chamada, citação, marquee) · `--scw-font-ui` (`nexa`: rótulo, botão, pill, chip, aba, menu, dado, lead) · `--scw-font-texto` (`nexa-text`: parágrafo, legenda, campo, tabela). (06a · 6.5)
- `--scw-font` é legado (Slab); não usar em CSS novo. (06a · 6.5)
- Uma troca de família por bloco; nunca Slab em botão, Nexa em H2 ou mistura dentro do parágrafo. (06a · 6.5)
- Manter `font-synthesis: none`; o kit não tem 500/800/900 na sem serifa e não se troca por outra. (06a · 6.5)
- Pesos: Slab 900 (título, numeral, ênfase) e 800 (chamada curta em card) · Nexa 700 (rótulo, botão, menu, dado) · Nexa Text 400 e 700; 600 não existe. (06a · 6.5)
- `font-weight: 400` só no shorthand da família `--scw-font-ui`/`--scw-font-texto` (`tests/regua-visual.mjs`). (06a · 6.5)
- `.scw-h1` `900 clamp(38px,4.8vw,84px)/.9`, `-.045em`, 17ch · `.scw-h1--compacto` `900 clamp(28px,3vw,44px)/1`, `-.035em`. (06a · 6.5)
- `.scw-h2` `900 clamp(32px,3.8vw,58px)/.94`, `-.04em`, 22ch · `.scw-h3` `900 clamp(18px,1.7vw,22px)/1.06`, `-.026em`, 28ch. (06a · 6.5)
- `.scw-numeral` `900 clamp(38px,4.4vw,74px)/.84`, `-.06em`, `tabular-nums`. (06a · 6.5)
- `.scw-corpo` Nexa Text `400 clamp(15.5px,1.2vw,17px)/1.6`, 62ch (limite 68) · `.scw-lead` Nexa `400 clamp(17px,1.4vw,21px)/1.5`, 46ch. (06a · 6.5)
- `.scw-rotulo` Nexa `700 12px/1`, `.14em`, uppercase, `#6A2C15`; `--com-icone` 42ch em uma linha. (06a · 6.5)
- Proibida fonte mono em rótulo, label e metadado. (06a · 6.5)
- Piso: corpo ≥15px e rótulo ≥11px no celular. (06a · 6.5)
- Itálico só no Black (`.scw-italico`), uma expressão por título. (06a · 6.5)
- `.scw-btn` Nexa `700 15px/1`; `.scw-nav a` Nexa `700 14px/1.4` lowercase. (06a · 6.5)
- Tudo em `clamp()`; não inventar tamanho, usar a classe. (06a · 6.5)
- Nenhuma linha de título só com pontuação: agrupar destaque + pontuação em wrapper `white-space: nowrap` (espaço fora), só em grupos curtos; usar `text-wrap: balance` (títulos) e `pretty` (parágrafos). (10 · 10.5)

## Trilho, grade e espaçamento

- `--scw-trilho: max(clamp(24px, 5vw, 96px), calc((100% - 2200px) / 2))` como `padding-inline` (`.scw-secao` já faz); sem largura, gutter ou `max-width` próprios; seção que sangra usa margem negativa do mesmo trilho. (06a · 6.6)
- `--scw-sec-y: clamp(60px, 6.4vw, 104px)` entre seções; `--scw-sec-y-compacta: clamp(44px, 4.8vw, 76px)`; dentro da seção `--scw-gap-cabeca`, `--scw-gap-bloco`, `--scw-gap-grade`. (06a · 6.6)
- Raios: `--scw-r-secao` 26px · `--scw-r-interno` 22px · `--scw-r-card` 20px (todo card institucional). (06a · 6.6)
- `--scw-ease: cubic-bezier(.22, .9, .24, 1)`; `--scw-transicao` = 200ms (cor, borda, sombra, gap) e 180ms (transform); nada de `transition: all`. (06a · 6.6)
- Desabilitado: `.45`, `cursor: default`, `pointer-events: none`; usar `disabled` de verdade. (06a · 6.6, 10 · 10.2)
- Botão chapado, sem `box-shadow`; hover sobe 2px, active volta. (06a · 6.6)
- `.scw-grade` é a padrão; `.scw-grade-fixa` (`--scw-cols`, `--scw-gap`) é obrigatória em faixa de 4 numerais, senão quebra 3+1. (06a · 6.6, 10 · 10.5)

## Heróis

- Conteúdo do herói só começa depois do offset do cabeçalho, no `padding` do próprio herói (nunca `margin-top` ou `position:absolute`): `--scw-hero-topo: clamp(216px, 19vw, 252px)` (compacto), `--scw-hero-reserva: clamp(232px, 22vw, 290px)` (ancorado embaixo). (06a · 6.7)
- No mobile (≤900px) a logo perde o overhang: `top:50%`, altura 52px. (06a · 6.7)
- Altura proporcional ao conteúdo, nunca 1080px nem `height` rígida; H1 `.scw-h1` à esquerda, `.scw-lead`, botões depois do lead; Participar e Apoiar = H1 + lead + duas ações. (06a · 6.8)
- Sem rótulo acima do H1 em Edições, Awards e Contato; título primeiro filho do bloco leva `margin-top: 0`. (06a · 6.8, 6.9)
- Participar, Apoiar, Awards, Contato e Edições usam a MESMA geometria `.scw-heroi-foto` + `HeroFotos` (em `scw-2026.css`); CSS de página só dá cor e conteúdo; só a Home (`.hm-abre`) fica fora. (06a · 6.9)
- Altura `--scw-heroi-foto-altura: clamp(640px, 54.5vw, 740px)`; foto `.scw-hero-banda` à direita, `--scw-heroi-foto-largura` 52vw; texto `.scw-heroi-foto__texto` à esquerda, reserva `--scw-heroi-texto-reserva`. (06a · 6.9)
- Degradê `::before` horizontal, `--scw-heroi-degrade-de: 0%` / `-ate: 46%`, curva em S de 9 paradas, fechando na cor do BLOCO. (06a · 6.9, 10 · 10.4)
- ≤1000px: foto no fluxo em 2:1 (600–1000px), 4:3 (380–599px), 16:10 (<380px); chapa `--scw-heroi` na seção é obrigatória. (06a · 6.9)
- `<img>` com `srcSet` + `SIZES.heroi`; mudar a largura da banda exige mudar `SIZES.heroi`. (06a · 6.9)
- Style inline vence media query: enquadramento diferente por tela manda `--foco` e `--foco-mobile` (como `HeroFotos.jsx`). (06a · 6.9, 10 · 10.4)
- Fotos vêm de `heroPhotos(rota)` em `imageLibrary.js`, crossfade de 6,2s por `useCrossfade.js` (decodifica a próxima, pausa com aba oculta, respeita reduced-motion, pausa manual). (06a · 6.9)
- Fotos com painel do Sebrae (`participantes-lojas/01` e `03`, `sweet-lovers/01` e `02`) não entram em herói. (06a · 6.9)
- Degradê linear em alpha lê como faixa dura: rampa de ao menos TRÊS paradas. (06a · 6.9, 10 · 10.4)

## Componentes

- Peça de 2+ páginas vira `.scw-*` em `scw-2026.css`; de uma só fica no CSS da página com prefixo (`.hm-` `.edx-` `.swa-` `.ctt-` `.pa-`). (06b · 6.10)
- `.scw-casca-base`: fixa, `rgba(43,14,6,.96)`, `blur(14px)`, filete creme .14; usada por `MobileTabBar.jsx` (5 abas, ≤900px) e pela barra da `/em-breve`; folha "mais" `.scw-folha*` em `MobileMenu.jsx`. (06b · 6.10)
- Blocos: `.scw-secao` (`--creme|bege|choco|marrom|compacta`), `.scw-card`, `.scw-btn`, `.scw-pill` (`--bege|pagina`), `.scw-rotulo` (`--micro|com-icone`), `.scw-foto`, `.scw-abas`/`.scw-aba`, `.scw-campo`, `.scw-marquee`, `.scw-reserva`, `.scw-destaque`. (06b · 6.10)
- O aviso de cookies não cobre botão (24/12): caixa amarela de uma linha no computador, tira sobre a barra no celular; a altura vai para `--scw-aviso-h`, e `--tela-pe` a desconta (`tests/casca-institucional.mjs`). Peça presa à base declara `--scw-base-ocupada` com `useReservaDaBase`. (06b · 6.10)
- Entrada do painel (`AccessDialog.jsx`, `scw-acesso.css`, texto em `conteudo/acesso.js`; Wilker 25/12: "criar outra tela para o painel, criar ilustrações… a tela do painel sai de baixo do menu"): a tela desce de trás do menu no computador e sobe de trás das abas no celular, com a borda em onda; o menu fica no lugar, por cima. Duas portas do mesmo tamanho, cada uma com a sua cena desenhada (`CenaDesenhada nome="painel"`, desenho em `motion/cenas-site/painel.js`): organização amarela, a Eline com a lista da edição no tablet; participante ciano, uma confeiteira que recebe um pedido. Escolhida a porta, a outra dá lugar ao login, na mesma cor. Fecha no próprio ícone do menu (que vira X), no botão, tocando fora, no Esc, indo para outra página ou arrastando no celular. Entrada 340 ms, saída 340 ms (`scw-motion.css` §7).
- **Mouse sobre foto clicável: zoom 1.04 em 900ms**, igual no site todo (23/12); só o mosaico segue o cursor. Mudança de cor e forma: `--mo-rapido` (260ms), nunca menos, nunca linear.
- Piso de toque: 44px em todo controle (o real, não a linha que o contém), 46px em pílula de card, 54px no herói. (06b · 6.10, 10 · 10.2)
- Card: raio 20, padding 20; superfície creme com filete, fotográfica (véu choco, tinta creme) ou chapada; nunca branco; rodapé em `margin-top: auto`. (06b · 6.16)
- Cada família de card responde do seu jeito; essencial visível sem hover; seleção com três pistas, nunca só cor; hover em 200ms muda COR, foco = anel cyan de 3px, toque = `active` de 1px. (06b · 6.16)
- Ícones: um `.svg` por significado em `icones/{interface,expressiva,marcas}/`; `npm run icones` gera `scw-icons/gerado/` (não editar); interface 16·20·24, expressiva 32·48·64; `ScwIcon`, `IconeUi`; `currentColor`; sem SVG solto nem caractere como ícone (`npm run test:icones`). (06b · 6.11)

## Imagens

- Todo caminho sai de `src/data/imageLibrary.js`; componente nunca monta caminho (`tests/imagens.test.mjs`). (06b · 6.12)
- Nomes de arquivo: `edicoes/<code>/NN.webp`, `marcas-edicoes/<code>/logo.png`, `combos/<slug>/main.jpg`, `logos/participants/<slug>.png`; sem parêntese, espaço, acento, `final`, `novo`, `cópia`. (06b · 6.12)
- Foto real sempre; `object-fit: cover`, proporção preservada, alt adequado. (06b · 6.12)
- Logo de participante e marca de edição preenchem 100% do slot com `cover`, nunca `contain` com margem; sem logo, iniciais sobre bege (`resolveParticipant`); nunca inventar logo. (06b · 6.12)
- Coerência: edição mostra fotos da edição; participante o participante; Sweet Awards a peça premiada; herói o assunto da página. (06b · 6.12)
- Nada gerado por IA entra como registro do festival; na dúvida, ampliar e ler o texto. (06b · 6.12)
- Sem imagem: `.scw-reserva` (moldura editorial, "Foto pendente"/"Galeria pendente"); nunca vazio, imagem externa, hotlink ou esconder. (06b · 6.12)

## Tela a tela (Wilker, 24/12/2026)
- **No celular, leitura** (Wilker, 24/12, depois de ver no iPhone: "muito carrossel desnecessário, muitas abas"; "não fazer muitos cliques para ver o conteúdo"): página com `data-leitura` na raiz tem, até 900 px, seção na altura do conteúdo, sem carrossel de arrastar e sem aba; só a abertura enche a tela e deixa ver o começo da próxima, no lugar da seta. **Cada deslize leva à próxima seção**, como no computador (Wilker, 24/12: "queria o mesmo efeito de rolagem no celular"): as paradas saem de `src/hooks/useParadas.js`. **Refeito em 26/12** ("muitos bugs, muitos erros na rolagem das sessões"): a seção que cabe na tela para só no começo dela; a mais alta para no começo e no fim, e no meio a leitura corre solta. Só ganha uma parada a mais quando a dobra cortaria um texto e a seção tem menos de duas telas (o iPhone não deixa parar no meio dela). `data-parada` só vale em bloco que enche 3/4 da tela. As marcas mudam no mesmo quadro que o conteúdo, sem desligar o encaixe: era isso que fazia a página andar sozinha. Antes de rolar por código, `semEncaixe()`. Teste: `npm run test:rolagem`. Galeria de fotos passa sozinha dentro de UM card, o `CardGaleria` (abaixo); quem lê não precisa arrastar; passo e texto em lista; dado = número grande com ícone e frase curta, **sem foto e sem card colorido, também no computador** (bloco `Dado`); um título e no máximo um botão principal por bloco; margens iguais. Feitas: Home (`telas/home-celular.css`), Edições (`telas/edicoes-celular.css`), Quero participar › casas e marcas (`telas/participar-celular.css`), Curiosidades (`telas/curiosidades-celular.css`), Sweet Awards (`telas/awards-celular.css`) e Contato (`telas/contato-celular.css`): todas; falta o ok dele no iPhone. O que segue abaixo vale no computador.
- Cada seção preenche a tela e cabe nela, no computador e no celular; a rolagem leva, com suavidade, à seguinte. Seção = `data-tela` (ou `data-tela="coluna"`, que centra o conteúdo). Seção nova nasce assim.
- Quem move: mouse, trackpad e teclado = `src/hooks/useTelas.js` (um gesto = uma seção, 850 ms; quantos gestos há numa enxurrada da roda, com a inércia do trackpad: `src/hooks/gestoDaRoda.js`; seção mais alta anda por dentro antes de passar); toque = `scroll-snap` em `scw-telas.css`. Fora: movimento reduzido, janela baixa, modal aberto, `data-rolagem-livre` e páginas sem `data-tela` no `<main>` (documentos legais rolam normalmente).
- O encaixe do toque é só das marcas, nunca da seção, e só liga dois quadros depois de elas estarem no lugar (`.scw-paradas[data-pronta]`): se nascem com ele ligado, o Safari encaixa numa qualquer e a página abre no meio. Cada marca é da seção dela e não troca de dono.
- Medidas: `--tela`, `--tela-topo`, `--tela-pe`, `--tela-util`. Ajuste de cada página em `src/styles/telas/<área>.css`. Quem absorve a altura é a foto, não o vazio.
- **O que troca fica com o que é trocado** (Wilker, 24/12): edição, assunto, categoria ou casa se escolhe na MESMA tela do conteúdo; trocar nunca rola a página nem obriga a ir e voltar. E seções afins dividem a mesma tela: menos telas, mais cheias, sem amontoar.
- Galeria: `.scw-faixa` com `--cabem` (itens INTEIROS, nunca pedaço do próximo) + `<ControleFaixa>` logo abaixo (setas de 44 px, "2 de 4", barra). Substitui a faixa "com o próximo aparecendo" de 12/12.
- **O menu se apresenta** (Wilker, 24 e 25/12): ao abrir ou atualizar o site, ícone + nome por 3,2 s; depois recolhem TODOS, inclusive o da página atual, que fica só com o traço. Os nomes voltam no mouse e no foco (`scw-menu-apresenta`, `casca/index.jsx`). No celular, a barra de abas faz o mesmo. Trocar de página não repete.
- **Guia da rolagem** (Wilker, 24/12): `src/components/GuiaTelas.jsx`, na casca, vale para toda página com `data-tela` (some no celular das páginas de leitura e em Edições, onde a linha do tempo ocupa o pé). Abertura = seta no pé, que some ao rolar; da segunda tela em diante, no computador, régua à direita (um traço por tela, seta da próxima). No celular só a seta, na borda da barra de abas. A seta é só o ícone, sem forma nem caixa, discreta, alinhada à esquerda com os botões da abertura (Wilker, 25/12); a cor contrasta com o que está atrás, como a do menu, e a flecha cai e volta pelo alto. Na Home, a seta passa um momento da abertura por vez. Página nova não faz nada.
- **Ir para onde já está** (Wilker, 25/12): tocar no menu na página em que a pessoa já está sobe ao começo dela (`aoIr`, em `components/casca/index.jsx`). Quem está em Tenho uma casa ou Quero patrocinar volta para o começo de Quero participar.
- **Cena presa** (Wilker, 25/12): seção mais alta que a tela, com o quadro preso (`position: sticky`) e um `<i data-marca>` por parada. Roda, teclado, seta e toque param em cada marca (`useTelas.js`, `useParadas.js`). Está na abertura da Home e, no celular, em "Como funciona".
- **Abertura com foto** (Wilker, 24/12: "título maior com a quebra maior"): letra e quebra do título, texto e botões moram só em `src/styles/scw-heroi.css`. Título em três linhas ocupando o painel, sem encostar na foto; a ficha só entra em janela com mais de 1000 px de altura. Frase nova: conferir a quebra nas seis janelas.
- **Card-galeria** (Wilker, 24/12: "o estilo desse card com a galeria é para ser usado onde for necessário no site"): `src/components/blocos/CardGaleria.jsx`. Um card em que foto, nome e logo passam sozinhos, 3,5 s cada; a foto fica limpa; a base encontra a foto na curva do selo e traz lugar, nome e logo, na cor do ranking ou em chocolate; a cor entra junto com a foto. Barrinha com um traço por foto, que enche no tempo dela (mais de 8 fotos: "3 de 27" e setas). Só passa o card do meio da tela; pausa no botão, na barrinha, ao deslizar e no foco. Onde está, no celular: Melhor Combo da Home, pódios de Edições, combos da edição. Seção nova com várias fotos ou casas usa este card, nunca carrossel de arrastar. Teste: `tests/card-galeria-navegador.mjs`.
- **Trilho de fotos** (computador, combos da edição; Wilker, 24/12): `src/components/blocos/TrilhoFotos.jsx`. Fotos na altura da tela, sangrando até a borda, lado a lado, sempre com um pedaço da próxima à vista; deslizam juntas, sem fim, 5 s cada. Logo, nome e @ andam embaixo da própria foto, sobre o creme. Comando numa cápsula chocolate (setas, "3 de 27", pausa); arrastar, ←/→ e clicar na vizinha também andam; clicar na foto amplia. REPROVADO no mesmo dia: foto numa caixa com bloco marrom ao lado e miniaturas (foto pequena, fila, bloco e jeito de passar), e antes dele o mural de miniaturas.
- **Card de foto é galeria** (Wilker, 24 e 25/12: "aonde tiver cards com fotos, a gente vai fazer galerias… coloca embaixo da foto uma barrazinha"): `src/components/GaleriaCard.jsx`: carrossel que arrasta, clica ou passa sozinho, um traço por foto. No site a barrinha vai **embaixo da foto** (`pe`), na cor do texto, com 44 px de toque no celular. Numa grade, `useGalerias(quantos)` dá um relógio só: anda um card por vez, para no mouse, no foco e fora da tela, e a pausa fica no último card. Foto nova = mais um item na lista em `imageLibrary.js`; com uma foto só, sem barrinha. `peca` troca a foto por outro conteúdo (o reel); `inteira` + `fundo` mostra a imagem sem cortar (tela de celular). Ficam com uma foto só: o pódio (a foto é a do item premiado), o álbum das 17 edições (cada cartão é um link) e o retrato dos Super Sweet Lovers.
- "Voltar ao topo" só aparece no rodapé, e um só: onde o rodapé traz o link escrito, a seta solta não aparece (Wilker, 25/12). No computador o cabeçalho fica compacto depois da abertura; **menu sem sombra e sem caixa** (Wilker, 24 e 25/12): nada de degradê nem de cápsula chocolate no topo; os ícones ficam soltos, alinhados pelo topo com o topo da logo (`--cab-topo`), e cada um toma a cor que contrasta com o fundo embaixo dele (`src/components/casca/corDoMenu.js`, que lê fundo e foto; desenho em canvas declara a cor em `--sob-menu` e avisa a troca com o evento `scw-fundo`; trocar de aba e terminar a transição do fundo também repintam, sem precisar rolar). Seção com `data-marca` (cada edição) põe a própria logo no lugar da do festival no cabeçalho; no celular ela fica no painel. **No celular a logo fica nas duas primeiras seções da Home** (Wilker, 25/12): a seção diz o tamanho em `data-logo` (`inteira` na abertura, `menor` em Como funciona), o cabeçalho encolhe com a rolagem e a logo sai quando a segunda seção termina; o conteúdo dessas seções deixa o canto dela livre.
- Conferir: `npm run test:telas` (nove páginas, seis janelas; `-- --rolar` testa a roda, `-- --print=pasta` guarda capturas). 375x553 (iPhone SE) só avisa altura.

## Responsividade

- Breakpoints: 1000 · 900 · 820 · 760 · 420 (sem token; consistência por convenção); valor fora da escala só quando o conteúdo exigir; não renumerar em massa. (06b · 6.14)
- 1000px: herói empilha · 900px: casca vira app (barra de 5 abas, logo sem overhang) · 820px: card de 1º do Awards 4:5 → 1:1, vencedores em carrossel com snap. (06b · 6.14)

## Movimento

- Fonte única: `src/styles/scw-motion.css` + `src/hooks/useSiteMotion.js`; `motion-system.css` só na `/em-breve`; `useRevealOnScroll.js` e `.motion-*` não entram em página nova. (06b · 6.15)
- Tempos: `--mo-rapido` 180ms · `--mo-estado` 300ms · `--mo-entra` 620ms · `--mo-longo` 880ms · `--mo-passo` 90ms · `--mo-passo-card` 70ms. (06b · 6.15)
- Curvas `--mo-ease` (= `--scw-ease`), `--mo-mola`, `--mo-suave`; nada de curva ou duração nova. (06b · 6.15)
- Deslocamentos `--mo-y` 22px · `--mo-y-titulo` 30px · `--mo-y-texto` 14px · `--mo-x` 26px · `--mo-desfoque` 6px; abaixo de 900px encolhem e o desfoque zera. (06b · 6.15)
- Atmosfera nunca carrega informação. (06b · 6.15)
- Marquee: duas cópias + `translateX(-50%)`, espaçamento em `padding-right` dentro da cópia, nunca `gap`; `aria-hidden`; hoje sem botão de pausa por decisão do Wilker (religar em `Marquee.jsx`). (06b · 6.15)
- O JSX não leva classe de animação: `useSiteMotion` carimba `data-mo="sobe|titulo|texto|foto|lado"`, `--mo-i` (reinicia a cada `<section>` e `.scw-rotulo`), `data-mo-grade` + `--mo-j` (teto de 8 degraus). (06b · 6.15)
- Seção nova declara por atributo: `data-mo-fora` (herói, formulário, central de dúvidas), `data-mo-sequencia` (filhos um a um), `data-mo-bloco` (um bloco só). (06b · 6.15)
- Fora do motor: heróis, Edições, formulários e qualquer `position: fixed`/`sticky` (nunca entra na zona do observer). (06b · 6.15, 10 · 10.3)
- O estado oculto só existe sob `html.scw-mo-on`; sem script, sem `IntersectionObserver` ou com reduced-motion nada é escondido. (06b · 6.15)
- Movimento novo: reusar o existente; classe nova consome `--mo-*`; animar só `transform`, `opacity`, `filter`, `scale`; `prefers-reduced-motion` junto; componente novo sem movimento é incompleto. (06b · 6.15)

## Armadilhas de CSS

- Reset `.scw-raiz <tag>` (0,1,1) vence classe de um nível e só aparece no celular: ao esconder/recolorir no mobile, conferir o reset e prefixar o seletor; nunca `!important`. (10 · 10.1)
- Sem `backdrop-filter` sobre trilho animado; sem 16 cenas full-viewport ao mesmo tempo. (10 · 10.3)
- Barra de progresso exata: `transform: scaleX` com origem à esquerda, sem `transition`. (10 · 10.3)
- Nunca `transform` em `<main>` (quebra `fixed` e `sticky`); laço contínuo em imagem usa `scale`, não `transform`. (10 · 10.3)

## Design system e divergências com o manual

O design system do site está em `docs/manual-marca/SISTEMA.md` (14/12/2026): tokens, onde cada bloco do manual está no código, receita de cada página, o que o site ainda diverge do manual e a lista de conferência. Página nova ou bloco novo: abrir esse arquivo antes. A lista de divergências mora só lá.

## Descartado por não existir no código

- `--scw-sombra-card`, `--scw-sombra-foto` (06a · 6.6): nenhum token de sombra com esse nome em `src/`.
- `--scw-pagina-menu` (06a · 6.2): só existem `--scw-pagina`, `--scw-pagina-tinta`, `--scw-pagina-sobre-creme`.
- `--scw-esfuma`, `--scw-esfuma-topo`, `--scw-banda-base` (06a · 6.9, 10 · 10.4): ausentes.
- `--mo-respiro` e a respiração da imagem (06b · 6.15, 10 · 10.3): ausentes.
- `.scw-stat__regua` (06a · 6.3): ausente.
- `.scw-marquee__pausa`, `.is-pausado`, prop `comPausa` (06b · 6.15): só resta comentário em `Marquee.jsx`.
- `.swa-hero::before` (06a · 6.8): ausente.
