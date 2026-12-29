/* eslint-disable */
/* global WebImporter */

/**
 * Parser: service-detail
 * Source: #page-content-div > div.programe-details:not(.programes)
 *   .col-lg-8: .details-header (h1 + "Get the Service" CTA), .tags list, description
 *              paragraphs, SLA link, ul.nav-tabs + .tab-content panes
 *   .col-lg-4: .consulting-details-card facts (.details-item: icon img, .info-title,
 *              .info-value / link), "Contact Information" heading item, download button.
 * Block contract (blocks/service-detail):
 *   - leading 1-cell rows: description (title + CTA, tags, text, SLA link)
 *   - 2-cell rows: tabs [tab name | content]
 *   - 1-cell video rows: a cell holding only a YouTube/Vimeo/mp4 link (source iframes are
 *     written as their https://www.youtube.com/embed/<id> URL)
 *   - 3-cell rows: sidebar facts [icon | label | value]
 *   - later 1-cell rows: sidebar items (Contact Information heading, download button)
 * Everything is decided from markup (classes / structure), never from label text.
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/[\s\u00a0\u200b]+/g, ' ').trim();

  const mainCol = element.querySelector('.col-lg-8') || element;
  const sideCol = element.querySelector('.col-lg-4');

  const makeLinkP = (link, keepImg) => {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = link.getAttribute('href');
    const srcImg = keepImg ? link.querySelector('img') : null;
    let img = null;
    if (srcImg) {
      img = document.createElement('img');
      img.src = srcImg.src || srcImg.getAttribute('src');
      img.alt = srcImg.getAttribute('alt') || '';
    }
    // keepImg 'after': icon follows the label (source attachment links)
    if (img && keepImg !== 'after') a.append(img, ' ');
    a.append(clean(link.textContent));
    if (img && keepImg === 'after') a.append(' ', img);
    const title = link.getAttribute('title');
    if (title) a.title = clean(title);
    p.append(a);
    return p;
  };

  // ---- video embeds (collected from the whole main column, emitted after the tabs) ----
  const videos = [];
  const toVideoUrl = (src) => {
    if (!src) return null;
    let url;
    try { url = new URL(src, 'https://www.hrdf.org.sa/'); } catch (e) { return null; }
    const host = url.hostname.replace(/^www\./, '');
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const id = url.pathname.split('/').filter(Boolean).pop();
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (host === 'youtu.be') return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
    if (host.endsWith('vimeo.com')) return url.href.split('?')[0];
    if (/\.mp4$/i.test(url.pathname)) return url.href;
    return null;
  };
  mainCol.querySelectorAll('iframe[src], video[src], video source[src]').forEach((v) => {
    // a video inside a tab pane stays in that pane (see sanitize)
    if (v.closest('.tab-pane')) return;
    const u = toVideoUrl(v.getAttribute('src'));
    if (u && !videos.includes(u)) videos.push(u);
  });

  // ---- content sanitizer for tab panes ----
  function sanitize(src) {
    const box = document.createElement('div');
    box.innerHTML = src.innerHTML;
    box.querySelectorAll('script, style').forEach((n) => n.remove());
    // keep a pane's own video as a link to its embed URL; the block turns it into a player
    box.querySelectorAll('iframe, video').forEach((n) => {
      const src = n.getAttribute('src') || (n.querySelector('source[src]') || { getAttribute: () => null }).getAttribute('src');
      const u = toVideoUrl(src);
      if (!u) { n.remove(); return; }
      const a = document.createElement('a');
      a.href = u;
      a.textContent = u;
      if (n.closest('p')) { n.replaceWith(a); return; }
      const para = document.createElement('p');
      para.append(a);
      n.replaceWith(para);
    });
    box.querySelectorAll('[style]').forEach((n) => {
      if (/display\s*:\s*none/i.test(n.getAttribute('style'))) n.remove();
    });
    box.querySelectorAll('.accordion-item').forEach((item) => {
      const q = item.querySelector('.accordion-button, .accordion-header');
      const body = item.querySelector('.accordion-body') || item.querySelector('.accordion-collapse');
      const frag = [];
      if (q && clean(q.textContent)) {
        const h = document.createElement('h3');
        h.textContent = clean(q.textContent);
        frag.push(h);
      }
      if (body) frag.push(...body.childNodes);
      item.replaceWith(...frag);
    });
    box.querySelectorAll('div, span, font, section, article').forEach((n) => n.replaceWith(...n.childNodes));
    box.querySelectorAll('table').forEach((table) => {
      const rows = [...table.querySelectorAll('tr')].map((tr) => [...tr.children].map((c) => clean(c.textContent)));
      const ul = document.createElement('ul');
      if (rows.length > 1) {
        const [head, ...data] = rows;
        data.forEach((r) => r.forEach((v, i) => {
          if (!v && !head[i]) return;
          const li = document.createElement('li');
          if (head[i]) {
            const s = document.createElement('strong');
            s.textContent = head[i];
            li.append(s, `: ${v}`);
          } else li.textContent = v;
          ul.append(li);
        }));
      } else {
        rows.flat().filter(Boolean).forEach((v) => {
          const li = document.createElement('li');
          li.textContent = v;
          ul.append(li);
        });
      }
      table.replaceWith(ul);
    });
    box.querySelectorAll('*').forEach((n) => {
      [...n.attributes].forEach((attr) => {
        if (!['href', 'src', 'alt', 'title', 'colspan', 'rowspan'].includes(attr.name)) n.removeAttribute(attr.name);
      });
    });
    box.querySelectorAll('p, li, h1, h2, h3, h4, h5, h6, strong, b, em').forEach((n) => {
      if (!clean(n.textContent) && !n.querySelector('img, a[href]')) n.remove();
    });
    [...box.querySelectorAll('ul, ol')].forEach((list) => {
      let next = list.nextSibling;
      while (next && next.nodeType === 3 && !clean(next.textContent)) next = next.nextSibling;
      if (next && next.nodeType === 1 && next.tagName === list.tagName && list.parentNode) {
        next.prepend(...list.childNodes);
        list.remove();
      }
    });
    [...box.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        if (clean(n.textContent)) {
          const p = document.createElement('p');
          p.textContent = clean(n.textContent);
          n.replaceWith(p);
        } else n.remove();
      }
    });
    return [...box.childNodes];
  }

  const cells = [];

  // ---- leading description rows ----
  const header = mainCol.querySelector('.details-header');
  if (header) {
    const h = header.querySelector('h1, h2');
    const row = [];
    if (h && clean(h.textContent)) {
      const h1 = document.createElement(h.tagName.toLowerCase());
      h1.textContent = clean(h.textContent);
      row.push(h1);
    }
    header.querySelectorAll('a[href]').forEach((a) => { if (clean(a.textContent)) row.push(makeLinkP(a, false)); });
    if (row.length) cells.push([row]);
  }
  const tags = [...mainCol.querySelectorAll('.tags li')].map((li) => clean(li.textContent)).filter(Boolean);
  if (tags.length) {
    const ul = document.createElement('ul');
    tags.forEach((t) => { const li = document.createElement('li'); li.textContent = t; ul.append(li); });
    cells.push([ul]);
  }
  // description = direct content of the main card between tags and tabs
  const cardBody = (header && header.parentElement) || mainCol;
  const desc = [];
  [...cardBody.children].forEach((child) => {
    if (child === header || child.matches('.tags, .nav-tabs, .tab-content, ul[role="tablist"]')) return;
    if (/display\s*:\s*none/i.test(child.getAttribute('style') || '')) return;
    if (child.tagName === 'A' && child.getAttribute('href')) {
      // SLA / attachment link: keep the paperclip icon after the label, as on the source
      if (clean(child.textContent)) desc.push(makeLinkP(child, 'after'));
      return;
    }
    if (child.querySelector('iframe') && !clean(child.textContent)) return;
    if (!clean(child.textContent) && !child.querySelector('img')) return;
    desc.push(...sanitize({ innerHTML: child.outerHTML }));
  });
  if (desc.length) cells.push([desc]);

  // ---- tabs ----
  const buttons = [...cardBody.querySelectorAll('.nav-tabs .nav-link, [role="tablist"] [role="tab"]')]
    .filter((b, i, arr) => arr.indexOf(b) === i);
  const panes = [...cardBody.querySelectorAll('.tab-content > .tab-pane')];
  buttons.forEach((btn, i) => {
    const label = clean(btn.textContent);
    if (!label) return;
    const target = (btn.getAttribute('data-bs-target') || '').replace(/^#/, '') || btn.getAttribute('aria-controls') || '';
    let pane = target ? panes.find((p) => p.id === target) : null;
    if (!pane && !target) pane = panes[i];
    if (!pane) return;
    const content = sanitize(pane);
    if (!content.some((n) => clean(n.textContent) || (n.querySelector && n.querySelector('img')))) return;
    cells.push([label, content]);
  });

  // ---- video rows (1-cell, link only) ----
  const structuredSoFar = cells.some((r) => r.length > 1);
  const videoRows = videos.map((u) => {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = u;
    a.textContent = u;
    p.append(a);
    return [[p]];
  });

  // ---- sidebar ----
  const sideRows = [];
  if (sideCol) {
    const items = [...sideCol.querySelectorAll('.details-item')];
    items.forEach((item) => {
      const title = item.querySelector('.info-title');
      const iconImg = item.querySelector(':scope > .icon img, .icon img');
      const info = item.querySelector('.info');
      if (title && info) {
        const label = clean(title.textContent);
        const valueParts = [];
        [...info.children].forEach((c) => {
          if (c === title) return;
          if (c.tagName === 'A') {
            const href = c.getAttribute('href') || '';
            const text = clean(c.textContent);
            if (!text) return;
            if (href && href !== '#' && !/^javascript:/i.test(href)) {
              const a = document.createElement('a');
              a.href = href;
              a.textContent = text;
              valueParts.push(a);
            } else {
              valueParts.push(document.createTextNode(text));
            }
          } else if (c.tagName === 'UL') {
            const ul = document.createElement('ul');
            [...c.querySelectorAll('li')].forEach((li) => {
              if (!clean(li.textContent)) return;
              const nli = document.createElement('li');
              nli.textContent = clean(li.textContent);
              ul.append(nli);
            });
            valueParts.push(ul);
          } else if (clean(c.textContent)) {
            valueParts.push(document.createTextNode(clean(c.textContent)));
          }
        });
        if (!valueParts.length) {
          // heading-only item, e.g. "Contact Information"
          if (label) {
            const h = document.createElement('h3');
            h.textContent = label;
            sideRows.push([[h]]);
          }
          return;
        }
        let iconCell = '';
        if (iconImg) {
          const img = document.createElement('img');
          img.src = iconImg.src || iconImg.getAttribute('src');
          img.alt = iconImg.getAttribute('alt') || '';
          iconCell = img;
        }
        const value = document.createElement('p');
        valueParts.forEach((v, i) => {
          if (i > 0 && v.nodeType !== 1) value.append(' ');
          value.append(v);
        });
        const valueCell = valueParts.some((v) => v.tagName === 'UL') ? valueParts : value;
        sideRows.push([iconCell, label, valueCell]);
        return;
      }
      // download / action buttons
      const links = [...item.querySelectorAll('a[href]')].filter((a) => clean(a.textContent));
      if (links.length) {
        sideRows.push([links.map((a) => makeLinkP(a, true))]);
        return;
      }
      const text = clean(item.textContent);
      if (text) {
        const p = document.createElement('p');
        p.textContent = text;
        sideRows.push([[p]]);
      }
    });

    // mobile-app store badges after the facts (h6 heading + .store-btn image links)
    const storeLinks = [...sideCol.querySelectorAll('a.store-btn[href]')].filter((a) => a.querySelector('img'));
    if (storeLinks.length) {
      const holder = storeLinks[0].closest('.flex-container') || storeLinks[0].parentElement;
      let headingSrc = holder && holder.previousElementSibling;
      while (headingSrc && headingSrc.tagName === 'HR') headingSrc = headingSrc.previousElementSibling;
      const row = [];
      if (headingSrc && /^H[1-6]$/.test(headingSrc.tagName) && clean(headingSrc.textContent)) {
        const h = document.createElement('h3');
        h.textContent = clean(headingSrc.textContent);
        row.push(h);
      }
      const p = document.createElement('p');
      storeLinks.forEach((link, i) => {
        const srcImg = link.querySelector('img');
        const a = document.createElement('a');
        a.href = link.getAttribute('href');
        const img = document.createElement('img');
        img.src = srcImg.src || srcImg.getAttribute('src');
        img.alt = srcImg.getAttribute('alt') || '';
        a.append(img);
        if (i > 0) p.append(' ');
        p.append(a);
      });
      row.push(p);
      sideRows.push([row]);
    }
  }

  // A video row is only treated as video after a structured row; if the page has no
  // tabs, place the first fact before the videos so the block keeps them in the main column.
  if (structuredSoFar) {
    cells.push(...videoRows, ...sideRows);
  } else {
    const firstFact = sideRows.findIndex((r) => r.length === 3);
    if (firstFact >= 0) {
      cells.push(...sideRows.slice(0, firstFact + 1), ...videoRows, ...sideRows.slice(firstFact + 1));
    } else {
      cells.push(...sideRows, ...videoRows);
    }
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'service-detail', cells });
  element.replaceWith(block);
}
