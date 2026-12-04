---
layout: page
title: Especificações técnicas
permalink: /pages/recursos/especificacoes-tecnicas/
description: >-
  Guias de implementação HL7, especificações técnicas e processo de publicação
  de standards pelo HL7 Portugal.
intro: Guias de implementação em desenvolvimento e processo de publicação de especificações do HL7 Portugal.
igs:
  - nome: Reações adversas e alergias
    descricao: Notificação de alergias, intolerâncias e potenciais reações adversas a medicamentos.
    repo: hl7-pt/adr-ig
    site: adr-ig
  - nome: Notícia de nascimento
    descricao: Notificação da notícia de nascimento.
    repo: hl7-pt/obs-neonat-ig
    site: obs-neonat-ig
  - nome: Saúde comunitária
    parceiro: P5
    repo: hl7-pt/community-health-ig
    site: community-health-ig
  - nome: Gestão de doenças respiratórias
    parceiro: FMUP
    repo: hl7-pt/resp-ig
    site: resp-ig
  - nome: Core português
    repo: hl7-pt/core
    site: core
  - nome: ET RSE em formato IG
    repo: hl7-pt/draft-et-rse
  - nome: PEM-H em formato IG
    repo: hl7-pt/pem-h
    site: pem-h
  - nome: Reabilitação pulmonar
    parceiro: FMUP
    repo: hl7-pt/pulmonar-rehab
    site: pulmonar-rehab
  - nome: Visita do utente
    parceiro: HLTSYS
    descricao: Orientações para implementar o processo de episódio do utente.
    repo: hl7-pt/workflow-ep-ig
    site: workflow-ep-ig
  - nome: Terminologias
    descricao: CodeSystems e ValueSets das terminologias usadas em Portugal.
    repo: hl7-pt/terminologias
    site: terminologias
etapas:
  - titulo: Aprovação do projeto
    texto: Qualquer sócio pode propor um projeto. O Comité Técnico aprova, rejeita ou pede mais informação.
  - titulo: Desenvolvimento
    texto: O projeto é criado e documentado no GitHub do HL7 Portugal.
  - titulo: Apreciação pública
    texto: A especificação fica aberta a comentários.
  - titulo: Reconciliação
    texto: Os comentários recebidos são analisados e resolvidos.
  - titulo: Votação de publicação
    texto: Os sócios votam a favor, contra (com comentários) ou abstêm-se.
  - titulo: Publicação
    texto: A especificação aprovada é publicada no repositório de publicações do HL7 Portugal.
---

<section class="link-section" aria-labelledby="igs">
  <h2 id="igs">Guias de implementação em desenvolvimento</h2>
  <p class="link-section-note">Os guias são desenvolvidos no GitHub. Cada alteração atualiza automaticamente o site do guia, para que possa ser revisto.</p>
  <dl class="link-list">
    {% for ig in page.igs %}
    <div>
      <dt>{{ ig.nome }}{% if ig.parceiro %} <span class="ig-partner">{{ ig.parceiro }}</span>{% endif %}</dt>
      {% if ig.descricao %}<dd>{{ ig.descricao }}</dd>{% endif %}
      <dd class="ig-links">
        {% if ig.site %}<a href="https://hl7-pt.github.io/{{ ig.site }}/" target="_blank" rel="noopener noreferrer">Ver guia</a>{% endif %}
        <a href="https://github.com/{{ ig.repo }}" target="_blank" rel="noopener noreferrer">Código no GitHub</a>
      </dd>
    </div>
    {% endfor %}
  </dl>
</section>

<section class="link-section" aria-labelledby="publicacao">
  <h2 id="publicacao">Como se publica uma especificação</h2>
  <p class="link-section-note">O HL7 Portugal cria especificações em dois âmbitos. As de projeto nascem num contexto específico, normalmente por iniciativa de outra entidade; o HL7 Portugal pode revê-las e ajudar a divulgá-las. As nacionais são criadas e promovidas pelo HL7 Portugal para responder a necessidades nacionais.</p>
  <ol class="process-steps">
    {% for etapa in page.etapas %}
    <li>
      <span class="process-step-number" aria-hidden="true">{{ forloop.index }}</span>
      <h3>{{ etapa.titulo }}</h3>
      <p>{{ etapa.texto }}</p>
    </li>
    {% endfor %}
  </ol>
</section>
