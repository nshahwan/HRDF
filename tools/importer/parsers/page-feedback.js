/* eslint-disable */
/* global WebImporter */

/**
 * Parser: page-feedback
 * Block contract (blocks/page-feedback):
 *   Row 1: question. Row 2: [Yes label | No label].
 *   Row 3 (optional): result summary. Row 4 (optional): thank-you message.
 *
 * The catalog maps three different source elements to this variant; each is handled
 * from its markup so no content is lost:
 *   1. div.feedback-section ("was this page helpful" poll)  -> page-feedback block.
 *   2. div.last-editwith-border (last-updated line + visit counter) -> NOT a block.
 *      The block's optional row 3 is the poll result summary, so the last-updated
 *      line is kept as default content (a paragraph). The visit counter is a live
 *      runtime value and is dropped.
 *   3. .consulting-details > div.section-header (page h1 + action links) -> NOT a block.
 *      Kept as default content: the h1 and one paragraph per action link.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/[\s\u00a0\u200b]+/g, ' ').trim();

  // ---- 2. last-updated line ----
  if (element.matches('.last-editwith-border, .last-edit') || (!element.querySelector('.feedback-section__header, .btnPageRate') && element.querySelector('.last-edit'))) {
    const out = [];
    const src = element.querySelector('.last-edit > p, .last-edit p') || element.querySelector('p');
    const text = clean(src && src.textContent);
    if (text) {
      const p = document.createElement('p');
      p.textContent = text;
      out.push(p);
    }
    // visit counter (label + number), kept as a plain line so no source text is lost
    const views = element.querySelector('.views');
    if (views) {
      const label = clean(views.querySelector('.views-text, label') && views.querySelector('.views-text, label').textContent);
      const count = clean(views.querySelector('#views-count, span') && views.querySelector('#views-count, span').textContent);
      const line = [label, count].filter(Boolean).join(' : ');
      if (line) {
        const p = document.createElement('p');
        p.textContent = line;
        out.push(p);
      }
    }
    if (out.length) element.replaceWith(...out);
    else element.remove();
    return;
  }

  // ---- 3. consulting section header ----
  if (element.matches('.section-header') || (!element.querySelector('.feedback-section__header, .btnPageRate') && element.querySelector('.section-title, .header-actions'))) {
    const out = [];
    const h = element.querySelector('h1, h2, h3');
    if (h && clean(h.textContent)) {
      const heading = document.createElement(h.tagName.toLowerCase());
      heading.textContent = clean(h.textContent);
      out.push(heading);
    }
    [...element.querySelectorAll('.header-actions a[href], a.btn[href]')].forEach((link) => {
      if (!clean(link.textContent)) return;
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = clean(link.textContent);
      p.append(a);
      out.push(p);
    });
    if (out.length) element.replaceWith(...out);
    else element.remove();
    return;
  }

  // ---- 1. feedback poll ----
  const titleEl = element.querySelector('.feedback-section__title') || element.querySelector('h2, h3, .h3');
  const question = clean(titleEl && titleEl.textContent);

  const answerLinks = [...element.querySelectorAll('.btnPageRate')];
  const yes = answerLinks.find((a) => a.getAttribute('data-val') === 'true') || answerLinks[0];
  const no = answerLinks.find((a) => a.getAttribute('data-val') === 'false') || answerLinks[1];

  const cells = [];
  cells.push([question]);
  cells.push([clean(yes && yes.textContent), clean(no && no.textContent)]);

  const count = element.querySelector('.feedback-section__count');
  const thanks = element.querySelector('.feedback-section__header .successful-response-message, .successful-response-message');
  const countText = clean(count && count.textContent);
  const thanksText = clean(thanks && thanks.textContent);
  if (countText || thanksText) cells.push([countText, '']);
  if (thanksText) cells.push([thanksText, '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'page-feedback', cells });
  element.replaceWith(block);
}
