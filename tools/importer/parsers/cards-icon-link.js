/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-icon-link
 * Block contract (blocks/cards-icon-link): one row per card
 *   [icon image | title heading, optional description, CTA link paragraph]
 * Variant: always 'cards-icon-link (light-2)' (the only cataloged variant).
 *
 * Source: main > div.contact-us > div.container > div.row (card columns)
 *   .about-card .details-icon img -> icon (SVG kept as <img>)
 *   .title                        -> h3
 *   .description                  -> paragraph (when visible and non-empty)
 *   .about-card__footer a         -> CTA paragraph (href kept, incl. tel:)
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
  const absUrl = (u) => {
    if (!u) return '';
    try { return new URL(u, 'https://www.hrdf.org.sa/').href; } catch (e) { return u; }
  };

  const cards = [...element.querySelectorAll('.about-card')];
  if (!cards.length) return;

  const cells = cards.map((card) => {
    const srcImg = card.querySelector('.details-icon img, img');
    let iconCell = '';
    if (srcImg) {
      const img = document.createElement('img');
      img.src = absUrl(srcImg.getAttribute('src') || srcImg.src);
      img.alt = srcImg.getAttribute('alt') || '';
      iconCell = img;
    }

    const body = [];
    const titleEl = card.querySelector('.about-card__body > .title, .title, h2, h3, h4');
    if (titleEl && clean(titleEl.textContent)) {
      const h3 = document.createElement('h3');
      h3.textContent = clean(titleEl.textContent);
      body.push(h3);
    }
    const desc = card.querySelector('.description');
    if (desc && clean(desc.textContent) && !/display\s*:\s*none/i.test(desc.getAttribute('style') || '')) {
      const p = document.createElement('p');
      p.textContent = clean(desc.textContent);
      body.push(p);
    }
    const link = card.querySelector('.about-card__footer a[href], a[href]');
    if (link && clean(link.textContent)) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = clean(link.textContent);
      p.append(a);
      body.push(p);
    }
    return [iconCell, body.length ? body : ''];
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-icon-link (light-2)', cells });
  element.replaceWith(block);
}
