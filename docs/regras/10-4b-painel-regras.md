# Painel — regras vivas (resumo de §10.4-b)

Extraído em 11/12/2026 dos quatro arquivos `10-4b-painel-0*.md`, que são o diário
das fases (histórico, ~217 KB). **Este é o arquivo a ler antes de mexer no painel.**
Cada linha cita a origem (`01`…`04` · seção): para o porquê e o detalhe, `grep` no
arquivo de origem. Regra nova ou mudada entra **aqui**; o histórico não se edita.

## Acesso e contas
- Painel só vive em `/painel/`; `/organizacao` e `/marca` apenas redirecionam (SW tem escopo `/painel/`, push trava fora dele). (01 · Fase 11)
- Não existe convite por e-mail nem "esqueci a senha" por e-mail; a organização gera acesso novo (`criar-acesso-marca`, `regerar-senha-conta`, `gerir_acesso_marca`). (01 · Fases 5, 11, 14)
- Login da marca é o nome do estabelecimento, só letras e números, sem hífen; a slugificação existe em um só lugar e o front e a Edge Function têm que casar. (01 · Fases 5, 18)
- Conta de marca COM conta só muda de grafia no nome, porque o nome é o login. Nome de marca já existente é recusado no cadastro manual. (01 · Fases 12, 13)
- ⛔ Nunca desligar `deve_trocar_senha`. Se o `update` dela falhar, a função apaga a conta recém-criada. A senha de `admin_config` só se redefine por SQL e não é recuperável. (01 · Fase 5)
- Login da equipe é gerado (`usuarioDaEquipe()`, ex.: `wilkereloi.adm`) e validado por `USUARIO_VALIDO`, nunca slugificado. (01 · Fases 16, 18)
- Bloquear (`perfis.bloqueado_em`) ≠ desativar (`perfis.ativo`). Os dois tiram a RLS da marca por `conta_ativa()`. Contas nunca se apagam. (01 · Fases 11, 14)
- Abrir o WhatsApp nunca vira "enviado"; só "Marcar como enviado" grava em `acesso_envios`. (01 · Fase 14)
- Sessão vive no aparelho até "Sair", só por `lib/sessaoGuardada.js`. `scw_org` (senha em texto puro) segue só na aba. (01 · Fase 18)
- A senha temporária não é guardada: só aparece na tela que a cria. Gerar senha nova invalida a anterior e derruba as sessões, só pelo botão com confirmação. (04 · Painel SCW na mensagem)
- Mensagem de WhatsApp traz o painel no topo, com usuário (`participantes.slug`) e senha; `/preencher` traz o aviso SEM usuário nem senha. (04 · Painel SCW na mensagem)
- "Perdi meu acesso" da marca abre `wa.me` (`linkPerdiAcesso`, `WHATSAPP_ORGANIZACAO` num lugar só). Nome de pessoa nunca no código. (04 · Perdi meu acesso)
- ⚠️ `sessionStorage` é por origem: o fluxo de acesso só fecha com uma única origem servindo SPA e `public/`. Não testar com dois servidores. (01 · §10.4-b)

