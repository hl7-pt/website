# TODO: antes de pôr o site em produção

Pontos em aberto. Os marcados com **[dados]** precisam de informação da direção; os outros podem ser feitos no código.

## Conteúdo em falta ou provisório

- [x] **[dados]** Links SharePoint para sócios (relatórios, atas AG, atas CF) em `socios` de `_data/documentos_publicos.yml` (07.12.2026). Falta testar numa janela anónima, com conta sem acesso, que aparece o pedido de acesso. Os 12 PDFs retirados continuam no histórico do git.
- [ ] **[dados]** Publicações de interoperabilidade (`pages/recursos/publicacoes-interoperabilidade.md`): três títulos sem link (guia de maturidade, boas práticas de governance, relatório anual). Confirmar se existem e pôr os links, ou apagar.
- [x] **[dados]** Direção (`_data/direcao.yml`): a lista "Executivo 21-23" é uma cópia do "Executivo 23-25" (só muda o primeiro nome). Pôr a composição real.
- [x] **[dados]** Direção: nas listas antigas, os cargos não dizem de que órgão são (aparecem três "Presidente"). Separar por Direção, Conselho Fiscal e Mesa da AG, ou acrescentar o órgão ao cargo.
- [x] **[dados]** LinkedIn em falta na Direção: Carlos Sousa, Tiago Costa, Joana Cunha, Sara Caçador, Bruno Moniz.
- [x] **[dados]** Email: Contactos usa `geral@hl7.pt`, a página OID usa `info@hl7.pt`. Confirmar o certo e uniformizar.
- [x] **[dados]** Especificações técnicas (`pages/recursos/especificacoes-tecnicas.md`): "Centro de terminologias ecossistemas português" não faz sentido. Reescrever a nota do IG Terminologias.
- [x] **[dados]** Documentos públicos: relatórios de contas e atas deixaram de estar no site (07.12.2026); os de 2023 em diante vão para o SharePoint de sócios, não para o site.
- [ ] **[dados]** Formação: a contagem de pessoas certificadas (dados de 2021) foi removida. Repor com números atuais, se interessar.

## Texto a rever

- [ ] **[dados]** Documentos públicos: os três documentos técnicos (e-MAIS, ET do RSE) não têm data, porque a única data conhecida é a do carregamento (21.07.2026). Acrescentar a data real a cada um. Confirmar também os títulos, escritos pelo agente a partir dos nomes dos ficheiros.
- [x] (07.12.2026: descrição já não fala em estatutos; o regulamento assinado está na página Regulamento interno) Documentos públicos: a descrição da página fala em "estatutos", mas a página não os tem, e o `assets/docs/publicos/Regulamento-HL7-20211026-v8_signed.pdf` não está listado. Acrescentar uma secção "Estatutos e regulamento" ou tirar "estatutos" da descrição.
- [ ] **[dados]** Especificações técnicas: indicar o estado de cada IG (rascunho, em votação, publicado) e o significado das siglas P5 e HLTSYS. Confirmar as descrições das etapas "Apreciação pública" e "Reconciliação", escritas pelo agente.
- [x] **[dados]** Vantagens e testemunhos (`pages/vantagens-testemunhos.md`): o texto é traduzido dos benefícios do HL7 International. Confirmar o que o HL7 Portugal oferece de facto (helpdesk e consultores, "informação de mercado", descontos "tipicamente 20% ou mais", acesso imediato aos standards, logótipo "Prestador de saúde com interoperabilidade") e reescrever com títulos curtos. No telemóvel, quatro títulos ocupam 3 a 4 linhas.
- [x] Confirmar o título da página inicial: "Saúde que fala a mesma língua." (encurtado para caber em 2 linhas).
- [ ] Ferramentas (`_data/ferramentas.yml`): rever as descrições, sobretudo as das ferramentas do HL7 Portugal (Validador v2, Nubilum, servidor FHIR com MCP, servidor de terminologias). Foram retiradas, por darem erro 404: test.fhir.org R3/R4, Trifolia e a página CPARM do CTC. Ver os links com `curl` de tempos a tempos.
- [x] Formação: os links para hl7.org usam `http://` e caminhos antigos (`training/index.cfm`). Verificar se ainda funcionam e passar a `https://`.
- [x] Documentos públicos: a coluna "Tipo" repete o mesmo valor em quase todas as tabelas. Avaliar se se remove.

