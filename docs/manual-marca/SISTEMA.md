# Design system do site — Sweet & Coffee Week

Para quem vai construir ou atualizar uma página do site (pessoa ou IA). Escrito em 14/12/2026, a partir da Home que está na `dev/site-completo` (846900c9) e do que o Wilker aprovou e reprovou enquanto ela era montada.

O **manual** (`index.html`, nesta pasta) mostra a marca e os blocos funcionando. Este arquivo diz **onde cada coisa está no código**, o que ainda diverge e em que ordem montar uma página. Regra de leitura: manual para ver, este arquivo para construir, `src/` para o valor exato (o código vence).

**O manual é direção, não limite** (Wilker, 12/12). Página que pedir um bloco novo cria, aprova no site e só depois o bloco entra no manual e na tabela do §3.

## 1 · As três camadas

| Camada | O que é | Fonte |
|---|---|---|
| Fundação | cor, tipo, espaço, canto, toque, movimento | `oficial/tokens.css` |
| Peças | título com ícone, botão, link, pausa, número em círculo, logo em círculo | manual §08, §09, §13 |
| Blocos | as seções prontas (B1 a B18) | manual §15 |

Uma página é uma **receita**: blocos em ordem, na cor da página (manual §16).

## 2 · Fundação

Valores no `oficial/tokens.css`. O site ainda não importa esse arquivo: repete os valores em `src/styles/scw-2026.css` e `src/styles/scw-motion.css`. Até a troca, mudou um, muda o outro no mesmo commit.

| Assunto | Token | Valor | No site hoje |
|---|---|---|---|
| Cor | `--scw-creme` … `--scw-laranja` (9) | manual §04 | iguais; `--scw-cyan` é o nome antigo de `--scw-ciano` |
| Ranking e pódio | `--scw-lugar-1..3` | ouro, prata, cobre | só em ranking; site, painel e manual |
| Linha fina | `--scw-filete` | chocolate a 14% | `rgba(61,19,8,.12)` e `rgba(254,240,221,.18)` escritos à mão (19 vezes só em `scw-home.css`) |
| Branco das marcas | `--scw-branco` | `#FFF`, só na área de marcas | `#fff` escrito à mão |
| Cor da página | `--scw-pag-*` | manual §04 | `--scw-pagina` / `--scw-pagina-tinta` por `body.route-*`, espelhados em `nav.jsx` |
| Margem lateral | `--scw-trilho` | 24 a 96 px | igual |
| Respiro | `--scw-sec-y`, `--scw-gap-cabeca`, `--scw-gap-bloco`, `--scw-gap-grade` | manual §06 | iguais |
| Canto | `--scw-r` 24 · `--scw-r-cel` 18 · `--scw-r-peca` 16 · `--scw-r-balao` 36 | quatro, e nenhum outro | 14, 16, 18, 20, 24, 26, 28 e 36 misturados; `--scw-r-card` 20, `-interno` 22, `-secao` 26 |
| Toque | `--scw-toque` | 44 px | aplicado na Home (03f70655) |
| Texto mínimo | `--scw-t-nota` | 15 px | aplicado na Home; `--scw-piso-rotulo-mob` 11,5 px ainda existe |
| Escala de texto | `--scw-t-corpo` … `--scw-t-h1` | manual §05 | a Home usa `clamp()` próprio em quase todo título |
| Duração | `--mo-rapido` 260 · `--mo-estado` 300 · `--mo-entra` 620 · `--mo-longo` 880 | manual §13 | `--mo-rapido` é 180 ms; na Home há `.2s`, 280, 360, 400, 520 e 600 ms soltos |
| Curva | `--mo-ease`, `--mo-mola`, `--mo-suave` | manual §13 | `ease` genérico em mais de dez transições da Home |
| O que passa sozinho | `--mo-foto` 3,5 s · `--mo-aba` 6 s · `--mo-faixa` 40 s · `--mo-fusao` 1,2 s | manual §13 | os mesmos números, escritos à mão |

## 3 · Blocos: do manual ao código

"Na Home" = construído e funcionando; a Home é a referência viva. As classes `hm-*` são **só da Home**: não copiar para outra página (ver §5).