## Banco, RPC e RLS
- `participantes` = marca. `participacoes` = marca naquela edição (tema, preço, `status_cadastro`). Não gravar em `participantes_operacao`. (01 · Fase 5)
- `marca_concluir_cadastro` recebe `p_participacao`. O nome antigo dá 404 sem erro visível. (01 · Fase 5)
- `get_participantes`: usar `left join lateral`, nunca join comum. (01 · Fase 6)
- Contagem do banco (`bigint`) pode chegar como string: passar por `Number()`. (01 · Fase 6)
- 🐛 RPC `returns void` responde 204 sem corpo: `rpc()` lê `r.text()` e só converte se houver conteúdo. Prova por `curl` não vale. (01 · Fase 5)
- Em `returns table (id …)` o `id` vira variável no plpgsql; apelidar a tabela. `text[] || 'x'` exige `::text`. (01 · Fase 6)
- Desempate por código da edição, não por `created_at` (`now()` é da transação). (01 · Fase 6)
- RLS decide a linha e `grant` decide a coluna: os dois. Policy de DELETE/UPDATE sem SELECT correspondente apaga 0 linhas em silêncio; conferir `row_count`. (01 · Fases 5, 7)
- Leitura nova que depende de migration não aplicada fica fora do `Promise.all`, com `catch` próprio. (01 · Fase 6)
- Status novo em CHECK entra em `lib/status.js` no mesmo commit; o teste compara com os CHECKs. (01 · Fases 6, 13)
- Edge Functions deployam pelo MCP `supabase-scw`, não pelo conector do claude.ai. Os arquivos não passam pela função (`arquivo-url` só assina). (01 · Fases 6, 12)
- Migration grande entra pelo arquivo do commit. Planilha e JSON cru nunca vão ao repo público. (01 · Fase 12)
- Nome do participante é sempre padronizado (empreendimento, sem LTDA), regra no banco; marca com conta só recebe formatação. (01 · Fase 12)
- Autoria vem da sessão no banco (`auditoria.ator_*`, `auth.uid()` + rótulo do momento). Nunca aceitar nome de autor vindo do navegador. Sem id: "Acesso compartilhado" ou "Sistema". (01 · Fase 11; 04 · Equipe)
- `auditoria.alvo_id` é TEXTO: comparar com `pa.id::text`. (04 · Combos para aprovar)
- Função nova é linha em `funcoes`/`permissoes`, nunca lista no código. (01 · Fase 16)
- Excluir = arquivar + restaurar. Exclusão definitiva só de resposta de formulário. (01 · Fase 13)
- A edição é configuração (`edicoes`, `edicao_cronograma`); nunca data de edição em constante no front. (01 · Fase 12)
- Dados gerados de `src/data` (`historico_*`, `acervo_logos`) vêm dos scripts; não digitar. (01 · Fases 12, 15)

## Push, app instalável e atualização
- A chave VAPID privada fica fora do repo. Trocar o par exige `VAPID_PUBLICA` nos painéis e as 3 variáveis na mesma leva. (01 · Fase 7)
- O separador `0x00` do RFC 8291 fica fora do literal de texto (`new Uint8Array([0])`). (01 · Fase 7)
- `enviar-push` autoriza antes de conferir o ambiente. O endpoint de push é credencial e a resposta nunca o devolve. (01 · Fase 7)
- Marca grava a assinatura apagando o endpoint e inserindo, sem upsert. No iPhone o push só existe com o app instalado. Aviso é por aparelho. (01 · Fase 7)
- `sw.js` nunca cacheia HTML (network-first), nunca vê requisição ao banco. Sem `skipWaiting` na instalação; ativa por mensagem `ativar`. Limpeza só com prefixo `scw-painel-`; `scw-painel-assets` não se apaga por versão. (01 · Fase 7; 04 · Atualização)
- `vercel.json`: `versao.json` e `sw.js` `no-store`; `/painel/` `no-cache`; `/assets/*` imutável. (04 · Atualização)
- `/manifest.webmanifest` do site instala o PAINEL, por decisão do Eloi. Ícone maskable: caixa de 326px em 512; ao regerar, remedir. (01 · Fases 5–7)
- Versão do painel = hash do build inteiro (`vite.config.js › versaoDoPainel`, `/painel/versao.json`), comparada por IGUALDADE. Um monitor só (`lib/versao.js › criarMonitor`); ambiente diferente é recusado. (04 · Atualização)
- "Atualizar agora" para se a 2ª tentativa falhar (sem laço). Envio em andamento nunca é interrompido: declarar com `usePendencia`, `registrarPendencia`, `comEnvio`. (04 · Atualização)
- Push de versão sai do servidor (`painel_versao_ciclo()`, `pg_cron` `scw-painel-versao`). "ok" do push = o serviço aceitou, não prova que apareceu. (04 · Atualização)
- Aviso de atualização mostra a 1ª linha de `painel-app/NOVIDADES.txt`: trocar no mesmo commit da mudança visível. (02 · Press Kit)
- Convite do aparelho abre na 1ª visita (2,5 s após o tour); "Agora não" adia 7 dias, separado para navegador e app; nunca em "Ver como participante". Instalar só com `beforeinstallprompt`; iPhone: Safari, iOS 16.4+. (02 · Convite; 04 · Atualização)

