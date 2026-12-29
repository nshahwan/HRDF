/* eslint-disable */
/* global WebImporter */

/**
 * HRDF cleanup transformer.
 *
 * beforeTransform: ONLY the catalog-captured removals
 *   1. replay payload.template.pageCleanup[<current page URL>] selector by selector
 *      (remove when exactly one element matches; skip on 0 or >1 matches)
 *   2. catalog cleanup.rules[] (from migration-work/catalog-template.json), outside <main>,
 *      applied only on pages that are not listed for the rule. In the catalog every page
 *      listed for a rule also has a pageCleanup entry, so "listed" == "has pageCleanup entry".
 *
 * afterTransform: site chrome / non-authorable leftovers.
 * Language-independent: only structural selectors are used (site is AR root + /en/).
 */

const CATALOG_RULES = [
  {
    rule: 'body [class*="modal"]:not(nav *)',
    base: 'body [class*="modal"]',
    exclude: (el) => !!el.closest('nav'),
  },
  {
    rule: '[class*="chat-widget"]',
    base: '[class*="chat-widget"]',
    exclude: () => false,
  },
];

function normalizePath(url) {
  if (!url) return '';
  let path = String(url);
  try {
    const u = new URL(path, 'https://www.hrdf.org.sa');
    // Import runner proxies pages via localhost?...&url=<source>; prefer the source URL.
    const proxied = u.searchParams && (u.searchParams.get('url') || u.searchParams.get('originalURL'));
    path = proxied ? new URL(proxied, 'https://www.hrdf.org.sa').pathname : u.pathname;
  } catch (e) {
    path = path.replace(/[?#].*$/, '');
  }
  try { path = decodeURI(path); } catch (e) { /* keep raw */ }
  path = path.replace(/\/index\.html?$/i, '/').replace(/\.html?$/i, '');
  if (!path.endsWith('/')) path += '/';
  return path.replace(/\/{2,}/g, '/').toLowerCase();
}

function sourceUrl(document, payload) {
  const params = (payload && payload.params) || {};
  return params.originalURL
    || (payload && payload.url)
    || (document.defaultView && document.defaultView.location && document.defaultView.location.href)
    || '';
}

function findPageCleanup(pageCleanup, currentPath) {
  if (!pageCleanup || typeof pageCleanup !== 'object') return null;
  const key = Object.keys(pageCleanup).find((k) => normalizePath(k) === currentPath);
  return key ? pageCleanup[key] : null;
}

function safeQueryAll(root, selector) {
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch (e) {
    return null;
  }
}

function removeAll(root, selectors) {
  selectors.forEach((sel) => {
    const found = safeQueryAll(root, sel);
    if (found) found.forEach((el) => el.remove());
  });
}

function isEmptyWrapper(el) {
  if (el.querySelector('img, picture, video, iframe, svg, hr, table, input, select, textarea, a[href]')) return false;
  return el.textContent.replace(/[\s\u00a0\u200b]+/g, '') === '';
}

function removeEmptyWrappers(root) {
  let changed = true;
  let guard = 0;
  while (changed && guard < 10) {
    changed = false;
    guard += 1;
    root.querySelectorAll('div, span, section').forEach((el) => {
      if (isEmptyWrapper(el)) {
        el.remove();
        changed = true;
      }
    });
  }
}

export default function transform(hookName, element, payload) {
  const document = element.ownerDocument || element;
  const body = document.body || element;

  if (hookName === 'beforeTransform') {
    const template = (payload && payload.template) || {};
    const currentPath = normalizePath(sourceUrl(document, payload));
    const selectors = findPageCleanup(template.pageCleanup, currentPath);

    // 1. Replay per-page cleanup in order.
    if (Array.isArray(selectors)) {
      selectors.forEach((sel) => {
        const matches = safeQueryAll(document, sel);
        if (matches && matches.length === 1) matches[0].remove();
      });
    }

    // 2. Catalog rules, outside main, only for pages not listed for the rule.
    const listed = Array.isArray(selectors);
    if (!listed) {
      CATALOG_RULES.forEach(({ rule, base, exclude }) => {
        let matches = safeQueryAll(document, rule);
        if (!matches) {
          matches = (safeQueryAll(document, base) || []).filter((el) => !exclude(el));
        }
        matches
          .filter((el) => !el.closest('main'))
          .forEach((el) => el.remove());
      });
    }
    return;
  }

  if (hookName === 'afterTransform') {
    removeAll(document, [
      // header / footer chrome (header sits inside main on this site, footer columns in main > .page-footer)
      'body > header',
      'main.inner-page > header.header',
      'main > header.header',
      'main.inner-page > div.page-footer',
      'body > footer',
      // overlays / widgets
      '#cookies',
      '.cookie',
      '.loader',
      '.search-popup',
      '.floating-links',
      '.back-top-btn',
      '#modalVidCall',
      '[class^="Vidlang"]',
      '.modalOverlayVidCall',
      '#wit-chat-widget',
      '[class*="chat-widget"]',
      'nav.muneer-trigger-button-box',
      '[class^="muneer-"]',
      // live widgets: today's day/date beside the homepage statistics title
      '.open-data .section-header .date-time-container',
      // non-content elements
      'script',
      'style',
      'noscript',
      'link',
      'iframe[src*="googletagmanager"]',
      'iframe[src*="doubleclick"]',
      'iframe[src*="facebook.com/tr"]',
      'iframe[width="0"]',
      'iframe[height="0"]',
      'iframe[style*="display: none"]',
      'iframe[style*="display:none"]',
    ]);

    // tracking / framework attributes
    body.querySelectorAll('[data-aos], [data-aos-delay], [data-aos-duration], [onclick], [data-gtm], [data-ga]').forEach((el) => {
      ['data-aos', 'data-aos-delay', 'data-aos-duration', 'data-aos-easing', 'onclick', 'data-gtm', 'data-ga'].forEach((a) => el.removeAttribute(a));
    });

    removeEmptyWrappers(body);
  }
}
