---
layout: default
title: Engineering Expertise
description: Engineering expertise in embedded Linux, software architecture, wireless connectivity, system integration, debugging, and validation.
icon: fa-solid fa-briefcase
order: 4
permalink: /expertise/
---

<div class="consulting-page">
  <header class="consulting-hero">
    <div class="consulting-intro">
      <h1>Embedded Systems &amp; Wireless Connectivity</h1>
      <p class="consulting-tagline">From Embedded Platforms to Connected Systems.</p>
      <p class="consulting-description">My engineering experience spans embedded Linux, software architecture, wireless connectivity, system integration, advanced debugging and validation.</p>

      <ul class="consulting-domains">
        {% for domain in site.data.expertise.domains %}
          <li>{{ domain | escape }}</li>
        {% endfor %}
      </ul>

      <a class="consulting-action" href="#consulting-contact">Let’s Connect</a>
    </div>

    <section class="consulting-stack" aria-labelledby="consulting-stack-title">
      <h2 id="consulting-stack-title">System-Level Engineering Expertise</h2>
      <figure>
        <ol class="consulting-layers">
          {% for layer in site.data.expertise.layers %}
            <li>
              <i class="fa-solid fa-{{ layer.icon }} fa-fw" aria-hidden="true"></i>
              <div>
                <strong>{{ layer.title | escape }}</strong>
                <span>{{ layer.detail | escape }}</span>
              </div>
            </li>
          {% endfor %}
        </ol>
        <figcaption>Bridging hardware, operating systems, software and connectivity to solve complex engineering challenges.</figcaption>
      </figure>
    </section>
  </header>

  <section class="consulting-section" aria-labelledby="consulting-services-title">
    <h2 id="consulting-services-title">Areas of Expertise</h2>
    <div class="consulting-services">
      {% for service in site.data.expertise.areas %}
        <article class="consulting-service">
          <i class="fa-solid fa-{{ service.icon }} fa-fw" aria-hidden="true"></i>
          <h3>{{ service.title | escape }}</h3>
          <p>{{ service.description | escape }}</p>
          <ul class="consulting-tags" aria-label="Related technologies">
            {% for tag in service.tags %}
              <li>{{ tag | escape }}</li>
            {% endfor %}
          </ul>
        </article>
      {% endfor %}
    </div>
  </section>

  <section class="consulting-section consulting-engagements" aria-labelledby="consulting-engagements-title">
    <h2 id="consulting-engagements-title">Engineering Activities</h2>
    <ul>
      {% for engagement in site.data.expertise.activities %}
        <li>
          <i class="fa-solid fa-check" aria-hidden="true"></i>
          <span>{{ engagement | escape }}</span>
        </li>
      {% endfor %}
    </ul>
  </section>

  <section class="consulting-section consulting-contact-panel" id="consulting-contact" tabindex="-1" aria-labelledby="consulting-contact-title">
    <div class="consulting-contact-copy">
      <h2 id="consulting-contact-title">Professional Opportunities &amp; Collaboration</h2>
      <p>Open to professional opportunities, technical discussions and engineering collaboration in embedded systems, wireless connectivity and software architecture.</p>
      <p>I welcome exchanges with engineering teams, researchers, technology companies and open-source communities.</p>
      <p>Feel free to connect with me on LinkedIn or explore my projects on GitHub.</p>
    </div>

    {% assign linkedin = site.data.contact | where: 'type', 'linkedin' | first %}
    <div class="consulting-contact-actions">
      <div>
        <a class="consulting-action" href="{{ linkedin.url | escape }}">Connect on LinkedIn</a>
        <span>Professional opportunities and technical discussions</span>
      </div>
      <div>
        <a class="consulting-action consulting-action-secondary" href="https://github.com/{{ site.github.username }}">Explore GitHub</a>
        <span>Open-source projects and discussions</span>
      </div>
    </div>

  </section>
</div>
