// media query match that indicates desktop width (the source switches to the drawer below 1024px)
const isDesktop = window.matchMedia('(width >= 1024px)');

const FONT_MIN = 16;
const FONT_MAX = 19;

/**
 * Whether the current page belongs to the English (/en/) locale.
 * @returns {boolean}
 */
function isEnglishPage() {
  return /^\/(content\/)?en(\/|$)/.test(window.location.pathname);
}

/**
 * Fetches the nav fragment. English pages use the /en/ nav, everything else the root nav.
 * Metadata-independent: /content first (local preview), then the site root (DA/EDS).
 * @returns {Promise<{html: string, url: string}|null>}
 */
async function fetchNavFragment() {
  let resp;
  if (isEnglishPage()) {
    resp = await fetch('/content/en/nav.plain.html');
    if (!resp.ok) resp = await fetch('/en/nav.plain.html');
  }
  if (!resp || !resp.ok) {
    resp = await fetch('/content/nav.plain.html');
    if (!resp.ok) resp = await fetch('/nav.plain.html');
  }
  if (!resp.ok) return null;
  return { html: await resp.text(), url: resp.url };
}

/**
 * Resolves relative image references against the fragment URL so they work on every page.
 * @param {Element} root fragment root
 * @param {string} baseUrl fragment URL
 */
function resolveImages(root, baseUrl) {
  root.querySelectorAll('img[src]').forEach((img) => {
    img.src = new URL(img.getAttribute('src'), baseUrl).href;
    img.loading = 'lazy';
  });
  root.querySelectorAll('source[srcset]').forEach((src) => {
    src.srcset = new URL(src.getAttribute('srcset'), baseUrl).href;
  });
}

/**
 * Normalizes a path for comparison (no /content prefix, trailing slash).
 * @param {string} href
 * @returns {string}
 */
function normalizePath(href) {
  const url = new URL(href, window.location.href);
  let p = url.pathname.replace(/^\/content(?=\/)/, '').replace(/\/index$/, '/');
  if (!p.endsWith('/')) p += '/';
  return p;
}

/**
 * Returns the image (img or picture) that is a direct child of an element, detached.
 * @param {Element} parent
 * @returns {Element|null}
 */
function takeIcon(parent) {
  const icon = parent.querySelector(':scope > picture, :scope > img, :scope > p > picture, :scope > p > img');
  if (icon) icon.remove();
  return icon;
}

/**
 * Creates an element with a class name.
 * @param {string} tag
 * @param {string} className
 * @returns {HTMLElement}
 */
function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}

/**
 * Gov verification banner with an expandable details panel.
 * @param {Element} section
 * @returns {Element}
 */
function buildBanner(section) {
  const wrap = el('div', 'nav-banner');
  const bar = el('div', 'nav-container nav-banner-bar');
  const paras = [...section.querySelectorAll(':scope > p')];
  const [notePara, togglePara, ...rest] = paras;
  const note = el('p', 'nav-banner-note');
  note.append(...notePara.childNodes);
  bar.append(note);

  const toggle = el('button', 'nav-banner-toggle');
  toggle.type = 'button';
  toggle.textContent = togglePara.textContent.trim();
  toggle.setAttribute('aria-expanded', 'false');
  note.append(toggle);

  const details = el('div', 'nav-banner-details');
  details.id = 'nav-banner-details';
  toggle.setAttribute('aria-controls', details.id);
  const inner = el('div', 'nav-banner-inner');
  const list = section.querySelector(':scope > ul');
  if (list) {
    list.className = 'nav-banner-cards';
    list.querySelectorAll(':scope > li').forEach((li) => {
      const icon = takeIcon(li);
      const iconWrap = el('span', 'nav-banner-card-icon');
      if (icon) iconWrap.append(icon);
      const text = el('div', 'nav-banner-card-text');
      [...li.querySelectorAll(':scope > p')].filter((p) => p.textContent.trim()).forEach((p, i) => {
        p.className = i === 0 ? 'nav-banner-card-title' : 'nav-banner-card-desc';
        text.append(p);
      });
      li.replaceChildren(iconWrap, text);
    });
    inner.append(list);
  }
  rest.forEach((p) => {
    p.className = 'nav-banner-registration';
    inner.append(p);
  });
  details.append(inner);

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    wrap.classList.toggle('is-open', open);
  });

  wrap.append(bar, details);
  return wrap;
}

