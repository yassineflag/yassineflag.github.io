// Read the public notebook without copying its Markdown into the site.
(() => {
  const root = document.querySelector('[data-notes-reader]');
  const latest = document.querySelector('[data-latest-notes]');
  if (!latest && (!root || root.closest('[hidden]'))) return;

  const repo = 'yassineflag/engineering-notes-public';
  const branch = 'main';
  const api = 'https://api.github.com/repos/' + repo;
  const raw = 'https://raw.githubusercontent.com/' + repo + '/' + branch + '/';
  const params = new URLSearchParams(location.search);
  const note = params.get('note');
  const folder = params.get('folder') || '';

  function redactContacts(text) {
    return text
      .replace(/[\w.%+-]+@[\w.-]+\.[a-z]{2,}/gi, '[email hidden]')
      .replace(/(?<![\w./])(?:(?:\+|00)33[ .\u00a0\u202f-]*(?:\(0\)[ .\u00a0\u202f-]*)?[1-9]|0[1-9])(?:[ .\u00a0\u202f-]*\d{2}){4}(?![\w./])/g, '[phone hidden]')
      .replace(/(?<![\w./])(?:\+\d{1,3}[ \u00a0\u202f.-]+(?:\(?\d{1,4}\)?[ \u00a0\u202f.-]+){1,4}\d{2,4}|\+[1-9]\d{7,14})(?![\w./])/g, '[phone hidden]')
      .replace(/(?<![\w./])\(\d{3}\)[ \u00a0\u202f]*\d{3}-\d{4}(?![\w./])/g, '[phone hidden]');
  }

  function tag(name, label) {
    const node = document.createElement(name);
    if (label !== undefined) node.textContent = redactContacts(label);
    return node;
  }
  function page(key, path, hash = '') {
    const url = new URL(location.href);
    url.searchParams.delete('note');
    url.searchParams.delete('folder');
    url.searchParams.delete('q');
    if (key && path) url.searchParams.set(key, path);
    url.hash = hash;
    return url.href;
  }
  function link(label, href) {
    const a = tag('a', label);
    a.href = href;
    return a;
  }
  function readable(name) {
    return name.replace(/\.md$/i, '').replace(/_v\d+_\d{4}-\d{2}-\d{2}$/i, '')
      .replace(/[-_]/g, ' ').replace(/^\w/, c => c.toUpperCase());
  }
  function validPath(path) {
    return path.split('/').every(part => part && part !== '.' && part !== '..' && !part.includes('\\') && part === redactContacts(part));
  }
  function encoded(path) { return path.split('/').map(encodeURIComponent).join('/'); }
  async function get(url, accept) {
    const response = await fetch(url, { headers: { Accept: accept }, cache: 'no-cache', credentials: 'omit' });
    if (response.ok) return response;
    if (response.status === 404) throw Error('This file or folder could not be found. It may have moved.');
    if (response.status === 429 || response.headers.get('x-ratelimit-remaining') === '0') {
      const reset = Number(response.headers.get('x-ratelimit-reset'));
      const when = reset ? ' after ' + new Date(reset * 1000).toLocaleTimeString() : ' in a little while';
      throw Error('GitHub’s request limit was reached. Try again' + when + '.');
    }
    throw Error('GitHub could not serve this request (' + response.status + ').');
  }
  async function markdown(path) {
    const response = await get(api + '/contents/' + encoded(path) + '?ref=' + branch, 'application/vnd.github.html+json');
    const template = tag('template');
    template.innerHTML = await response.text();
    const article = template.content.querySelector('article');
    if (!article) throw Error('GitHub did not return a readable Markdown document.');
    return article;
  }

  async function notePaths() {
    const response = await get(api + '/git/trees/' + branch + '?recursive=1', 'application/vnd.github+json');
    const tree = await response.json();
    if (tree.truncated) throw Error('GitHub returned an incomplete directory listing.');
    return tree.tree.filter(n => n.type === 'blob' && /\.md$/i.test(n.path) && validPath(n.path)).map(n => n.path);
  }

  async function notebookTitles() {
    const response = await get(raw + 'README.md', 'text/plain');
    const titles = new Map();
    for (const [, title, target] of (await response.text()).matchAll(/\[([^\]\n]+)\]\(([^\s):]+\.md)\)/gi)) {
      try {
        const url = new URL(target, raw);
        if (!url.href.startsWith(raw)) continue;
        const path = decodeURIComponent(url.href.slice(raw.length));
        if (validPath(path)) titles.set(path, title.trim());
      } catch { /* Skip a malformed notebook link. */ }
    }
    return titles;
  }

  async function renderLatest() {
    const titles = await notebookTitles();
    const dateSuffix = /_(\d{4}-\d{2}-\d{2})\.md$/i;
    const latestEntries = [...titles.keys()]
      .map(path => ({ path, date: path.match(dateSuffix)?.[1] }))
      .filter(({ date }) => date && !Number.isNaN(Date.parse(date)))
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 3);
    const url = new URL(latest.dataset.notesPage, document.baseURI);
    const items = latestEntries.map(({ path }) => {
      url.searchParams.set('note', path);
      const item = tag('li');
      item.append(link(titles.get(path), url.href));
      return item;
    });
    latest.querySelector('ul').replaceChildren(...items);
    latest.hidden = items.length === 0;
  }

  // Resolve links against the source file. Markdown and directory links stay in this reader.
  function destination(value, path, image = false) {
    if (!value) return null;
    const decoded = decodeURIComponent(value);
    if (decoded !== redactContacts(decoded)) return null;
    if (!image && value.startsWith('#')) return '#section-' + value.slice(1).replace(/^user-content-/, '');
    const url = new URL(value, raw + encoded(path));
    if (!['https:', 'http:'].includes(url.protocol)) return null;
    const githubPrefix = '/' + repo + '/';
    let relative;
    if (url.origin === 'https://raw.githubusercontent.com' && url.pathname.startsWith(githubPrefix + branch + '/')) {
      relative = url.pathname.slice((githubPrefix + branch + '/').length);
    } else if (url.origin === 'https://github.com') {
      for (const kind of ['blob/', 'tree/']) {
        const prefix = githubPrefix + kind + branch + '/';
        if (url.pathname.startsWith(prefix)) relative = url.pathname.slice(prefix.length);
      }
    }
    if (relative === undefined) return image ? null : url.href;
    const target = decodeURIComponent(relative).replace(/\/$/, '');
    if (!target) return page();
    if (!validPath(target)) return null;
    if (image) return raw + encoded(target);
    if (/\.md$/i.test(target)) return page('note', target, url.hash ? 'section-' + url.hash.slice(1) : '');
    if (relative.endsWith('/') || !target.split('/').at(-1).includes('.')) return page('folder', target);
    return raw + encoded(target) + url.hash;
  }

  // Construct a fresh document using only supported markup and explicit attributes.
  const allowed = new Set('article div p br hr h1 h2 h3 h4 h5 h6 a img ul ol li pre code kbd samp em i strong b del s mark sub sup blockquote table thead tbody tfoot tr th td details summary dl dt dd span figure figcaption'.split(' '));

  function diagramSource(source) {
    if (source.matches('[data-type="mermaid"]')) {
      return source.querySelector('[data-plain]')?.getAttribute('data-plain');
    }
    if (source.matches('pre')) return source.querySelector('code.language-mermaid')?.textContent;
  }

  function copy(source, path) {
    if (source.nodeType === Node.TEXT_NODE) return document.createTextNode(redactContacts(source.textContent));
    if (source.nodeType !== Node.ELEMENT_NODE) return null;
    const diagram = diagramSource(source);
    if (diagram) {
      const figure = tag('figure');
      figure.className = 'note-diagram';
      const fallback = tag('pre');
      fallback.append(tag('code', diagram));
      figure.append(fallback);
      return figure;
    }
    // GitHub wraps GFM tables in a custom element, currently spelled "accessiblity".
    const name = ['markdown-accessiblity-table', 'markdown-accessibility-table'].includes(source.localName)
      ? 'div' : source.localName;
    if (!allowed.has(name) || source.classList.contains('anchor') || source.classList.contains('zeroclipboard-container')) return null;
    const node = tag(name);
    const id = source.id || (source.matches('h1,h2,h3,h4,h5,h6') && source.nextElementSibling?.classList.contains('anchor') && source.nextElementSibling.id);
    if (id && id === redactContacts(id)) node.id = 'section-' + id.replace(/^user-content-/, '');
    if (name === 'a' || name === 'img') {
      const attr = name === 'a' ? 'href' : 'src';
      const original = source.getAttribute(attr);
      let href;
      try {
        href = destination(original, path, name === 'img');
        if (name === 'img' && !href) {
          const external = destination(original, path);
          if (external) return link(source.getAttribute('alt') || 'Open external image', external);
        }
      } catch { /* Unusable source URL. */ }
      if (href) node.setAttribute(attr, href);
      if (name === 'img') {
        node.alt = redactContacts(source.getAttribute('alt') || '');
        node.loading = 'lazy';
      }
    }
    for (const attr of ['start', 'colspan', 'rowspan']) {
      const value = source.getAttribute(attr);
      if (value && /^\d+$/.test(value)) node.setAttribute(attr, value);
    }
    for (const child of source.childNodes) {
      const safe = copy(child, path);
      if (safe) node.append(safe);
    }
    return node;
  }

  let mermaidLoader;
  let diagramId = 0;

  function loadMermaid() {
    return new Promise((resolve, reject) => {
      const script = tag('script');
      script.src = root.dataset.mermaidUrl;
      script.onload = () => resolve(window.mermaid);
      script.onerror = reject;
      document.head.append(script);
    }).then(mermaid => {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        suppressErrorRendering: true,
        htmlLabels: false,
        theme: 'neutral'
      });
      return mermaid;
    });
  }

  async function renderDiagram(figure) {
    try {
      mermaidLoader ??= loadMermaid();
      const mermaid = await mermaidLoader;
      const source = figure.textContent
        .replace(/^\s*---\s*\n[\s\S]*?\n---\s*(?:\n|$)/, '')
        .replace(/%%\{[\s\S]*?\}%%/g, '');
      const { svg } = await mermaid.render('note-diagram-' + ++diagramId, source);
      const graphic = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
      const [, , width, height] = (graphic.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
      if (!(width > 0 && height > 0)) return;
      graphic.setAttribute('width', width);
      graphic.setAttribute('height', height);

      const image = tag('img');
      image.width = Math.ceil(width);
      image.height = Math.ceil(height);
      image.style.setProperty('--diagram-width', image.width + 'px');
      image.alt = graphic.querySelector('title')?.textContent || 'Mermaid diagram';
      // Use the SVG as an image so embedded links and scripts cannot run in the page.
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(graphic));
      await image.decode();
      figure.replaceChildren(image);
      figure.classList.add('is-rendered');
    } catch {
      // Leave the source readable if the renderer is unavailable or a chart cannot be parsed.
    }
  }

  function renderDiagrams(article) {
    const diagrams = article.querySelectorAll('.note-diagram');
    if (!('IntersectionObserver' in window)) {
      diagrams.forEach(renderDiagram);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        renderDiagram(target);
      }
    }, { rootMargin: '500px 0px' });
    diagrams.forEach(diagram => observer.observe(diagram));
  }

  async function renderNote() {
    if (!validPath(note) || !/\.md$/i.test(note)) throw Error('This link does not identify a Markdown note.');
    const article = copy(await markdown(note), note);
    article.className = 'note-body';
    const title = redactContacts(article.querySelector('h1')?.textContent || readable(note.split('/').at(-1)));
    document.title = title + ' · ' + root.dataset.siteTitle;
    root.replaceChildren(link('All engineering notes', page()), article);
    renderDiagrams(article);
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }

  const folderTitles = new Map(Object.entries({
    'os-and-firmware': 'OS & Firmware',
    'embedded-linux': 'Embedded Linux',
    'linux-build-systems': 'Linux build systems',
    'linux-general-usage': 'Linux general usage',
    'linux-kernel-device-driver-development': 'Linux kernel device drivers',
    'wireless-protocols-and-connectivity': 'Wireless protocols & connectivity',
    'sdr': 'SDR',
    'uwb': 'UWB',
    'v2x': 'V2X',
    'wifi': 'Wi-Fi'
  }));

  function folderTitle(name) {
    return folderTitles.get(name) || readable(name.replace(/^\d+-/, ''));
  }

  function noteTitle(parts) {
    if (!/^readme\.md$/i.test(parts.at(-1))) return readable(parts.at(-1));
    return parts.length === 1 ? 'Notebook overview' : folderTitle(parts.at(-2)) + ' overview';
  }

  function treeIcon(name) {
    const icon = tag('i');
    icon.className = 'fa-regular fa-' + name + ' fa-fw';
    icon.setAttribute('aria-hidden', 'true');
    return icon;
  }

  function folderList(entries, depth, expanded) {
    const folders = new Map();
    const files = [];
    for (const entry of entries) {
      if (entry.parts.length === depth + 1) {
        files.push(entry);
        continue;
      }
      const name = entry.parts[depth];
      if (!folders.has(name)) folders.set(name, []);
      folders.get(name).push(entry);
    }

    const list = tag('ul');
    for (const { title, path } of files.sort((a, b) => a.title.localeCompare(b.title))) {
      const item = tag('li');
      const noteLink = link(title, page('note', path));
      noteLink.prepend(treeIcon('file-lines'));
      item.append(noteLink);
      list.append(item);
    }
    for (const [name, children] of [...folders].sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))) {
      const item = tag('li');
      const details = tag('details');
      const path = children[0].parts.slice(0, depth + 1).join('/');
      details.dataset.folderPath = path;
      details.open = !expanded || expanded.has(path);
      const label = tag('summary', folderTitle(name));
      label.prepend(treeIcon('folder'));
      details.append(label, folderList(children, depth + 1, expanded));
      item.append(details);
      list.append(item);
    }
    return list;
  }

  async function renderIndex() {
    const [tree, index] = await Promise.allSettled([notePaths(), notebookTitles()]);
    const titles = index.status === 'fulfilled' ? index.value : new Map();
    if (tree.status === 'rejected' && !titles.size) throw tree.reason;
    const paths = tree.status === 'fulfilled' ? tree.value : ['README.md', ...titles.keys()];
    const selected = paths.filter(path => !folder || path.startsWith(folder + '/')).map(path => {
      const parts = path.split('/');
      return { path, parts, title: titles.get(path) || noteTitle(parts) };
    });
    const folderParts = folder ? folder.split('/') : [];
    const heading = tag('h1', folder ? folderTitle(folderParts.at(-1)) : 'Engineering notes');
    const filter = tag('input');
    filter.type = 'search';
    filter.value = redactContacts(params.get('q') || '');
    filter.id = 'notes-search';
    const label = tag('label', 'Find a note');
    label.htmlFor = filter.id;
    const status = tag('p');
    status.className = 'notes-count';
    status.setAttribute('role', 'status');
    const results = tag('nav');
    results.className = 'notes-tree';
    results.setAttribute('aria-label', 'Engineering notes folders');
    let expanded = null;
    let searching = false;
    root.replaceChildren();
    if (folder) root.append(link('All engineering notes', page()));
    root.append(heading, label, filter, status, results);
    function draw() {
      if (!searching && results.firstElementChild) {
        expanded = new Set([...results.querySelectorAll('details[open]')].map(node => node.dataset.folderPath));
      }
      const query = filter.value.trim().toLowerCase();
      searching = Boolean(query);
      const matching = searching ? selected.filter(({ path, parts, title }) => {
        const words = [path, ...parts.slice(0, -1).map(folderTitle), title].join(' ').toLowerCase();
        return words.includes(query);
      }) : selected;
      results.replaceChildren(folderList(matching, folderParts.length, searching ? null : expanded));
      const label = matching.length === 1 ? ' Markdown document' : ' Markdown documents';
      status.textContent = matching.length ? matching.length + label : 'No matching documents.';
    }
    filter.addEventListener('input', draw);
    draw();
  }

  async function load() {
    const loading = tag('p', 'Loading engineering notes from GitHub…');
    loading.setAttribute('role', 'status');
    root.replaceChildren(loading);
    try { if (note) await renderNote(); else await renderIndex(); }
    catch (error) {
      const message = tag('p', error instanceof TypeError ? 'Unable to reach GitHub. Check your connection and try again.' : error.message);
      message.setAttribute('role', 'alert');
      const retry = tag('button', 'Try again');
      retry.type = 'button';
      retry.addEventListener('click', load, { once: true });
      root.replaceChildren(tag('h1', 'Engineering notes'), message, retry);
      if (note || folder) root.append(' · ', link('All engineering notes', page()));
    }
  }
  function refresh() {
    if (root) load();
    if (latest) renderLatest().catch(() => { /* The Engineering Notes link remains available when GitHub is unavailable. */ });
  }

  refresh();
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
})();
