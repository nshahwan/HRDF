import buildCookieNotice from './cookie-notice.js';

const BACK_TOP_OFFSET = 300;
const FONT_MIN = 16;
const FONT_MAX = 19;

/**
 * Creates an element with an optional class name.
 * @param {string} tag
 * @param {string} [className]
 * @returns {Element}
 */
function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function isEnglishPage() {
  return /^\/(content\/)?en(\/|$)/.test(window.location.pathname);
}

/**
 * Fetches the footer fragment. English pages use the /en/ footer, everything else the root one.
 * Metadata-independent: /content first (local preview), then the site root (DA / EDS).
 * @returns {Promise<{html: string, url: string}|null>}
 */
async function fetchFooterFragment() {
  let resp;
  if (isEnglishPage()) {
    resp = await fetch('/content/en/footer.plain.html');
    if (!resp.ok) resp = await fetch('/en/footer.plain.html');
  }
  if (!resp || !resp.ok) {
    resp = await fetch('/content/footer.plain.html');
    if (!resp.ok) resp = await fetch('/footer.plain.html');
  }
  if (!resp.ok) return null;
  return { html: await resp.text(), url: resp.url };
}

/**
 * Resolves relative image references against the fragment URL so they work on every page.
 * @param {Element} root
 * @param {string} baseUrl
 */
function resolveImages(root, baseUrl) {
  root.querySelectorAll('img[src]').forEach((img) => {
    img.src = new URL(img.getAttribute('src'), baseUrl).href;
    img.loading = 'lazy';
  });
}

/**
 * Applies the link target rules: other sites and files open in a new tab.
 * Authors can override with a trailing #_blank (new tab) or #_self (same tab) on the URL.
 * @param {HTMLAnchorElement} a
 * @returns {boolean} true when the link opens in a new tab
 */
