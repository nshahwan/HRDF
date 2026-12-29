/*
 * Cards Stats
 * Each row is a statistic tile: [icon | value | label].
 * Also accepts one cell holding icon, value paragraph and label paragraph.
 * The value is the first text item containing a digit.
 *
 * Count-up: when a tile scrolls into view the value counts from 0 to the
 * authored number (source: linear, 5000ms). The authored text stays in the
 * DOM for assistive technology; the moving number is an aria-hidden overlay.
 * Without JS, IntersectionObserver or with reduced motion the final value
 * is shown as authored.
 */

const hasDigit = (text) => /[\d\u0660-\u0669]/.test(text);
const BLOCK_SELECTOR = ':scope > p, :scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6, :scope > picture, :scope > span.icon, :scope > div';
const COUNT_DURATION = 5000;
const NUMBER_PATTERN = /^(\D*?)(\d+(?:\.\d+)?)(\D*)$/;

function collectParts(row) {
  const parts = [];
  [...row.children].forEach((cell) => {
    const blocks = cell.querySelectorAll(BLOCK_SELECTOR);
    const onlyBlocks = blocks.length > 0
      && [...cell.childNodes].every((n) => (n.nodeType === Node.ELEMENT_NODE
        ? [...blocks].includes(n) : !n.textContent.trim()));
    if (onlyBlocks) parts.push(...blocks);
    else if (cell.childNodes.length) {
      const wrap = document.createElement('div');
      wrap.append(...cell.childNodes);
      parts.push(wrap);
    }
  });
  return parts;
}

function moveContent(from, to) {
  // unwrap a lone paragraph so the tile element is the only <p>
  const lone = from.children.length === 1 && from.firstElementChild.matches('p')
    && from.textContent.trim() === from.firstElementChild.textContent.trim();
  to.append(...(lone ? from.firstElementChild : from).childNodes);
}

function prepareCount(valueEl) {
  const text = valueEl.textContent.trim();
  const match = text.match(NUMBER_PATTERN);
  if (!match || valueEl.children.length) return null;
  const [, prefix, number, suffix] = match;
  const target = parseFloat(number);
  if (!Number.isFinite(target) || target <= 0) return null;
  const decimals = number.includes('.') ? number.split('.')[1].length : 0;
  return {
    prefix, suffix, target, decimals,
  };
}

function runCount(valueEl, data) {
  const overlay = document.createElement('span');
  overlay.className = 'cards-stats-count';
  overlay.setAttribute('aria-hidden', 'true');
  const render = (n) => {
    overlay.textContent = `${data.prefix}${n.toFixed(data.decimals)}${data.suffix}`;
  };
  render(0);
  valueEl.append(overlay);
  valueEl.classList.add('is-counting');

  let start;
  const finish = () => {
    overlay.remove();
    valueEl.classList.remove('is-counting');
  };
  const step = (now) => {
    if (!overlay.isConnected) return;
    if (start === undefined) start = now;
    const progress = Math.min((now - start) / COUNT_DURATION, 1);
    render(data.target * progress);
    if (progress < 1) requestAnimationFrame(step);
    else finish();
  };
  try {
    requestAnimationFrame(step);
  } catch (e) {
    finish();
  }
}

function setupCountUp(block) {
  if (!('IntersectionObserver' in window) || !window.matchMedia
    || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const values = [...block.querySelectorAll('.cards-stats-value')]
    .map((el) => ({ el, data: prepareCount(el) }))
    .filter(({ data }) => data);
  if (!values.length) return;
  const map = new Map(values.map(({ el, data }) => [el, data]));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        runCount(entry.target, map.get(entry.target));
      }
    });
  }, { rootMargin: '0px 0px 40px 0px' });
  values.forEach(({ el }) => observer.observe(el));
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-stats-item';

    let icon = null;
    let value = null;
    const labels = [];
    collectParts(row).forEach((part) => {
      const text = part.textContent.trim();
      if (!text && (part.matches('picture, .icon') || part.querySelector('picture, img, .icon, svg'))) {
        if (!icon) icon = part;
        return;
      }
      if (!text) return;
      if (!value && hasDigit(text)) value = part;
      else labels.push(part);
    });

    if (icon) {
      const iconWrap = document.createElement('div');
      iconWrap.className = 'cards-stats-icon';
      iconWrap.append(icon);
      li.append(iconWrap);
    }
    if (value) {
      const valueEl = document.createElement('p');
      valueEl.className = 'cards-stats-value';
      moveContent(value, valueEl);
      li.append(valueEl);
    }
    labels.forEach((label) => {
      const labelEl = document.createElement('p');
      labelEl.className = 'cards-stats-label';
      moveContent(label, labelEl);
      li.append(labelEl);
    });
    ul.append(li);
  });
  block.replaceChildren(ul);
  setupCountUp(block);
}
