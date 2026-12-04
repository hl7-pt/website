---
layout: page
title: Documentos públicos
permalink: /pages/documentos-publicos/
description: >-
  Documentos públicos do HL7 Portugal: atas de assembleia, relatórios de
  atividade, estatutos e demais materiais produzidos pela associação.
intro: Relatórios, atas e pareceres do HL7 Portugal.
---

{% for secao in site.data.documentos_publicos.secoes %}
<section class="link-section" aria-labelledby="docs-{{ forloop.index }}">
  <h2 id="docs-{{ forloop.index }}">{{ secao.titulo }}</h2>
  <p class="link-section-note">{{ secao.descricao }}</p>
  <ul class="doc-list">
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
