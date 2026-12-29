/*
 * Cookie notice built from the footer fragment's fifth section.
 * Section order: h2 (icon + title), message p, privacy-policy link p,
 * ul of the four categories (necessary, performance, functional, targeting),
 * then button labels: Accept, Reject, Manage, Confirm my choices, Reject all, Undo,
 * the thank-you message, and the Close label.
 */
import { readConsent, saveConsent, clearConsent } from '../../scripts/consent.js';

const HIDE_AFTER_MS = 5000;
const CATEGORY_NAMES = ['strictlyNecessary', 'performance', 'functional', 'targeting'];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function button(label, variant) {
  const b = el('button', `footer-cookie-button ${variant}`, label);
  b.type = 'button';
  return b;
}

/**
 * Builds the cookie notice and shows it when the visitor hasn't chosen yet.
 * @param {Element} section the fragment section holding the notice copy
 * @returns {HTMLElement|null} the notice, or null when there's nothing to show
 */
export default function buildCookieNotice(section) {
  if (!section || readConsent()) return null;

  const heading = section.querySelector('h2, h3');
  const icon = heading?.querySelector('img');
  const title = heading?.textContent.trim() || '';
  const paras = [...section.querySelectorAll(':scope > p')];
  const message = paras.find((p) => !p.querySelector('a'));
  const privacy = paras.find((p) => p.querySelector('a'))?.querySelector('a');
  const labels = paras.filter((p) => p !== message && !p.querySelector('a')).map((p) => p.textContent.trim());
  const [acceptLabel, rejectLabel, manageLabel, confirmLabel, rejectAllLabel, undoLabel,
    thanksText, closeLabel] = labels;
  const categories = [...section.querySelectorAll(':scope > ul > li')].map((li) => li.textContent.trim());

  const notice = el('section', 'footer-cookie-notice');
  notice.setAttribute('aria-labelledby', 'footer-cookie-title');

  const header = el('div', 'footer-cookie-header');
  const titleWrap = el('div', 'footer-cookie-title-wrap');
  if (icon) {
    icon.alt = '';
    icon.className = 'footer-cookie-icon';
    titleWrap.append(icon);
  }
  const h2 = el('h2', 'footer-cookie-title', title);
  h2.id = 'footer-cookie-title';
  titleWrap.append(h2);
  const close = el('button', 'footer-cookie-close');
  close.type = 'button';
  close.setAttribute('aria-label', closeLabel || '×');
  header.append(titleWrap, close);

  const body = el('div', 'footer-cookie-body');
  const msg = el('p', 'footer-cookie-message', message?.textContent.trim());
  body.append(msg);
  if (privacy) {
    privacy.className = 'footer-cookie-privacy';
    privacy.target = '_blank';
    privacy.rel = 'noopener';
    body.append(privacy);
  }

  const options = el('fieldset', 'footer-cookie-options');
  options.hidden = true;
  const legend = el('legend', 'footer-cookie-legend', manageLabel);
  options.append(legend);
  const switches = {};
  categories.forEach((label, i) => {
    const name = CATEGORY_NAMES[i];
    if (!name) return;
    const row = el('div', 'footer-cookie-option');
    const input = el('input');
    input.type = 'checkbox';
    input.setAttribute('role', 'switch');
    input.id = `footer-cookie-${name}`;
    input.name = name;
    input.checked = true;
    if (name === 'strictlyNecessary') input.disabled = true;
    const lbl = el('label', '', label);
    lbl.htmlFor = input.id;
    row.append(input, lbl);
    options.append(row);
    switches[name] = input;
  });
  body.append(options);

  const actions = el('div', 'footer-cookie-actions');
  const accept = button(acceptLabel, 'is-primary');
  const reject = button(rejectLabel, 'is-secondary');
  const manage = button(manageLabel, 'is-outline');
  actions.append(accept, reject, manage);

  const optionActions = el('div', 'footer-cookie-actions');
  optionActions.hidden = true;
  const confirm = button(confirmLabel, 'is-primary');
  const rejectAll = button(rejectAllLabel, 'is-secondary');
  optionActions.append(confirm, rejectAll);

  const undoActions = el('div', 'footer-cookie-actions');
  undoActions.hidden = true;
  const undo = button(undoLabel, 'is-outline');
  undoActions.append(undo);

  const live = el('div', 'footer-cookie-status');
  live.setAttribute('role', 'status');

  notice.append(header, body, actions, optionActions, undoActions, live);

  let hideTimer;
  const hide = () => {
    clearTimeout(hideTimer);
    notice.remove();
  };
  // hide after the confirmation, but not while the pointer is over it
  const scheduleHide = () => {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (notice.matches(':hover')) scheduleHide();
      else hide();
    }, HIDE_AFTER_MS);
  };
  const confirmed = () => {
    options.hidden = true;
    privacy?.setAttribute('hidden', '');
    actions.hidden = true;
    optionActions.hidden = true;
    undoActions.hidden = false;
    msg.textContent = thanksText || msg.textContent;
    live.textContent = thanksText || '';
    undo.focus();
    scheduleHide();
  };

  accept.addEventListener('click', () => {
    saveConsent('accepted');
    confirmed();
  });
  reject.addEventListener('click', () => {
    saveConsent('declined');
    hide();
  });
  rejectAll.addEventListener('click', () => {
    saveConsent('declined');
    hide();
  });
  manage.addEventListener('click', () => {
    options.hidden = false;
    actions.hidden = true;
    optionActions.hidden = false;
    switches.performance?.focus();
  });
  confirm.addEventListener('click', () => {
    saveConsent('custom', {
      strictlyNecessary: true,
      performance: Boolean(switches.performance?.checked),
      functional: Boolean(switches.functional?.checked),
      targeting: Boolean(switches.targeting?.checked),
    });
    confirmed();
  });
  undo.addEventListener('click', () => {
    clearTimeout(hideTimer);
    clearConsent();
    msg.textContent = message?.textContent.trim() || '';
    privacy?.removeAttribute('hidden');
    undoActions.hidden = true;
    actions.hidden = false;
    live.textContent = '';
    accept.focus();
  });
  // closing without choosing hides it for this page view only, as on the source
  close.addEventListener('click', hide);
  notice.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hide();
  });

  return notice;
}