| Bloco | Estado | No site hoje | Nome de sistema ao promover |
|---|---|---|---|
| B1 Cabeçalho e menu | Regra · no site | `src/components/casca/index.jsx` (cabeçalho, barra do celular, folha do menu) · itens em `nav.jsx` · `scw-casca.css` | já é do sistema |
| B2 Herói com a forma | Regra · em Tenho uma casa e Quero patrocinar (saiu da Home em 25/12) | `blocos/AberturaLarga.jsx` + `styles/paginas/abertura-larga.css`: título no alto, apoio à esquerda, ações à direita, e a forma do selo gigante com uma foto inteira, de ponta a ponta, subindo do pé da tela; altura e recorte da foto em `--foto-a`, `--sobe` e `--zoom` · `<scw-forma>` (`HeroiForma.jsx` ficou sem uso) | `scw-larga` |
| Abertura desenhada | Regra · na Home (Wilker, 25/12) | `blocos/Abertura.jsx` + `animacoes/aberturas.js`: uma cena de ponta a ponta; o título num tamanho só, no céu, e as ações na toalha; na Home, a rolagem conta três momentos, cada um com o seu cenário (`useAbertura(…, historia)` + `animacoes/historia.js`); desenho em `docs/manual-marca/motion/hero/` | `scw-cenario` |
| B3 Abertura de página | Ponto de partida | não construído | `scw-abertura` |
| B4 Foto e texto | Ponto de partida | não construído | `scw-foto-texto` |
| B5 Mosaico | Regra · sem uso no site desde 24/12 (dado não leva foto) | `blocos/Mosaico.jsx` · `useMosaico`, `GaleriaCard` (cada card de foto é um carrossel com barrinha) | `scw-mosaico` |
| Galeria no card | Regra · Home, Quero patrocinar e Curiosidades (Wilker, 25/12) | `components/GaleriaCard.jsx` com `pe` + `useGalerias`: a foto do card vira carrossel, com a barrinha embaixo; `docs/regras/06` | `scw-gcard` |
| B6 Números | Ponto de partida · na Home (`NaCidade.jsx`) e nas duas páginas de Quero participar (`Publico.jsx`), sempre sem foto e sem card colorido | `blocos/Dado.jsx` · `.scw-dado` (ícone + número por extenso, sem card; o ícone cai e o número sai de trás dele; o "+" quase no tamanho do número e o R$ menor, no alto) · dado de `festivalFacts.js` | `scw-numeros` |
| B7 Capítulo de edição | Ponto de partida | não construído | `scw-capitulo` |
| B8 Ranking | Ponto de partida | Curiosidades: a posição num círculo na cor do lugar, dentro da lista de casas (`pages/curiosidades/Casas.jsx`) | `pp-cur-pos` |
| B9 Pódio por categoria | Regra · na Home | `UltimaEdicao.jsx`, `blocos/Podio.jsx` (`pedida`/`aoEscolher`: vários pódios seguem a categoria escolhida, como em Edições); celular com várias categorias: `blocos/PodioLista.jsx`, todas à vista. Em Edições, no computador, as casas vão no quadro de ponta a ponta (`blocos/Quadro.jsx`, Wilker 25/12) | `scw-podio`, `scw-podios`, `scw-quadro` |
| Card-galeria | Regra · celular (Home, Edições, Sweet Awards) | `blocos/CardGaleria.jsx`: foto, nome e logo passam sozinhos num card só, com barrinha; `docs/regras/06` | `scw-cg` |
| Trilho de fotos | Ponto de partida · computador (combos da edição) | `blocos/TrilhoFotos.jsx`: fotos na altura da tela, lado a lado, com a casa embaixo de cada uma; `docs/regras/06` | `scw-trilho` |
| Cena desenhada | Regra · Tenho uma casa, formulário enviado, página não encontrada, Quero participar e rodapé (25/12) | `blocos/CenaDesenhada.jsx`: `balcao`, `bilhete`, `bandeja`, `painel`, `encontro` (dois lados de um balcão), `orla` (um marco por página); desenho em `motion/cenas-site/`, `npm run animacoes` | `scw-cena` |
| Peças comuns | Regra · em todas as páginas (25/12) | `components/pecas/` · `scw-pecas.css`: cabeça de seção, botão, campo, filtro, orelhas, setas, pausa, carregando, vazio e erro; fundo por `data-fundo` | `pp-*` |
| B10 Passo a passo | Ponto de partida | não construído | `scw-passos` |
| B11 Depoimento | Regra · na Home | `QuemViveu.jsx` · `.hm-conversa` · falas em `data/conteudo/participar.js` | `scw-conversa` |
| B12 Perguntas | Regra · em Contato e Quero participar | páginas `contato/Pagina.jsx` e `participar/Casas.jsx` | `scw-perguntas` |
| B13 Formulário | Regra · em Contato, Quero patrocinar e no registro da casa | `components/pecas/`: `Campo`, `CampoTexto`, `Escolha`, `Aviso`, `Estado` · `scw-pecas.css` | `pp-form` |
| B14 Casas e créditos | Regra · na Home | `Agradecimento.jsx` · `.hm-grato` + `blocos/Casas.jsx` | `scw-casas`, `scw-creditos` |
| B15 Chamada final | Ponto de partida | não construído | `scw-chamada` |
| B16 Rodapé | Regra · no site | `components/casca/index.jsx` (`Rodape`) · `.pp-rodape` | já é do sistema |
| B17 Lista com palco | Ponto de partida · fora da Home desde 22/12 (virou a coleção dos selos, `TemaATema.jsx` · `.hm-selos`) | sem uso no site | `scw-lista-palco` |
| B18 Portas | Ponto de partida · na Home | `Portas.jsx` · `.hm-tres` | `scw-portas` |

