import { toClassName } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/*
 * Tabs Product
 * Row 1 (optional, single cell with a heading): block title, e.g. "Product Details".
 * Following rows: [tab label | panel content]. A panel cell holding only a link to a
 * /fragments/ page is replaced by that fragment's content.
 * Options: alt, alt-2 (tabs without a heading; structurally identical).
 */

let instance = 0;

const FAQ_LABEL = /^(faqs?|frequently asked questions|الأسئلة الشائعة)$/i;
const QUESTION = /[?؟]\s*$/;
const pendingHeight = new WeakMap();

/* height 0 <-> content height over the CSS transition (none under reduced motion) */
function animateHeight(region, from, to, done) {
  region.classList.add('tabs-product-faq-animating');
  region.style.height = `${from}px`;
  region.getBoundingClientRect();
  region.style.height = `${to}px`;
  let timer;
  const cleanup = () => {
    clearTimeout(timer);
    // eslint-disable-next-line no-use-before-define
    region.removeEventListener('transitionend', end);
    region.classList.remove('tabs-product-faq-animating');
    region.style.height = '';
    pendingHeight.delete(region);
  };
  const end = (e) => {
    if (e && (e.target !== region || e.propertyName !== 'height')) return;
    cleanup();
    done();
  };
  region.addEventListener('transitionend', end);
  timer = setTimeout(end, parseFloat(getComputedStyle(region).transitionDuration) * 1000 + 100);
  pendingHeight.set(region, cleanup);
}

function setItemOpen(item, open, animate = true) {
  const button = item.querySelector('.tabs-product-faq-button');
  const region = item.querySelector('.tabs-product-faq-panel');
  if ((button.getAttribute('aria-expanded') === 'true') === open) return;
  const from = region.getBoundingClientRect().height;
  pendingHeight.get(region)?.();
  button.setAttribute('aria-expanded', open);
  // closed answers stay findable with the browser's find-in-page (hidden=until-found)
  const hide = () => region.setAttribute('hidden', 'until-found');
  if (open) region.removeAttribute('hidden');
  const canAnimate = animate && parseFloat(getComputedStyle(region).transitionDuration) > 0;
  if (!canAnimate) {
    if (!open) hide();
    return;
  }
  animateHeight(region, from, open ? region.scrollHeight : 0, () => { if (!open) hide(); });
}

/*
 * FAQ panel (question heading + answer elements): an accordion like the source's — each heading
 * keeps its level and wraps a full-width button (aria-expanded/aria-controls), first item open,
 * one item open at a time.
 */
function decorateFaq(panel, label) {
  const headings = [...panel.children].filter((el) => /^H[2-6]$/.test(el.tagName));
  if (!headings.length) return;
  const items = headings.filter((h) => h.tagName === headings[0].tagName);
  const questions = items.length > 1 && items.every((h) => QUESTION.test(h.textContent.trim()));
  if (!FAQ_LABEL.test(label) && !questions) return;
  const accordion = document.createElement('div');
  accordion.className = 'tabs-product-faq';
  items[0].before(accordion);
  items.forEach((heading, i) => {
    const id = `${panel.id}-faq-${i}`;
    const item = document.createElement('div');
    item.className = 'tabs-product-faq-item';
    const region = document.createElement('div');
    region.className = 'tabs-product-faq-panel';
    region.id = `${id}-answer`;
    const body = document.createElement('div');
    body.className = 'tabs-product-faq-body';
    let node = heading.nextSibling;
    while (node && !items.includes(node)) {
      const following = node.nextSibling;
      body.append(node);
      node = following;
    }
    region.append(body);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tabs-product-faq-button';
    button.id = `${id}-question`;
    button.setAttribute('aria-controls', region.id);
    button.setAttribute('aria-expanded', i === 0);
    button.append(...heading.childNodes);
    heading.classList.add('tabs-product-faq-heading');
    heading.append(button);
    if (i) region.setAttribute('hidden', 'until-found');
    region.addEventListener('beforematch', () => {
      accordion.querySelectorAll('.tabs-product-faq-item').forEach((other) => {
        if (other !== item) setItemOpen(other, false, false);
      });
      setItemOpen(item, true, false);
    });
    item.append(heading, region);
    accordion.append(item);
  });
  accordion.addEventListener('click', (e) => {
    const button = e.target.closest('.tabs-product-faq-button');
    if (!button || !accordion.contains(button)) return;
    const item = button.closest('.tabs-product-faq-item');
    const open = button.getAttribute('aria-expanded') !== 'true';
    if (open) {
      accordion.querySelectorAll('.tabs-product-faq-item').forEach((other) => {
        if (other !== item) setItemOpen(other, false);
      });
    }
    setItemOpen(item, open);
  });
}