/**
 * Formats today's date the way the source site shows it.
 * @returns {string}
 */
function formatToday() {
  const en = document.documentElement.lang === 'en';
  const fmt = new Intl.DateTimeFormat(en ? 'en-GB' : 'ar-u-ca-gregory-nu-latn', {
    weekday: en ? 'short' : 'long', day: 'numeric', month: en ? 'short' : 'long', year: 'numeric',
  });
  const parts = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
  return `${parts.weekday} ${parts.day} ${parts.month} ${parts.year}`;
}

/**
 * Applies the stored accessibility preferences (grayscale theme, font size).
 */
function applyA11yPrefs() {
  const root = document.documentElement;
  root.classList.toggle('theme-gray', localStorage.getItem('theme') === 'theme-gray');
  const size = parseInt(sessionStorage.getItem('font-size'), 10);
  if (size > FONT_MIN && size <= FONT_MAX) root.style.fontSize = `${size}px`;
}

/**
 * Utility bar: current date and accessibility tools.
 * @param {Element} section
 * @returns {Element}
 */
function buildUtilityBar(section) {
  const wrap = el('div', 'nav-utility');
  const container = el('div', 'nav-container nav-utility-bar');
  const datePara = section.querySelector(':scope > p');
  const date = el('p', 'nav-date');
  if (datePara) date.append(...datePara.childNodes);
  const dateText = el('span', 'nav-date-text');
  dateText.textContent = formatToday();
  dateText.title = dateText.textContent;
  date.append(dateText);

  const tools = section.querySelector(':scope > ul') || el('ul');
  tools.className = 'nav-utility-tools';
  const root = document.documentElement;
  const fontButtons = {};
  const updateFontButtons = () => {
    const size = parseInt(root.style.fontSize, 10) || FONT_MIN;
    fontButtons.plus?.classList.toggle('is-disabled', size >= FONT_MAX);
    fontButtons.minus?.classList.toggle('is-disabled', size <= FONT_MIN);
  };
  tools.querySelectorAll('a').forEach((a) => {
    const img = a.querySelector('img');
    const label = a.title || img?.alt || '';
    a.setAttribute('aria-label', label);
    if (!a.title) a.title = label;
    const hash = a.getAttribute('href') || '';
    if (hash === '#theme') {
      a.setAttribute('role', 'button');
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const gray = !root.classList.contains('theme-gray');
        root.classList.toggle('theme-gray', gray);
        localStorage.setItem('theme', gray ? 'theme-gray' : 'theme-default');
      });
    } else if (hash === '#font-plus' || hash === '#font-minus') {
      const step = hash === '#font-plus' ? 1 : -1;
      fontButtons[step > 0 ? 'plus' : 'minus'] = a;
      a.setAttribute('role', 'button');
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const size = parseInt(root.style.fontSize, 10) || FONT_MIN;
        const next = Math.min(FONT_MAX, Math.max(FONT_MIN, size + step));
        root.style.fontSize = `${next}px`;
        sessionStorage.setItem('font-size', next);
        updateFontButtons();
      });
    } else if (/readspeaker\.com/.test(hash)) {
      const url = new URL(a.href);
      url.searchParams.set('url', window.location.href);
      a.href = url.href;
      a.target = '_blank';
      a.rel = 'noopener nofollow';
    }
  });
  updateFontButtons();
  container.append(date, tools);
  wrap.append(container);
  return wrap;
}

/**
 * Marks the nav item / sidebar item that matches the current page.
 * @param {Element[]} links
 * @returns {Element|null} best matching link
 */
function findCurrentLink(links) {
  const here = normalizePath(window.location.href);
  let best = null;
  let bestLen = 0;
  links.forEach((a) => {
    const p = normalizePath(a.href);
    const isRoot = p === '/' || p === '/en/';
    const match = isRoot ? here === p : here.startsWith(p);
    if (match && p.length > bestLen) {
      best = a;
      bestLen = p.length;
    }
  });
  return best;
}

