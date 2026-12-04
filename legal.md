---
layout: page
title: Legal & Privacy
description: Legal notice and privacy information for this personal engineering portfolio.
permalink: /legal/
---

[English](#legal-english) · [Français](#legal-francais)

{% assign linkedin = site.data.contact | where: 'type', 'linkedin' | map: 'url' | first %}
{% assign github = 'https://github.com/' | append: site.github.username %}

<section lang="en" id="legal-english" markdown="1">

## English

### About this website

This personal engineering blog and portfolio shares technical notes and open-source projects in embedded systems, wireless connectivity, and software engineering. It is also a place to share my experience and connect about professional opportunities and technical collaboration. The views are my own unless stated otherwise. The site offers no products or paid services for purchase.

### Hosting

The site is hosted on GitHub Pages. The published address for GitHub, Inc. is 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, United States. [GitHub contact details](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement#contact-us)

### Privacy and browser storage

This site has no visitor analytics, advertising, user accounts, or contact forms. GitHub Pages logs visitors’ IP addresses for security. The homepage retrieves the public notebook index from GitHub. Engineering Notes also requests the file list and selected notes from GitHub’s API. These requests send GitHub the usual connection information, including your IP address and the requested resource, and omit account credentials. Search in the notes runs in your browser. [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)

The site uses no advertising or tracking cookies. When you select Light or Dark, your browser saves the setting as `theme` in local storage on this site. It has no automatic expiry. Select System to reset it, or clear this site’s data in your browser settings.

### External links

Links take you to GitHub, LinkedIn, and other technical resources. Those sites have their own terms and privacy policies.

### Technical content and licences

The notes, code examples, and diagrams are educational. Validate them before using them in production or safety-critical systems. Use each repository’s licence to check how its code can be reused. [Third-party asset notices]({{ '/assets/lib/NOTICES.txt' | relative_url }})

### Contact

Send me a private message on [LinkedIn]({{ linkedin }}) for correspondence, including questions about this site and privacy. For a project, use its issues or discussions on [GitHub]({{ github }}).

</section>

<section lang="fr" id="legal-francais" markdown="1">

## Français

### À propos du site

Ce blog et portfolio personnel présente des notes techniques et des projets open source sur les systèmes embarqués, la connectivité sans fil et le génie logiciel. J’y partage mon expérience et reste ouvert aux opportunités professionnelles et aux collaborations techniques. Les opinions exprimées sont les miennes, sauf mention contraire. Le site ne propose aucun produit ni service payant à l’achat.

### Hébergement

Le site est hébergé sur GitHub Pages. L’adresse publiée pour GitHub, Inc. est le 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, États-Unis. [Coordonnées de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement#contact-us)

### Confidentialité et stockage du navigateur

Ce site n’utilise ni outil de mesure d’audience, ni publicité, ni compte utilisateur, ni formulaire de contact. GitHub Pages journalise les adresses IP des visiteurs à des fins de sécurité. La page d’accueil récupère l’index public du carnet sur GitHub. La rubrique Notes techniques utilise aussi l’API de GitHub pour charger la liste des fichiers et les notes sélectionnées. Ces requêtes transmettent à GitHub les données de connexion habituelles, dont votre adresse IP et la ressource demandée, sans transmettre vos identifiants de compte. La recherche dans les notes s’effectue dans votre navigateur. [Déclaration de confidentialité de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)

Le site n’utilise pas de cookies publicitaires ni de suivi. Lorsque vous choisissez le mode clair ou sombre, le navigateur enregistre votre préférence sous la clé `theme` dans le stockage local du site. Cette préférence n’expire pas automatiquement. Sélectionnez le mode système pour la réinitialiser, ou effacez les données du site dans les paramètres de votre navigateur.

### Liens externes

Des liens renvoient vers GitHub, LinkedIn et d’autres ressources techniques. Ces sites ont leurs propres conditions d’utilisation et politiques de confidentialité.

### Contenu technique et licences

Les notes, exemples de code et diagrammes sont fournis à des fins pédagogiques. Vérifiez-les avant de les utiliser en production ou dans un système critique pour la sécurité. La licence de chaque dépôt précise les conditions de réutilisation de son code. [Licences des ressources tierces]({{ '/assets/lib/NOTICES.txt' | relative_url }})

### Contact

Envoyez-moi un message privé sur [LinkedIn]({{ linkedin }}) pour toute correspondance, y compris les questions sur ce site et la confidentialité. Pour un projet, utilisez les tickets ou les discussions du dépôt concerné sur [GitHub]({{ github }}).

</section>
