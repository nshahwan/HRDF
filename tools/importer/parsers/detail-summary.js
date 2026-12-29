/* eslint-disable */
/* global WebImporter */

/**
 * Parser: detail-summary
 * Source: #page-content-div > .consulting-details > div.row.g-4.mb-4
 *   (.col-lg-8 card = description body, .col-lg-4 .consulting-details-card = facts sidebar).
 * Block contract (blocks/detail-summary):
 *   Row 1: [main content]
 *   Then one row per fact: [label | value] or a single cell (status badge, date range).
 * Fact icons are inline <svg> in the source (no image URL), so facts use the
 * [label | value] form; the block supports it.
 * Variant: 'detail-summary (green-dark)' for the e-participation consulting/initiative
 * markup (.consulting-details-card / .consulting-details ancestor); plain otherwise.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/[\s\u00a0\u200b]+/g, ' ').trim();

  // ---- main content ----
  const mainSrc = element.querySelector('.col-lg-8 .card, .col-lg-8') || element.firstElementChild;
  const mainCell = [];
  if (mainSrc) {
    const clone = mainSrc.cloneNode(true);
    clone.querySelectorAll('[style*="display: none"], [style*="display:none"], script, style').forEach((n) => n.remove());
    // unwrap layout divs so only semantic content remains
    clone.querySelectorAll('div').forEach((d) => d.replaceWith(...d.childNodes));
    [...clone.childNodes].forEach((n) => {
      if (n.nodeType === 1) {
        if (!clean(n.textContent) && !n.querySelector('img, picture, iframe, video, a[href]')) return;
        mainCell.push(n);
      } else if (n.nodeType === 3 && clean(n.textContent)) {
        const p = document.createElement('p');
        p.textContent = clean(n.textContent);
        mainCell.push(p);
      }
    });
  }

  const cells = [[mainCell.length ? mainCell : '']];

  // ---- facts ----
  const factsRoot = element.querySelector('.consulting-details-card') || element.querySelector('.col-lg-4');
  if (factsRoot) {
    [...factsRoot.querySelectorAll('.details-item')].forEach((item) => {
      const title = item.querySelector('.info-title');
      const info = item.querySelector('.info');
      if (title && info) {
        const label = clean(title.textContent);
        // value: list of items, a tag, a value span or a link
        const list = info.querySelector('ul');
        let value;
        if (list) {
          value = document.createElement('ul');
          [...list.querySelectorAll('li')].forEach((li) => {
            const t = clean(li.textContent);
            if (!t) return;
            const nli = document.createElement('li');
            nli.textContent = t;
            value.append(nli);
          });
        } else {
          const link = info.querySelector('a[href]');
          const href = link ? link.getAttribute('href') : '';
          if (link && href && href !== '#' && !/^javascript:/i.test(href)) {
            value = document.createElement('p');
            const a = document.createElement('a');
            a.href = href;
            a.textContent = clean(link.textContent);
            value.append(a);
          } else {
            const parts = [...info.children].filter((c) => c !== title).map((c) => clean(c.textContent)).filter(Boolean);
            value = document.createElement('p');
            value.textContent = parts.join(' ');
          }
        }
        if (!clean(value.textContent)) {
          if (label) cells.push([label]);
          return;
        }
        cells.push([label, value]);
        return;
      }
      // status badge
      const status = item.querySelector('.consulting-status, .consulting-tags__item');
      if (status && clean(status.textContent)) {
        const p = document.createElement('p');
        p.textContent = clean(status.textContent);
        cells.push([p]);
        return;
      }
      // date range
      const dates = [...item.querySelectorAll('.date')].map((d) => clean(d.textContent)).filter(Boolean);
      if (dates.length) {
        const p = document.createElement('p');
        p.textContent = dates.join(' - ');
        cells.push([p]);
        return;
      }
      const text = clean(item.textContent);
      if (text) {
        const p = document.createElement('p');
        p.textContent = text;
        cells.push([p]);
      }
    });
  }

  const greenDark = !!(element.querySelector('.consulting-details-card') || element.closest('.consulting-details'));
  const name = greenDark ? 'detail-summary (green-dark)' : 'detail-summary';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
