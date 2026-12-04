---
layout: page
title: Ferramentas
permalink: /pages/recursos/ferramentas/
description: >-
  Ferramentas e ligações para implementar e testar standards HL7 e FHIR:
  validadores, servidores de teste, terminologias, IHE e legislação em Portugal.
intro: Ferramentas, servidores de teste e referências para quem implementa interoperabilidade em saúde.
---

{% for seccao in site.data.ferramentas.seccoes %}
<section class="link-section" aria-labelledby="ferramentas-{{ forloop.index }}">
  <h2 id="ferramentas-{{ forloop.index }}">{{ seccao.titulo }}</h2>
  {% if seccao.nota %}<p class="link-section-note">{{ seccao.nota }}</p>{% endif %}
  <dl class="link-list">
    {% for link in seccao.links %}
    <div>
      <dt><a href="{{ link.url }}" target="_blank" rel="noopener noreferrer">{{ link.nome }}</a></dt>
      <dd>{{ link.descricao }}</dd>
    </div>
    {% endfor %}
  </dl>
</section>
{% endfor %}
