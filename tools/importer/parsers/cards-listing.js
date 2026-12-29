/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-listing
 * Block contract (blocks/cards-listing): one row per card
 *   [icon image | title heading, tag list (ul), Details link paragraph]
 *
 * Variants (decided from markup only):
 *   - cards-listing            Related products swiper (.program-slider / .swiper-wrapper):
 *                              one row per .swiper-slide (.about-card); swiper clone slides
 *                              (.swiper-slide-duplicate) are ignored.
 *   - cards-listing (bordered) Product-services grid under .programe-details.programes
 *                              (.item-card). A section heading inside the matched element
 *                              (e.g. h2.sub-title) is kept as default content before the block.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();

  const slides = [...element.querySelectorAll('.swiper-slide')]
    .filter((s) => !s.classList.contains('swiper-slide-duplicate'));
  const gridCards = [...element.querySelectorAll('.item-card')];
  const bordered = !slides.length && gridCards.length > 0;

  let cards;
  if (slides.length) {
    cards = slides.map((s) => s.querySelector('.about-card') || s);
  } else if (gridCards.length) {
    cards = gridCards;
  } else {
    cards = [...element.querySelectorAll('.about-card')];
  }

  // nothing card-like in the matched element (selector hit another block's wrapper): leave it
  if (!cards.length) return;

  // de-duplicate identical cards (same link + title), keeping document order
  const seen = new Set();
  cards = cards.filter((card) => {
    const titleEl = card.querySelector('.item-card__title, .title, h2, h3, h4');
    const link = card.querySelector('a[href]');
    const key = `${clean(titleEl && titleEl.textContent)}|${link ? link.getAttribute('href') : ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const cells = cards.map((card) => {
    // icon
    const srcImg = card.querySelector('.item-card__icon img, .details-icon img, img');
    let iconCell = '';
    if (srcImg) {
      const img = document.createElement('img');
      img.src = srcImg.src || srcImg.getAttribute('src');
      img.alt = srcImg.getAttribute('alt') || '';
      iconCell = img;
    }

    const body = [];
    // title
    const titleEl = card.querySelector('.item-card__title, .about-card__body > .title, .title, h2, h3, h4');
    if (titleEl && clean(titleEl.textContent)) {
      const h3 = document.createElement('h3');
      h3.textContent = clean(titleEl.textContent);
      body.push(h3);
    }
    // visible description (source renders an empty, hidden <p> on most cards)
    const desc = card.querySelector('.item-card__description');
    if (desc && clean(desc.textContent) && !/display\s*:\s*none/i.test(desc.getAttribute('style') || '')) {
      const p = document.createElement('p');
      p.textContent = clean(desc.textContent);
      body.push(p);
    }
    // tags
    const tagItems = [...card.querySelectorAll('.tags li')].map((li) => clean(li.textContent)).filter(Boolean);
    if (tagItems.length) {
      const ul = document.createElement('ul');
      tagItems.forEach((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        ul.append(li);
      });
      body.push(ul);
    }
    // Details link
    const link = card.querySelector('a.btn[href], .about-card__footer a[href], a[href]');
    if (link) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = clean(link.textContent);
      p.append(a);
      body.push(p);
    }
    return [iconCell, body];
  });

  // keep a section heading that sits inside the matched element (outside the cards)
  const sectionHeading = [...element.querySelectorAll('h1, h2')]
    .find((h) => !h.closest('.item-card, .about-card, .swiper-slide'));
  if (sectionHeading && clean(sectionHeading.textContent)) {
    const h = document.createElement(sectionHeading.tagName.toLowerCase());
    h.textContent = clean(sectionHeading.textContent);
    element.before(h);
  }

  const name = bordered ? 'cards-listing (bordered)' : 'cards-listing';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