function fragmentPath(cell) {
  const links = cell.querySelectorAll('a');
  if (links.length !== 1 || cell.textContent.trim() !== links[0].textContent.trim()) return null;
  const url = new URL(links[0].href, window.location.href);
  if (url.origin !== window.location.origin || !/\/fragments?\//.test(url.pathname)) return null;
  return url.pathname.replace(/\.(plain\.)?html$/, '');
}

function activate(tablist, panels, tab) {
  [...tablist.children].forEach((t) => {
    const selected = t === tab;
    t.setAttribute('aria-selected', selected);
    t.tabIndex = selected ? 0 : -1;
  });
  panels.forEach((p) => p.setAttribute('aria-hidden', p.id !== tab.getAttribute('aria-controls')));
}

export default async function decorate(block) {
  instance += 1;
  const rows = [...block.children];
  const header = document.createElement('div');
  header.className = 'tabs-product-header';
  if (rows.length && rows[0].children.length === 1) {
    header.append(...rows.shift().firstElementChild.childNodes);
  }

  const tablist = document.createElement('div');
  tablist.className = 'tabs-product-list';
  tablist.setAttribute('role', 'tablist');
  const panels = [];
  const loads = [];

  rows.forEach((row, i) => {
    const [labelCell, ...contentCells] = [...row.children];
    if (!labelCell) return;
    const label = labelCell.textContent.trim();
    const id = `tabs-product-${instance}-${toClassName(label) || i}`;

    const panel = document.createElement('div');
    panel.className = 'tabs-product-panel';
    panel.id = `${id}-panel`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `${id}-tab`);
    panel.tabIndex = 0;
    contentCells.forEach((cell) => {
      const path = fragmentPath(cell);
      if (path) {
        loads.push(loadFragment(path).then((fragment) => {
          if (fragment) panel.append(...fragment.childNodes);
        }));
      } else {
        panel.append(...cell.childNodes);
      }
    });
    panel.dataset.label = label;
    panels.push(panel);

    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tabs-product-tab';
    tab.id = `${id}-tab`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    tab.append(...labelCell.childNodes);
    tab.querySelectorAll('p').forEach((p) => p.replaceWith(...p.childNodes));
    tab.addEventListener('click', () => {
      block.classList.add('tabs-product-switched');
      activate(tablist, panels, tab);
    });
    tablist.append(tab);
  });

  tablist.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const tabs = [...tablist.children];
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    const rtl = getComputedStyle(tablist).direction === 'rtl';
    let next;
    if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else {
      const forward = (e.key === 'ArrowRight') !== rtl;
      next = (current + (forward ? 1 : -1) + tabs.length) % tabs.length;
    }
    e.preventDefault();
    tabs[next].focus();
    block.classList.add('tabs-product-switched');
    activate(tablist, panels, tabs[next]);
  });

  block.replaceChildren();
  if (header.childNodes.length) block.append(header);
  block.append(tablist, ...panels);
  if (tablist.firstElementChild) activate(tablist, panels, tablist.firstElementChild);
  await Promise.all(loads);
  panels.forEach((panel) => {
    decorateFaq(panel, panel.dataset.label);
    delete panel.dataset.label;
  });
}
