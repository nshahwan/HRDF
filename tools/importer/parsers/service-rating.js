/* eslint-disable */
/* global WebImporter */

/**
 * Parser: service-rating
 * Source: main > div.wrapper > div.rating-section (star-rating form only).
 * Block contract (blocks/service-rating):
 *   Row 1: [summary text | average (0-5) | review count]
 *   Row 2: rate button label
 *   Row 3: [panel heading + description (+ question, info line) | submit label]
 *   Row 4: thank-you message
 * Star widgets, close button, comment textarea and hidden inputs are rebuilt by the block.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/[\s\u00a0\u200b]+/g, ' ').trim();
  const root = element.querySelector('.rating-section') || element;

  // ---- Row 1: summary ----
  const titleEl = root.querySelector('.rating-section__title');
  let summary = '';
  let average = '';
  if (titleEl) {
    const clone = titleEl.cloneNode(true);
    const avg = clone.querySelector('#rateAverage');
    if (avg) {
      average = clean(avg.textContent);
      avg.remove();
    }
    summary = clean(clone.textContent);
  }
  const countEl = root.querySelector('.rating-section__count');
  const count = clean(countEl && countEl.textContent);

  // ---- Row 2: toggle button ----
  const toggle = root.querySelector('.rating-section__header button[data-bs-toggle="collapse"], .rating-section__header button');
  const toggleLabel = clean(toggle && toggle.textContent);

  // ---- Row 3: panel intro + submit ----
  const intro = [];
  const card = root.querySelector('.rating-card') || root;
  const panelTitle = card.querySelector('.rating-card__title');
  if (panelTitle && clean(panelTitle.textContent)) {
    const h = document.createElement('h3');
    h.textContent = clean(panelTitle.textContent);
    intro.push(h);
  }
  card.querySelectorAll('.rating-card__description, .rating-section__question__title, .rating-section__question__description').forEach((el) => {
    if (!clean(el.textContent)) return;
    const p = document.createElement('p');
    p.textContent = clean(el.textContent);
    intro.push(p);
  });
  const commentLabel = card.querySelector('label[for="Comments"], label.form-label');
  if (commentLabel && clean(commentLabel.textContent)) {
    const p = document.createElement('p');
    p.textContent = clean(commentLabel.textContent);
    intro.push(p);
  }
  // info line with e-participation / subscription links (keep links)
  const info = [...card.querySelectorAll('p')].find((p) => p.querySelector('a[href]'));
  if (info) {
    const p = document.createElement('p');
    [...info.childNodes].forEach((n) => {
      if (n.nodeType === 1 && n.tagName === 'A') {
        const a = document.createElement('a');
        a.href = n.getAttribute('href');
        a.textContent = clean(n.textContent);
        p.append(a);
      } else {
        p.append(document.createTextNode((n.textContent || '').replace(/[\s\u00a0]+/g, ' ')));
      }
    });
    intro.push(p);
  }
  const submit = card.querySelector('button[type="submit"]');
  const submitLabel = clean(submit && submit.textContent);

  // ---- Row 4: thank-you ----
  const thanks = root.querySelector('.successful-response-message');
  const thanksText = clean(thanks && thanks.textContent);

  const cells = [];
  cells.push([summary, average, count]);
  cells.push([toggleLabel, '', '']);
  if (intro.length || submitLabel) cells.push([intro.length ? intro : '', submitLabel, '']);
  if (thanksText) cells.push([thanksText, '', '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'service-rating', cells });
  element.replaceWith(block);
}
