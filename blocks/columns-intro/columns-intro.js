import { createOptimizedPicture } from '../../scripts/aem.js';

/*
 * Columns Intro
 * One row, two cells: [brand logo image | intro text].
 * Additional rows repeat the same pairing.
 */

export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('columns-intro-row');
    [...row.children].forEach((cell) => {
      const mediaOnly = cell.querySelector('picture, img, .icon') && !cell.textContent.trim();
      cell.classList.add(mediaOnly ? 'columns-intro-media' : 'columns-intro-text');
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '600' }]));
  });
}
