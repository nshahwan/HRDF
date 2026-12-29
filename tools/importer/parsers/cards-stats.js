/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-stats
 * Block contract (blocks/cards-stats): one row per tile [icon | value | label]
 *
 * Source: main > div.open-data .statistics-slider > div.swiper-wrapper
 *   .statistics-card .icon img      -> icon (SVG kept as <img>)
 *   .count-to[data-to] + .count-percentage -> value, e.g. "91 %"
 *     (data-to is the final figure; the element text is a mid-animation counter value)
 *   .statistics-info               -> label
 * Swiper loop clones (.swiper-slide-duplicate) are skipped and identical tiles de-duplicated.
 * The section header (h2 + description) lives outside the matched element: default content.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
  const absUrl = (u) => {
    if (!u) return '';
    try { return new URL(u, 'https://www.hrdf.org.sa/').href; } catch (e) { return u; }
  };

  const tiles = [...element.querySelectorAll('.statistics-card')]
    .filter((t) => !t.closest('.swiper-slide-duplicate'));
  if (!tiles.length) return;

  const seen = new Set();
  const cells = [];
  tiles.forEach((tile) => {
    const srcImg = tile.querySelector('.icon img, img');
    const counter = tile.querySelector('.count-to') || tile.querySelector('.statistics-no');
    let number = '';
    if (counter) {
      const to = clean(counter.getAttribute('data-to'));
      number = /^[\d.,\u0660-\u0669]+$/.test(to) ? to : clean(counter.textContent);
    }
    const suffixEl = tile.querySelector('.count-percentage');
    const suffix = suffixEl ? clean(suffixEl.textContent) : '';
    const value = clean(`${number} ${suffix}`);
    const labelEl = tile.querySelector('.statistics-info');
    const label = labelEl ? clean(labelEl.textContent) : '';
    const iconSrc = srcImg ? absUrl(srcImg.getAttribute('src') || srcImg.src) : '';

    const key = `${iconSrc}|${value}|${label}`;
    if (seen.has(key) || (!value && !label)) return;
    seen.add(key);

    let iconCell = '';
    if (srcImg) {
      const img = document.createElement('img');
      img.src = iconSrc;
      img.alt = srcImg.getAttribute('alt') || '';
      iconCell = img;
    }
    let valueCell = '';
    if (value) {
      valueCell = document.createElement('p');
      valueCell.textContent = value;
    }
    let labelCell = '';
    if (label) {
      labelCell = document.createElement('p');
      labelCell.textContent = label;
    }
    cells.push([iconCell, valueCell, labelCell]);
  });

  if (!cells.length) return;
  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-stats', cells });
  element.replaceWith(block);
}