## Código e interface
- Todo link interno escreve a barra final (`/painel/`, `/marca/`). 🐛 `id` curto vira global (`window.<id>`) e colide (`#turnstile` matou o widget; usar `#pa-turnstile`). (01 · Fase 5)
- Não escrever regra global de elemento no `painel.css` (`main{}`, `label{}`). Bloco `prefers-reduced-motion` por último. (01 · Fases 5, 11)
- Nunca `window.confirm/prompt/alert`: usar `components/Confirmar.jsx`. Fileira `ui-chip` não volta; usar `Escolha`. (01 · Fase 18)
- `<Selo>` sempre com ícone + texto. Caixa-alta só em `.ui-macro__rotulo`. Raio literal fora de `--r-1..3` é reprovado. (01 · Fases 15, 18)
- Ícones vêm do registro do site (`icones/`, `icones/aliases.json`). Não editar `scw-icons-v2.js` à mão. (01 · Fase 15)
- Salvar só diz "Salvo" depois do servidor confirmar. Sem atualização otimista de afirmação. (01 · Fase 5)
- Elemento preso ao topo usa `--topo-app`, nunca `--scw-safe-t`. Sem `-webkit-overflow-scrolling:touch` em `.og-vista`/`.pn-vista`. (01 · Fase 18)
- Botão novo explicado pelo tour precisa de `data-tour`, senão a etapa some calada. (01 · Fase 17)
- Rota mora no hash (`lib/rota.js`), sem biblioteca de rota. Link antigo segue por `rotaDoLink`/`migrarRota`. (01 · Fase 13)
- Todo texto que sai do painel usa `ORIGEM_PUBLICA` (`lib/origem.js`), nunca `window.location.origin`. O teste reprova. (02 · Link curto)
- Botão só com ícone para ação secundária universal. Fica com texto: ação principal, decisão, confirmação, Cancelar, WhatsApp, botão com número, login, "Tentar de novo". `Botao soIcone` precisa de texto (vira `aria-label`); círculo de 44 px (`.og-btn--icone`). (02 · Botões só com ícone)
- Texto que cita botão diz o desenho ("use o botão de baixar"). Compartilhar = `ICONE_COMPARTILHAR`. (02 · Botões só com ícone)
- Nada de menu ⋯ (`MaisAcoes`) dentro de `og-lista` (`overflow:hidden` corta). O teste reprova. (02 · Press Kit)
- Botão de conversa no celular: "Conversa" EMPILHADO sob o ícone. (02 · Início / Revisão)
- Estilo da edição (`scw-cartoon.css`) só em pasta `edicao/`; nunca em `edicao-org.css`. (02 · Cartoon organização)
- Nomes dos três "publicar" vêm de `lib/nomesPublicacao.js`: Páginas das marcas · Liberação no site · Planejamento. Chaves de rota não mudam. (02 · Visão geral)
- Visão geral (22/12/2026): 1º quem espera resposta (`filaDeEspera`, uma linha por pessoa, espera mais longa primeiro), 2º o que decidir (cartões), 3º situação das marcas (esteira começa fechada), 4º atividade. Mensagens, candidaturas e respostas do site não se repetem como cartão. Atalhos do balcão só com `momentoEdicao` = durante. Sem sobretítulo nesta tela.
- Sugestões do público (25/12/2026): origem `sugestao` em `lib/respostas.js`, só em Contatos › Recebidos do site e só para quem tem `relatorio.ler` (sem a permissão o servidor devolve lista vazia, e zero seria mentira). Vem sem nome e sem e-mail: não tem status, triagem nem apagar (`organizacao_apagar_registro` não conhece a origem). `ler` separa as linhas dela do resto de `pesquisa_lovers`.
- Cartão da Visão geral: número = tamanho da lista que abre; sem permissão, não aparece; marca encerrada não conta; "Nada precisa da equipe agora" só depois de ler tudo. (02 · Visão geral)
- Falha de leitura nunca vira "tudo pronto" nem zeros. `conhecido: false` = não afirmar nada. (02 · Início e formulário)
- O "%" é "dos dados básicos", nunca "concluído". Texto ao participante diz "solicitação", nunca "pedido" (a chave de rota segue `pedidos`). (02 · Início / Revisão)
- Contagens da edição (`participaDaEdicao`, `lib/mesa.js`): `encerrado` fora dos totais. "Cadastro completo" é o STATUS, não `campos_faltando = 0`. (04 · Contagens)

