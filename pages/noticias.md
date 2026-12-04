---
layout: page
title: Notícias
permalink: /pages/noticias/
description: >-
  Últimas notícias, eventos, webinars e atualizações do HL7 Portugal:
  novidades sobre interoperabilidade em saúde e standards HL7 e FHIR.
intro: Novidades, eventos e atualizações da associação.
---

<ol class="news-list news-list-full">
  {% for post in site.posts %}
    <li class="news-item{% if post.image %} has-image{% endif %}">
      <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%d.%m.%Y' }}</time>
      <div class="news-body">
        <h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
        {% if post.excerpt %}<p>{{ post.excerpt | strip_html | strip_emoji | truncate: 170 }}</p>{% endif %}
      </div>
      {% if post.image %}<img src="{{ post.image | relative_url }}" alt="" loading="lazy">{% endif %}
    </li>
  {% endfor %}
</ol>