Peças que já são do sistema: `Botao.jsx` (`.scw-bt` + `d-<destino>`), `IconeSCW.jsx` (conjunto de duas cores: fonte `icones/scw/`, `npm run icones:scw`; o §08 do manual ainda mostra o anterior), `PausaFotos` (em `HeroFotos.jsx`), `FotoAcervo.jsx`, `TituloSecao.jsx` (ainda dentro de `pages/home/`; sobe para `components/` na primeira página nova).

## 4 · Receita de cada página

A ordem dos blocos de cada página está no manual §16 (mapa das páginas), que é a fonte. O que cada uma ainda pede de construção:

| Página | Reaproveita da Home | Falta construir |
|---|---|---|
| O festival em Natal `/impacto` | B5, B6 | B3, B4, B7, B8, B15 |
| Edições `/edicoes` (abre em 2016; `/edicoes/<código>` é a edição aberta) | uma edição por vez: capa no cenário desenhado, um assunto por tela (`edicoes/abas.js`: A edição · Combos · Quem venceu · Marcas · Lançamento, `?aba=`), vizinhas; no fim, a sugestão de tema ou casa sem cadastro (`#sugerir`); a linha do tempo troca de edição; no celular, lida de cima a baixo (`EdicaoLida`, em `Telas.jsx`) | — |
| Curiosidades `/curiosidades` | o jogo, com cena viva | objetos que abrem folha, B3 com busca e B8 na mesma lista |
| Marca `/marcas/<nome>` | B5, B9 | B3, B15 |
| Sweet Awards `/sweet-awards`, `/sweet-awards/<código>` | a galeria: as doze edições para escolher, a foto de cada casa em 1º e, embaixo, 1º, 2º e 3º de cada categoria com as logos; sem aba e sem ilustração (`pages/sweet-awards/Pagina.jsx`, `EscolherEdicao.jsx`) | só resultados, sem outros blocos |
| Quero participar `/participar`, `/participar/casas`, `/participar/marcas` | Cena desenhada (`encontro`), B2, B18, B6, B5, B11, B14 | B10, B4, B12, B13 |
| Contato `/contato` | B18 (seis assuntos), B12, B13 em balão | busca ao lado do título |

Ordem sugerida: **Quero participar** primeiro (é a que converte e a que mais reaproveita), depois **Sweet Awards**, **Edições** e **Edição**, **Curiosidades** e **Marca**, **O festival em Natal**, **Contato**. Em cada uma, os blocos "Ponto de partida" são mostrados ao Wilker antes de virar regra.

Regras de montagem (manual §16): cor da página no menu, nos botões e em um bloco inteiro · seções alternando creme e bege, com até três blocos de cor cheia, nunca dois encostados · cada seção um bloco diferente da anterior · título sozinho com o ícone do assunto · fim com chamada, portas ou formulário · conferir em 375 px antes de 1440.

## 5 · Como um bloco sai da Home e vira do sistema