/**
 * Builds the tabbed megamenu panel (sidebar + content panes) from a nested list.
 * @param {Element} topLink trigger link
 * @param {Element} list nested ul of sidebar entries
 * @returns {Element}
 */
function buildMegaPanel(topLink, list) {
  const panel = el('div', 'nav-mega-panel');
  const sidebar = el('div', 'nav-mega-sidebar');
  const content = el('div', 'nav-mega-content');
  const tabs = [];
  [...list.children].forEach((li, idx) => {
    const a = li.querySelector(':scope > a');
    if (!a) return;
    const icon = takeIcon(li);
    const tab = el('a', 'nav-mega-tab');
    tab.href = a.href;
    tab.tabIndex = -1;
    const label = el('span');
    label.textContent = a.textContent.trim();
    if (icon) tab.append(icon);
    tab.append(label);
    sidebar.append(tab);
    const sub = li.querySelector(':scope > ul');
    if (!sub) return;
    tab.classList.add('has-pane');
    const pane = el('div', 'nav-mega-pane');
    pane.setAttribute('role', 'tabpanel');
    pane.id = `nav-mega-pane-${idx}-${Math.random().toString(36).slice(2, 7)}`;
    tab.setAttribute('aria-controls', pane.id);
    const title = el('h3', 'nav-mega-title');
    title.textContent = label.textContent;
    const crumbs = el('nav', 'nav-mega-breadcrumb');
    crumbs.setAttribute('aria-label', 'breadcrumb');
    const ol = el('ol');
    const parent = el('li');
    const parentLink = el('a');
    parentLink.href = topLink.href;
    parentLink.tabIndex = -1;
    parentLink.textContent = topLink.textContent.trim();
    parent.append(parentLink);
    const current = el('li');
    current.textContent = label.textContent;
    current.setAttribute('aria-current', 'page');
    ol.append(parent, current);
    crumbs.append(ol);
    const grid = el('div', 'nav-mega-grid');
    [...sub.children].forEach((entry) => {
      const col = el('div', 'nav-mega-col');
      const heading = entry.querySelector(':scope > strong');
      if (heading) {
        const h4 = el('h4', 'nav-mega-subtitle');
        h4.textContent = heading.textContent.trim();
        col.append(h4);
      }
      entry.querySelectorAll(':scope > a, :scope > ul a').forEach((link) => {
        const item = el('a', 'nav-mega-link');
        item.href = link.href;
        item.tabIndex = -1;
        item.textContent = link.textContent.trim();
        col.append(item);
      });
      grid.append(col);
    });
    pane.append(title, crumbs, grid);
    content.append(pane);
    tabs.push({ tab, pane });
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabs.forEach((t) => {
        const on = t.tab === tab;
        t.tab.classList.toggle('active', on);
        t.pane.classList.toggle('active', on);
      });
    });
  });
  const current = findCurrentLink(tabs.map((t) => t.tab));
  const activeTab = tabs.find((t) => t.tab === current) || tabs[0];
  if (activeTab) {
    activeTab.tab.classList.add('active');
    activeTab.pane.classList.add('active');
  }
  panel.append(sidebar, content);
  return panel;
}

/**
 * Builds a simple icon-link dropdown panel.
 * @param {Element} list nested ul
 * @returns {Element}
 */
function buildDropdownPanel(list) {
  const panel = el('div', 'nav-dropdown-panel');
  [...list.children].forEach((li) => {
    const a = li.querySelector(':scope > a');
    if (!a) return;
    const icon = takeIcon(li);
    const item = el('a', 'nav-dropdown-item');
    item.href = a.href;
    item.tabIndex = -1;
    const label = el('span');
    label.textContent = a.textContent.trim();
    if (icon) item.append(icon);
    item.append(label);
    panel.append(item);
  });
  return panel;
}

/**
 * Opens or closes a nav drop item.
 * @param {Element} li
 * @param {boolean} open
 */
