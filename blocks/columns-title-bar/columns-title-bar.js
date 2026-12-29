/*
 * Columns Title Bar
 * One row, two cells: [page title heading | call-to-action link(s)].
 * If only one cell is authored, links found in it are split into the action side.
 */

export default function decorate(block) {
  const cells = [...block.children].flatMap((row) => [...row.children]);
  const title = document.createElement('div');
  title.className = 'columns-title-bar-title';
  const actions = document.createElement('div');
  actions.className = 'columns-title-bar-actions';

  cells.forEach((cell, i) => {
    if (i === 0) {
      title.append(...cell.childNodes);
    } else {
      actions.append(...cell.childNodes);
    }
  });

  if (!actions.childElementCount) {
    title.querySelectorAll(':scope > p').forEach((p) => {
      const links = [...p.querySelectorAll('a')];
      if (links.length && links.map((a) => a.textContent).join('').trim() === p.textContent.trim()) {
        actions.append(p);
      }
    });
  }

  block.replaceChildren(title);
  if (actions.childElementCount) block.append(actions);
}