1. Na **segunda** vez que um bloco for usado, ele sai de `src/pages/home/secoes/` e vira componente em `src/components/blocos/`, com a classe `scw-*` da tabela e os dados por propriedade (a Home passa a importar de lá).
2. O CSS sai de `scw-home.css` para um arquivo do bloco (ou `scw-2026.css`), já com os tokens do §2 no lugar dos valores soltos.
3. Nunca copiar `hm-*` para outra página nem criar um bloco "parecido": dois blocos quase iguais viram dois sistemas na primeira mudança.
4. Bloco novo, que não está no manual: nasce na página, o Wilker aprova lá, e então entra no manual §15 e na tabela do §3 (pedido para o papel marca, no `_cerebro/DIARIO.md`).

## 6 · O que o site ainda diverge (para a sessão do site)

Nenhuma destas muda o desenho aprovado; alinham o código ao sistema. Fazer junto com a primeira página nova, não como tarefa solta.

- **Tokens duplicados.** `scw-2026.css` e `scw-motion.css` repetem `oficial/tokens.css`. Importar o arquivo do manual e apagar a cópia; `--mo-rapido` passa de 180 para 260 ms (manual §13: nada abaixo de 260 ms).
- **Cantos.** Trocar os oito valores pelos quatro tokens. Foto do pódio 20 → 24; cartão do celular 18 = `--scw-r-cel`; `--scw-r-card/-interno/-secao` saem quando ninguém mais usar.
- **Tempo e curva.** `.2s ease`, 280, 360, 400, 520 e 600 ms viram `--mo-rapido`, `--mo-estado` ou `--mo-entra`; `ease` vira `--mo-ease`. Linear só na faixa de logos e na barra de tempo.
- **Cor escrita à mão.** `rgba(61,19,8,…)` e `rgba(254,240,221,…)` viram `--scw-filete` ou `color-mix()` do token; `#fff` vira `--scw-branco`.
- **Título sob o cabeçalho fixo.** Em 1440 px, quando a seção encosta no topo, a logo cobre o começo do título. `scroll-margin-top` nas seções, ou respiro maior no topo.
- **Número.** O manual §14 desenha o "+" e o "R$" na metade do tamanho; a Home (`.hm-natal__valor`) mostra os dois no tamanho cheio. Perguntar ao Wilker qual fica antes de mexer.
- **Sobras em `scw-home.css`.** Modo edição (`hm-abre--edicao`, `hm-ed__*`), `f2-realiza`, `hm-mosaico`, `hm-voz`, `hm-ingredientes`: conferir se ainda têm uso e apagar com ok (A7).
- **Pendentes de antes.** Sobretítulos (`.scw-rotulo`) e sombras nas outras páginas.

## 7 · Reprovado (não propor de novo)

Número dentro da forma fluida · banner ou galeria que passa edições uma a uma · menu diferente do M3 (véu, selo, só ícone) · foto em forma pequena · fileira de cartões iguais · ícone no lugar da foto nas portas · sobretítulo · sombra · texto sobre foto · o que passa sozinho sem pausa.

## 8 · Antes de entregar uma página

- [ ] Blocos do §3, na ordem do manual §16; nenhum bloco igual ao da seção anterior
- [ ] Cor da página no menu, nos botões que levam a ela e em um bloco inteiro
- [ ] Todo título de seção com o ícone do assunto; nenhum sobretítulo
- [ ] Só tokens: nenhum hex, `rgba`, canto, duração ou tamanho de texto escrito à mão
- [ ] 375 px: o conteúdo se lê descendo o dedo (`data-leitura`), sem carrossel de texto, passo ou dado e sem aba; texto ≥ 15 px, toque ≥ 44 px
- [ ] No computador, cada seção com `data-tela`, inteira na tela; galeria com `ControleFaixa` (`npm run test:telas`)
- [ ] 1440 px: nada colado na borda, título não fica sob o cabeçalho
- [ ] Tudo o que passa sozinho tem pausa, para no mouse, no foco e fora da tela; com "menos movimento" fica parado
- [ ] Foto real das edições, inteira; número lido de `festivalFacts.js`; nenhum dado inventado (A4)
- [ ] Texto conferido com `docs/regras/08-conteudo-e-tom.md`
- [ ] Testes da área (`docs/regras/03-operacao.md`) e build