## Imagens

- [x] Imagens do LinkedIn acrescentadas a 26.12.2026: Europe WGM, Boas Festas 2025, validador v2 atualizado, anonimizador (2 posts), «FHIR em 60 segundos» #01, Instagram e EU Health Data API.
- [ ] Posts ainda sem imagem, sem imagem disponível no Buffer: curso FHIR com desconto (2026-01-16), guia de identidade do utente (2026-02-26), 2026-06-11, 2026-10-12, 2026-10-24, 2026-12-09 (2 posts), 2026-12-14, 2026-12-16, os 12 posts de 2024-12-09 a 2025-09-16, e ainda 2021-11-14, 2022-02-10, 2023-12-27, 2024-03-26, 2024-05-02.

## Técnico

- [x] Links para o WordPress antigo: migração concluída; 28 URLs únicas e 31 ocorrências passaram para assets locais antes da mudança de domínio.
- [ ] `assets/images/wf-fhir-process.png` deixou de ser usada (o processo passou a HTML). Apagar (pedir OK antes).
- [ ] `assets/css/main.scss` não é servido: o `assets/css/main.css` estático sobrepõe-se no build. Apagar `main.scss` e `tokens.scss` ou passar a usar Sass (pedir OK antes).
- [ ] Domínio: `_config.yml` tem `url: https://hl7-pt.github.io`, mas a imagem de partilha (og) diz "hl7.pt". Decidir o domínio final e acertar `url`, o JSON-LD de `index.md` e a imagem `assets/images/og-default.png`.
- [x] Restos do carrossel antigo: código em `assets/js/main.js`, `tests/carousel.test.cjs` e `_data/carousel.yml` já não são usados. Apagar (OK dado pelo utilizador a 04.12.2026).
- [x] (excluídos do build a 07.12.2026, com os README de `assets/`; o texto continua desatualizado) `README.md` e `IMPLEMENTACAO.md` estão desatualizados (falam do carrossel na Intro e estão sem acentos) e são publicados no site, porque não estão no `exclude` do `_config.yml`. Acrescentá-los ao `exclude`.
- [ ] Testar o deploy no GitHub Actions com o plugin `_plugins/strip_emoji.rb`.
- [ ] Revisão final: percorrer todos os links do menu, rodapé e páginas em desktop e telemóvel.

## Auditoria de produção — registo de 05.12.2026

Consulta e testes realizados em **04.12.2026**; achados incorporados neste TODO em **05.12.2026**, por indicação do responsável. Os itens existentes acima foram preservados; as tabelas seguintes detalham evidência, prioridade e aceitação, incluindo os novos achados. Resultados HTTP são o snapshot de 04.12, não uma nova verificação de hoje.

Auditoria de 04.12.2026, sobre `hl7-pt/website` no commit `17debfc3b0ffbae5520f8814a1439b0046685917`. Este registo conserva os resultados da auditoria; não altera textos legais, dados institucionais ou deploy.

### Build e publicação

