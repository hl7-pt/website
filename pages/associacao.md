---
layout: page
title: Associação
permalink: /pages/associacao/
description: >-
  Informações sobre a adesão ao HL7 Portugal, documentos reservados a sócios
  e acesso à área de sócios da associação.
intro: Informações de adesão e acesso a documentos para sócios.
---

<div class="card-grid">
  <article class="card">
    <h2>Inscrição de sócios</h2>
    <p>Para aderir, preencha o formulário de inscrição. Os valores estão na página <a href="{{ '/pages/anuidades/' | relative_url }}">Quotas</a>.</p>
    <a class="btn" href="{{ site.data.community.adesao.validado | default: site.data.community.adesao.atual | escape }}" target="_blank" rel="noopener noreferrer">Abrir formulário de inscrição</a>
  </article>

  <article class="card">
    <h2>Documentos para sócios</h2>
    <p>Num espaço SharePoint reservado a sócios. Se não tiver acesso, <a href="{{ site.data.community.acesso_socios | escape }}" target="_blank" rel="noopener noreferrer">peça acesso aos documentos de sócios</a>: receberá um convite no email que indicar.</p>
    <ul>
      {% for pasta in site.data.documentos_publicos.socios %}
      <li><a href="{{ pasta.link | escape }}" target="_blank" rel="noopener noreferrer">{{ pasta.nome }}</a></li>
      {% endfor %}
    </ul>
  </article>
</div>
