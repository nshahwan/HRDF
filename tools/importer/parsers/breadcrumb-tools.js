/* eslint-disable */
/* global WebImporter */

/**
 * Parser: breadcrumb-tools
 * Source: main > div.title-section (breadcrumb nav + .page-actions tool buttons).
 * Block contract (blocks/breadcrumb-tools):
 *   Row 1: breadcrumb list (links; last item plain text = current page)
 *   Row 2: one list item per tool (print, share, email, listen).
 * Tools are detected from markup only (dropdown / mailto / readspeaker / plain "#" button),
 * never from label text. Each tool item = source icon + a link whose href carries the tool
 * type (#print, #share, #listen, mailto:) wrapping the source icon, so the block's
 * detectTool() works in both Arabic and English (the block supplies the localized label).
 * The share dropdown's per-network links are not authored: the block's share tool uses
 * the Web Share API / clipboard instead.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();

  // ---- Row 1: breadcrumb trail ----
  const crumbs = [...element.querySelectorAll('ol.breadcrumb > li, nav[aria-label] ol > li')]
    .filter((li, i, arr) => arr.indexOf(li) === i);
  const trail = document.createElement('ul');
  crumbs.forEach((li, i) => {
    const text = clean(li.textContent);
    if (!text) return;
    const item = document.createElement('li');
    const link = li.querySelector('a[href]');
    const isLast = i === crumbs.length - 1;
    if (link && !isLast && !li.classList.contains('active')) {
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = clean(link.textContent);
      item.append(a);
    } else {
      item.textContent = text;
    }
    trail.append(item);
  });

  // ---- Row 2: page tools ----
  const actions = element.querySelector('.page-actions');
  const tools = document.createElement('ul');
  if (actions) {
    const buttons = [...actions.querySelectorAll('a.page-action-btn')];
    buttons.forEach((btn) => {
      const href = btn.getAttribute('href') || '';
      let type = null;
      let toolHref = null;
      if (btn.classList.contains('dropdown-toggle') || btn.closest('.dropdown')) {
        type = 'share';
        toolHref = '#share';
      } else if (/^mailto:/i.test(href) || btn.classList.contains('send_friend')) {
        type = 'email';
        toolHref = /^mailto:/i.test(href) ? href : '#email';
      } else if (btn.classList.contains('readspeak-action') || /readspeaker/i.test(href)) {
        type = 'listen';
        toolHref = '#listen';
      } else {
        const src = (btn.querySelector('img') && btn.querySelector('img').getAttribute('src')) || '';
        if (/print/i.test(src) || href === '#' || href === '') {
          type = 'print';
          toolHref = '#print';
        }
      }
      if (!type) return;
      const item = document.createElement('li');
      const a = document.createElement('a');
      a.href = toolHref;
      const srcImg = btn.querySelector('img');
      if (srcImg) {
        const img = document.createElement('img');
        img.src = srcImg.src || srcImg.getAttribute('src');
        img.alt = srcImg.getAttribute('alt') || '';
        a.append(img);
      } else {
        a.textContent = clean(btn.getAttribute('title')) || type;
      }
      item.append(a);
      tools.append(item);
    });
  }

  const cells = [];
  // single-cell rows
  cells.push([trail]);
  if (tools.children.length) cells.push([tools]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'breadcrumb-tools', cells });
  element.replaceWith(block);
}
