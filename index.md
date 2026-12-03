---
layout: default
title: Início
description: >-
  HL7 Portugal é a associação que apoia a comunidade de interoperabilidade em
  saúde em Portugal, promovendo os padrões HL7 e FHIR através de formação,
  eventos e recursos técnicos.
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "HL7 Portugal",
  "url": "https://hl7-pt.github.io",
  "logo": "https://hl7-pt.github.io/assets/images/og-default.svg",
  "description": "Associação portuguesa dedicada à interoperabilidade em saúde com padrões abertos HL7 e FHIR.",
  "email": "geral@hl7.pt",
  "sameAs": [
    "https://www.linkedin.com/company/hl7-portugal"
  ]
}
</script>

<section class="container hero">
  <div class="hero-intro">
    <h1 class="hero-logo"><img src="{{ '/assets/images/affiliate.png' | relative_url }}" alt="HL7 Portugal" width="793" height="592"></h1>
    <p class="hero-tagline">Apoiar a comunidade HL7 em prol da saúde.</p>
    <a class="hero-news-link" href="{{ '/pages/noticias/' | relative_url }}">Todas as notícias</a>
  </div>
  <div class="carousel" role="region" aria-roledescription="carrossel" aria-label="Últimas notícias">
    {% assign latest_posts = site.posts | slice: 0, 5 %}
    {% for post in latest_posts %}
      <article class="carousel-slide{% if forloop.first %} active{% endif %}" role="group" aria-roledescription="slide" aria-label="{{ forloop.index }} de {{ forloop.length }}">
        {% if post.image %}
          <img class="carousel-image" src="{{ post.image | relative_url }}" alt="" loading="lazy">
        {% else %}
          <div class="carousel-image carousel-image-fallback" aria-hidden="true"><span>Notícias</span></div>
        {% endif %}
        <div class="carousel-body">
          <p class="carousel-date">{{ post.date | date: '%d-%m-%Y' }}</p>
          <h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
          {% if post.excerpt %}<p>{{ post.excerpt | strip_html | truncate: 160 }}</p>{% endif %}
          <a class="btn" href="{{ post.url | relative_url }}">Ler notícia</a>
        </div>
      </article>
    {% endfor %}
    <div class="carousel-controls" role="group" aria-label="Controlos das notícias">
      <button class="carousel-previous" type="button" aria-label="Notícia anterior"><span aria-hidden="true">‹</span></button>
      <span class="carousel-status" aria-live="polite" aria-atomic="true">1 / {{ latest_posts | size }}</span>
      <button class="carousel-next" type="button" aria-label="Próxima notícia"><span aria-hidden="true">›</span></button>
      <button class="carousel-pause" type="button" aria-label="Pausar rotação automática">Pausar</button>
    </div>
  </div>
</section>

<section class="container cta-strip" aria-label="Formas de participar">
  {% for cta in site.data.index_ctas %}
    <a class="cta-chip{% if cta.destaque %} cta-chip-featured{% endif %}" href="{{ cta.link }}"{% if cta.externo %} target="_blank" rel="noopener noreferrer"{% endif %}>
      <span class="cta-chip-channel">{{ cta.canal }}</span>
      <span class="cta-chip-title">{{ cta.botao }} <span aria-hidden="true">→</span></span>
    </a>
  {% endfor %}
</section>

<section class="container" style="margin-top: 2rem;">
  <h2>O que fazemos</h2>
  <div class="card-grid card-grid-4">
    <article class="card">
      <h3>Informação</h3>
      <p>Disponibilizar informação acerca do HL7 de forma acessível e inteligível para a comunidade.</p>
    </article>
    <article class="card">
      <h3>Promoção</h3>
      <p>Participação em eventos, palestras e workshops para promoção da norma HL7.</p>
    </article>
    <article class="card">
      <h3>Formação</h3>
      <p>Promover e apoiar a realização de cursos, sessões e workshops de formação.</p>
    </article>
    <article class="card">
      <h3>Webinars</h3>
      <p>Eventos periódicos com temáticas relevantes para toda a comunidade.</p>
    </article>
  </div>
</section>

<section class="container" style="margin-top: 2rem;">
  <h2>Entidades associadas que trabalham connosco</h2>
  
  <div class="logo-grid" aria-label="Logotipos de sócios">
    {% for socio in site.data.socios %}
      <article class="logo-card">
        {% assign logo_path = '/assets/images/socios/' | append: socio.ficheiro %}
        {% if socio.site %}
          <a href="{{ socio.site }}" target="_blank" rel="noopener noreferrer" aria-label="{{ socio.nome }}">
            <img class="logo-image" src="{{ logo_path | relative_url }}" alt="Logotipo {{ socio.nome }}" loading="lazy" onerror="this.src='{{ '/assets/images/member-placeholder.svg' | relative_url }}'; this.classList.add('logo-fallback');">
          </a>
        {% else %}
          <img class="logo-image" src="{{ logo_path | relative_url }}" alt="Logotipo {{ socio.nome }}" loading="lazy" onerror="this.src='{{ '/assets/images/member-placeholder.svg' | relative_url }}'; this.classList.add('logo-fallback');">
        {% endif %}
        <p>{{ socio.nome }}</p>
      </article>
    {% endfor %}
  </div>
</section>

<section class="container" style="margin-top: 2rem;">
  <h2>Atalhos</h2>
  <div class="card-grid">
    <article class="card">
      <h3>Anuidades</h3>
      <p>Consulta quotas por categoria de sócio.</p>
      <a href="{{ '/pages/anuidades/' | relative_url }}">Ver anuidades</a>
    </article>
    <article class="card">
      <h3>Direção</h3>
      <p>Conhece a equipa atual e histórico de mandatos.</p>
      <a href="{{ '/pages/direcao/' | relative_url }}">Ver direção</a>
    </article>
    <article class="card">
      <h3>Notícias</h3>
      <p>Acompanha novidades e atualizações.</p>
      <a href="{{ '/pages/noticias/' | relative_url }}">Ler notícias</a>
    </article>
    <article class="card">
      <h3>Recursos</h3>
      <p>Encontra apresentações, especificações e ferramentas.</p>
      <a href="{{ '/pages/recursos/' | relative_url }}">Abrir recursos</a>
    </article>
  </div>
</section>
