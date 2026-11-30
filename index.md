---
layout: page
title: About me
description: Yassine E. is an embedded systems architect and software engineer in Paris, specializing in embedded Linux and wireless connectivity.
---

I’m an embedded systems architect and software engineer based in Paris, specializing in embedded Linux and wireless connectivity.

My work spans software architecture, development, integration and troubleshooting across automotive connectivity, telecommunications, home gateways and connected devices.

This website brings together my technical explorations, engineering projects, open-source work and professional consulting services.

## Explore the website

- [Engineering Notes]({{ '/notes/' | relative_url }})
- [Projects & Open Source]({{ '/projects/' | relative_url }})
- [Engineering & Consulting]({{ '/services/' | relative_url }})

## Latest Projects

{% for project in site.data.projects limit: 3 %}
- [{{ project.title }}]({{ project.url }})
{%- endfor %}

<section data-latest-notes data-notes-page="{{ '/notes/' | relative_url }}" aria-labelledby="latest-engineering-notes" hidden>
  <h2 id="latest-engineering-notes">Latest Engineering Notes</h2>
  <ul></ul>
</section>

<script defer src="{{ '/assets/notes-reader/reader.js' | relative_url }}"></script>
