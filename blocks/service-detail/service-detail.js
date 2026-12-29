import { toClassName } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/*
 * Service Detail
 * E-service page body: main column (description, tabs, video) plus a facts sidebar.
 * Row shapes decide placement:
 *   - 1-cell rows before any 2/3-cell row: main description (text, SLA link).
 *   - 2-cell rows: tabs — [tab label | panel content]; a panel holding only a link to a
 *     /fragments/ page loads that fragment.
 *   - 3-cell rows: sidebar facts — [icon | label | value] (leave icon cell empty if none).
 *   - Later 1-cell rows: a cell holding only a YouTube/Vimeo/.mp4 link becomes the video
 *     in the main column; any other cell (e.g. "Contact Information" heading, download
 *     button) goes to the sidebar in authored order.
 */

let instance = 0;

const FAQ_LABEL = /^(faqs?|frequently asked questions|الأسئلة الشائعة)$/i;
const QUESTION = /[?؟]\s*$/;

const isEnglish = () => (document.documentElement.lang || '').startsWith('en');

function soleLink(cell) {
  const links = cell.querySelectorAll('a');
  if (links.length !== 1 || cell.textContent.trim() !== links[0].textContent.trim()) return null;
  return links[0];
}

function fragmentPath(cell) {
  const link = soleLink(cell);
  if (!link) return null;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin || !/\/fragments?\//.test(url.pathname)) return null;
  return url.pathname.replace(/\.(plain\.)?html$/, '');
}

function videoEmbedUrl(href) {
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch (e) {
    return null;
  }
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'youtu.be') return { type: 'iframe', src: `https://www.youtube.com/embed/${url.pathname.slice(1)}` };
  if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
    const id = url.searchParams.get('v') || url.pathname.split('/').filter(Boolean).pop();
    return id ? { type: 'iframe', src: `https://www.youtube.com/embed/${id}` } : null;
  }
  if (host.endsWith('vimeo.com')) {
    const id = url.pathname.split('/').filter(Boolean).pop();
    return { type: 'iframe', src: `https://player.vimeo.com/video/${id}` };
  }
  if (/\.mp4$/i.test(url.pathname)) return { type: 'video', src: url.href };
  return null;
}

function buildVideo(link) {
  const embed = videoEmbedUrl(link.href);
  const wrap = document.createElement('div');
  wrap.className = 'service-detail-video';
  const title = link.title || link.textContent.trim();
  const load = () => {
    if (embed.type === 'iframe') {
      const iframe = document.createElement('iframe');
      iframe.src = embed.src;
      iframe.title = title || 'Video';
      iframe.loading = 'lazy';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      wrap.replaceChildren(iframe);
    } else {
      const video = document.createElement('video');
      video.src = embed.src;
      video.controls = true;
      video.preload = 'metadata';
      wrap.replaceChildren(video);
    }
  };
  wrap.append(link);
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      observer.disconnect();
      load();
    }
  }, { rootMargin: '200px' });
  observer.observe(wrap);
  return wrap;
}

/* The title and the "Get the Service" link that follows it share one row, as on the source. */
function decorateHeader(intro) {
  const heading = intro.querySelector('h1, h2');
  const next = heading?.nextElementSibling;
  if (!next || next.tagName !== 'P') return;
  const link = soleLink(next);
  if (!link) return;
  link.classList.add('button');
  next.classList.add('service-detail-cta');
  const header = document.createElement('div');
  header.className = 'service-detail-header';
  heading.before(header);
  header.append(heading, next);
}

const pendingHeight = new WeakMap();

