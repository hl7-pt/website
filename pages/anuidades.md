---
layout: page
title: Quotas
permalink: /pages/anuidades/
description: >-
  Consulte os valores de quota anual por tipo de sócio do HL7 Portugal:
  individuais, instituições de saúde, empresas e organizações académicas.
intro: Valores de quota anual por tipo de participação na associação.
---

<div class="table-wrap">
  <table data-sortable="true" aria-label="Tabela de quotas">
    <thead>
      <tr>
        <th data-sort="text">Tipo</th>
        <th data-sort="number">Votos</th>
        <th data-sort="number">Quota anual</th>
      </tr>
    </thead>
    <tbody>
      {% for row in site.data.anuidades %}
        <tr>
          <td>{{ row.tipo }}</td>
          <td>{{ row.votos }}</td>
          <td>{{ row.quota_anual }} €</td>
        </tr>
      {% endfor %}
    </tbody>
  </table>
</div>

<p>Para se tornar sócio, preencha o <a href="https://docs.google.com/forms/d/e/1FAIpQLSffs6yDYJ0iy4YSDMzQJH_QMW4KedFqUcM9wPFtAasdXdzXFw/viewform?usp=dialog" target="_blank" rel="noopener noreferrer">formulário de inscrição</a>.</p>