function setDropOpen(li, open) {
  const panel = li.querySelector(':scope > .nav-mega-panel');
  if (open && panel && isDesktop.matches) {
    // the fixed panel starts right under the main bar wherever the header currently is
    const bar = li.closest('.nav-main-bar');
    if (bar) panel.style.top = `${Math.round(bar.getBoundingClientRect().bottom)}px`;
  }
  li.classList.toggle('is-open', open);
  if (isDesktop.matches) li.querySelector(':scope > .nav-link')?.setAttribute('aria-expanded', String(open));
}

/**
 * Desktop nav links are disclosure triggers only at desktop width;
 * below it the drawer accordion takes over and the bar is hidden.
 * @param {Element} nav
 */
function syncDesktopAria(nav) {
  nav.querySelectorAll('.nav-drop > .nav-link').forEach((a) => {
    if (isDesktop.matches) {
      a.setAttribute('aria-haspopup', 'true');
      a.setAttribute('aria-expanded', String(a.parentElement.classList.contains('is-open')));
    } else {
      a.removeAttribute('aria-haspopup');
      a.removeAttribute('aria-expanded');
    }
  });
}

/**
 * Main nav list: plain links, dropdowns and the megamenu.
 * @param {Element} section
 * @returns {Element}
 */
function buildSections(section) {
  const wrap = el('div', 'nav-sections');
  const list = section.querySelector(':scope > ul');
  if (!list) return wrap;
  list.className = 'nav-list';
  const topLinks = [];
  [...list.children].forEach((li) => {
    li.className = 'nav-item';
    const a = li.querySelector(':scope > a');
    if (!a) return;
    a.className = 'nav-link nav-trigger';
    topLinks.push(a);
    const sub = li.querySelector(':scope > ul');
    if (!sub) return;
    const isMega = !!sub.querySelector(':scope > li > ul');
    const panel = isMega ? buildMegaPanel(a, sub) : buildDropdownPanel(sub);
    sub.replaceWith(panel);
    li.classList.add('nav-drop', isMega ? 'nav-mega' : 'nav-dropdown');
    li.addEventListener('mouseenter', () => { if (isDesktop.matches) setDropOpen(li, true); });
    li.addEventListener('mouseleave', () => { if (isDesktop.matches) setDropOpen(li, false); });
    li.addEventListener('focusin', () => { if (isDesktop.matches) setDropOpen(li, true); });
    li.addEventListener('focusout', (e) => {
      // only close when focus moves to another element outside the item; a null target
      // means focus was dropped (e.g. the focused link was hidden), not moved away
      if (isDesktop.matches && e.relatedTarget && !li.contains(e.relatedTarget)
        && !li.matches(':hover')) {
        setDropOpen(li, false);
      }
    });
  });
  findCurrentLink(topLinks)?.classList.add('active');
  wrap.append(list);
  return wrap;
}

/**
 * Builds the language link so it points at the same page in the other language.
 * @param {HTMLAnchorElement} a
 */
function localizeLanguageLink(a) {
  const target = normalizePath(a.href);
  const here = normalizePath(window.location.href);
  const toEnglish = target.startsWith('/en/');
  let path;
  if (toEnglish) path = isEnglishPage() ? here : `/en${here}`;
  else path = isEnglishPage() ? here.replace(/^\/en(?=\/)/, '') : here;
  a.href = path;
}

/**
 * Search popup (title, input, advanced search, suggested keywords).
 * @param {Element} section
 * @returns {{popup: Element, action: string}}
 */
