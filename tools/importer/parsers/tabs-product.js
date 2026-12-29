/* eslint-disable */
/* global WebImporter */

/**
 * Parser: tabs-product
 * Source: #page-content-div > .programe-details.programes > div with ul.nav-tabs + .tab-content
 *   (the catalog sometimes matches only the ul.nav-tabs; the parser then works on the
 *   nearest ancestor that also holds the .tab-content panes).
 * Block contract (blocks/tabs-product):
 *   Row 1 (optional, single cell): heading (h2.sub-title, e.g. "Product Details")
 *   Then one row per tab: [tab label | panel content]
 * Tabs are paired with panes via the button's data-bs-target / aria-controls id (fallback:
 * document order). Tabs whose pane is empty are skipped. FAQ accordions become
 * question heading + answer content; Word-paste wrappers are unwrapped.
 * Variants (markup only): with heading -> 'tabs-product'; heading-less single tab ->
 * 'tabs-product (alt)'; heading-less multiple tabs -> 'tabs-product (alt-2)'.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/[\s\u00a0\u200b]+/g, ' ').trim();

  // ---- locate the root holding both the tab list and the panes ----
  let root = element;
  while (root && !root.querySelector('.tab-content') && root.parentElement && root.parentElement.tagName !== 'MAIN' && root.parentElement.tagName !== 'BODY') {
    if (root.parentElement.id === 'page-content-div') break;
    root = root.parentElement;
  }
  if (!root || !root.querySelector('.tab-content')) root = element;

  // ---- content sanitizer (shared logic with service-detail) ----
  function sanitize(src) {
    const box = document.createElement('div');
    box.innerHTML = src.innerHTML;
    box.querySelectorAll('script, style, button.btn-close, iframe').forEach((n) => n.remove());
    box.querySelectorAll('[style]').forEach((n) => {
      if (/display\s*:\s*none/i.test(n.getAttribute('style'))) n.remove();
    });
    // FAQ accordion -> h3 question + answer body
    box.querySelectorAll('.accordion-item').forEach((item) => {
      const q = item.querySelector('.accordion-button, .accordion-header');
      const body = item.querySelector('.accordion-body') || item.querySelector('.accordion-collapse');
      const frag = [];
      if (q && clean(q.textContent)) {
        const h = document.createElement('h3');
        h.textContent = clean(q.textContent);
        frag.push(h);
      }
      if (body) frag.push(...body.childNodes);
      item.replaceWith(...frag);
    });
    // unwrap presentational wrappers
    box.querySelectorAll('div, span, font, section, article').forEach((n) => n.replaceWith(...n.childNodes));
    // nested tables cannot live inside a block cell: header row + data rows -> list
    box.querySelectorAll('table').forEach((table) => {
      const rows = [...table.querySelectorAll('tr')].map((tr) => [...tr.children].map((c) => clean(c.textContent)));
      const ul = document.createElement('ul');
      if (rows.length > 1) {
        const [head, ...data] = rows;
        data.forEach((r) => r.forEach((v, i) => {
          if (!v && !head[i]) return;
          const li = document.createElement('li');
          if (head[i]) {
            const s = document.createElement('strong');
            s.textContent = head[i];
            li.append(s, `: ${v}`);
          } else li.textContent = v;
          ul.append(li);
        }));
      } else {
        rows.flat().filter(Boolean).forEach((v) => {
          const li = document.createElement('li');
          li.textContent = v;
          ul.append(li);
        });
      }
      table.replaceWith(ul);
    });
    // strip attributes except href/src/alt/title
    box.querySelectorAll('*').forEach((n) => {
      [...n.attributes].forEach((attr) => {
        if (!['href', 'src', 'alt', 'title', 'colspan', 'rowspan'].includes(attr.name)) n.removeAttribute(attr.name);
      });
    });
    // drop empty paragraphs / list items / headings
    box.querySelectorAll('p, li, h1, h2, h3, h4, h5, h6, strong, b, em').forEach((n) => {
      if (!clean(n.textContent) && !n.querySelector('img, a[href], br + *')) n.remove();
    });
    // merge consecutive lists of the same kind (Word paste emits one list per item)
    [...box.querySelectorAll('ul, ol')].forEach((list) => {
      let next = list.nextSibling;
      while (next && next.nodeType === 3 && !clean(next.textContent)) next = next.nextSibling;
      if (next && next.nodeType === 1 && next.tagName === list.tagName && list.parentNode) {
        next.prepend(...list.childNodes);
        list.remove();
      }
    });
    // wrap stray top-level text
    [...box.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        if (clean(n.textContent)) {
          const p = document.createElement('p');
          p.textContent = clean(n.textContent);
          n.replaceWith(p);
        } else n.remove();
      }
    });
    return [...box.childNodes];
  }

  // ---- heading ----
  const headingEl = [...root.querySelectorAll('h1, h2, .sub-title')]
    .find((h) => !h.closest('.tab-content, .nav-tabs'));

  // ---- tabs ----
  const buttons = [...root.querySelectorAll('.nav-tabs .nav-link, [role="tablist"] [role="tab"]')]
    .filter((b, i, arr) => arr.indexOf(b) === i);
  const panes = [...root.querySelectorAll('.tab-content > .tab-pane')];
  const tabRows = [];
  buttons.forEach((btn, i) => {
    const label = clean(btn.textContent);
    if (!label) return;
    const target = (btn.getAttribute('data-bs-target') || '').replace(/^#/, '') || btn.getAttribute('aria-controls') || '';
    let pane = target ? panes.find((p) => p.id === target) : null;
    if (!pane && !target) pane = panes[i];
    if (!pane) return;
    const content = sanitize(pane);
    if (!content.some((n) => clean(n.textContent) || (n.querySelector && n.querySelector('img')))) return;
    tabRows.push([label, content]);
  });

  if (!tabRows.length && !headingEl) return;

  const cells = [];
  if (headingEl && clean(headingEl.textContent)) {
    const h = document.createElement('h2');
    h.textContent = clean(headingEl.textContent);
    cells.push([h]);
  }
  cells.push(...tabRows);

  let name = 'tabs-product';
  if (!headingEl) name = buttons.length > 1 ? 'tabs-product (alt-2)' : 'tabs-product (alt)';

  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  root.replaceWith(block);
}
