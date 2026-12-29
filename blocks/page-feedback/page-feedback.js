/*
 * Page Feedback ("Was this page helpful?")
 * Row 1: question text.
 * Row 2: answer labels — [Yes | No] as two cells (or two paragraphs in one cell).
 * Row 3 (optional): result summary text, e.g. "60% of users said yes from 20 comments".
 * Row 4 (optional): thank-you message shown after answering.
 * The answer is kept in localStorage per page and announced through a
 * `page-feedback` CustomEvent on the block (detail: { helpful, path }) so an
 * analytics or form backend can be attached later.
 */

const STORAGE_KEY = 'page-feedback';

const isEnglish = () => (document.documentElement.lang || '').startsWith('en');

function readStore() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function writeStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (e) {
    // storage unavailable; ignore
  }
}

function cellTexts(row) {
  if (!row) return [];
  const cells = [...row.children];
  if (cells.length > 1) return cells.map((c) => c.textContent.trim()).filter(Boolean);
  const paras = [...(cells[0]?.querySelectorAll('p, li') || [])];
  if (paras.length > 1) return paras.map((p) => p.textContent.trim()).filter(Boolean);
  return [cells[0]?.textContent.trim()].filter(Boolean);
}

export default function decorate(block) {
  const [questionRow, answersRow, resultRow, thanksRow] = [...block.children];
  const path = window.location.pathname;

  const header = document.createElement('div');
  header.className = 'page-feedback-header';

  const question = document.createElement('div');
  question.className = 'page-feedback-question';
  const questionCell = questionRow?.firstElementChild;
  if (questionCell) question.append(...questionCell.childNodes);
  question.id = `page-feedback-question-${Math.random().toString(36).slice(2, 8)}`;
  header.append(question);

  const answers = cellTexts(answersRow);
  const [yesLabel, noLabel] = [
    answers[0] || (isEnglish() ? 'Yes' : 'نعم'),
    answers[1] || (isEnglish() ? 'No' : 'لا'),
  ];

  const actions = document.createElement('div');
  actions.className = 'page-feedback-actions';
  actions.setAttribute('role', 'group');
  actions.setAttribute('aria-labelledby', question.id);

  const thanks = document.createElement('p');
  thanks.className = 'page-feedback-thanks';
  thanks.setAttribute('role', 'status');
  thanks.tabIndex = -1;
  thanks.textContent = thanksRow?.textContent.trim()
    || (isEnglish() ? 'Your response has been sent successfully!' : 'تم إرسال ردك بنجاح !');
  thanks.hidden = true;

  const answer = (helpful) => {
    const store = readStore();
    store[path] = helpful;
    writeStore(store);
    const hadFocus = actions.contains(document.activeElement);
    actions.hidden = true;
    thanks.hidden = false;
    // keep keyboard focus in the block once the answer buttons are hidden
    if (hadFocus) thanks.focus({ preventScroll: true });
    block.dispatchEvent(new CustomEvent('page-feedback', { bubbles: true, detail: { helpful, path } }));
  };

  [[yesLabel, true], [noLabel, false]].forEach(([label, helpful]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `page-feedback-button page-feedback-${helpful ? 'yes' : 'no'}`;
    button.textContent = label;
    button.addEventListener('click', () => answer(helpful));
    actions.append(button);
  });
  header.append(actions, thanks);

  if (resultRow) {
    const result = document.createElement('div');
    result.className = 'page-feedback-result';
    const cell = resultRow.firstElementChild;
    if (cell) result.append(...cell.childNodes);
    header.append(result);
  }

  if (Object.prototype.hasOwnProperty.call(readStore(), path)) {
    actions.hidden = true;
    thanks.hidden = false;
  }

  block.replaceChildren(header);
}