`bundle check` e `bundle exec jekyll build --destination <workspace>/work/website-build` passaram. O conector GitHub confirmou que o [run 17](https://github.com/hl7-pt/website/actions/runs/47376015476), do mesmo commit, terminou com sucesso. Isto resolve a dúvida sobre existir um build/deploy bem-sucedido deste SHA; não prova a migração de domínio nem que todos os recursos funcionem no destino final. O build local usou as gems disponíveis e Ruby local; o workflow usa Ruby 3.3.

O site **ainda precisa dos pontos P1 abaixo antes da mudança de domínio**. P1 = bloqueio de lançamento/migração; P2 = corrigir antes da revisão final; P3 = acabamento que pode ser planeado. Os responsáveis são propostas, não atribuições já acordadas.

### Links e URLs

Foram analisadas as **63 páginas HTML** geradas, ficheiros locais e fragmentos. Há **1 destino interno inexistente**, **1 href vazio** e **183 URLs externas únicas**. O inventário completo, com páginas de origem, está em WEBSITE-LINKS.csv (no pacote de revisão de 04.12.2026); os resultados estruturados estão em qa/website-static-audit.json (no pacote de revisão de 04.12.2026) e qa/website-external-links.json (no pacote de revisão de 04.12.2026).

O teste externo foi GET público, com redirects, sem autenticação nem submissão de formulários. Resultados: **124 HTTP 200; 10 HTTP 202; 3 HTTP 404; 4 HTTP 403; 2 HTTP 405; 12 HTTP 429; 23 HTTP 999; 1 HTTP 400; 3 falhas de transporte/DNS; 1 URL malformada rejeitada pelo curl**. HTTP 200 significa resposta HTTP, não certificação do conteúdo. Bloqueios 403/429/999, respostas 202 e falhas de transporte exigem confirmação manual; não foram classificados como links mortos. O 400 é um endpoint MCP, onde um GET sem sessão não é um teste de protocolo válido.

| Prioridade | Evidência | O que fazer | Aceitação / responsável proposto |
|---|---|---|---|
| ~~P1~~ feito 07.12.2026 (já não há links `wp-content` em posts nem páginas) | 34 URLs únicas para `www.hl7.pt/wp-content/`, distribuídas por 22 posts e `pages/recursos/apresentacoes.md` | Migrar PDFs/imagens necessários para assets locais e atualizar referências antes de substituir WordPress. Há 12 respostas 429 neste grupo; obter os originais a partir do acervo institucional. | Nenhum recurso necessário depende do WordPress a desativar; comparar ficheiros/checksums. Equipa web/acervo. |
| P1 | `_config.yml:7–8`, `index.md:15–16`: `baseurl` vazio e `url`/JSON-LD apontam à raiz `hl7-pt.github.io` | Decidir domínio final; configurar URL, base path, DNS/TLS e metadados. O workflow fornece base path do Pages, mas JSON-LD manual não acompanha isso. Não trocar o domínio automaticamente. | Canonical, OG, sitemap, feed e logótipo resolvem no domínio escolhido. Direção + equipa web. |
| ~~P1~~ substituído 07.12.2026 pelo link SharePoint (ver "Conteúdo em falta") | `pages/associacao.md:26–28`: três links para `https://drive.google.com/` | Obter URLs reais ou retirar temporariamente a secção. Verificar permissões em sessão de sócio e em sessão anónima. | Cada link abre a pasta certa e os documentos reservados não ficam públicos. Direção/gestor Drive. |
| P2 | `_posts/2021-11-14-compilacao-de-trabalhos-academicos-sobre-interoperabilidade.md:27`: `/pubs-interoperabilidade/` não existe no build | Criar redirect para recurso equivalente **depois de confirmar equivalência**, ou restaurar o destino. Não assumir que os três títulos provisórios da página atual são o mesmo acervo. | Link e bookmarks antigos abrem a compilação real. Equipa web + responsável científico. |
| ~~P2~~ feito 07.12.2026 | `_posts/2022-05-28-gravacao-do-webinar-hl7-portugal-semantica-clinica-para-nao-clinicos.md:21`: `[embed]<https://youtu.be/PT5gdRXlMps[/embed>]` | Remover resíduos do shortcode WordPress e usar ligação válida `https://youtu.be/PT5gdRXlMps` ou embed acessível. | Link abre o vídeo esperado e não mostra shortcode. Equipa web. |
| ~~P2~~ feito 07.12.2026 | `_data/direcao.yml:114` e `pages/direcao.md:83`: LinkedIn vazio de Fernando Zenha gera `href=""` porque Liquid considera string vazia verdadeira | Testar valor contra `blank` antes de criar a âncora; preencher URL apenas se confirmada. | Não há href vazio na Direção. Equipa web. |
| ~~P2~~ feito 07.12.2026 | `pages/recursos/oid.md:241`: `http://www.alvestrand.no/objectid/` respondeu 404 | Confirmar destino atual no site do autor e substituir ou remover a referência. | Destino revisto, HTTP válido e conteúdo pertinente. Editor técnico. |
| P2 | Post `2022-11-03-ultima-sessao-dos-hof-teve-lugar-em-lisboa-a-27-de-outubro` → `https://www.hospitalsonfhir.eu/presentations`, HTTP 404 | Localizar apresentação no arquivo oficial ou assinalar como ligação histórica indisponível. | Link funcional ou indicação editorial explícita. Editor de notícias. |
| P2 | Post SESARAM → `https://www.jm-madeira.pt/regiao/ver/188435/SESARAM_vence_Premio_de_Interoperabilidade_a_Nivel_Europeu`, HTTP 404 | Procurar URL nova na publicação original; preservar título/data do post. | Referência acessível ou indisponibilidade documentada. Editor de notícias. |
| P2 | `pages/recursos/oid.md`: oid-info.com resetou ligação, www.oid-info.com sem DNS; justica.gov.pt resposta vazia | Confirmar em navegador antes de alterar/remover. Preferir registos oficiais acessíveis para referências OID. | Revisão humana dos três casos registada. Editor técnico. |
| P2 | `pages/recursos/ferramentas` e OID: LOINC/HIMSS/IHE/Confluence bloqueiam o teste (403/405) | Verificar manualmente em navegador normal; não substituir por fontes secundárias apenas por bloqueio ao crawler. | Cada destino validado e descrições corretas. Editor técnico. |
| P2 | Formulários Google, newsletter e WhatsApp respondem ao GET; não foram submetidos | Testar inscrição/consentimento, submissão, receção e tratamento com identidade de teste autorizada; testar convite WhatsApp. | Fluxos completos confirmados, sem contaminar listas reais. Direção/operações. |
| P3 | Referências HTTP em OID e notícias históricas | Substituir por HTTPS onde houver destino equivalente verificado; não alterar canonical FHIR por pesquisa/substituição global. | Sem downgrades desnecessários; contexto histórico preservado. Equipa web. |

As 11 ligações de guias GitHub Pages presentes no website, incluindo ADR, obs, core e portal webroot, responderam **200**. A auditoria não encontrou motivo HTTP para as remover.

### Layout, navegação e acessibilidade

O Chrome isolado percorreu todas as páginas a **1440 e 390 px**: **126 verificações**, sem exceções JavaScript capturadas. A segunda passagem, com assets corretamente servidos na raiz, é a evidência válida; a passagem inicial com CSS fora da raiz foi descartada. Há **1 overflow a desktop**, na página OID (`scrollWidth 1459 > innerWidth 1440`). A 390 px não houve overflow de página nos pontos medidos. O menu móvel abriu e passou `aria-expanded` a `true`; o skip link recebeu foco visível. Evidência: qa/website-browser-audit.json (no pacote de revisão de 04.12.2026), qa/website-details.json (no pacote de revisão de 04.12.2026).

| Prioridade | Evidência | Alteração proposta / aceitação |
|---|---|---|
| ~~P2~~ feito 07.12.2026 | OID, segundo exemplo de código CDA em `pages/recursos/oid.md` (linha extensa `<id ...>`), caixa até x=1459 | Conter overflow no bloco `pre` ou quebrar linha preservando significado; `scrollWidth <= innerWidth` a 1440, 1024, 768 e 390. |
| ~~P2~~ feito 07.12.2026 | `_posts/2022-10-26-gravacao-ja-disponivel.md:19` contém h1 próprio além do título do layout | Passar esse título interno a h2 ou parágrafo apropriado; um único h1 no HTML final. |
| P2 | Uma imagem WordPress falhou numa passagem no navegador na notícia do webinar ByMe (20 de outubro), `.../2022/10/Capturar-1.jpg`; carregou na repetição final | Migrar original local e confirmar imagem real em navegador. Comportamento intermitente não demonstra ausência definitiva no servidor; a passagem final não registou imagens partidas. |
| P3 | Fotos da Direção e miniaturas de notícias têm `alt=""` | Não são automaticamente erros: o nome/título adjacente pode tornar a imagem redundante. Rever semanticamente; descrever só imagens informativas que acrescentam conteúdo. Evitar duplicar nomes no leitor de ecrã. |
| P2 | Menus de desktop usam submenus; nesta ronda foi confirmado menu móvel e foco inicial, não toda a sequência de teclado/leitor de ecrã | Percorrer todos os submenus com Tab/Shift+Tab, foco visível, touch e leitor de ecrã antes do lançamento. Não há certificação WCAG nesta auditoria. |

Capturas revistas: home desktop (no pacote de revisão de 04.12.2026), home móvel (no pacote de revisão de 04.12.2026), Direção (no pacote de revisão de 04.12.2026), OID desktop (no pacote de revisão de 04.12.2026). Também existem capturas de Contactos e Especificações em `qa/`.

### Conteúdo, erros e gralhas

| Prioridade | Local | O que falta / proposta |
|---|---|---|
| P1 | `pages/recursos/publicacoes-interoperabilidade.md:12–14` | Três títulos sem links nem evidência de existência (maturidade hospitalar, governance, relatório anual). Confirmar publicações reais e fontes ou retirar a lista provisória. |
| ~~P2~~ resolvido 07.12.2026 (relatórios e atas só no SharePoint) | `_data/documentos_publicos.yml` | Último relatório de atividades/contas listado é 2022; falta ata AG11 e documentos de 2023 em diante. Direção deve confirmar disponibilidade, sem inventar relatórios. |
| P2 | `pages/documentos-publicos.md:7` | Descrição promete estatutos, que não estão listados. Regulamento PDF existe mas não é listado. Acrescentar documentos confirmados ou ajustar descrição; não equiparar estatutos a regulamento. |
| P2 | Documentos técnicos e processo de publicação | Confirmar títulos/datas dos PDFs e descrições de apreciação pública/reconciliação; definir P5/HLTSYS e estado editorial dos IGs. São decisões institucionais, não inferíveis de package-list. |
| ~~P2~~ 07.12.2026: data passou a 09.12.2026 (ficheiro `2026-12-09-lancamento-do-site.md`). Jekyll não publica posts com data futura: é preciso um build no dia 09.12 ou depois | `_posts/2026-12-03-lancamento-do-site.md:3–4,17` | Nome do ficheiro diz dezembro, mas data e revisão dizem **21.07.2026**, e texto anuncia “Hoje lançamos”. Confirmar data e se a notícia deve existir antes do lançamento. Jekyll usa a data do front matter, por isso aparece em julho. |
| P3 (não alterado: texto de post importado, regra do CLAUDE.md) | `_posts/2021-03-20-eleicoes-e-assembleia-geral.md:19` | “um assembleia geral” → “uma assembleia geral”. A data do texto (23.03) é posterior ao nome do ficheiro (20.03): confirmar cronologia, sem a reescrever por suposição. |
| ~~P3~~ já resolvido | `pages/contactos.md:6` | Metadescrição promete formulário de pedido de informação, mas página oferece apenas email. Retirar promessa ou acrescentar formulário aprovado. |
| ~~P3~~ feito 07.12.2026 | `pages/recursos/apresentacoes.md:39` | “(English)” → “(inglês)” nas legendas editoriais. Preservar títulos originais das apresentações. |
| P3 | OID | “International Telecommunications Union” → nome oficial “International Telecommunication Union”; avaliar “exemplo recente” sem data e uniformizar datas da tabela. Confirmar tecnicamente atribuições das autoridades nas linhas ICD; não corrigir terminologias por intuição. |
| P3 | Notícias históricas e legais | Há “da HL7 Portugal”, “100€”, “Maio”, etc. Posts importados e textos legais têm regra de preservação; não são alvo de substituição automática. Registar revisão editorial se autorizada. |
| ~~P2~~ feito 07.12.2026 | `pages/privacy-notice.md:11,28,32` | Título interno “Privacy Notice” e contacto `info@hl7.pt`, diferente de `geral@hl7.pt` nas outras páginas. Pode ser intencional; responsável institucional deve validar adequação aos formulários/newsletter e contactos. Texto legal não foi editado, nem foi emitido parecer jurídico. |
| P3 | `TODO.md`, secção Imagens | Completar imagens dos posts quando os originais/licenças estiverem disponíveis; não usar fotografias inventadas como evidência de eventos. Confirmar o título da homepage já escolhido. |

### Ficheiros publicados e manutenção

| Prioridade | Evidência | O que fazer / aceitação |
|---|---|---|
| ~~P2~~ feito 07.12.2026 | Build contém `README.md`, `IMPLEMENTACAO.md`, `assets/docs/publicos/README.md` e `assets/images/socios/README.md` | Excluir documentação interna do artefacto público; atualizar docs que ainda falam do carrossel. Confirmar quais README são realmente para publicar. |
| P2 | `assets/css/main.css` e `main.scss` produzem o mesmo destino | Escolher fonte de CSS e eliminar a colisão mediante aprovação; verificar conteúdo de `main.css` gerado. Não foi removido nenhum ficheiro. |
| P3 | `assets/images/wf-fhir-process.png` sem uso, já registado no TODO | Remover só após aprovação para limpeza; não bloqueia funcionamento. |
| P1 | Migração WordPress → site estático | Preparar mapa de URLs antigas e redirects/arquivo (posts, `/wp-content`, OID, recursos), backup e rollback do site anterior. Sem testar o destino final e os redirects não há prova de migração concluída. |

### Ordem de resolução proposta

1. Direção confirma domínio, documentos reservados/públicos, publicações e notícia de lançamento.
2. Equipa web migra assets WordPress, define mapa de redirects e corrige destinos malformados/vazios/404 confirmados.
3. Corrige overflow OID, hierarquia de título, metadados e ficheiros indevidamente publicados.
4. Executa build no destino final, navegação desktop/móvel/teclado e testes completos de inscrição/newsletter com destinatário autorizado.
5. Revê os resultados e aprova a publicação. O sucesso do build não substitui estas verificações.

## Adesão e comunidade — 05.12.2026

Os destinos do site são geridos em `_data/community.yml`. O campo `validado` substitui `atual` depois do ensaio. A página Contactos reúne adesão, newsletter e WhatsApp.

- [ ] **Adesão:** CRM-03 (`eP5yn3TwBj36QcMa`) confirmado inativo. Validar URL de produção fornecido pelo Form Trigger, indicação de privacidade, proteção contra abuso e permissões Twenty. Ensaiar com identidade fictícia a reutilização de Pessoa, criação de Candidatura RECEBIDA e ligação à tarefa da direção. Testar reenvio e confirmar que não duplica candidaturas nem atribui estatuto de sócio. Só depois trocar o link Google Forms pelo CRM-03.
  - Revisão de 07.12.2026: o workflow não está publicado e o URL será `<host n8n>/form/candidatura-socio`. Feito em 07.12.2026: o título passou a "sócio"; a declaração diz "Li o regulamento interno e a política de privacidade" e tem ligações para `hl7.pt/pages/…` (trocar se o domínio final for outro; os estatutos não estão no site); foi acrescentado um honeypot (campo escondido `website` e nó «Filtro anti-spam»), e a execução 58, de teste, confirmou que um pedido com o campo preenchido para antes do Twenty. Falta: (4) decidido: cada reenvio cria uma Candidatura nova, mas a Pessoa não se duplica e o estatuto de sócio nunca é atribuído automaticamente; o ensaio passa a confirmar isto; (6) a configurar: limite de pedidos por IP no proxy à frente do n8n (por exemplo, 5 por hora em `/form/candidatura-socio`); saber primeiro onde o n8n está alojado; (5) risco aceite: o número CAND é calculado por leitura seguida de escrita, por isso duas submissões em simultâneo podem receber o mesmo número.
  - Ensaio de 07.12.2026, execuções 59 e 60 em modo manual: o primeiro envio criou a Pessoa (NAO_ASSOCIADO), a CAND-2026-001 RECEBIDA e a tarefa ligada; o reenvio, com o email em maiúsculas e um espaço no fim, reutilizou a mesma Pessoa e criou a CAND-2026-002; nenhum registo ficou com sócio atribuído. Os registos de teste foram apagados no Twenty (soft delete, ficam no lixo). O proxy em `crm.hl7.pt` é nginx 1.26.3 em Ubuntu, provavelmente o mesmo servidor do n8n. Publicado a 07.12.2026 e já em `adesao.validado`. Falta: limite de pedidos por IP (`limit_req` no nginx). O n8n responde 401 a clientes sem user-agent de browser (`ignoreBots`), mas é o comportamento esperado. As mensagens do próprio n8n ("This field is required", "Select an option", "Form Submitted") ficam em inglês; ver se o n8n permite traduzi-las.
- [ ] **SharePoint sócios:** contas pessoais (hotmail/live) recebem AADSTS50020, porque não existem no tenant e as ligações "Pessoas com acesso existente" não deixam pedir acesso. É preciso decidir: partilhar cada pasta com pessoas específicas (convidado por email, com código de acesso único) ou adicionar os sócios como convidados no Entra. Decidido em 07.12.2026: pedido pelo formulário CRM-06 (`https://n8n.hl7.pt/form/acesso-socios`, publicado e testado nas execuções 61 e 62), que cria uma tarefa no Twenty; a direção partilha as 3 pastas com o email ("Pessoas específicas"). O link está em `community.acesso_socios` e nas páginas Associação e Documentos públicos. Falta: ver as páginas a 1440px e 390px; confirmar que a partilha externa e o código por email estão ativos no tenant; o limite por IP no nginx também deve cobrir `/form/acesso-socios`.
- [ ] **Newsletter:** lista Brevo «HL7 Newsletter» ID 5 confirmada. Obter URL de um formulário alojado no Brevo ligado à lista 5. Ensaiar confirmação, preferências e cancelamento. Confirmar retenção do consentimento e o plano de transição Mailchimp antes da troca. O CRM-02 espelha os contactos/preferências para Twenty quando habilitado e validado; o CRM-00 é a importação inicial e não recebe submissões do site. Validar acesso a Ligações Brevo e ensaiar o percurso real.
  - Revisão de 07.12.2026: o formulário Brevo «Newsletter HL7 Portugal» (`6b144afe8bd3ee7b73a03fed`, de subscrição) já existe. A lista 5 tem 152 subscritores. A API não devolve o URL público nem a lista de destino, por isso é preciso copiá-los da interface do Brevo (Partilhar → ligação). Os workflows CRM-00, CRM-01, CRM-02, CRM-04 e CRM-05 estão todos inativos. Até o CRM-02 ser ativado, as subscrições novas ficam só no Brevo, sem chegarem ao Twenty. O link do formulário já está em `newsletter.validado`; o texto foi revisto em PT-PT e tem nome e apelido opcionais.
  - [ ] As ligações para a política de privacidade (formulário Brevo, `www.hl7.pt/…`) e para o regulamento interno (CRM-03, `hl7.pt/…`) dão hoje 404, porque `hl7.pt` redireciona para `www.hl7.pt`, onde ainda está o WordPress. Só funcionam quando o site novo estiver nesse domínio; se o domínio final for outro, é preciso trocá-las nos dois formulários.
- [ ] **WhatsApp:** confirmar com o administrador que o convite atual abre o grupo correto e que pode ficar público. É uma ligação direta ao grupo, sem entrada de dados no CRM.

## Migração de ficheiros WordPress — 05.12.2026

Concluída a migração dos recursos WordPress usados pelo site:

- 28 URLs únicas/31 ocorrências migradas.
- 17 imagens em `assets/images/posts/` com o prefixo `wp-AAAA-MM-`.
- 11 PDFs em `assets/docs/apresentacoes/`.
- Verificação por checksum e build concluída.