function applyLinkTarget(a) {
  const raw = a.getAttribute('href') || '';
  if (raw.startsWith('#')) return false;
  let newTab;
  const marker = raw.match(/#_(blank|self)$/);
  if (marker) {
    a.href = raw.slice(0, -marker[0].length);
    newTab = marker[1] === 'blank';
  } else {
    const url = new URL(a.href, window.location.href);
    newTab = url.origin !== window.location.origin || /\.(pdf|docx?|xlsx?|pptx?|zip)$/i.test(url.pathname);
  }
  if (newTab) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
  return newTab;
}

/**
 * Accessibility tool links (#theme, #font-plus, #font-minus, ReadSpeaker).
 * They reuse the header's matching control when it is on the page so both stay in sync.
 * @param {HTMLAnchorElement} a
 */
function decorateToolLink(a) {
  const href = a.getAttribute('href') || '';
  const root = document.documentElement;
  const runHeaderTool = (e, fallback) => {
    e.preventDefault();
    const headerTool = document.querySelector(`header a[href="${href}"]`);
    if (headerTool) headerTool.click();
    else fallback();
  };
  if (href === '#theme') {
    a.setAttribute('role', 'button');
    a.addEventListener('click', (e) => runHeaderTool(e, () => {
      const gray = !root.classList.contains('theme-gray');
      root.classList.toggle('theme-gray', gray);
      localStorage.setItem('theme', gray ? 'theme-gray' : 'theme-default');
    }));
  } else if (href === '#font-plus' || href === '#font-minus') {
    const step = href === '#font-plus' ? 1 : -1;
    a.setAttribute('role', 'button');
    a.addEventListener('click', (e) => runHeaderTool(e, () => {
      const size = parseInt(root.style.fontSize, 10) || FONT_MIN;
      const next = Math.min(FONT_MAX, Math.max(FONT_MIN, size + step));
      root.style.fontSize = `${next}px`;
      sessionStorage.setItem('font-size', next);
    }));
  } else if (/readspeaker\.com/.test(href)) {
    const url = new URL(a.href);
    url.searchParams.set('url', window.location.href);
    a.href = url.href;
    a.target = '_blank';
    a.rel = 'noopener nofollow';
  }
}

/**
 * Turns a fragment list into a footer list (text links or icon tiles).
 * @param {Element} ul
 * @param {function} openDialog
 * @returns {Element}
 */
function buildList(ul, openDialog) {
  const links = [...ul.querySelectorAll('a')];
  const isIconList = links.length > 0 && links.every((a) => a.querySelector('img') && !a.textContent.trim());
  ul.className = isIconList ? 'footer-icons' : 'footer-list';
  links.forEach((a) => {
    const img = a.querySelector('img');
    if (isIconList) {
      const label = a.title || img?.alt || '';
      a.className = 'footer-icon-link';
      if (label) {
        a.setAttribute('aria-label', label);
        a.title = label;
      }
      if (img) img.alt = '';
    } else {
      a.className = 'footer-link';
    }
    const href = a.getAttribute('href') || '';
    if (href === '#video-call') {
      a.setAttribute('role', 'button');
      a.addEventListener('click', (e) => {
        e.preventDefault();
        openDialog(a);
      });
    } else if (href.startsWith('#') || /readspeaker\.com/.test(href)) {
      decorateToolLink(a);
    } else if (applyLinkTarget(a) && !isIconList) {
      a.classList.add('footer-link-external');
    }
  });
  return ul;
}

/**
 * Builds the link columns. Each heading starts a group; consecutive icon groups
 * share one column, every text-link group gets its own column.
 * @param {Element} section
 * @param {function} openDialog
 * @returns {Element}
 */
function buildColumns(section, openDialog) {
  const columns = el('div', 'footer-columns');
  let column = null;
  let lastWasIcons = false;
  [...section.children].forEach((child) => {
    if (/^H[1-6]$/.test(child.tagName)) {
      const list = child.nextElementSibling?.tagName === 'UL' ? child.nextElementSibling : null;
      const links = list ? [...list.querySelectorAll('a')] : [];
      const iconGroup = links.length > 0 && links.every((a) => a.querySelector('img') && !a.textContent.trim());
      if (!column || !(iconGroup && lastWasIcons)) {
        column = el('div', 'footer-column');
        columns.append(column);
      }
      const title = el('h2', 'footer-title');
      title.append(...child.childNodes);
      column.append(title);
      if (list) column.append(buildList(list, openDialog));
      lastWasIcons = iconGroup;
    }
  });
  return columns;
}

/**
 * Bottom bar: legal links, copyright and partner logos.
 * @param {Element} section
 * @returns {Element}
 */
function buildBottom(section) {
  const bottom = el('div', 'footer-bottom');
  const text = el('div', 'footer-bottom-text');
  const legal = section.querySelector(':scope > ul');
  if (legal) {
    legal.className = 'footer-legal';
    legal.querySelectorAll('a').forEach((a) => {
      a.className = 'footer-link';
      applyLinkTarget(a);
    });
    text.append(legal);
  }
  const paras = [...section.querySelectorAll(':scope > p')];
  const copyPara = paras.find((p) => !p.querySelector('img') && p.textContent.trim());
  if (copyPara) {
    const copy = el('p', 'footer-copyright');
    const value = copyPara.textContent.trim();
    const year = value.match(/^(.*?)\s*(\d{4})$/);
    if (year) {
      const [, owner, yearText] = year;
      const yearSpan = el('span', 'footer-year');
      yearSpan.textContent = yearText;
      copy.append(owner, yearSpan);
    } else {
      copy.textContent = value;
    }
    text.append(copy);
  }
  bottom.append(text);
  const logoPara = paras.find((p) => p.querySelector('img'));
  if (logoPara) {
    const logos = el('div', 'footer-logos');
    [...logoPara.children].forEach((child) => {
      const item = el('div', 'footer-logo');
      if (child.tagName === 'A') applyLinkTarget(child);
      item.append(child);
      logos.append(item);
    });
    bottom.append(logos);
  }
  return bottom;
}

/**
 * Sign-language video call dialog built from the dialog section copy.
 * @param {Element} section
 * @param {Element} [icon] image shown at the top of the dialog
 * @returns {{dialog: HTMLDialogElement, open: function}}
 */
function buildDialog(section, icon) {
  const dialog = el('dialog', 'footer-dialog');
  const body = el('div', 'footer-dialog-body');
  let opener = null;
  const close = () => {
    dialog.close();
    opener?.focus();
  };
  [...section.children].forEach((child) => {
    const link = child.querySelector('a');
    if (link && link.getAttribute('href') === '#close') {
      const btn = el('button', 'footer-dialog-close');
      btn.type = 'button';
      btn.setAttribute('aria-label', link.title || link.textContent.trim());
      btn.textContent = link.textContent.trim();
      btn.addEventListener('click', close);
      dialog.append(btn);
    } else if (/^H[1-6]$/.test(child.tagName)) {
      if (icon) {
        const iconWrap = el('span', 'footer-dialog-icon');
        const img = icon.cloneNode(true);
        img.alt = '';
        img.className = 'dialog-icon-img';
        iconWrap.append(img);
        body.append(iconWrap);
      }
      child.className = 'footer-dialog-title';
      body.append(child);
    } else if (link) {
      link.className = 'footer-dialog-button';
      applyLinkTarget(link);
      const actions = el('p', 'footer-dialog-actions');
      actions.append(link);
      body.append(actions);
    } else {
      child.className = 'footer-dialog-text';
      body.append(child);
    }
  });
  dialog.append(body);
  dialog.setAttribute('aria-labelledby', 'footer-dialog-title');
  const title = body.querySelector('.footer-dialog-title');
  if (title) title.id = 'footer-dialog-title';
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });
  dialog.addEventListener('cancel', () => opener?.focus());
  return {
    dialog,
    open: (trigger) => {
      opener = trigger;
      dialog.showModal();
    },
  };
}