/* height 0 <-> content height over the CSS transition (none under reduced motion) */
function animateHeight(region, from, to, done) {
  region.classList.add('service-detail-faq-animating');
  region.style.height = `${from}px`;
  region.getBoundingClientRect();
  region.style.height = `${to}px`;
  let timer;
  const cleanup = () => {
    clearTimeout(timer);
    // eslint-disable-next-line no-use-before-define
    region.removeEventListener('transitionend', end);
    region.classList.remove('service-detail-faq-animating');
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
  const button = item.querySelector('.service-detail-faq-button');
  const region = item.querySelector('.service-detail-faq-panel');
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
 * A FAQ panel (question heading + answer elements) becomes an accordion like the source's: each
 * heading keeps its level and wraps a full-width button (aria-expanded/aria-controls), first item
 * open, one item open at a time.
 */
function decorateAccordion(panel, label) {
  const headings = [...panel.children].filter((el) => /^H[2-6]$/.test(el.tagName));
  if (!headings.length) return;
  const items = headings.filter((h) => h.tagName === headings[0].tagName);
  const questions = items.length > 1 && items.every((h) => QUESTION.test(h.textContent.trim()));
  if (!FAQ_LABEL.test(label) && !questions) return;
  const accordion = document.createElement('div');
  accordion.className = 'service-detail-faq';
  items[0].before(accordion);
  items.forEach((heading, i) => {
    const id = `${panel.id}-faq-${i}`;
    const item = document.createElement('div');
    item.className = 'service-detail-faq-item';
    const region = document.createElement('div');
    region.className = 'service-detail-faq-panel';
    region.id = `${id}-answer`;
    const body = document.createElement('div');
    body.className = 'service-detail-faq-body';
    let node = heading.nextSibling;
    while (node && !items.includes(node)) {
      const following = node.nextSibling;
      body.append(node);
      node = following;
    }
    region.append(body);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'service-detail-faq-button';
    button.id = `${id}-question`;
    button.setAttribute('aria-controls', region.id);
    button.setAttribute('aria-expanded', i === 0);
    button.append(...heading.childNodes);
    heading.classList.add('service-detail-faq-heading');
    heading.append(button);
    if (i) region.setAttribute('hidden', 'until-found');
    region.addEventListener('beforematch', () => {
      accordion.querySelectorAll('.service-detail-faq-item').forEach((other) => {
        if (other !== item) setItemOpen(other, false, false);
      });
      setItemOpen(item, true, false);
    });
    item.append(heading, region);
    accordion.append(item);
  });
  accordion.addEventListener('click', (e) => {
    const button = e.target.closest('.service-detail-faq-button');
    if (!button || !accordion.contains(button)) return;
    const item = button.closest('.service-detail-faq-item');
    const open = button.getAttribute('aria-expanded') !== 'true';
    if (open) {
      accordion.querySelectorAll('.service-detail-faq-item').forEach((other) => {
        if (other !== item) setItemOpen(other, false);
      });
    }
    setItemOpen(item, open);
  });
}

/* contact value detection, independent of page language (Arabic-Indic digits included) */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?\d[\d\s().-]{4,}\d$/;
const DATE = /^(\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.]\d{4})$/;
const EASTERN_DIGIT = /[\u0660-\u0669\u06F0-\u06F9]/g;

function toLatinDigits(text) {
  return text.replace(EASTERN_DIGIT, (d) => {
    const code = d.charCodeAt(0);
    return String(code - (code >= 0x06f0 ? 0x06f0 : 0x0660));
  });
}

function contactHref(text) {
  if (EMAIL.test(text)) return `mailto:${text}`;
  const latin = toLatinDigits(text);
  if (!PHONE.test(latin) || DATE.test(latin)) return null;
  const number = latin.replace(/[^\d+]/g, '');
  return number.replace('+', '').length >= 6 ? `tel:${number}` : null;
}

function linkValue(value, href) {
  if (value.querySelector('a, picture, img')) return null;
  const target = value.querySelector('p') || value;
  if (target !== value && value.querySelectorAll('p').length !== 1) return null;
  const link = document.createElement('a');
  link.href = href;
  link.append(...target.childNodes);
  target.append(link);
  return link;
}

/*
 * Contact values: phone/e-mail text becomes a tel:/mailto: link; a plain value whose fact label
 * names a tab (e.g. "FAQs" -> "FAQs-page") links to that tab and opens it, as on the source.
 */
function linkContacts(aside, tablist, activate) {
  const tabs = [...tablist.children];
  aside.querySelectorAll('.service-detail-fact').forEach((fact) => {
    const value = fact.querySelector('.service-detail-fact-value');
    if (!value) return;
    const href = contactHref(value.textContent.trim());
    if (href) {
      linkValue(value, href);
      return;
    }
    const label = fact.querySelector('.service-detail-fact-label')?.textContent.trim();
    const tab = label && tabs.find((t) => t.textContent.trim() === label);
    const link = tab && linkValue(value, `#${tab.getAttribute('aria-controls')}`);
    if (!link) return;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      activate(tab);
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      tab.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
      tab.focus({ preventScroll: true });
    });
  });
}

