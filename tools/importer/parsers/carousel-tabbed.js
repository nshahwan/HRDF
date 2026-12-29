/* eslint-disable */
/* global WebImporter */

/**
 * Parser: carousel-tabbed
 * Block contract (blocks/carousel-tabbed):
 *   Row 1 (single cell): heading, description, optional background picture, trailing
 *          "View all" link paragraph
 *   Then one row per card: [tab label | card image ('' when absent) | card body]
 *
 * Variants (decided from markup only, never from text):
 *   - 'carousel-tabbed (image-green-dark-light)'  media center (section.media-center,
 *       news/event/story .img-card cards; body = date, title, Details link)
 *   - 'carousel-tabbed'                           programs tabs (div.about-details,
 *       .about-card cards; body = title, description, link)
 *
 * Tabs come from the tab buttons; each button is paired with its pane by id
 * (data-bs-target / aria-controls). Empty panes are skipped. Swiper clones
 * (.swiper-slide-duplicate) are ignored. Only one "View all" link is supported by the
 * block, so the first pane (in tab order) that has one provides it.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
  const absUrl = (u) => {
    if (!u) return '';
    try { return new URL(u, 'https://www.hrdf.org.sa/').href; } catch (e) { return u; }
  };
  const makeImg = (srcImg) => {
    const img = document.createElement('img');
    img.src = absUrl(srcImg.getAttribute('src') || srcImg.src);
    img.alt = srcImg.getAttribute('alt') || '';
    return img;
  };
  const linkPara = (href, text) => {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    p.append(a);
    return p;
  };

  const isMedia = element.classList.contains('media-center')
    || !!element.querySelector('.img-card, .news-slider');

  // ---- tabs and panes, paired by id
  const panesById = new Map();
  element.querySelectorAll('.tab-pane[id]').forEach((pane) => panesById.set(pane.getAttribute('id'), pane));
  const tabs = [];
  element.querySelectorAll('[role="tab"], .nav-link[data-bs-target]').forEach((btn) => {
    if (tabs.some((t) => t.btn === btn)) return;
    const target = (btn.getAttribute('data-bs-target') || '').replace(/^#/, '')
      || btn.getAttribute('aria-controls') || '';
    const pane = panesById.get(target);
    const label = clean(btn.textContent);
    if (pane && label) tabs.push({ btn, label, pane });
  });
  // no tab buttons: treat each pane (or the element) as an unlabeled group
  if (!tabs.length) {
    const panes = panesById.size ? [...panesById.values()] : [element];
    panes.forEach((pane) => tabs.push({ btn: null, label: '', pane }));
  }

  // ---- card rows
  const cardRows = [];
  let viewAll = null;
  tabs.forEach(({ label, pane }) => {
    const slides = [...pane.querySelectorAll('.swiper-slide')]
      .filter((s) => !s.classList.contains('swiper-slide-duplicate'));
    let cards = slides.length
      ? slides.map((s) => s.querySelector('.img-card, .about-card') || s)
      : [...pane.querySelectorAll('.img-card, .about-card')];
    cards = cards.filter((c) => clean(c.textContent) || c.querySelector('img'));
    if (!cards.length) return; // empty pane

    if (!viewAll) {
      const va = pane.querySelector('.section-footer a[href], .about-swiper__footer a[href]');
      if (va && clean(va.textContent)) viewAll = linkPara(va.getAttribute('href'), clean(va.textContent));
    }

    const seen = new Set();
    cards.forEach((card) => {
      const body = [];
      const cardLink = card.matches('a[href]') ? card : card.querySelector('a[href]');
      const href = cardLink ? cardLink.getAttribute('href') : '';

      // date (media cards)
      const dateEl = card.querySelector('.date');
      if (dateEl) {
        const parts = [...dateEl.querySelectorAll('span')].map((s) => clean(s.textContent)).filter(Boolean);
        const dateText = parts.length ? parts.join(' ') : clean(dateEl.textContent);
        if (dateText) {
          const p = document.createElement('p');
          p.textContent = dateText;
          body.push(p);
        }
      }

      // title
      const titleEl = card.querySelector('.item-title, .about-card__body > .title, .title, h2, h3, h4');
      const title = titleEl ? clean(titleEl.textContent) : '';
      const key = `${title}|${href}`;
      if (seen.has(key)) return;
      seen.add(key);
      if (title) {
        const h3 = document.createElement('h3');
        h3.textContent = title;
        body.push(h3);
      }

      // description (visible, non-empty)
      const desc = card.querySelector('.description');
      if (desc && clean(desc.textContent) && !/display\s*:\s*none/i.test(desc.getAttribute('style') || '')) {
        const p = document.createElement('p');
        p.textContent = clean(desc.textContent);
        body.push(p);
      }

      // link: media cards wrap everything in one <a> with a span.btn label;
      // program cards have an explicit footer link
      if (href) {
        const btn = card.querySelector('.about-card__footer a[href], .btn');
        const text = clean(btn && btn.textContent) || title;
        if (text) body.push(linkPara(href, text));
      }

      const srcImg = card.querySelector('.img-card__img img, .details-icon img, img');
      cardRows.push([label, srcImg ? makeImg(srcImg) : '', body.length ? body : '']);
    });
  });

  if (!cardRows.length) return;

  // ---- intro row
  const intro = [];
  const heading = element.querySelector('.section-title h2, .about-details__header h2, h2.title, h2');
  if (heading && clean(heading.textContent)) {
    const h2 = document.createElement('h2');
    h2.textContent = clean(heading.textContent);
    intro.push(h2);
  }
  const introDesc = element.querySelector('.section-title .description, .header-info .description');
  if (introDesc && clean(introDesc.textContent)) {
    const p = document.createElement('p');
    p.textContent = clean(introDesc.textContent);
    intro.push(p);
  }
  // optional background picture (outside the cards/tab panes)
  const bgImg = [...element.querySelectorAll('img')]
    .find((img) => !img.closest('.tab-pane, .swiper-slide, .img-card, .about-card'));
  if (bgImg) {
    const p = document.createElement('p');
    p.append(makeImg(bgImg));
    intro.push(p);
  }
  if (viewAll) intro.push(viewAll);

  const cells = [];
  if (intro.length) cells.push([intro]);
  cells.push(...cardRows);

  const name = isMedia ? 'carousel-tabbed (image-green-dark-light)' : 'carousel-tabbed';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