## Histórico e Voltar
- `lib/historico.js` é o único dono do histórico; `history.pushState/back/go` fora dele reprova no teste. As cascas ouvem `historico.aoMudarEndereco`, não `popstate`. (02 · Voltar)
- Sair do item para a lista do mesmo lugar nunca empilha (`irPara(h, { fechar: true })`), senão o Voltar entra em laço. (02 · Voltar)
- `Folha` e `Confirmar` empilham entrada com o mesmo endereço; navegar com camada aberta primeiro as tira (`history.go(-k)`). (02 · Voltar)
- Tela nova com item no endereço: chamar `useNomeDaTela(vista, item, nome)`. (02 · Voltar)

## Cadastro e ficha da marca
- Publicação é dimensão separada da revisão; `publicacao` é derivada, `midia` e `fase_edicao` são CHECKs; lógica toda em `lib/publicacao.js`. (02 · Cartoon organização)
- A marca só salva; não existe "enviar". O gatilho `marca_alterou` chama `marca_concluir_cadastro`. Combo `aprovado` não volta à análise e fica com `alterado_apos_aprovacao`. (02 · A marca só salva)
- O aviso à organização dispara só quando a marca grava (`meu_participante()`); `org_salvar_*`, "Aplicar", importação, `pg_cron` e "Ver como" não disparam. Falha do aviso nunca derruba o salvamento. (02 · A marca só salva)
- Aviso "alterou o cadastro" lista só os NOMES dos campos, nunca o valor; catálogo no banco (`campo_alterado_marca`). Campo novo nele precisa de âncora em `FichaVisao.jsx` (`#fg-campo-<chave>`…). (02 · Aviso de alteração)
- Campo exibido na página pública tem que ter input no painel e gravar a coluna que `montar_publico_base` lê. (02 · Tudo que o site mostra)
- Selos legados de `participantes_itens` (`vegano`, `sem_gluten`, `sem_lactose`, `tem_substituicao`, `substituicao`) não se escrevem nem editam. (02 · Tudo que o site mostra)
- Declaração alimentar ausente = "Sem resposta", nunca "não contém"; a tela nunca pré-marca; desmarcar selo não grava "não". Leite (alergênico) ≠ lactose. (02 · Cadastro / v2)
- Troca: acréscimo vazio = não informado, `0` = sem custo; modalidades/unidades vazias = todas. Nome e 8 alergênicos obrigatórios; descrição opcional. (02 · Cadastro)
- Ingredientes não são exigidos (coluna continua). Descrições sem limite visível (teto técnico 5.000); nomes em 80. (04 · Ingredientes / Descrições)
- Endereço completo = rua, número, bairro, cidade, CEP (sem número: "S/N"); mesma regra em `pendencias_publicacao`, `pendenciasEdicao` e `/preencher`. (02 · Endereço)
- A marca não grava `lat/lng`. Localização conferida pela equipe (`org_verificar_coordenada`); ponto colado do Google Maps, sem geocodificação automática (OpenStreetMap erra em Natal). (02 · Endereço)
- WhatsApp da loja: um por unidade, preenchido = publicável. `participantes.telefone` (pessoal) é privado. (02 · A marca só salva)
- Unidade = `unidades` (permanente) + `participacao_unidades` (por edição); unidade de outra edição só como sugestão. INSERT vai sem `horario_festival` (sem grant) e o PATCH vem depois. (02 · Cadastro)
- Horário no festival (`horario_festival` jsonb `[{data,abre,fecha}]`): `[]` = não respondido; validado por `horario_festival_validar`. `frasesDeLinhas` (`src/edicao/dados/horarioFestival.js`) é a única que vira texto; `/preencher` tem cópia ES5 com teste de paridade. (02 · Cadastro)
- `unidades.horario_loja_texto` e `unidade_disponibilidade` são legado só de leitura. (02 · Cadastro)
- Combo `correcao_solicitada` fica aberta até a equipe decidir. Gravação só da equipe não conclui cadastro. (02 · A marca só salva)
- Valor do combo é da organização (`edicoes.valor_combo`); vendas em R$ só no relatório da organização, nunca no painel da marca. (01 · Fase 12; 04 · Vendas)
- Marca nunca escreve caminho de foto (`combo_foto_path` fora do grant) e não lê a tabela `vouchers`. (01 · Fases 5, 13)

