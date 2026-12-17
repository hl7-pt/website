---
layout: default
title: Início
description: >-
  HL7 Portugal é a associação que apoia a comunidade de interoperabilidade em
  saúde em Portugal, promovendo os standards HL7 e FHIR através de formação,
  eventos e recursos técnicos.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "HL7 Portugal",
  "url": "https://hl7-pt.github.io",
  "logo": "https://hl7-pt.github.io/assets/images/affiliate.png",
  "description": "Associação portuguesa dedicada à interoperabilidade em saúde com standards abertos HL7 e FHIR.",
  "email": "geral@hl7.pt",
  "sameAs": [
    "https://www.linkedin.com/company/hl7portugal",
    "https://www.instagram.com/hl7_portugal/"
  ]
}
</script>

{% assign cta_socio = site.data.index_ctas | where: "destaque", true | first %}
{% assign cta_outros = site.data.index_ctas | where_exp: "c", "c.destaque != true" %}
{% assign quota_estudante = site.data.anuidades | where: "tipo", "Estudante" | first %}

<div class="home">

<section class="container home-hero" aria-labelledby="home-title">
  <div class="home-hero-text">
    <h1 id="home-title">Saúde que fala a mesma língua.</h1>
    <p class="home-lead">O HL7 Portugal promove os standards HL7 e FHIR em Portugal, com formação, grupos de trabalho e recursos técnicos abertos à comunidade.</p>
    <div class="home-actions">
      <a class="home-btn home-btn-primary" href="{{ site.data.community.adesao.validado | default: site.data.community.adesao.atual | escape }}" target="_blank" rel="noopener noreferrer">Tornar-me sócio</a>
      <a class="home-btn home-btn-secondary" href="{{ '/pages/formacao/' | relative_url }}">Ver formação</a>
    </div>
    <ul class="home-channels">
      {% for cta in cta_outros %}{% assign destino = site.data.community[cta.destino] %}
        <li><a href="{{ destino.validado | default: destino.atual | escape }}"{% if cta.externo %} target="_blank" rel="noopener noreferrer"{% endif %}>{{ cta.botao }}</a></li>
      {% endfor %}
    </ul>
  </div>

  <figure class="home-interop">
    <button class="interop-button" type="button" aria-pressed="false" aria-label="Animação: seis sistemas de saúde trocam dados através dos standards HL7. Pausar animação">
      <svg class="interop" viewBox="0 0 560 500" aria-hidden="true" focusable="false">
        <g class="interop-edges">
          <path class="interop-edge" d="M280.0 96.0Q258.0 142.0 280.0 188.0"/>
          <path class="interop-edge" d="M431.3 165.9Q369.3 171.8 326.7 217.1"/>
          <path class="interop-edge" d="M431.3 314.1Q388.7 268.7 326.7 262.9"/>
          <path class="interop-edge" d="M280.0 384.0Q302.0 338.0 280.0 292.0"/>
          <path class="interop-edge" d="M128.7 314.1Q190.7 308.2 233.3 262.9"/>
          <path class="interop-edge" d="M128.7 165.9Q171.3 211.3 233.3 217.1"/>
        </g>
        <g class="interop-packets"></g>
        <g class="interop-hub" transform="translate(280 240)">
          <circle class="interop-orbit" r="66"/>
          <circle class="interop-ripple" r="46"/>
          <circle class="interop-core" r="46"/>
          <text class="interop-core-text" y="9" text-anchor="middle">HL7</text>
        </g>
        <g class="interop-nodes">
          <g class="interop-node" transform="translate(280.0 62.0)">
            <circle r="31"/>
            <g class="interop-icon" transform="translate(-12 -12)"><path d="M4 21V7l8-4 8 4v14M2.5 21h19M12 8.5v6M9 11.5h6"/></g>
            <text y="-44" text-anchor="middle">Hospital</text>
          </g>
          <g class="interop-node" transform="translate(461.9 151.0)">
            <circle r="31"/>
            <g class="interop-icon" transform="translate(-12 -12)"><path d="M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9"/></g>
            <text y="52" text-anchor="middle">Laboratório</text>
          </g>
          <g class="interop-node" transform="translate(461.9 329.0)">
            <circle r="31"/>
            <g class="interop-icon" transform="translate(-12 -12)"><path d="M10.5 20.5a4.95 4.95 0 0 1-7-7l6-6a4.95 4.95 0 0 1 7 7zM6.5 10.5l7 7"/></g>
            <text y="52" text-anchor="middle">Farmácia</text>
          </g>
          <g class="interop-node" transform="translate(280.0 418.0)">
            <circle r="31"/>
            <g class="interop-icon" transform="translate(-12 -12)"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/><circle cx="12" cy="10" r="3"/></g>
            <text y="52" text-anchor="middle">Imagiologia</text>
          </g>
          <g class="interop-node" transform="translate(98.1 329.0)">
            <circle r="31"/>
            <g class="interop-icon" transform="translate(-12 -12)"><path d="M3 11l9-7 9 7M5 9.5V20h14V9.5M12 11.5v5M9.5 14h5"/></g>
            <text y="52" text-anchor="middle">Centro de saúde</text>
          </g>
          <g class="interop-node" transform="translate(98.1 151.0)">
            <circle r="31"/>
            <g class="interop-icon" transform="translate(-12 -12)"><rect x="6.5" y="2.5" width="11" height="19" rx="2.2"/><path d="M10.5 18.5h3"/></g>
            <text y="52" text-anchor="middle">App do utente</text>
          </g>
        </g>
      </svg>
    </button>
  </figure>
