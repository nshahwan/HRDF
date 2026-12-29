import { createOptimizedPicture } from '../../scripts/aem.js';

/*
 * Hero Banner
 * Row 1: background image. Row 2: tagline text and CTA link.
 * Image and text may also share one row or one cell; the first picture becomes
 * the background and everything else is the content overlay.
 */

export default function decorate(block) {
  const picture = block.querySelector('picture');
  const media = document.createElement('div');
  media.className = 'hero-banner-media';
  const content = document.createElement('div');
  content.className = 'hero-banner-content';

  if (picture) {
    const holder = picture.parentElement;
    media.append(picture);
    if (holder && holder.tagName === 'P' && !holder.textContent.trim()) holder.remove();
  }

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      if (cell.textContent.trim() || cell.querySelector('a, img')) content.append(...cell.childNodes);
    });
  });

  content.querySelectorAll(':scope > p').forEach((p) => {
    const links = [...p.querySelectorAll('a')];
    if (links.length && links.map((a) => a.textContent).join('').trim() === p.textContent.trim()) {
      p.classList.add('hero-banner-cta');
    }
  });

  const img = media.querySelector('picture > img');
  if (img) {
    img.loading = 'eager';
    const url = new URL(img.src, window.location.href);
    if (url.origin === window.location.origin && !/\.svg$/i.test(url.pathname)) {
      img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, true, [
        { media: '(min-width: 900px)', width: '2000' },
        { width: '900' },
      ]));
    }
  }

  block.replaceChildren();
  if (media.childElementCount) block.append(media);
  else block.classList.add('no-image');
  block.append(content);
}
