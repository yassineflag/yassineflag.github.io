---
title: Projects
icon: fa-solid fa-code-branch
order: 2
permalink: /projects/
---

<div class="project-list" markdown="1">

{% for project in site.data.projects %}
<section class="project-card" aria-labelledby="{{ project.id }}" markdown="1">

## [{{ project.title }}]({{ project.url }}) {#{{ project.id }}}

{{ project.description }}

{% if project.image %}
<figure class="project-screenshot" markdown="0">
  <img src="{{ project.image.path | escape }}" width="{{ project.image.width }}" height="{{ project.image.height }}" alt="{{ project.image.alt | escape }}">
</figure>
{% endif %}

</section>
{% endfor %}

</div>
