/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-title-bar
 * Source: .details-header (h1.item-title / h1.page-title + a.btn CTA link(s)).
 * Block contract (blocks/columns-title-bar): one row [title heading | CTA link(s)].
 * If the matched element has no heading (e.g. a mis-matched .page-actions toolbar inside
 * the title-section), it is left untouched for the breadcrumb-tools parser.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();

  const srcHeading = element.querySelector('h1, h2, h3');
  if (!srcHeading || !clean(srcHeading.textContent)) return;

  const level = /^H[1-6]$/.test(srcHeading.tagName) ? srcHeading.tagName.toLowerCase() : 'h1';
  const heading = document.createElement(level);
  heading.textContent = clean(srcHeading.textContent);

  // CTA links: direct button-style links outside the heading (skip page-tool icons).
  const links = [...element.querySelectorAll('a[href]')]
    .filter((a) => !srcHeading.contains(a))
    .filter((a) => !a.closest('.page-actions, .dropdown-menu'))
    .filter((a) => clean(a.textContent));

  const ctaCell = [];
  links.forEach((link) => {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = link.getAttribute('href');
    a.textContent = clean(link.textContent);
    const title = link.getAttribute('title');
    if (title) a.title = clean(title);
    p.append(a);
    ctaCell.push(p);
  });

  const cells = [[heading, ctaCell.length ? ctaCell : '']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-title-bar', cells });
  element.replaceWith(block);
}
