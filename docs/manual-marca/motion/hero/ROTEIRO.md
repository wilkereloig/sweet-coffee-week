# Aberturas desenhadas: Home e Quero participar

Aprovadas pelo Wilker em 25/12/2026 ("As duas entram"). A A abre a Home; a B abre Quero participar. Versões anteriores em `_v1/` e `_v2/`.

**A regra das duas:** a abertura é uma cena só, de ponta a ponta. A mesa magenta atravessa a tela, o título fica no céu, com a mesma folga até o cabeçalho e até a mesa, sem encostar nela (Wilker, 25/12: "sobe mais esse título"), as ações ficam na toalha e a barra da toalha, na onda do selo, já é a passagem para a seção seguinte. O texto é texto de verdade.

**O título tem um tamanho e um peso só** (Wilker, 25/12: "O festival que põe Natal à mesa tem que estar na mesma hierarquia"). Na Home, também uma cor só; "Natal à mesa" se distingue apenas pelo itálico.

## A · A cidade servida (Home)
Dia, céu amarelo. O texto aparece na hora; a cena chega depois.

1. A mesa sobe e a boleira pousa.
2. O bolo cresce; a calda azul vira o mar; o Morro do Careca brota e o creme vira a duna.
3. Casinhas, coqueiros e sol; café e coxinhas; a fatia do mar salta para o prato com a jangada.
4. Depois fica viva: vapor, ondas e, de tempos em tempos, uma lufada que balança coqueiros e jangada.

### A Home contada pela rolagem (Wilker, 25/12/2026)
"A rolagem ela vai animar a cena e um texto vai explicando… todo esse texto maior como título e manter os botões embaixo." A cena acima virou o primeiro momento; a rolagem conta o resto da frase.

| Momento | Frase | O que acontece |
|---|---|---|
| 1 | O festival que põe *Natal à mesa.* | Natal nasce em cima do bolo |
| 2 | A cada edição, *um tema.* | a tampa cai e sobe três vezes: livros, castelo e cinema (temas de edições reais); o céu passa a ciano, laranja e roxo |
| 3 | As casas criam *um combo* só para ele. | a claquete bate, a fatia sai do bolo, chegam as coxinhas na caixa de pipoca e o café gelado |
| 4 | E a cidade sai para *provar.* | anoitece, o plano abre, a cidade sobe atrás da mesa e o combo é provado aos bocados |

A cena corre no ritmo dela até o momento em que a página está, acelera se a pessoa rola depressa e volta se ela sobe. Movimento reduzido e celular deitado ficam com a cena parada, do jeito de antes. Ver sozinha: `cena.html?v=h`.

## B · A cidade senta à mesa (Quero participar)
Noite de festa, céu roxo, com um cordão de luzes. Lis, Raul e Ayo chegam com o doce, a bebida e o salgado; a quarta xícara desliza para quem vê; os três brindam. Depois respiram, piscam e olham para o mouse ou para o lugar em foco no teclado.

## Celular
Desenhado à parte: título inteiro no alto, cena no meio, ações na toalha, acima da barra de abas. Em tela baixa o texto de apoio da Home fica só para o leitor de tela.

## Onde mexer
- `comum.js`, função `postura`: todas as medidas, usadas pela cena e pelo texto do site.
- `historia.js` (os quatro momentos) e `temas.js` (os bolos de cada tema, o combo de cinema e a cidade à noite).
- `servida.js` (A), `sentados.js` e `gente.js` (B): o desenho e o movimento.
- Mudou algo: `npm run animacoes` (refaz `src/animacoes/hero-*.gerado.js`) e `node scripts/animacoes/quadros-aberturas.mjs` (refaz a imagem parada, para economia de dados e aparelho lento). Teste: `npm run test:aberturas`.
- No site: `src/components/blocos/Abertura.jsx` e `src/animacoes/aberturas.js`. `cena.html` mostra a cena sozinha, para desenhar.
