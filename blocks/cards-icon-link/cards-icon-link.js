import { createOptimizedPicture } from '../../scripts/aem.js';

/*
 * Cards Icon Link
 * Each row is a card: [icon image | title (heading), optional text, CTA link].
 * A single-cell row is also accepted (icon, title, text and link in one cell).
 * Options: light-2 (contact-style cards with description text).
 */

function optimizePictures(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '200' }]));
  });
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-icon-link-card';
    const body = document.createElement('div');
    body.className = 'cards-icon-link-card-body';

    [...row.children].forEach((cell) => {
      const onlyMedia = cell.children.length === 1
        && cell.querySelector('picture, .icon, img')
        && !cell.textContent.trim();
      if (onlyMedia) {
        cell.className = 'cards-icon-link-card-icon';
        li.append(cell);
      } else {
        body.append(...cell.childNodes);
      }
    });

    // an icon placed inline at the start of the body becomes the card icon
    if (!li.querySelector('.cards-icon-link-card-icon')) {
      const first = body.firstElementChild;
      if (first && first.querySelector('picture, .icon') && !first.textContent.trim()) {
        first.className = 'cards-icon-link-card-icon';
        li.append(first);
      }
    }

    // last paragraph holding only links becomes the CTA area
    const paragraphs = [...body.querySelectorAll(':scope > p')];
    const cta = paragraphs.reverse().find((p) => {
      const links = p.querySelectorAll('a');
      return links.length && [...links].map((a) => a.textContent).join('').trim() === p.textContent.trim();
    });
    if (cta) cta.classList.add('cards-icon-link-card-cta');

    li.append(body);
    ul.append(li);
  });
  optimizePictures(ul);
  block.replaceChildren(ul);
}
