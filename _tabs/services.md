---
layout: default
title: Services / Consulting
description: Embedded systems and wireless connectivity consulting for Linux platforms, embedded software, system integration, debugging, and validation.
icon: fa-solid fa-briefcase
order: 4
permalink: /services/
---

<div class="consulting-page">
  <header class="consulting-hero">
    <div class="consulting-intro">
      <h1>Embedded Systems &amp; Wireless Connectivity Consulting</h1>
      <p class="consulting-tagline">From Embedded Platforms to Connected Systems.</p>
      <p class="consulting-description">Specialized engineering and consulting services for embedded software, Linux platforms, wireless connectivity and connected products. From software architecture and development to system integration, advanced debugging and validation.</p>

      <ul class="consulting-domains">
        {% for domain in site.data.consulting.domains %}
          <li>{{ domain | escape }}</li>
        {% endfor %}
      </ul>

      <a class="consulting-action" href="#consulting-contact">Discuss your project</a>
    </div>

    <section class="consulting-stack" aria-labelledby="consulting-stack-title">
      <h2 id="consulting-stack-title">System-Level Engineering Expertise</h2>
      <figure>
        <ol class="consulting-layers">
          {% for layer in site.data.consulting.layers %}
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
    <h2 id="consulting-services-title">How I Can Help</h2>
    <div class="consulting-services">
      {% for service in site.data.consulting.services %}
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
    <h2 id="consulting-engagements-title">Typical Engineering Engagements</h2>
    <ul>
      {% for engagement in site.data.consulting.engagements %}
        <li>
          <i class="fa-solid fa-check" aria-hidden="true"></i>
          <span>{{ engagement | escape }}</span>
        </li>
      {% endfor %}
    </ul>
  </section>

  <section class="consulting-section consulting-contact-panel" id="consulting-contact" tabindex="-1" aria-labelledby="consulting-contact-title">
    <div class="consulting-contact-copy">
      <h2 id="consulting-contact-title">Let's discuss your engineering challenges.</h2>
      <p>Available for discussions around technical consulting, software development, system integration, architecture, troubleshooting and engineering collaboration.</p>
    </div>

    {% assign linkedin = site.data.contact | where: 'type', 'linkedin' | first %}
    <div class="consulting-contact-actions">
      <div>
        <a class="consulting-action" href="{{ linkedin.url | escape }}">Contact me on LinkedIn</a>
        <span>Consulting inquiries and collaboration</span>
      </div>
      <div>
        <a class="consulting-action consulting-action-secondary" href="https://github.com/{{ site.github.username }}">Explore my GitHub projects</a>
        <span>Open-source projects and discussions</span>
      </div>
    </div>

    {% assign form_id = site.contact_form_id | strip %}
    {% unless form_id == empty %}
    <form class="consulting-contact mb-3" method="post" action="https://formspree.io/f/{{ form_id | cgi_escape }}">
      <div class="mb-3">
        <label class="form-label" for="consulting-name">Name</label>
        <input class="form-control" id="consulting-name" name="name" autocomplete="name" required>
      </div>
      <div class="mb-3">
        <label class="form-label" for="consulting-email">Your email</label>
        <input class="form-control" id="consulting-email" name="email" type="email" autocomplete="email" required>
      </div>
      <div class="mb-3">
        <label class="form-label" for="consulting-message">Project details</label>
        <textarea class="form-control" id="consulting-message" name="message" rows="5" required></textarea>
      </div>
      <button class="btn btn-primary" type="submit">Send message</button>
    </form>
    {% endunless %}
  </section>
</div>
