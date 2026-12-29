/*
 * Service Rating
 * Row 1: [summary text | average rating (number) | review count text].
 *   A single cell with the same items as paragraphs is also accepted.
 * Row 2: rate button label, e.g. "Rate this service".
 * Row 3 (optional): rating panel — [heading, description, question, scale hint,
 *   comment label, legal note(s) | submit label]. Items are read by position.
 * Row 4 (optional): thank-you message shown after submitting.
 * Opening the panel collapses the summary header (as on the source); the panel's
 * close button or Escape collapses it again and returns focus to the toggle.
 * Submitting stores the rating in localStorage per page and fires a
 * `service-rating` CustomEvent (detail: { rating, comment, path }) for a backend to handle.
 */

const STORAGE_KEY = 'service-rating';
const MAX = 5;
const STEP = 0.5;
let instance = 0;

const isEnglish = () => (document.documentElement.lang || '').startsWith('en');
const t = (en, ar) => (isEnglish() ? en : ar);

function parseNumber(text) {
  const western = text.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  const match = western.match(/\d+(?:[.,]\d+)?/);
  return match ? parseFloat(match[0].replace(',', '.')) : NaN;
}

function rowItems(row) {
  if (!row) return [];
  const cells = [...row.children];
  if (cells.length > 1) return cells;
  const paras = [...(cells[0]?.querySelectorAll(':scope > p, :scope > h2, :scope > h3, :scope > h4') || [])];
  return paras.length > 1 ? paras : cells;
}

// a cell's inline content: served markup wraps single-line cells in a <p>
function inlineNodes(item) {
  const only = item.children.length === 1 && item.firstElementChild;
  if (only?.tagName === 'P' && item.textContent.trim() === only.textContent.trim()) {
    return [...only.childNodes];
  }
  return [...item.childNodes];
}

function buildStars(value) {
  const stars = document.createElement('span');
  stars.className = 'service-rating-stars';
  stars.setAttribute('role', 'img');
  stars.setAttribute('aria-label', `${value} / ${MAX}`);
  // the source draws the average rounded to whole stars (2.67 -> 3, 2.46 -> 2)
  const shown = Math.round(value);
  stars.style.setProperty('--rating-percent', `${Math.max(0, Math.min(100, (shown / MAX) * 100))}%`);
  stars.textContent = '★'.repeat(MAX);
  return stars;
}

// split the authored panel cell by position: heading, description, question,
// scale hint, comment label, then the legal note(s)
function panelParts(cell) {
  const nodes = [...(cell?.children || [])];
  const title = nodes.find((el) => /^H[1-3]$/.test(el.tagName));
  const rest = nodes.filter((el) => el !== title);
  const authoredQuestion = rest.find((el) => /^H[4-6]$/.test(el.tagName));
  if (rest.length < 4) return { title, intro: rest };
  if (authoredQuestion) {
    // question already authored as a heading: [description…, question, hint, label, legal…]
    const at = rest.indexOf(authoredQuestion);
    return {
      title,
      intro: rest.slice(0, at),
      question: authoredQuestion,
      hint: rest[at + 1],
      label: rest[at + 2],
      legal: rest.slice(at + 3),
    };
  }
  return {
    title,
    intro: rest.slice(0, 1),
    question: rest[1],
    hint: rest[2],
    label: rest[3],
    legal: rest.slice(4),
  };
}

function asHeading(el, level) {
  if (!el || el.tagName === `H${level}`) return el;
  const heading = document.createElement(`h${level}`);
  heading.append(...el.childNodes);
  return heading;
}