## Link de preenchimento e preenchimento automático
- Envio do `/preencher` não grava no cadastro: vira `preenchimento_envios` `pendente`; a equipe aplica ou descarta (`org_preenchimento_decidir`). (02 · Link de preenchimento)
- Código no fragmento (`#`), nunca no servidor ou Referer; página `noindex`, `no-referrer`; trocar o link revoga o anterior. Prazo em `edicao_cronograma` (`preenchimento`). (02 · Link de preenchimento)
- Kit Typekit `ngx4uek` carrega pelo JS dentro do script único da página. (02 · v3)
- Preenchimento automático nasce DESLIGADO (`admin_config.preenchimento_automatico = false`); só o Wilker mexe na chave da API. `sistema_gravar_revisoes` nunca sobrescreve revisão manual. Nunca liberar `pode()` por papel de serviço. (04 · Preenchimento automático)

## Ficha, "Ver como" e pendências
- A ficha tem quatro vistas: Visão do participante, Comunicação, Histórico, Gestão. Não recriar aba por assunto nem "Resumo" de atalhos. Abrir a Visão não grava. `get_ficha_360` já contém `get_ficha_participacao`. (02 · Ficha geral)
- Pendências: uma chave estável por falta, regra em `pendenciasDaFicha` (não no banco). Cobrança por `org_avisar_marca` com `scw.silencioso`. (02 · Pendências)
- Foto recebida ≠ aprovada ≠ publicada. Logo da ficha é `contain` (`.fg-logo`), exceção ao `cover` de `.ui-logo`. (02 · Ficha geral)
- "Ver como participante" só com `acesso.gerir` e nada grava (fora de `RPC_LEITURA_MARCA` lança `modo_visualizacao`); nunca lê a senha; sem tempo real, tour, convite, marcar lido. Tela da marca que lê tabela nova entra em `org_ver_como_ler`. (02 · Ver como)

## Logos, fotos e arquivos
- Logos oficiais da Cartoon (26, `logos_marca.origem = 'acervo'`) conferidas pelo Wilker: não recriar nem questionar. Logo na marca só por vínculo confirmado. (02 · Logos; 01 · Fase 15)
- Vínculo com o acervo só com `participante_vinculos.status = 'confirmado'`; aprovar "alias" nunca vale como prova. (01 · Fase 12)
- Miniatura de logo: `logos_marca.mini` (WEBP 96×96, gerada pela equipe, `logo_definir_mini`). Prévia ≠ original: `arquivos.previa_path` (WEBP ≤ 960 px, `arquivo_definir_previa`). (02 · Logo / Prévia)
- Fotos do combo são LINK do Dropbox (`arquivos.url_externa`; exatamente um entre `path` e `url_externa`). Publicar sem avisar: inserir com `publicado_em` nulo e depois `update`. (04 · Fotos por LINK)
- Links dos combos (`vistas/LinksCombos.jsx`) é só leitura; a marca nunca vê os links das outras. (04 · Links)
- Arquivos: o botão só grava `arquivo_leitura` ("Li e confirmo a leitura") via `marca_confirmar_leitura`; arquivo substituído volta a pedir confirmação; leitura que falha = "Confirmação não verificada". (02 · Arquivos)
- Press Kit: "retirar" = `cancelado`, nada se apaga. (02 · Press Kit)

## Equipe
- Foto de perfil: `perfis.avatar_path` no bucket PRIVADO `equipe`; subida só na pasta do próprio JWT ou com `acesso.gerir`. Login, função e permissões não mudam em Meu perfil. (04 · Equipe)
- `get_notificacoes_org`, `ler_notificacoes_org`, `registrar_push_organizacao` aceitam qualquer membro (`membro_org`), inclusive Social media. (04 · Equipe)