</section>

<section class="container home-section" aria-labelledby="home-news">
  <div class="home-section-head">
    <h2 id="home-news">Notícias</h2>
    <a href="{{ '/pages/noticias/' | relative_url }}">Todas as notícias</a>
  </div>
  <ol class="news-list">
    {% for post in site.posts limit: 4 %}
      <li class="news-item{% if post.image %} has-image{% endif %}">
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%d.%m.%Y' }}</time>
        <div class="news-body">
          <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
          {% if post.excerpt %}<p>{{ post.excerpt | strip_html | strip_emoji | truncate: 150 }}</p>{% endif %}
        </div>
        {% if post.image %}<img src="{{ post.image | relative_url }}" alt="" loading="lazy">{% endif %}
      </li>
    {% endfor %}
  </ol>
</section>

<section class="container home-section" aria-labelledby="home-what">
  <h2 id="home-what">O que fazemos</h2>
  <dl class="home-what">
    <div>
      <dt>Informação</dt>
      <dd>Explicamos o HL7 e o FHIR de forma acessível a quem trabalha em saúde.</dd>
    </div>
    <div>
      <dt>Formação</dt>
      <dd>Organizamos e apoiamos cursos, sessões e workshops, com desconto para sócios.</dd>
    </div>
    <div>
      <dt>Webinars</dt>
      <dd>Sessões periódicas sobre temas da atualidade em interoperabilidade.</dd>
    </div>
    <div>
      <dt>Promoção</dt>
      <dd>Levamos os standards HL7 a eventos, conferências e connectathons.</dd>
    </div>
  </dl>
</section>

<section class="container home-section" aria-labelledby="home-members">
  <h2 id="home-members">Entidades sócias</h2>
  <ul class="home-logos">
    {% for socio in site.data.socios %}
      {% assign logo_path = '/assets/images/socios/' | append: socio.ficheiro %}
      <li>
        {% if socio.site %}<a href="{{ socio.site }}" target="_blank" rel="noopener noreferrer">{% endif %}
        <img src="{{ logo_path | relative_url }}" alt="{{ socio.nome }}" title="{{ socio.nome }}" loading="lazy">
        {% if socio.site %}</a>{% endif %}
      </li>
    {% endfor %}
  </ul>
</section>

<section class="container home-section home-join" aria-labelledby="home-join">
  <div>
    <h2 id="home-join">Faça parte da comunidade</h2>
    <p>Os sócios participam em grupos de trabalho, têm desconto em formação e acompanham de perto a implementação do EHDS. A quota de estudante é de {{ quota_estudante.quota_anual }} € por ano.</p>
  </div>
  <div class="home-actions">
    <a class="home-btn home-btn-primary" href="{{ site.data.community.adesao.validado | default: site.data.community.adesao.atual | escape }}" target="_blank" rel="noopener noreferrer">Tornar-me sócio</a>
    <a class="home-btn home-btn-secondary" href="{{ '/pages/anuidades/' | relative_url }}">Ver quotas</a>
  </div>
</section>

</div>

<script defer src="{{ '/assets/js/interop.js' | relative_url }}"></script>
