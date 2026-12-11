# §2 · O que o site é hoje

> Movido sem reescrita do `CLAUDE.md` da raiz em 11/12/2026 (enxugar regras). Mesma numeração de seção.

### 2.1 As duas camadas

O ecossistema tem duas camadas, e confundi-las é a origem de metade dos erros antigos.

| | **Institucional** — permanente | **Edição** — temporária |
|---|---|---|
| Duração | o ano inteiro | enquanto a edição acontece |
| Identidade | única, fixa | KV próprio: tema, tipografia e paleta dedicados |
| Combos | histórico, como acervo | ao vivo, com preço e endereço |
| Mapa e rota | não tem | interativo, com "minha rota" |
| Avaliação | resultados históricos | avaliação aberta |
| Ações especiais | não tem | Rota da Doçura, adesivos, brindes |

**É a camada institucional que este repositório constrói.** A camada de edição nasce
com KV próprio e páginas próprias quando a edição é anunciada.
✅ **Desde 14/10/2026 a camada da 17ª edição (Cartoon 2026.2) está em construção** em
`src/edicao/` + `src/styles/scw-cartoon.css`, rota `/cartoon`, ainda só em preview.
Plano completo, decisões e fases: `docs/cartoon-2026-2/` (comece pelo `README.md`).

**O que migra da edição para o institucional quando ela termina:** (1) combos e fotos
dos participantes, que viram a galeria daquela edição no histórico; (2) resultados do
Sweet Awards, que entram no histórico da premiação e no Hall. **O resto — KV, adesivos,
ações especiais, mapa — fica como registro da edição, não vira seção do site.**

### 2.2 O princípio: o acervo é o produto

Não é um site institucional com algumas fotos. São 4.891 fotos de combo, 16 marcas de
edição, 5 depoimentos em vídeo e dez anos de história. Isso inverte a lógica: **a foto é
o conteúdo, o texto é o apoio.**

Três regras que atravessam tudo:

1. **Nada de edição ativa.** O site fala no passado e no futuro, nunca no presente.
2. **Nenhum dado volátil.** Sem preço, sem endereço, sem horário, sem patrocinador
   exibido. São os dados que envelhecem — sem eles o site fica um ano no ar sem mentir
   uma linha.
3. **Duas conversões o ano inteiro.** Marca que quer participar, empresa que quer apoiar.

### 2.3 Estado de publicação

⚠️ **Correção de 11/12/2026 (conferido em `master`):** o encerramento descrito no primeiro parágrafo abaixo
existe só em `dev/site-completo` e **não foi publicado**. No ar segue a Cartoon: `CARTOON_PUBLICA=true`,
`MAPA_PUBLICO=true`, `ENTRADA_PRINCIPAL='cartoon'` — entrada da edição em `/`, institucional em `/festival`,
painel em `/painel/`. Fica assim por decisão do Wilker; publicar a dev só com ordem escrita (A2).
O parágrafo abaixo descreve o estado **da dev**.

✅ **Desde 16/11/2026 a edição Cartoon está ENCERRADA e o domínio voltou ao institucional** (pedido do Wilker).
Os três interruptores de `src/edicao/config.js` estão desligados; `/cartoon/*` cai na Home e os QR impressos
(`/q/<código>`) abrem a Home (`qrPontos.js`). **Nada da edição foi apagado**: código, mapa, Caça aos Carimbos,
painel e banco seguem inteiros. A Cartoon entrou no acervo como 17ª edição (`/edicoes/2026.2`, premiação
"em apuração"). A Home abre com a abertura do festival (destaque de edição desligado) e, logo abaixo, o
Capítulo Cartoon: a cidade ilustrada da edição, o estado do Sweet Awards e o agradecimento (`CAPITULO_CARTOON`
em `conteudo/home.js`, estado em `src/data/resultadosEdicao.js`). O Sweet Awards abre com a Cartoon em apuração. Resultados (Sweet Awards, ranking da Caça,
sorteios) saem primeiro no Instagram e depois entram no site: até lá, nenhum resultado no código (A4).
Registro e números: `docs/cartoon-2026-2/22-encerramento-da-edicao.md`. Próxima frente: **Guia da Doçura**
(serviço de anúncio de docerias, doces e bolos; não confundir com a Rota da Doçura, que é a rota do mapa), ainda sem especificação.

✅ **Desde 13/10/2026 o institucional completo está no ar** (pedido do Wilker: "pode
publicar o site completo"): `PARTICIPAR_ONLY_PUBLICATION = false` e merge de
`dev/site-completo` em `master`. O domínio mostra as seis páginas com menu e abas. (Naquela data a
Home abria anunciando a edição Cartoon; desde 16/11/2026 a edição está encerrada — parágrafo acima.) O
histórico abaixo fica como registro.

**De 18/09 a 13/10/2026 (pedido do Wilker) o domínio abria na página Participar, e só nela:**
`PARTICIPAR_ONLY_PUBLICATION = true` faz **qualquer endereço** — inclusive `/` e
`/contato` — renderizar Participar, **sem menu**: o cabeçalho fica com a marca e o
botão "Painel SCW", o rodapé perde os links de página e a barra de abas do celular não
entra. As páginas estáticas (`/quero-participar/`, `/painel/`) seguem no ar. Ver §3.4.

⚠️ **Esta seção estava atrasada duas publicações** e foi corrigida junto: dizia que o
ar era a landing `/em-breve` (`COMING_SOON_PUBLICATION`), que saiu em 26/08/2026; entre
26/08 e 18/09 o que valeu foi `AGUARDE_ONLY_PUBLICATION` (página de espera em `/`, com
Contato e Participar por link direto), que nunca chegou a ser registrada aqui.

**Até 13/10/2026 o institucional completo vivia só em `dev/site-completo`** (DEV e
`*.vercel.app?preview=1`). A publicação foram as duas decisões previstas: desligar
`PARTICIPAR_ONLY_PUBLICATION` (§3.4) e o merge em `master` (A2), ambas autorizadas pelo
Wilker por escrito.

### 2.4 Mapa de páginas — alvo institucional

| Página | Papel | Estado |
|---|---|---|
| **Home** (`/`) | Apresentar o festival o ano inteiro; com edição anunciada, ela assume a abertura (`src/data/destaqueEdicao.js`, hoje desligado). Desde 16/11/2026 traz o Capítulo Cartoon: a edição encerrada, com a cidade ilustrada e o estado do Sweet Awards | existe, 7 seções + Capítulo Cartoon (§7.1) |
| **Edições** (`/edicoes`, `/edicoes/<código>`) | Memória e vitrine | existe — coleção por ano + detalhe de cada edição, desde 13/10/2026 (§7.2) |
| **Sweet Awards** (`/sweet-awards`) | Reconhecimento | existe (§7.3) |
| **Marcas** | Diretório das 123 casas | **não existe — a construir** |
| **Participar** (`/participar`) | Converter marcas | existe, 6 seções (§7.4) |
| **Apoiar** (`/apoiar`) | Converter patrocínio | existe, 5 seções (§7.5) |
| **Contato** (`/contato`) | Triar e responder | existe, 3 seções (§7.6) |
| **Documentos legais** (`/privacidade`, `/cookies`, `/termos`, `/uso-de-imagem`) | Privacidade, cookies, termos de uso e retirada de imagem | existem desde 13/10/2026 — abrem antes de qualquer gate (§7.9) |

O plano completo de conteúdo por página está em `acervo/plano-site-institucional.md`.
Este documento cobre **como construir**; o plano cobre **o que dizer**.

---
