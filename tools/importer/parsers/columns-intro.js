/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-intro
 * Block contract (blocks/columns-intro): one row [logo image | intro text]
 *
 * Source: main > div.about > div.container > div.row.align-items-center
 *   first column  (.about-img img) -> logo image (SVG kept as <img>)
 *   other column  (p)              -> intro text paragraphs
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
  const absUrl = (u) => {
    if (!u) return '';
    try { return new URL(u, 'https://www.hrdf.org.sa/').href; } catch (e) { return u; }
  };

  const srcImg = element.querySelector('.about-img img, img');
  let imageCell = '';
  if (srcImg) {
    const img = document.createElement('img');
    img.src = absUrl(srcImg.getAttribute('src') || srcImg.src);
    img.alt = srcImg.getAttribute('alt') || '';
    imageCell = img;
  }

  const textCell = [];
  [...element.querySelectorAll('p')]
    .filter((p) => !p.closest('.about-img') && clean(p.textContent))
    .forEach((src) => {
      const p = document.createElement('p');
      p.textContent = clean(src.textContent);
      textCell.push(p);
    });

  if (!imageCell && !textCell.length) return;
  const cells = [[imageCell, textCell.length ? textCell : '']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-intro', cells });
  element.replaceWith(block);
}
