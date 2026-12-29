import { createOptimizedPicture, toClassName } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/*
 * Carousel Tabbed
 * Row 1 (optional, single cell): intro — heading, description, optional background
 *   picture, and a trailing link-only paragraph used as the "View all" link.
 * Following rows: [tab label | card image? | card body]. Rows sharing a tab label are
 *   grouped into that tab's carousel. A row of [tab label | /fragment/link] loads the
 *   fragment as the tab panel content instead of a card.
 * Rows without a tab label (one cell) are cards in a single, unlabeled carousel.
 * Options: image-green-dark-light (media cards: the whole card is the link; intro picture
 *   used as the block background).
 *
 * The source slider autoplays; this block does not auto-advance (WCAG 2.2.2), the dots
 * and native horizontal scrolling/swiping move the slides.
 */

let instance = 0;

const isEnglish = () => (document.documentElement.lang || '').startsWith('en');
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function optimizePictures(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

function fragmentPath(cell) {
  const links = cell.querySelectorAll('a');
  if (links.length !== 1 || cell.textContent.trim() !== links[0].textContent.trim()) return null;
  const url = new URL(links[0].href, window.location.href);
  if (url.origin !== window.location.origin || !/\/fragments?\//.test(url.pathname)) return null;
  return url.pathname.replace(/\.(plain\.)?html$/, '');
}

/* keep words of adjacent block elements apart in textContent (link names, text tools) */
function spaceChildren(el) {
  [...el.children].slice(1).forEach((child) => child.before(' '));
}

function buildCard(cells, linked) {
  const li = document.createElement('li');
  li.className = 'carousel-tabbed-card';
  const body = document.createElement('div');
  body.className = 'carousel-tabbed-card-body';
  const parts = [];
  cells.forEach((cell) => {
    if (cell.querySelector('picture, img, .icon') && !cell.textContent.trim()) {
      cell.className = 'carousel-tabbed-card-image';
      parts.push(cell);
    } else {
      body.append(...cell.childNodes);
    }
  });
  const ctas = [];
  body.querySelectorAll(':scope > p').forEach((p) => {
    const links = [...p.querySelectorAll('a')];
    if (links.length && links.map((a) => a.textContent).join('').trim() === p.textContent.trim()) {
      p.classList.add('carousel-tabbed-card-cta');
      ctas.push(...links);
    }
  });
  spaceChildren(body);
  parts.push(body);

  // media cards: the whole card is one link, its CTA becomes the visual label
  if (linked && ctas.length === 1) {
    const [cta] = ctas;
    const link = document.createElement('a');
    link.className = 'carousel-tabbed-card-link';
    link.href = cta.href;
    ['target', 'rel'].forEach((attr) => {
      if (cta.hasAttribute(attr)) link.setAttribute(attr, cta.getAttribute(attr));
    });
    const label = document.createElement('span');
    label.className = 'carousel-tabbed-card-cta-label';
    label.textContent = cta.textContent;
    cta.replaceWith(label);
    link.append(...parts);
    li.append(link);
  } else {
    ctas.forEach((a) => a.classList.add('button'));
    li.append(...parts);
  }
  return li;
}

function buildCarousel(cards, label) {
  const wrap = document.createElement('div');
  wrap.className = 'carousel-tabbed-carousel';
  const track = document.createElement('ul');
  track.className = 'carousel-tabbed-track';
  track.append(...cards);
  spaceChildren(track);
  wrap.append(track);
  if (cards.length < 2) return { wrap, nav: null };

  const nav = document.createElement('div');
  nav.className = 'carousel-tabbed-dots';
  nav.setAttribute('role', 'group');
  nav.setAttribute('aria-label', label || (isEnglish() ? 'Carousel controls' : 'التحكم في العرض'));

  let step = 0;
  let count = cards.length;
  const dots = cards.map((card, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-tabbed-dot';
    dot.setAttribute('aria-label', `${isEnglish() ? 'Show item' : 'عرض العنصر'} ${i + 1}`);
    nav.append(dot);
    return dot;
  });

  const isRtl = () => getComputedStyle(track).direction === 'rtl';
  const setCurrent = (index) => {
    dots.forEach((d, i) => {
      if (i === index) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
  };
  const update = () => {
    if (!step) return;
    setCurrent(Math.min(count - 1, Math.round(Math.abs(track.scrollLeft) / step)));
  };
  // one dot per scroll position, as many as the cards that can lead the view
  const layout = () => {
    const { width } = cards[0].getBoundingClientRect();
    if (!width) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    step = width + gap;
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
    count = Math.max(1, cards.length - perView + 1);
    dots.forEach((d, i) => { d.hidden = i >= count; });
    nav.classList.toggle('carousel-tabbed-dots-locked', count < 2);
    update();
  };

  nav.addEventListener('click', (e) => {
    const index = dots.indexOf(e.target.closest('.carousel-tabbed-dot'));
    if (index < 0 || !step) return;
    track.scrollTo({
      left: (isRtl() ? -1 : 1) * index * step,
      behavior: reducedMotion() ? 'auto' : 'smooth',
    });
    setCurrent(index);
  });

  let ticking = false;
  track.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  }, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(track);
  setCurrent(0);
  return { wrap, nav };
}

/* user tab switches fade the new panel in (CSS transition, no-preference only) */
function activateTab(block, tab, animate = false) {
  block.querySelectorAll('.carousel-tabbed-tab').forEach((t) => {
    const selected = t === tab;
    t.setAttribute('aria-selected', selected);
    t.classList.toggle('is-active', selected);
    t.tabIndex = selected ? 0 : -1;
  });
  const active = tab.getAttribute('aria-controls');
  const fade = animate && !reducedMotion();
  block.querySelectorAll('.carousel-tabbed-panel').forEach((panel) => {
    const show = panel.id === active;
    const entering = fade && show && panel.getAttribute('aria-hidden') === 'true';
    panel.classList.toggle('carousel-tabbed-panel-entering', entering);
    panel.setAttribute('aria-hidden', !show);
    if (entering) {
      panel.getBoundingClientRect(); // commit opacity 0 before the transition back to 1
      panel.classList.remove('carousel-tabbed-panel-entering');
    }
  });
  block.querySelectorAll('.carousel-tabbed-dots[data-panel]').forEach((nav) => {
    nav.hidden = nav.dataset.panel !== active;
  });
}

export default async function decorate(block) {
  instance += 1;
  const linked = block.classList.contains('image-green-dark-light');
  const rows = [...block.children];
  let intro = null;
  if (rows.length && rows[0].children.length === 1
    && rows[0].querySelector('h1, h2, h3, h4, h5, h6')) {
    intro = rows.shift().firstElementChild;
  }

  // group rows by tab label, keeping authored order
  const groups = new Map();
  rows.forEach((row) => {
    const cells = [...row.children];
    const label = cells.length > 1 ? cells.shift().textContent.trim() : '';
    if (!groups.has(label)) groups.set(label, { cards: [], fragments: [] });
    const group = groups.get(label);
    const path = cells.length === 1 ? fragmentPath(cells[0]) : null;
    if (path) group.fragments.push(path);
    else group.cards.push(buildCard(cells, linked));
  });

  const header = document.createElement('div');
  header.className = 'carousel-tabbed-header';
  const footer = document.createElement('div');
  footer.className = 'carousel-tabbed-footer';

  if (intro) {
    const picture = intro.querySelector('picture');
    if (picture) {
      const bg = document.createElement('div');
      bg.className = 'carousel-tabbed-background';
      const holder = picture.closest('p') || picture;
      bg.append(picture);
      if (holder !== picture && !holder.textContent.trim()) holder.remove();
      block.append(bg);
    }
    const paras = [...intro.querySelectorAll(':scope > p')];
    const viewAll = paras.reverse().find((p) => {
      const a = p.querySelector('a');
      return a && p.textContent.trim() === a.textContent.trim();
    });
    if (viewAll) {
      viewAll.classList.add('carousel-tabbed-view-all');
      footer.append(viewAll);
    }
    const introWrap = document.createElement('div');
    introWrap.className = 'carousel-tabbed-intro';
    introWrap.append(...intro.childNodes);
    header.append(introWrap);
  }

  const tabbed = [...groups.keys()].filter(Boolean).length > 0;
  const tablist = document.createElement('div');
  tablist.className = 'carousel-tabbed-tabs';
  tablist.setAttribute('role', 'tablist');
  const panels = document.createElement('div');
  panels.className = 'carousel-tabbed-panels';

  const fragmentLoads = [];
  [...groups.entries()].forEach(([label, group], i) => {
    const id = `carousel-tabbed-${instance}-${toClassName(label) || i}`;
    const panel = document.createElement('div');
    panel.className = 'carousel-tabbed-panel';
    panel.id = `${id}-panel`;
    if (group.cards.length) {
      const { wrap, nav } = buildCarousel(group.cards, label);
      panel.append(wrap);
      if (nav) {
        if (tabbed) nav.dataset.panel = panel.id;
        footer.append(nav);
      }
    }
    group.fragments.forEach((path) => {
      const slot = document.createElement('div');
      slot.className = 'carousel-tabbed-fragment';
      panel.append(slot);
      fragmentLoads.push(loadFragment(path).then((fragment) => {
        if (fragment) slot.append(...fragment.childNodes);
      }));
    });

    if (tabbed) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'carousel-tabbed-tab';
      tab.id = `${id}-tab`;
      tab.textContent = label;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      tab.addEventListener('click', () => activateTab(block, tab, true));
      tablist.append(tab);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
    }
    panels.append(panel);
  });

  tablist.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const tabs = [...tablist.children];
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    const rtl = getComputedStyle(tablist).direction === 'rtl';
    let next = current;
    if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else {
      const forward = (e.key === 'ArrowRight') !== rtl;
      next = (current + (forward ? 1 : -1) + tabs.length) % tabs.length;
    }
    e.preventDefault();
    tabs[next].focus();
    activateTab(block, tabs[next], true);
  });

  if (tabbed) header.append(tablist);
  optimizePictures(panels);
  block.replaceChildren(...block.querySelectorAll(':scope > .carousel-tabbed-background'), header, panels);
  if (footer.children.length) block.append(footer);
  if (tabbed && tablist.firstElementChild) activateTab(block, tablist.firstElementChild);
  await Promise.all(fragmentLoads);
}
