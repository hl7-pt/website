# TODO: antes de pôr o site em produção

Pontos em aberto. Os marcados com **[dados]** precisam de informação da direção; os outros podem ser feitos no código.

## Conteúdo em falta ou provisório

- [ ] **[dados]** Área de sócios (`pages/associacao.md`): os três links "Documentos para sócios" apontam para `https://drive.google.com/` genérico. Substituir pelos links reais das pastas, ou esconder a secção até lá.
- [ ] **[dados]** Publicações de interoperabilidade (`pages/recursos/publicacoes-interoperabilidade.md`): três títulos sem link (guia de maturidade, boas práticas de governance, relatório anual). Confirmar se existem e pôr os links, ou apagar.
- [x] **[dados]** Direção (`_data/direcao.yml`): a lista "Executivo 21-23" é uma cópia do "Executivo 23-25" (só muda o primeiro nome). Pôr a composição real.
- [x] **[dados]** Direção: nas listas antigas, os cargos não dizem de que órgão são (aparecem três "Presidente"). Separar por Direção, Conselho Fiscal e Mesa da AG, ou acrescentar o órgão ao cargo.
- [x] **[dados]** LinkedIn em falta na Direção: Carlos Sousa, Tiago Costa, Joana Cunha, Sara Caçador, Bruno Moniz.
- [x] **[dados]** Email: Contactos usa `geral@hl7.pt`, a página OID usa `info@hl7.pt`. Confirmar o certo e uniformizar.
- [x] **[dados]** Especificações técnicas (`pages/recursos/especificacoes-tecnicas.md`): "Centro de terminologias ecossistemas português" não faz sentido. Reescrever a nota do IG Terminologias.
- [ ] **[dados]** Documentos públicos (`_data/documentos_publicos.yml`): o último Relatório de Atividades e Contas é o de 2022, e a AG 11 não tem ata. Acrescentar os documentos de 2023 em diante.
- [ ] **[dados]** Formação: a contagem de pessoas certificadas (dados de 2021) foi removida. Repor com números atuais, se interessar.

## Texto a rever

- [ ] **[dados]** Documentos públicos: os três documentos técnicos (e-MAIS, ET do RSE) não têm data, porque a única data conhecida é a do carregamento (21.07.2026). Acrescentar a data real a cada um. Confirmar também os títulos, escritos pelo agente a partir dos nomes dos ficheiros.
- [ ] Documentos públicos: a descrição da página fala em "estatutos", mas a página não os tem, e o `assets/docs/publicos/Regulamento-HL7-20211026-v8_signed.pdf` não está listado. Acrescentar uma secção "Estatutos e regulamento" ou tirar "estatutos" da descrição.
- [ ] **[dados]** Especificações técnicas: indicar o estado de cada IG (rascunho, em votação, publicado) e o significado das siglas P5 e HLTSYS. Confirmar as descrições das etapas "Apreciação pública" e "Reconciliação", escritas pelo agente.
- [x] **[dados]** Vantagens e testemunhos (`pages/vantagens-testemunhos.md`): o texto é traduzido dos benefícios do HL7 International. Confirmar o que o HL7 Portugal oferece de facto (helpdesk e consultores, "informação de mercado", descontos "tipicamente 20% ou mais", acesso imediato aos standards, logótipo "Prestador de saúde com interoperabilidade") e reescrever com títulos curtos. No telemóvel, quatro títulos ocupam 3 a 4 linhas.
- [ ] Confirmar o título da página inicial: "Saúde que fala a mesma língua." (encurtado para caber em 2 linhas).
- [ ] Ferramentas (`_data/ferramentas.yml`): rever as descrições, sobretudo as das ferramentas do HL7 Portugal (Validador v2, Nubilum, servidor FHIR com MCP, servidor de terminologias). Foram retiradas, por darem erro 404: test.fhir.org R3/R4, Trifolia e a página CPARM do CTC. Ver os links com `curl` de tempos a tempos.
- [x] Formação: os links para hl7.org usam `http://` e caminhos antigos (`training/index.cfm`). Verificar se ainda funcionam e passar a `https://`.
- [x] Documentos públicos: a coluna "Tipo" repete o mesmo valor em quase todas as tabelas. Avaliar se se remove.

## Imagens

- [ ] Faltam imagens nos posts de dezembro de 2025 a fevereiro de 2026 (vêm do LinkedIn): Europe WGM, Boas Festas 2025, validador v2 atualizado, curso FHIR com desconto, anonimizador (2 posts), guia de identidade do utente. Para as descarregar é preciso permitir downloads automáticos de linkedin.com no Chrome. Outros posts sem imagem: 2021-11-14, 2022-02-10, 2023-12-27, 2024-03-26, 2024-05-02, 2026-06-11, 2026-10-12, 2026-10-24, 2026-12-03.

## Técnico

- [ ] Links para o WordPress antigo: 22 posts e `pages/recursos/apresentacoes.md` têm 34 links para `www.hl7.pt/wp-content/` (PDFs e imagens). Deixam de abrir quando este site substituir o WordPress em hl7.pt. Copiar os ficheiros para `assets/` e trocar os links antes da mudança de domínio.
- [ ] `assets/images/wf-fhir-process.png` deixou de ser usada (o processo passou a HTML). Apagar (pedir OK antes).
- [ ] `assets/css/main.scss` não é servido: o `assets/css/main.css` estático sobrepõe-se no build. Apagar `main.scss` e `tokens.scss` ou passar a usar Sass (pedir OK antes).
- [ ] Domínio: `_config.yml` tem `url: https://hl7-pt.github.io`, mas a imagem de partilha (og) diz "hl7.pt". Decidir o domínio final e acertar `url`, o JSON-LD de `index.md` e a imagem `assets/images/og-default.png`.
- [x] Restos do carrossel antigo: código em `assets/js/main.js`, `tests/carousel.test.cjs` e `_data/carousel.yml` já não são usados. Apagar (OK dado pelo utilizador a 04.12.2026).
- [ ] `README.md` e `IMPLEMENTACAO.md` estão desatualizados (falam do carrossel na Intro e estão sem acentos) e são publicados no site, porque não estão no `exclude` do `_config.yml`. Acrescentá-los ao `exclude`.
- [ ] Testar o deploy no GitHub Actions com o plugin `_plugins/strip_emoji.rb`.
- [ ] Revisão final: percorrer todos os links do menu, rodapé e páginas em desktop e telemóvel.