function buildSearch(section) {
  const popup = el('div', 'nav-search');
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'false');
  popup.hidden = true;
  const box = el('div', 'nav-search-box');
  const head = el('div', 'nav-search-head');
  const title = section.querySelector('h1, h2, h3');
  if (title) {
    title.className = 'nav-search-title';
    popup.setAttribute('aria-label', title.textContent.trim());
    head.append(title);
  }
  const paras = [...section.querySelectorAll(':scope > p')];
  const closePara = paras.find((p) => p.querySelector('a[href="#close"]'));
  const close = el('button', 'nav-search-close');
  close.type = 'button';
  if (closePara) {
    const link = closePara.querySelector('a');
    close.setAttribute('aria-label', link.title || link.textContent.trim() || 'Close');
    const icon = link.querySelector('picture, img');
    if (icon) close.append(icon);
  }
  head.append(close);

  const linkParas = paras.filter((p) => p !== closePara && p.querySelector('a'));
  const [submitPara, advancedPara] = linkParas;
  const placeholder = paras.find((p) => p.querySelector('em') && !p.querySelector('a'));
  const textPara = paras
    .find((p) => p !== closePara && !linkParas.includes(p) && p !== placeholder);
  const submitLink = submitPara?.querySelector('a');
  const action = submitLink ? new URL(submitLink.href).pathname : '/search/';

  const form = el('form', 'nav-search-form');
  form.action = action;
  form.method = 'get';
  form.setAttribute('role', 'search');
  const input = el('input', 'nav-search-input');
  input.type = 'text';
  input.name = 'term';
  input.placeholder = placeholder?.textContent.trim() || '';
  input.setAttribute('aria-label', input.placeholder || 'search');
  const submit = el('button', 'nav-search-submit');
  submit.type = 'submit';
  submit.textContent = submitLink?.textContent.trim() || '';
  form.append(input, submit);

  const advanced = el('div', 'nav-search-advanced');
  if (textPara) {
    textPara.className = 'nav-search-advanced-text';
    advanced.append(textPara);
  }
  const advLink = advancedPara?.querySelector('a');
  if (advLink) {
    advLink.className = 'nav-search-advanced-link';
    advanced.append(advLink);
  }

  const suggest = section.querySelector('h4, h5, h6');
  if (suggest) suggest.className = 'nav-search-suggest';
  const keywords = el('div', 'nav-search-keywords');
  section.querySelectorAll(':scope > ul > li').forEach((li) => {
    const kw = el('button', 'nav-search-keyword');
    kw.type = 'button';
    kw.textContent = li.textContent.trim();
    kw.addEventListener('click', () => {
      input.value = kw.textContent;
      input.focus();
    });
    keywords.append(kw);
  });

  box.append(head, form, advanced);
  if (suggest) box.append(suggest);
  box.append(keywords);
  popup.append(box);
  return {
    popup, action, close, input,
  };
}

/**
 * Tools: search trigger, language switch, e-services.
 * @param {Element} section
 * @param {{popup: Element, action: string, close: Element, input: Element}} search
 * @returns {Element}
 */
function buildTools(section, search) {
  const wrap = el('div', 'nav-tools');
  const list = section.querySelector(':scope > ul') || el('ul');
  list.className = 'nav-tools-list';
  list.querySelectorAll(':scope > li > a').forEach((a) => {
    a.className = 'nav-tool';
    const text = [...a.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE);
    const label = el('span');
    label.textContent = text.map((n) => n.textContent).join('').trim();
    text.forEach((n) => n.remove());
    a.append(label);
    const path = normalizePath(a.href);
    if (search && path === normalizePath(search.action)) {
      a.classList.add('nav-tool-search');
      a.setAttribute('role', 'button');
      a.setAttribute('aria-expanded', 'false');
      const toggleSearch = (open) => {
        search.popup.hidden = !open;
        a.classList.toggle('is-open', open);
        a.setAttribute('aria-expanded', String(open));
        if (open) search.input.focus();
      };
      a.addEventListener('click', (e) => {
        e.preventDefault();
        toggleSearch(search.popup.hidden);
      });
      search.close.addEventListener('click', () => toggleSearch(false));
      document.addEventListener('keydown', (e) => {
        if (e.code === 'Escape' && !search.popup.hidden) toggleSearch(false);
      });
    } else if (path === '/' || path === '/en/') {
      a.classList.add('nav-tool-lang');
      a.lang = path === '/en/' ? 'en' : 'ar';
      localizeLanguageLink(a);
    }
  });
  wrap.append(list);
  return wrap;
}

/**
 * Expands or collapses a drawer accordion item.
 * @param {Element} item
 * @param {boolean} open
 */
