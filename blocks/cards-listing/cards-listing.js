import { createOptimizedPicture } from '../../scripts/aem.js';

/*
 * Cards Listing
 * Each row is a product/service card: [icon image | title, tag list (ul), Details link].
 * A single-cell row is also accepted. The ul inside the body renders as tag chips.
 * Options: bordered (outlined cards instead of shadowed).
 */

function optimizePictures(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '200' }]));
  });
}

const isMediaOnly = (el) => el.querySelector('picture, .icon, img') && !el.textContent.trim();

const SLIDE_SPEED = 1500; // source Swiper `speed`

// CSS `ease` timing curve: cubic-bezier(0.25, 0.1, 0.25, 1)
function ease(t) {
  const [x1, y1, x2, y2] = [0.25, 0.1, 0.25, 1];
  const bez = (s, a, b) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3;
  let lo = 0;
  let hi = 1;
  let s = t;
  for (let i = 0; i < 20; i += 1) {
    s = (lo + hi) / 2;
    if (bez(s, x1, x2) < t) lo = s; else hi = s;
  }
  return bez(s, y1, y2);
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
 * Default look only: turn the card list into a swipeable track (native horizontal
 * scroll + scroll-snap, works without this code) and add clickable pagination
 * bullets like the source Swiper. Every card stays in the DOM and reachable.
 */
function initSlider(block, track) {
  const cards = [...track.children];
  if (cards.length < 2) return;

  const nav = document.createElement('div');
  nav.className = 'cards-listing-pagination';
  const isArabic = (document.documentElement.lang || '').toLowerCase().startsWith('ar');
  const label = (n) => (isArabic ? `انتقل إلى الشريحة ${n}` : `Go to slide ${n}`);
  let pages = 1;
  let step = 0;
  let active = 0;
  let frame = 0;

  const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const sign = () => (getComputedStyle(track).direction === 'rtl' ? -1 : 1);

  const setActive = (index) => {
    active = Math.min(Math.max(index, 0), pages - 1);
    [...nav.children].forEach((btn, i) => {
      if (i === active) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
  };

  const stopAnimation = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    track.classList.remove('is-animating');
  };

  const goTo = (index) => {
    stopAnimation();
    const target = Math.min(index * step, maxScroll()) * sign();
    if (reducedMotion()) {
      track.scrollLeft = target;
      return;
    }
    const start = track.scrollLeft;
    const t0 = performance.now();
    track.classList.add('is-animating');
    const tick = (now) => {
      const p = Math.min((now - t0) / SLIDE_SPEED, 1);
      track.scrollLeft = start + (target - start) * ease(p);
      if (p < 1) frame = requestAnimationFrame(tick);
      else stopAnimation();
    };
    frame = requestAnimationFrame(tick);
  };

  const layout = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    step = cards[0].getBoundingClientRect().width + gap;
    const perView = step ? Math.max(1, Math.round((track.clientWidth + gap) / step)) : cards.length;
    const next = maxScroll() > 1 ? Math.max(1, cards.length - perView + 1) : 1;
    if (next !== pages || !nav.childElementCount) {
      pages = next;
      const bullets = [];
      for (let i = 0; pages > 1 && i < pages; i += 1) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', label(i + 1));
        bullets.push(btn);
      }
      nav.replaceChildren(...bullets);
    }
    setActive(active);
  };

  const onScroll = () => {
    if (frame || !step) return;
    const pos = Math.abs(track.scrollLeft);
    setActive(pos >= maxScroll() - 1 ? pages - 1 : Math.round(pos / step));
  };

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const index = [...nav.children].indexOf(btn);
    setActive(index);
    goTo(index);
  });
  track.addEventListener('scroll', onScroll, { passive: true });
  ['pointerdown', 'wheel', 'touchstart'].forEach((type) => {
    track.addEventListener(type, stopAnimation, { passive: true });
  });

  block.append(nav);
  layout();
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(track);
  else window.addEventListener('resize', layout);
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-listing-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-listing-card';
    const body = document.createElement('div');
    body.className = 'cards-listing-card-body';

    [...row.children].forEach((cell) => {
      if (isMediaOnly(cell) && !li.querySelector('.cards-listing-card-icon')) {
        cell.className = 'cards-listing-card-icon';
        li.append(cell);
      } else {
        body.append(...cell.childNodes);
      }
    });

    if (!li.querySelector('.cards-listing-card-icon')) {
      const first = body.firstElementChild;
      if (first && isMediaOnly(first)) {
        first.className = 'cards-listing-card-icon';
        li.append(first);
      }
    }

    body.querySelectorAll(':scope > ul').forEach((tags) => tags.classList.add('cards-listing-tags'));

    const paragraphs = [...body.querySelectorAll(':scope > p')];
    paragraphs.forEach((p) => {
      const links = [...p.querySelectorAll('a')];
      if (links.length && links.map((a) => a.textContent).join('').trim() === p.textContent.trim()) {
        p.classList.add('cards-listing-card-cta');
      }
    });

    li.append(body);
    ul.append(li);
  });
  optimizePictures(ul);
  block.replaceChildren(ul);
  if (!block.classList.contains('bordered')) initSlider(block, ul);
}
