/* eslint-disable */
/* global WebImporter */

/**
 * HRDF sections transformer.
 * Driven by payload.template.sections (page-templates.json).
 * beforeTransform: insert <hr> section breaks before every non-first section (while the
 *   section elements still exist) and a temporary marked <hr> before a styled first section.
 * afterTransform: append a Section Metadata block at the end of every styled section
 *   (i.e. before the next section break), then drop the temporary first-section <hr>.
 */

const MARKER = 'data-excat-section-id';
const FIRST_MARKER = 'data-excat-section-first';

function findSectionElement(document, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (let i = 0; i < selectors.length; i += 1) {
    const sel = selectors[i];
    if (!sel) continue;
    try {
      const el = document.querySelector(sel);
      if (el) return el;
    } catch (e) { /* invalid selector, try next */ }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const document = element.ownerDocument || element;
  const template = (payload && payload.template) || {};
  const sections = Array.isArray(template.sections) ? template.sections : [];
  if (sections.length < 2) return;

  if (hookName === 'beforeTransform') {
    // resolve all elements first so inserted <hr>s never shift selector matching
    const resolved = sections.map((s) => ({ section: s, el: findSectionElement(document, s) }));
    const firstFoundIndex = resolved.findIndex((r) => r.el);

    for (let i = resolved.length - 1; i >= 0; i -= 1) {
      const { section, el } = resolved[i];
      if (!el || !el.parentNode) continue;
      const isFirst = i === firstFoundIndex;
      if (isFirst && !section.style) continue;
      const hr = document.createElement('hr');
      if (section.style) hr.setAttribute(MARKER, section.id);
      if (isFirst) hr.setAttribute(FIRST_MARKER, 'true');
      el.parentNode.insertBefore(hr, el);
    }
    return;
  }

  if (hookName === 'afterTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      if (!section.style) continue;
      const marker = document.querySelector(`hr[${MARKER}="${section.id}"]`);
      if (!marker) continue;

      // end of this section = next <hr> sibling (next section break) or end of parent
      let end = marker.nextElementSibling;
      while (end && end.tagName !== 'HR') end = end.nextElementSibling;

      const meta = WebImporter.Blocks.createBlock(document, {
        name: 'Section Metadata',
        cells: { style: section.style },
      });
      if (end) end.parentNode.insertBefore(meta, end);
      else marker.parentNode.appendChild(meta);

      if (marker.hasAttribute(FIRST_MARKER)) marker.remove();
      else marker.removeAttribute(MARKER);
    }
  }
}