function setDrawerExpanded(item, open) {
  item.classList.toggle('is-expanded', open);
  item.querySelector(':scope > .nav-drawer-link')?.setAttribute('aria-expanded', String(open));
}

/**
 * Builds one level of the drawer accordion from the nav list.
 * Items with children expand in place (one open per level); the others navigate.
 * @param {Element} list nav ul
 * @param {number} depth
 * @returns {Element}
 */
function buildDrawerList(list, depth) {
  const ul = el('ul', depth === 0 ? 'nav-drawer-list' : 'nav-drawer-sub');
  [...list.children].forEach((li) => {
    const heading = li.querySelector(':scope > strong');
    const source = li.querySelector(':scope > a') || heading?.querySelector('a') || heading;
    if (!source) return;
    const item = el('li', 'nav-drawer-item');
    const link = el('a', 'nav-drawer-link');
    if (source.href) link.href = source.href;
    const icon = li.querySelector(':scope > picture, :scope > img');
    if (icon) link.append(icon.cloneNode(true));
    const label = el('span');
    label.textContent = source.textContent.trim();
    link.append(label);
    item.append(link);
    const sub = li.querySelector(':scope > ul');
    if (sub) {
      item.classList.add('has-sub');
      link.setAttribute('role', 'button');
      link.setAttribute('aria-expanded', 'false');
      const wrap = el('div', 'nav-drawer-sub-wrap');
      wrap.append(buildDrawerList(sub, depth + 1));
      item.append(wrap);
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const open = !item.classList.contains('is-expanded');
        [...ul.children].forEach((sib) => { if (sib !== item) setDrawerExpanded(sib, false); });
        setDrawerExpanded(item, open);
      });
    }
    ul.append(item);
  });
  return ul;
}

/**
 * Off-canvas drawer for mobile and tablet: logo + close, accordion, CTA, footer tools.
 * @param {object} parts
 * @param {Element|null} parts.brandLink
 * @param {Element|null} parts.list original nav ul (cloned before desktop decoration)
 * @param {Element} parts.tools decorated tools wrapper
 * @param {string} parts.label accessible name
 * @returns {{drawer: Element, close: Element}}
 */
function buildDrawer({
  brandLink, list, tools, label,
}) {
  const en = document.documentElement.lang === 'en';
  const drawer = el('div', 'nav-drawer');
  drawer.id = 'nav-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-label', label);

  const head = el('div', 'nav-drawer-header');
  if (brandLink) {
    const logo = brandLink.cloneNode(true);
    logo.className = 'nav-drawer-logo';
    head.append(logo);
  }
  const close = el('button', 'nav-drawer-close');
  close.type = 'button';
  close.setAttribute('aria-label', en ? 'Close' : 'إغلاق');
  head.append(close);

  const body = el('div', 'nav-drawer-body');
  const drawerNav = el('div', 'nav-drawer-nav');
  if (list) {
    const ul = buildDrawerList(list, 0);
    findCurrentLink([...ul.querySelectorAll('.nav-drawer-link[href]')])?.classList.add('active');
    drawerNav.append(ul);
  }
  body.append(drawerNav);

  const foot = el('div', 'nav-drawer-footer');
  tools.querySelectorAll('.nav-tool').forEach((tool) => {
    const copy = tool.cloneNode(true);
    copy.classList.remove('nav-tool', 'is-open');
    copy.removeAttribute('aria-expanded');
    if (tool.classList.contains('nav-tool-search')) {
      copy.className = 'nav-drawer-footer-btn';
      copy.addEventListener('click', (e) => {
        e.preventDefault();
        drawer.dispatchEvent(new CustomEvent('nav-drawer:close'));
        tool.click();
      });
      foot.append(copy);
    } else if (tool.classList.contains('nav-tool-lang')) {
      copy.className = 'nav-drawer-footer-btn';
      foot.append(copy);
    } else {
      copy.className = 'nav-drawer-cta';
      const cta = el('div', 'nav-drawer-cta-wrap');
      cta.append(copy);
      body.append(cta);
    }
  });

  drawer.append(head, body, foot);
  return { drawer, close };
}

