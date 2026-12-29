/* eslint-disable */
/* global WebImporter */

/**
 * Parser: hero-banner
 * Block contract (blocks/hero-banner):
 *   Row 1: background image
 *   Row 2: tagline text (+ optional title) and CTA link paragraph
 *
 * Source: main > div.hero.hero--banner
 *   .hero-img img            -> Row 1
 *   .hero-title (when filled) -> h1 in Row 2
 *   .hero-description         -> tagline paragraphs (inline formatting kept)
 *   a.hero-action             -> CTA paragraph
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
  const absUrl = (u) => {
    if (!u) return '';
    try { return new URL(u, 'https://www.hrdf.org.sa/').href; } catch (e) { return u; }
  };
  const stripAttrs = (root) => {
    [root, ...root.querySelectorAll('*')].forEach((el) => {
      [...el.attributes].forEach((attr) => {
        if (!(el.tagName === 'A' && attr.name === 'href')) el.removeAttribute(attr.name);
      });
    });
    return root;
  };

  const cells = [];

  // Row 1: background image
  const srcImg = element.querySelector('.hero-img img, picture img, img');
  if (srcImg) {
    const img = document.createElement('img');
    img.src = absUrl(srcImg.getAttribute('src') || srcImg.src);
    img.alt = srcImg.getAttribute('alt') || '';
    cells.push([img]);
  }

  // Row 2: tagline + CTA
  const content = [];
  const title = element.querySelector('.hero-title');
  if (title && clean(title.textContent)) {
    const h1 = document.createElement('h1');
    h1.textContent = clean(title.textContent);
    content.push(h1);
  }
  const desc = element.querySelector('.hero-description');
  if (desc && clean(desc.textContent)) {
    const paras = [...desc.querySelectorAll(':scope > p')].filter((p) => clean(p.textContent));
    if (paras.length) {
      paras.forEach((p) => content.push(stripAttrs(p.cloneNode(true))));
    } else {
      const p = document.createElement('p');
      p.textContent = clean(desc.textContent);
      content.push(p);
    }
  }
  const cta = element.querySelector('a.hero-action[href], .hero-caption a[href]');
  if (cta && clean(cta.textContent)) {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = cta.getAttribute('href');
    a.textContent = clean(cta.textContent);
    p.append(a);
    content.push(p);
  }
  if (content.length) cells.push([content]);

  if (!cells.length) return;
  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