function buildForm(introRow, thanksRow, onDone) {
  instance += 1;
  const panel = document.createElement('div');
  panel.className = 'service-rating-panel';
  panel.id = `service-rating-panel-${instance}`;
  panel.hidden = true;

  const [introCell, submitCell] = introRow ? [...introRow.children] : [];
  const parts = panelParts(introCell);

  const form = document.createElement('form');
  form.className = 'service-rating-form';

  const intro = document.createElement('div');
  intro.className = 'service-rating-panel-intro';
  if (parts.title) {
    parts.title.id = parts.title.id || `service-rating-title-${instance}`;
    parts.title.tabIndex = -1;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', parts.title.id);
    intro.append(parts.title);
  }
  intro.append(...parts.intro);

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'service-rating-close';
  close.setAttribute('aria-controls', panel.id);
  const closeText = document.createElement('span');
  closeText.textContent = t('Close', 'إغلاق');
  const closeIcon = document.createElement('span');
  closeIcon.className = 'service-rating-close-icon';
  closeIcon.setAttribute('aria-hidden', 'true');
  close.append(closeText, closeIcon);

  const question = document.createElement('div');
  question.className = 'service-rating-question';
  const questionHeading = asHeading(parts.question, 4);
  if (questionHeading) {
    questionHeading.classList.add('service-rating-question-title');
    question.append(questionHeading);
  }
  if (parts.hint) {
    parts.hint.classList.add('service-rating-question-hint');
    question.append(parts.hint);
  }

  const fieldset = document.createElement('fieldset');
  fieldset.className = 'service-rating-input';
  const legend = document.createElement('legend');
  legend.textContent = questionHeading?.textContent.trim() || t('Your rating', 'تقييمك');
  fieldset.append(legend);
  // half-star steps as on the source (0.5 … 5), in reading order so arrow keys
  // follow the stars; CSS `:has()` fills the hovered/checked half and those before it
  for (let i = 1; i <= MAX / STEP; i += 1) {
    const value = i * STEP;
    const id = `service-rating-${instance}-${i}`;
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'rating';
    input.value = value;
    input.id = id;
    input.required = true;
    input.setAttribute('aria-label', `${value} / ${MAX}`);
    const label = document.createElement('label');
    label.htmlFor = id;
    label.className = i % 2 ? 'service-rating-half-a' : 'service-rating-half-b';
    label.title = `${value} / ${MAX}`;
    fieldset.append(input, label);
  }
  question.append(fieldset);

  const comment = document.createElement('div');
  comment.className = 'service-rating-comment';
  const commentId = `service-rating-comment-${instance}`;
  const commentLabel = document.createElement('label');
  commentLabel.htmlFor = commentId;
  commentLabel.className = 'service-rating-comment-label';
  if (parts.label) commentLabel.append(...inlineNodes(parts.label));
  else commentLabel.textContent = t('Tell us about your experience with this service.', 'اخبرنا عن تجربتك في هذه الخدمة');
  const textarea = document.createElement('textarea');
  textarea.id = commentId;
  textarea.name = 'comment';
  textarea.rows = 3;
  textarea.required = true;
  comment.append(commentLabel, textarea);

  const legal = document.createElement('div');
  legal.className = 'service-rating-legal';
  legal.append(...(parts.legal || []));

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'service-rating-submit';
  submit.textContent = submitCell?.textContent.trim() || t('Submit', 'إرسال');

  form.append(intro, close);
  if (parts.question || parts.hint) form.append(question);
  else form.append(fieldset);
  form.append(comment, legal, submit);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    onDone({ rating: Number(data.get('rating')), comment: data.get('comment') || '' });
  });
  panel.append(form);

  const thanks = document.createElement('p');
  thanks.className = 'service-rating-thanks';
  thanks.setAttribute('role', 'status');
  thanks.tabIndex = -1;
  thanks.textContent = thanksRow?.textContent.trim()
    || t('Your response has been sent successfully!', 'تم إرسال ردك بنجاح !');
  thanks.hidden = true;

  return {
    panel, thanks, close, title: parts.title,
  };
}

export default function decorate(block) {
  const [summaryRow, buttonRow, introRow, thanksRow] = [...block.children];
  const path = window.location.pathname;

  const summary = document.createElement('div');
  summary.className = 'service-rating-summary';
  // stars + review count sit together beside the summary text
  const meta = document.createElement('div');
  meta.className = 'service-rating-meta';
  const items = rowItems(summaryRow);
  let average = NaN;
  let text;
  items.forEach((item, i) => {
    const num = parseNumber(item.textContent.trim());
    if (Number.isNaN(average) && i > 0 && !Number.isNaN(num) && num <= MAX) {
      // the average reads as part of the summary sentence: "… rated as average. 2.46"
      average = num;
      const value = document.createElement('span');
      value.className = 'service-rating-average';
      value.append(...inlineNodes(item));
      if (text) text.append(' ', value);
      else summary.append(value);
      return;
    }
    const el = document.createElement(i === 0 ? 'h3' : 'div');
    if (i === 0) {
      el.className = 'service-rating-text';
      text = el;
      el.append(...inlineNodes(item));
      summary.append(el);
      return;
    }
    el.className = 'service-rating-count';
    const label = item.textContent.trim();
    const [, number, rest] = label.match(/^([\d\u0660-\u0669.,]+)\s+(.+)$/) || [];
    if (number) {
      // "12 Reviews" -> <span>12</span> Reviews
      const value = document.createElement('span');
      value.textContent = number;
      el.append(value, ` ${rest}`);
    } else {
      el.append(...inlineNodes(item));
    }
    meta.append(el);
  });
  if (Number.isNaN(average) && items.length) {
    // average embedded in the summary text, e.g. "rated as average. 2.46"
    const fromText = parseNumber(items[0].textContent || summary.textContent);
    if (!Number.isNaN(fromText) && fromText <= MAX) average = fromText;
  }
  if (!Number.isNaN(average)) meta.prepend(buildStars(average));
  if (meta.childElementCount) summary.append(meta);

  const header = document.createElement('div');
  header.className = 'service-rating-header';
  header.append(summary);

  const store = (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { return {}; }
  })();

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'service-rating-toggle';
  toggle.textContent = buttonRow?.textContent.trim() || t('Rate this service', 'قيم هذه الخدمة');
  toggle.setAttribute('aria-expanded', 'false');

  const {
    panel, thanks, close, title,
  } = buildForm(introRow, thanksRow, ({ rating, comment }) => {
    store[path] = rating;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) { /* ignore */ }
    panel.hidden = true;
    block.classList.remove('is-open');
    toggle.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    thanks.hidden = false;
    thanks.focus();
    block.dispatchEvent(new CustomEvent('service-rating', {
      bubbles: true,
      detail: { rating, comment, path },
    }));
  });
  toggle.setAttribute('aria-controls', panel.id);

  // the open panel replaces the summary header, like the source
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    close.setAttribute('aria-expanded', String(open));
    block.classList.toggle('is-open', open);
    panel.hidden = !open;
    if (open) (title || close).focus({ preventScroll: true });
    else toggle.focus({ preventScroll: true });
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  close.addEventListener('click', () => setOpen(false));
  block.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || panel.hidden) return;
    setOpen(false);
  });

  header.append(toggle, thanks);
  if (store[path]) {
    toggle.hidden = true;
    thanks.hidden = false;
  }

  block.replaceChildren(header, panel);
}
