---
layout: page
title: Documentos públicos
permalink: /pages/documentos-publicos/
description: >-
  Documentos públicos do HL7 Portugal: convocatórias das assembleias gerais
  e documentos técnicos. Relatórios e atas estão disponíveis para sócios.
intro: Convocatórias e documentos técnicos do HL7 Portugal.
---

{% for secao in site.data.documentos_publicos.secoes %}
<section class="link-section" aria-labelledby="docs-{{ forloop.index }}">
  <h2 id="docs-{{ forloop.index }}">{{ secao.titulo }}</h2>
  <p class="link-section-note">{{ secao.descricao }}</p>
  <ul class="doc-list">
    {% if secao.convocatorias %}
    {% assign chaves = "" | split: "" %}
    {% for f in site.static_files %}
      {% if f.path contains '/assets/docs/publicos/AG-' and f.name contains '-convocatoria' and f.extname == '.pdf' %}
        {% assign partes = f.name | split: '-' %}
        {% assign numero = partes[1] | prepend: '0000' | slice: -4, 4 %}
        {% assign chave = numero | append: '|' | append: f.path | append: '|' | append: partes[1] | append: '|' | append: partes[2] %}
        {% assign chaves = chaves | push: chave %}
      {% endif %}
    {% endfor %}
    {% assign chaves = chaves | sort | reverse %}
    {% for chave in chaves %}
      {% assign c = chave | split: '|' %}
      {% assign d = c[3] %}
    <li>
      <a class="doc-title" href="{{ c[1] | relative_url }}" target="_blank" rel="noopener noreferrer">Convocatória da assembleia geral n.º {{ c[2] }} <span class="doc-format">(PDF)</span></a>
      <span class="doc-date">{{ d | slice: 6, 2 }}.{{ d | slice: 4, 2 }}.{{ d | slice: 0, 4 }}</span>
    </li>
    {% endfor %}
    {% endif %}
    {% for doc in secao.documentos %}
    <li>
      {% if doc.anexos %}
        <span class="doc-title">{{ doc.titulo }}</span>
      {% else %}
        <a class="doc-title" href="{{ doc.link | relative_url }}" target="_blank" rel="noopener noreferrer">{{ doc.titulo }} <span class="doc-format">(PDF)</span></a>
      {% endif %}
      {% if doc.data %}<span class="doc-date">{{ doc.data | date: '%d.%m.%Y' }}</span>{% endif %}
      {% if doc.anexos %}
      <span class="doc-attachments">
        {% for anexo in doc.anexos %}<a href="{{ anexo.link | relative_url }}" target="_blank" rel="noopener noreferrer">{{ anexo.nome }} <span class="doc-format">(PDF)</span></a>{% endfor %}
      </span>
      {% endif %}
    </li>
    {% endfor %}
  </ul>
</section>
{% endfor %}

<section class="link-section" aria-labelledby="docs-socios">
  <h2 id="docs-socios">Documentos para sócios</h2>
  <p class="link-section-note">Disponíveis apenas para sócios, no SharePoint do HL7 Portugal. Se não tiver acesso, <a href="{{ site.data.community.acesso_socios | escape }}" target="_blank" rel="noopener noreferrer">peça acesso aos documentos de sócios</a>: receberá um convite no email que indicar.</p>
  <ul class="doc-list">
    {% for pasta in site.data.documentos_publicos.socios %}
    <li><a class="doc-title" href="{{ pasta.link | escape }}" target="_blank" rel="noopener noreferrer">{{ pasta.nome }} <span class="doc-format">(SharePoint)</span></a></li>
    {% endfor %}
  </ul>
  <p>Ainda não é sócio? Consulte a página <a href="{{ '/pages/associacao/' | relative_url }}">Associação</a>.</p>
</section>
