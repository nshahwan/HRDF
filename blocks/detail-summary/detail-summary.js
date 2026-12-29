/*
 * Detail Summary
 * Detail page body with a facts sidebar.
 * Row 1: main content — title heading, tag list (ul), description, links.
 *   If row 1 has a second cell, that cell is used as-is as the sidebar content.
 * Following rows: one fact each — [icon | label | value], [label | value],
 *   or a single cell (e.g. a status badge or note).
 * Options: green-dark (initiative style).
 */

const DATE_RANGE = /^(.*\d)\s+[-–]\s+(\d.*)$/;

function buildFact(cells) {
  const fact = document.createElement('li');
  fact.className = 'detail-summary-fact';
  const isMedia = (c) => c.querySelector('picture, img, .icon') && !c.textContent.trim();
  const parts = [...cells];
  if (parts.length > 1 && isMedia(parts[0])) {
    const icon = parts.shift();
    icon.className = 'detail-summary-fact-icon';
    fact.append(icon);
  }
  const content = document.createElement('div');
  content.className = 'detail-summary-fact-content';
  if (parts.length === 1) {
    fact.classList.add('detail-summary-fact-single');
    const [cell] = parts;
    // a plain-text date range ("02 Oct 2023 - 15 Dec 2023") renders as two dates and a divider
    const only = cell.firstElementChild;
    let textEl = null;
    if (!cell.children.length) textEl = cell;
    else if (cell.children.length === 1 && only.matches('p') && !only.children.length) textEl = only;
    const range = textEl && textEl.textContent.trim().match(DATE_RANGE);
    if (range) {
      fact.classList.add('detail-summary-fact-range');
      const [start, end] = [range[1], range[2]].map((text) => {
        const date = document.createElement('span');
        date.className = 'detail-summary-date';
        date.textContent = text.trim();
        return date;
      });
      const divider = document.createElement('span');
      divider.className = 'detail-summary-date-divider';
      divider.setAttribute('aria-hidden', 'true');
      textEl.replaceChildren(start, divider, end);
    }
    content.append(...cell.childNodes);
  } else {
    const [label, ...values] = parts;
    const labelEl = document.createElement('div');
    labelEl.className = 'detail-summary-fact-label';
    labelEl.append(...label.childNodes);
    content.append(labelEl);
    values.forEach((v) => {
      const valueEl = document.createElement('div');
      valueEl.className = 'detail-summary-fact-value';
      valueEl.append(...v.childNodes);
      content.append(valueEl);
    });
  }
  fact.append(content);
  return fact;
}

export default function decorate(block) {
  const rows = [...block.children];
  const first = rows.shift();
  const main = document.createElement('div');
  main.className = 'detail-summary-main';
  const aside = document.createElement('aside');
  aside.className = 'detail-summary-aside';

  if (first) {
    const [mainCell, asideCell] = [...first.children];
    if (mainCell) main.append(...mainCell.childNodes);
    if (asideCell) aside.append(...asideCell.childNodes);
  }
  main.querySelectorAll(':scope > ul').forEach((ul, i) => {
    if (i === 0 && ul.previousElementSibling?.matches('h1, h2, h3, h4, h5, h6')) {
      ul.classList.add('detail-summary-tags');
    }
  });

  if (rows.length) {
    const facts = document.createElement('ul');
    facts.className = 'detail-summary-facts';
    rows.forEach((row) => facts.append(buildFact([...row.children])));
    aside.append(facts);
  }

  block.replaceChildren(main);
  if (aside.childNodes.length) block.append(aside);
}
