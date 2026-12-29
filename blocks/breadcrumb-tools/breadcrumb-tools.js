/*
 * Breadcrumb Tools
 * Row 1: breadcrumb trail (a list or paragraph of links; trailing plain text is the current page).
 * Row 2 (optional): page tools, one item per tool (listen, email, share, print).
 * Tool type is read from the item text, link href, or icon name.
 */

const TOOL_TYPES = ['listen', 'email', 'share', 'print'];

const isEnglish = () => (document.documentElement.lang || '').startsWith('en');

function buildBreadcrumb(cell) {
  const nav = document.createElement('nav');
  nav.className = 'breadcrumb-tools-trail';
  nav.setAttribute('aria-label', isEnglish() ? 'Breadcrumb' : 'مسار التنقل');
  const ol = document.createElement('ol');

  const items = [];
  const list = cell.querySelector('ul, ol');
  if (list) {
    [...list.children].forEach((li) => items.push(li));
  } else {
    // links and plain text separated by any separator characters
    cell.querySelectorAll('p').forEach((p) => {
      [...p.childNodes].forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'A') items.push(node);
        else {
          const text = node.textContent.replace(/[>›‹<|/»«]/g, '').trim();
          if (text) items.push(document.createTextNode(text));
        }
      });
    });
    if (!items.length) {
      cell.querySelectorAll('a').forEach((a) => items.push(a));
    }
  }

  items.forEach((item) => {
    const li = document.createElement('li');
    if (item.nodeType === Node.ELEMENT_NODE && item.tagName === 'LI') {
      li.append(...item.childNodes);
    } else {
      li.append(item);
    }
    // keep plain text (the current page) in its own element, apart from the divider
    [...li.childNodes].forEach((node) => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const text = node.textContent.trim();
      if (!text) {
        node.remove();
        return;
      }
      const span = document.createElement('span');
      span.textContent = text;
      node.replaceWith(span);
    });
    ol.append(li);
  });

  const last = ol.lastElementChild;
  if (last) {
    const link = last.querySelector('a');
    if (link && link.href === window.location.href) link.setAttribute('aria-current', 'page');
    else if (!link) last.setAttribute('aria-current', 'page');
  }
  nav.append(ol);
  return nav;
}

function detectTool(item) {
  const href = item.querySelector('a')?.getAttribute('href') || '';
  const icon = [...item.querySelectorAll('.icon')].map((i) => i.className).join(' ');
  const haystack = `${item.textContent} ${href} ${icon}`.toLowerCase();
  if (/mailto:|email|mail|بريد/.test(haystack)) return 'email';
  if (/print|طباعة/.test(haystack)) return 'print';
  if (/share|مشاركة/.test(haystack)) return 'share';
  if (/listen|speak|audio|استماع|استمع/.test(haystack)) return 'listen';
  return TOOL_TYPES.find((t) => haystack.includes(t)) || null;
}

function toolLabel(type) {
  const labels = isEnglish()
    ? {
      listen: 'Voice Reader', email: 'Share via email', share: 'Share', print: 'Print',
    }
    : {
      listen: 'استماع', email: 'البريد الإلكتروني', share: 'مشاركة', print: 'طباعة',
    };
  return labels[type];
}

function runTool(type, button) {
  const url = window.location.href;
  const { title } = document;
  if (type === 'print') {
    window.print();
  } else if (type === 'email') {
    window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;
  } else if (type === 'share') {
    if (navigator.share) {
      navigator.share({ title, url }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
    }
  } else if (type === 'listen' && 'speechSynthesis' in window) {
    const synth = window.speechSynthesis;
    if (synth.speaking) {
      synth.cancel();
      button.setAttribute('aria-pressed', 'false');
      return;
    }
    const main = document.querySelector('main');
    const utterance = new SpeechSynthesisUtterance(main ? main.innerText : document.body.innerText);
    utterance.lang = isEnglish() ? 'en-US' : 'ar-SA';
    utterance.addEventListener('end', () => button.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
    synth.speak(utterance);
  }
}

function buildTools(cell) {
  const tools = document.createElement('ul');
  tools.className = 'breadcrumb-tools-tools';

  const list = cell.querySelector('ul, ol');
  let items = list ? [...list.children] : [...cell.querySelectorAll(':scope > p')];
  if (!items.length && cell.textContent.trim()) items = [cell];

  items.forEach((item) => {
    const type = detectTool(item);
    if (!type) return;
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `breadcrumb-tools-tool breadcrumb-tools-${type}`;
    const label = item.textContent.trim() || toolLabel(type);
    button.setAttribute('aria-label', label);
    button.title = label;
    if (type === 'listen') button.setAttribute('aria-pressed', 'false');
    const icon = item.querySelector('.icon, picture, img');
    if (icon) button.append(icon);
    else {
      const span = document.createElement('span');
      span.className = 'breadcrumb-tools-tool-label';
      span.textContent = label;
      button.append(span);
    }
    button.addEventListener('click', () => runTool(type, button));
    li.append(button);
    tools.append(li);
  });
  return tools;
}

export default function decorate(block) {
  const rows = [...block.children];
  const cells = rows.flatMap((row) => [...row.children]);
  const [trailCell, toolsCell] = cells;

  const wrapper = document.createElement('div');
  wrapper.className = 'breadcrumb-tools-inner';
  if (trailCell) wrapper.append(buildBreadcrumb(trailCell));
  if (toolsCell) {
    const tools = buildTools(toolsCell);
    if (tools.children.length) wrapper.append(tools);
  }
  block.replaceChildren(wrapper);
}