/**
 * Floating buttons: sign-language call and back to top.
 * @param {Element} section
 * @param {function} openDialog
 * @returns {{floating: Element, backTop: Element|null}}
 */
function buildFloating(section, openDialog) {
  const floating = el('div', 'footer-floating');
  let backTop = null;
  section.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (href === '#top') {
      backTop = a;
      const label = a.textContent.trim();
      a.className = 'footer-back-top';
      a.setAttribute('role', 'button');
      a.setAttribute('aria-label', label);
      a.title = label;
      a.textContent = '';
      a.append(el('span', 'footer-back-top-icon'));
      a.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      return;
    }
    const img = a.querySelector('img');
    const label = a.title || img?.alt || '';
    a.className = 'footer-floating-link';
    if (label) {
      a.setAttribute('aria-label', label);
      a.title = label;
    }
    if (img) img.alt = '';
    if (href === '#video-call') {
      a.setAttribute('role', 'button');
      a.addEventListener('click', (e) => {
        e.preventDefault();
        openDialog(a);
      });
    } else {
      applyLinkTarget(a);
    }
    floating.append(a);
  });
  if (backTop) {
    const toggle = () => backTop.classList.toggle('is-visible', window.scrollY > BACK_TOP_OFFSET);
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }
  return { floating, backTop };
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const fragmentData = await fetchFooterFragment();
  if (!fragmentData) return;
  const fragment = document.createElement('div');
  fragment.innerHTML = fragmentData.html;
  resolveImages(fragment, fragmentData.url);
  const [mainSec, bottomSec, floatSec, dialogSec, cookieSec] = [...fragment.querySelectorAll(':scope > div')];

  block.textContent = '';
  let dialogApi = null;
  const openDialog = (trigger) => dialogApi?.open(trigger);

  const main = el('div', 'footer-main');
  const container = el('div', 'footer-container');
  if (mainSec) container.append(buildColumns(mainSec, openDialog));
  if (bottomSec) container.append(buildBottom(bottomSec));
  main.append(container);
  block.append(main);

  if (floatSec) {
    const { floating, backTop } = buildFloating(floatSec, openDialog);
    if (floating.children.length) block.append(floating);
    if (backTop) block.append(backTop);
  }
  if (dialogSec) {
    const icon = block.querySelector('.footer-floating-link img');
    dialogApi = buildDialog(dialogSec, icon);
    block.append(dialogApi.dialog);
  }
  const cookieNotice = buildCookieNotice(cookieSec);
  if (cookieNotice) document.body.append(cookieNotice);
}