function buildFact(cells) {
  const [iconCell, labelCell, ...valueCells] = cells;
  const li = document.createElement('li');
  li.className = 'service-detail-fact';
  const icon = document.createElement('div');
  icon.className = 'service-detail-fact-icon';
  icon.append(...iconCell.childNodes);
  const content = document.createElement('div');
  content.className = 'service-detail-fact-content';
  const label = document.createElement('div');
  label.className = 'service-detail-fact-label';
  label.append(...labelCell.childNodes);
  content.append(label);
  valueCells.forEach((cell) => {
    const value = document.createElement('div');
    value.className = 'service-detail-fact-value';
    value.append(...cell.childNodes);
    content.append(value);
  });
  if (icon.childNodes.length && icon.textContent.trim() === '' && icon.querySelector('picture, img, .icon')) li.append(icon);
  li.append(content);
  return li;
}

export default async function decorate(block) {
  instance += 1;
  const main = document.createElement('div');
  main.className = 'service-detail-main';
  const intro = document.createElement('div');
  intro.className = 'service-detail-intro';
  const aside = document.createElement('aside');
  aside.className = 'service-detail-aside';

  const tablist = document.createElement('div');
  tablist.className = 'service-detail-tablist';
  tablist.setAttribute('role', 'tablist');
  const panels = [];
  const loads = [];
  const media = [];
  let facts = null;
  let structured = false;

  [...block.children].forEach((row, i) => {
    const cells = [...row.children];
    if (cells.length === 2) {
      structured = true;
      const [labelCell, contentCell] = cells;
      const label = labelCell.textContent.trim();
      const id = `service-detail-${instance}-${toClassName(label) || i}`;
      const panel = document.createElement('div');
      panel.className = 'service-detail-panel';
      panel.id = `${id}-panel`;
      panel.setAttribute('role', 'tabpanel');
      panel.tabIndex = 0;
      panel.setAttribute('aria-labelledby', `${id}-tab`);
      const path = fragmentPath(contentCell);
      if (path) {
        loads.push(loadFragment(path).then((fragment) => {
          if (fragment) panel.append(...fragment.childNodes);
        }));
      } else {
        panel.append(...contentCell.childNodes);
        // a paragraph holding only a video link becomes the player, inside its own tab
        panel.querySelectorAll('p').forEach((para) => {
          const videoLink = soleLink(para);
          if (videoLink && videoEmbedUrl(videoLink.href)) para.replaceWith(buildVideo(videoLink));
        });
      }
      panel.dataset.label = label;
      panels.push(panel);
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'service-detail-tab';
      tab.id = `${id}-tab`;
      tab.textContent = label;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      tablist.append(tab);
      return;
    }
    if (cells.length >= 3) {
      structured = true;
      if (!facts || facts !== aside.lastElementChild) {
        facts = document.createElement('ul');
        facts.className = 'service-detail-facts';
        aside.append(facts);
      }
      facts.append(buildFact(cells));
      return;
    }
    const cell = cells[0];
    if (!cell) return;
    if (!structured) {
      intro.append(...cell.childNodes);
      return;
    }
    const link = soleLink(cell);
    if (link && videoEmbedUrl(link.href)) {
      media.push(buildVideo(link));
      return;
    }
    const item = document.createElement('div');
    item.className = 'service-detail-aside-item';
    // a cell whose links are all image-only (app store badges) gets its own look
    const cellLinks = [...cell.querySelectorAll('a')];
    if (cellLinks.length && cellLinks.every((a) => a.querySelector('img') && !a.textContent.trim())) {
      item.classList.add('service-detail-store');
    }
    item.append(...cell.childNodes);
    aside.append(item);
  });

  const activate = (tab) => {
    [...tablist.children].forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', selected);
      t.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((p) => p.setAttribute('aria-hidden', p.id !== tab.getAttribute('aria-controls')));
  };
  [...tablist.children].forEach((tab) => tab.addEventListener('click', () => activate(tab)));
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
    activate(tabs[next]);
  });

  if (intro.childNodes.length) {
    decorateHeader(intro);
    main.append(intro);
  }
  if (panels.length) {
    const tabs = document.createElement('div');
    tabs.className = 'service-detail-tabs';
    tabs.append(tablist, ...panels);
    main.append(tabs);
    activate(tablist.firstElementChild);
  }
  main.append(...media);

  linkContacts(aside, tablist, activate);
  aside.setAttribute('aria-label', isEnglish() ? 'Service information' : 'معلومات الخدمة');
  block.replaceChildren(main);
  if (aside.childElementCount) block.append(aside);
  await Promise.all(loads);
  panels.forEach((panel) => {
    decorateAccordion(panel, panel.dataset.label);
    delete panel.dataset.label;
  });
}