## Tempo real
- Uma camada só: `painel-app/src/lib/sync/`. Domínios = vocabulário FECHADO (`sync/dominios.js`). Toda RPC chamada pelo painel tem que estar classificada (teste `painel-app-sincronizacao-ampliada`). (04 · Sincronização)
- `org_preenchimento(s)` são leituras de propósito (avisar faria laço). (04 · Sincronização)
- Canais privados: `scw:org`, `scw:social`, `scw:marcas`, `scw:marca:<id>`, `scw:pessoa:<uid>`; o navegador não publica; Social media não entra em `scw:org`. Sinal mínimo (`{d, r, t}`), nunca dado pessoal. (04 · Sincronização)
- Acesso COMPARTILHADO não tem canal: conferência a cada 45 s, nunca chamar de "tempo real". "Em tempo real" só após `phx_reply` ok de todos os canais. (04 · Sincronização)
- Tela nova: `useSincronizar([...], recarregarSilencioso)` e `useGuarda()()` antes de cada `await`; nada de `setInterval` de dados (teste reprova). Registro em edição: `useRegistroEditavel` + `<AvisoMudancaExterna/>`; o digitado nunca é trocado em silêncio. (04 · Sincronização)
- Laço de reentrada: uma reentrada pendente por canal; `phx_close`/`phx_error` com `join_ref` antigo é descartado (`lib/sync/tempoReal.js`). Painel travando: olhar primeiro a rajada de RPCs nos logs da API. (04 · Tempo real: laço)

## Vouchers, Balcão, QR, Opinião
- `vouchers.canal` = `fisico` | `virtual` (sem canal = impresso); `gerar_vouchers`/`destinar_vouchers` só olham impressos. Link do virtual usa `ORIGEM_PUBLICA` e só abre com `CARTOON_PUBLICA`. (04 · Vouchers virtuais)
- Ler QR ou digitar código só PREENCHE; a baixa é "Registrar uso" (`marca_usar_voucher`, exige conta da marca). Dar esse poder à organização é decisão do Wilker. (04 · Balcão)
- Não dar à marca poder sobre carimbo sem regra de produto. Pedido de presença com código vencido: organização decide, fora do "Aprovar todos"; nada da 2026.2 é anulado. (04 · Balcão / Pedidos)
- Operação › QR Codes é só leitura (`get_qr_resumo`); `qr_pontos`/`qr_leituras_hora` fechadas; sem domínio de sync. Peça nova de QR precisa do PNG (`scripts/qr-edicao.mjs --por-peca`). (04 · QR)
- Opinião da casa: `marca_minha_opiniao`/`marca_salvar_opiniao`; organização lê `org_opinioes_casas`; link `/opiniao/#<código>` usa `opiniao_ler`/`opiniao_salvar`. Interesse nunca é promessa de vaga. (02 · Sua opinião)

## Social media (`#social/…`)
- O painel não publica no Instagram, não guarda senha de rede e não fala com a Meta. (03)
- Etapas: `rascunho` · `aprovacao` · `pronto` · `publicado` (+ `cancelado`); `preparacao` é legado. Só `redes_confirmar` publica. (03)
- Aprovar exige `redes.aprovar` (só Administrador). Alterar conteúdo de APROVADO volta a "Aguardando aprovação" (`redes_rever_etapa`). Aprovação é da versão vista (`redes_travar`). (03)
- Arte de outra pessoa só `redes.gerir` substitui ou remove (`redes_exigir_dono`). `redes_salvar` recebe `versao` e só as chaves mudadas; fuso America/Fortaleza. (03)
- Verde `--scw-verde #22B573` é só do painel. Folhas `position:fixed` ficam FORA de `container-type`. `redes_json`: partir da definição viva do banco. (03)
- Biblioteca é por referência; pastas virtuais; só `arte` se apaga (arquivar/restaurar). Mudou `social_biblioteca`? Mude `social_item_disponivel`. `CORES_PASTA` = `social_pastas_cor_check`. (03)
- Nada se apaga (`removido_em`). Lembretes só 07h–22h de Fortaleza; push só com `admin_config.push_pessoal`. Download entrega o original. (03)
- Social media edita no combo só `combo_nome`, `combo_descricao`, `combo_proposta` e nome/descrição de componente; manda `p_esperado`. Preço, custos, tema, status e publicação são vetados. (03)

## Lacunas conhecidas
- Sem teste responsivo automatizado dos painéis; Realtime reconecta a cada 10 s no pior caso. (01 · Fase 8; 03)
- Checagem de SVG de logo só no navegador. `arquivo-url` não aceita `edicao-publico`. (01 · Fase 15; 02)
- Não chegam em tempo real: avaliações do público, "No site" para o social media, foto aprovada na Biblioteca. (04 · Cobertura)