/**
 * Opens or closes the mobile drawer.
 * @param {Element} nav
 * @param {boolean} [force]
 */
function toggleMenu(nav, force) {
  const open = force !== undefined ? force : nav.getAttribute('aria-expanded') !== 'true';
  const wasOpen = nav.getAttribute('aria-expanded') === 'true';
  nav.setAttribute('aria-expanded', String(open));
  const button = nav.querySelector('.nav-hamburger button');
  button?.setAttribute('aria-expanded', String(open));
  document.body.style.overflowY = open && !isDesktop.matches ? 'hidden' : '';
  if (open && !wasOpen) nav.querySelector('.nav-drawer-close')?.focus();
  if (!open && wasOpen && !isDesktop.matches) button?.focus();
}

/**
 * loads and decorates the header, mainly the nav
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  applyA11yPrefs();
  const fragmentData = await fetchNavFragment();
  if (!fragmentData) return;
  const fragment = document.createElement('div');
  fragment.innerHTML = fragmentData.html;
  resolveImages(fragment, fragmentData.url);
  const sections = [...fragment.querySelectorAll(':scope > div')];
  const [bannerSec, utilitySec, brandSec, navSec, toolsSec, searchSec] = sections;

  block.textContent = '';
  const nav = el('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-expanded', 'false');

  if (bannerSec) nav.append(buildBanner(bannerSec));
  if (utilitySec) nav.append(buildUtilityBar(utilitySec));

  const main = el('div', 'nav-main');
  const mainBar = el('div', 'nav-container nav-main-bar');
  const hamburger = el('div', 'nav-hamburger');
  const hamburgerBtn = el('button');
  hamburgerBtn.type = 'button';
  hamburgerBtn.setAttribute('aria-controls', 'nav-drawer');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
  const menuLabel = document.documentElement.lang === 'en' ? 'Open navigation menu' : 'فتح قائمة التنقل';
  hamburgerBtn.setAttribute('aria-label', menuLabel);
  hamburgerBtn.addEventListener('click', () => toggleMenu(nav));
  hamburger.append(hamburgerBtn);

  const brand = el('div', 'nav-brand');
  if (brandSec) {
    const link = brandSec.querySelector('a');
    if (link) {
      link.className = 'nav-brand-link';
      brand.append(link);
    }
  }
  // the drawer is built from an untouched copy: desktop decoration consumes the nested lists
  const drawerList = navSec?.querySelector(':scope > ul')?.cloneNode(true) || null;
  const navSections = navSec ? buildSections(navSec) : el('div', 'nav-sections');
  const search = searchSec ? buildSearch(searchSec) : null;
  const tools = toolsSec ? buildTools(toolsSec, search) : el('div', 'nav-tools');
  mainBar.append(hamburger, brand, navSections, tools);
  main.append(mainBar);
  if (search) main.append(search.popup);
  nav.append(main);

  const { drawer, close } = buildDrawer({
    brandLink: brand.querySelector('a'), list: drawerList, tools, label: menuLabel,
  });
  const backdrop = el('div', 'nav-backdrop');
  close.addEventListener('click', () => toggleMenu(nav, false));
  backdrop.addEventListener('click', () => toggleMenu(nav, false));
  drawer.addEventListener('nav-drawer:close', () => toggleMenu(nav, false));
  nav.append(drawer, backdrop);

  // reset mobile state when crossing breakpoints
  syncDesktopAria(nav);
  isDesktop.addEventListener('change', () => {
    toggleMenu(nav, false);
    nav.querySelectorAll('.nav-drop.is-open').forEach((li) => setDropOpen(li, false));
    syncDesktopAria(nav);
  });
  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Escape') return;
    nav.querySelectorAll('.nav-drop.is-open').forEach((li) => setDropOpen(li, false));
    if (!isDesktop.matches && nav.getAttribute('aria-expanded') === 'true') {
      toggleMenu(nav, false);
      hamburgerBtn.focus();
    }
  });

  const navWrapper = el('div', 'nav-wrapper');
  navWrapper.append(nav);
  block.append(navWrapper);
}
