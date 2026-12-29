/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-banner.js
  function parse(element, { document }) {
    const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
    const absUrl = (u) => {
      if (!u) return "";
      try {
        return new URL(u, "https://www.hrdf.org.sa/").href;
      } catch (e) {
        return u;
      }
    };
    const stripAttrs = (root) => {
      [root, ...root.querySelectorAll("*")].forEach((el) => {
        [...el.attributes].forEach((attr) => {
          if (!(el.tagName === "A" && attr.name === "href")) el.removeAttribute(attr.name);
        });
      });
      return root;
    };
    const cells = [];
    const srcImg = element.querySelector(".hero-img img, picture img, img");
    if (srcImg) {
      const img = document.createElement("img");
      img.src = absUrl(srcImg.getAttribute("src") || srcImg.src);
      img.alt = srcImg.getAttribute("alt") || "";
      cells.push([img]);
    }
    const content = [];
    const title = element.querySelector(".hero-title");
    if (title && clean(title.textContent)) {
      const h1 = document.createElement("h1");
      h1.textContent = clean(title.textContent);
      content.push(h1);
    }
    const desc = element.querySelector(".hero-description");
    if (desc && clean(desc.textContent)) {
      const paras = [...desc.querySelectorAll(":scope > p")].filter((p) => clean(p.textContent));
      if (paras.length) {
        paras.forEach((p) => content.push(stripAttrs(p.cloneNode(true))));
      } else {
        const p = document.createElement("p");
        p.textContent = clean(desc.textContent);
        content.push(p);
      }
    }
    const cta = element.querySelector("a.hero-action[href], .hero-caption a[href]");
    if (cta && clean(cta.textContent)) {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = cta.getAttribute("href");
      a.textContent = clean(cta.textContent);
      p.append(a);
      content.push(p);
    }
    if (content.length) cells.push([content]);
    if (!cells.length) return;
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-intro.js
  function parse2(element, { document }) {
    const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
    const absUrl = (u) => {
      if (!u) return "";
      try {
        return new URL(u, "https://www.hrdf.org.sa/").href;
      } catch (e) {
        return u;
      }
    };
    const srcImg = element.querySelector(".about-img img, img");
    let imageCell = "";
    if (srcImg) {
      const img = document.createElement("img");
      img.src = absUrl(srcImg.getAttribute("src") || srcImg.src);
      img.alt = srcImg.getAttribute("alt") || "";
      imageCell = img;
    }
    const textCell = [];
    [...element.querySelectorAll("p")].filter((p) => !p.closest(".about-img") && clean(p.textContent)).forEach((src) => {
      const p = document.createElement("p");
      p.textContent = clean(src.textContent);
      textCell.push(p);
    });
    if (!imageCell && !textCell.length) return;
    const cells = [[imageCell, textCell.length ? textCell : ""]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-intro", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-tabbed.js
  function parse3(element, { document }) {
    const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
    const absUrl = (u) => {
      if (!u) return "";
      try {
        return new URL(u, "https://www.hrdf.org.sa/").href;
      } catch (e) {
        return u;
      }
    };
    const makeImg = (srcImg) => {
      const img = document.createElement("img");
      img.src = absUrl(srcImg.getAttribute("src") || srcImg.src);
      img.alt = srcImg.getAttribute("alt") || "";
      return img;
    };
    const linkPara = (href, text) => {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = href;
      a.textContent = text;
      p.append(a);
      return p;
    };
    const isMedia = element.classList.contains("media-center") || !!element.querySelector(".img-card, .news-slider");
    const panesById = /* @__PURE__ */ new Map();
    element.querySelectorAll(".tab-pane[id]").forEach((pane) => panesById.set(pane.getAttribute("id"), pane));
    const tabs = [];
    element.querySelectorAll('[role="tab"], .nav-link[data-bs-target]').forEach((btn) => {
      if (tabs.some((t) => t.btn === btn)) return;
      const target = (btn.getAttribute("data-bs-target") || "").replace(/^#/, "") || btn.getAttribute("aria-controls") || "";
      const pane = panesById.get(target);
      const label = clean(btn.textContent);
      if (pane && label) tabs.push({ btn, label, pane });
    });
    if (!tabs.length) {
      const panes = panesById.size ? [...panesById.values()] : [element];
      panes.forEach((pane) => tabs.push({ btn: null, label: "", pane }));
    }
    const cardRows = [];
    let viewAll = null;
    tabs.forEach(({ label, pane }) => {
      const slides = [...pane.querySelectorAll(".swiper-slide")].filter((s) => !s.classList.contains("swiper-slide-duplicate"));
      let cards = slides.length ? slides.map((s) => s.querySelector(".img-card, .about-card") || s) : [...pane.querySelectorAll(".img-card, .about-card")];
      cards = cards.filter((c) => clean(c.textContent) || c.querySelector("img"));
      if (!cards.length) return;
      if (!viewAll) {
        const va = pane.querySelector(".section-footer a[href], .about-swiper__footer a[href]");
        if (va && clean(va.textContent)) viewAll = linkPara(va.getAttribute("href"), clean(va.textContent));
      }
      const seen = /* @__PURE__ */ new Set();
      cards.forEach((card) => {
        const body = [];
        const cardLink = card.matches("a[href]") ? card : card.querySelector("a[href]");
        const href = cardLink ? cardLink.getAttribute("href") : "";
        const dateEl = card.querySelector(".date");
        if (dateEl) {
          const parts = [...dateEl.querySelectorAll("span")].map((s) => clean(s.textContent)).filter(Boolean);
          const dateText = parts.length ? parts.join(" ") : clean(dateEl.textContent);
          if (dateText) {
            const p = document.createElement("p");
            p.textContent = dateText;
            body.push(p);
          }
        }
        const titleEl = card.querySelector(".item-title, .about-card__body > .title, .title, h2, h3, h4");
        const title = titleEl ? clean(titleEl.textContent) : "";
        const key = `${title}|${href}`;
        if (seen.has(key)) return;
        seen.add(key);
        if (title) {
          const h3 = document.createElement("h3");
          h3.textContent = title;
          body.push(h3);
        }
        const desc = card.querySelector(".description");
        if (desc && clean(desc.textContent) && !/display\s*:\s*none/i.test(desc.getAttribute("style") || "")) {
          const p = document.createElement("p");
          p.textContent = clean(desc.textContent);
          body.push(p);
        }
        if (href) {
          const btn = card.querySelector(".about-card__footer a[href], .btn");
          const text = clean(btn && btn.textContent) || title;
          if (text) body.push(linkPara(href, text));
        }
        const srcImg = card.querySelector(".img-card__img img, .details-icon img, img");
        cardRows.push([label, srcImg ? makeImg(srcImg) : "", body.length ? body : ""]);
      });
    });
    if (!cardRows.length) return;
    const intro = [];
    const heading = element.querySelector(".section-title h2, .about-details__header h2, h2.title, h2");
    if (heading && clean(heading.textContent)) {
      const h2 = document.createElement("h2");
      h2.textContent = clean(heading.textContent);
      intro.push(h2);
    }
    const introDesc = element.querySelector(".section-title .description, .header-info .description");
    if (introDesc && clean(introDesc.textContent)) {
      const p = document.createElement("p");
      p.textContent = clean(introDesc.textContent);
      intro.push(p);
    }
    const bgImg = [...element.querySelectorAll("img")].find((img) => !img.closest(".tab-pane, .swiper-slide, .img-card, .about-card"));
    if (bgImg) {
      const p = document.createElement("p");
      p.append(makeImg(bgImg));
      intro.push(p);
    }
    if (viewAll) intro.push(viewAll);
    const cells = [];
    if (intro.length) cells.push([intro]);
    cells.push(...cardRows);
    const name = isMedia ? "carousel-tabbed (image-green-dark-light)" : "carousel-tabbed";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-stats.js
  function parse4(element, { document }) {
    const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
    const absUrl = (u) => {
      if (!u) return "";
      try {
        return new URL(u, "https://www.hrdf.org.sa/").href;
      } catch (e) {
        return u;
      }
    };
    const tiles = [...element.querySelectorAll(".statistics-card")].filter((t) => !t.closest(".swiper-slide-duplicate"));
    if (!tiles.length) return;
    const seen = /* @__PURE__ */ new Set();
    const cells = [];
    tiles.forEach((tile) => {
      const srcImg = tile.querySelector(".icon img, img");
      const counter = tile.querySelector(".count-to") || tile.querySelector(".statistics-no");
      let number = "";
      if (counter) {
        const to = clean(counter.getAttribute("data-to"));
        number = /^[\d.,\u0660-\u0669]+$/.test(to) ? to : clean(counter.textContent);
      }
      const suffixEl = tile.querySelector(".count-percentage");
      const suffix = suffixEl ? clean(suffixEl.textContent) : "";
      const value = clean(`${number} ${suffix}`);
      const labelEl = tile.querySelector(".statistics-info");
      const label = labelEl ? clean(labelEl.textContent) : "";
      const iconSrc = srcImg ? absUrl(srcImg.getAttribute("src") || srcImg.src) : "";
      const key = `${iconSrc}|${value}|${label}`;
      if (seen.has(key) || !value && !label) return;
      seen.add(key);
      let iconCell = "";
      if (srcImg) {
        const img = document.createElement("img");
        img.src = iconSrc;
        img.alt = srcImg.getAttribute("alt") || "";
        iconCell = img;
      }
      let valueCell = "";
      if (value) {
        valueCell = document.createElement("p");
        valueCell.textContent = value;
      }
      let labelCell = "";
      if (label) {
        labelCell = document.createElement("p");
        labelCell.textContent = label;
      }
      cells.push([iconCell, valueCell, labelCell]);
    });
    if (!cells.length) return;
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-stats", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-icon-link.js
  function parse5(element, { document }) {
    const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
    const absUrl = (u) => {
      if (!u) return "";
      try {
        return new URL(u, "https://www.hrdf.org.sa/").href;
      } catch (e) {
        return u;
      }
    };
    const cards = [...element.querySelectorAll(".about-card")];
    if (!cards.length) return;
    const cells = cards.map((card) => {
      const srcImg = card.querySelector(".details-icon img, img");
      let iconCell = "";
      if (srcImg) {
        const img = document.createElement("img");
        img.src = absUrl(srcImg.getAttribute("src") || srcImg.src);
        img.alt = srcImg.getAttribute("alt") || "";
        iconCell = img;
      }
      const body = [];
      const titleEl = card.querySelector(".about-card__body > .title, .title, h2, h3, h4");
      if (titleEl && clean(titleEl.textContent)) {
        const h3 = document.createElement("h3");
        h3.textContent = clean(titleEl.textContent);
        body.push(h3);
      }
      const desc = card.querySelector(".description");
      if (desc && clean(desc.textContent) && !/display\s*:\s*none/i.test(desc.getAttribute("style") || "")) {
        const p = document.createElement("p");
        p.textContent = clean(desc.textContent);
        body.push(p);
      }
      const link = card.querySelector(".about-card__footer a[href], a[href]");
      if (link && clean(link.textContent)) {
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.textContent = clean(link.textContent);
        p.append(a);
        body.push(p);
      }
      return [iconCell, body.length ? body : ""];
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-icon-link (light-2)", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/hrdf-cleanup.js
  var CATALOG_RULES = [
    {
      rule: 'body [class*="modal"]:not(nav *)',
      base: 'body [class*="modal"]',
      exclude: (el) => !!el.closest("nav")
    },
    {
      rule: '[class*="chat-widget"]',
      base: '[class*="chat-widget"]',
      exclude: () => false
    }
  ];
  function normalizePath(url) {
    if (!url) return "";
    let path = String(url);
    try {
      const u = new URL(path, "https://www.hrdf.org.sa");
      const proxied = u.searchParams && (u.searchParams.get("url") || u.searchParams.get("originalURL"));
      path = proxied ? new URL(proxied, "https://www.hrdf.org.sa").pathname : u.pathname;
    } catch (e) {
      path = path.replace(/[?#].*$/, "");
    }
    try {
      path = decodeURI(path);
    } catch (e) {
    }
    path = path.replace(/\/index\.html?$/i, "/").replace(/\.html?$/i, "");
    if (!path.endsWith("/")) path += "/";
    return path.replace(/\/{2,}/g, "/").toLowerCase();
  }
  function sourceUrl(document, payload) {
    const params = payload && payload.params || {};
    return params.originalURL || payload && payload.url || document.defaultView && document.defaultView.location && document.defaultView.location.href || "";
  }
  function findPageCleanup(pageCleanup, currentPath) {
    if (!pageCleanup || typeof pageCleanup !== "object") return null;
    const key = Object.keys(pageCleanup).find((k) => normalizePath(k) === currentPath);
    return key ? pageCleanup[key] : null;
  }
  function safeQueryAll(root, selector) {
    try {
      return Array.from(root.querySelectorAll(selector));
    } catch (e) {
      return null;
    }
  }
  function removeAll(root, selectors) {
    selectors.forEach((sel) => {
      const found = safeQueryAll(root, sel);
      if (found) found.forEach((el) => el.remove());
    });
  }
  function isEmptyWrapper(el) {
    if (el.querySelector("img, picture, video, iframe, svg, hr, table, input, select, textarea, a[href]")) return false;
    return el.textContent.replace(/[\s\u00a0\u200b]+/g, "") === "";
  }
  function removeEmptyWrappers(root) {
    let changed = true;
    let guard = 0;
    while (changed && guard < 10) {
      changed = false;
      guard += 1;
      root.querySelectorAll("div, span, section").forEach((el) => {
        if (isEmptyWrapper(el)) {
          el.remove();
          changed = true;
        }
      });
    }
  }
  function transform(hookName, element, payload) {
    const document = element.ownerDocument || element;
    const body = document.body || element;
    if (hookName === "beforeTransform") {
      const template = payload && payload.template || {};
      const currentPath = normalizePath(sourceUrl(document, payload));
      const selectors = findPageCleanup(template.pageCleanup, currentPath);
      if (Array.isArray(selectors)) {
        selectors.forEach((sel) => {
          const matches = safeQueryAll(document, sel);
          if (matches && matches.length === 1) matches[0].remove();
        });
      }
      const listed = Array.isArray(selectors);
      if (!listed) {
        CATALOG_RULES.forEach(({ rule, base, exclude }) => {
          let matches = safeQueryAll(document, rule);
          if (!matches) {
            matches = (safeQueryAll(document, base) || []).filter((el) => !exclude(el));
          }
          matches.filter((el) => !el.closest("main")).forEach((el) => el.remove());
        });
      }
      return;
    }
    if (hookName === "afterTransform") {
      removeAll(document, [
        // header / footer chrome (header sits inside main on this site, footer columns in main > .page-footer)
        "body > header",
        "main.inner-page > header.header",
        "main > header.header",
        "main.inner-page > div.page-footer",
        "body > footer",
        // overlays / widgets
        "#cookies",
        ".cookie",
        ".loader",
        ".search-popup",
        ".floating-links",
        ".back-top-btn",
        "#modalVidCall",
        '[class^="Vidlang"]',
        ".modalOverlayVidCall",
        "#wit-chat-widget",
        '[class*="chat-widget"]',
        "nav.muneer-trigger-button-box",
        '[class^="muneer-"]',
        // live widgets: today's day/date beside the homepage statistics title
        ".open-data .section-header .date-time-container",
        // non-content elements
        "script",
        "style",
        "noscript",
        "link",
        'iframe[src*="googletagmanager"]',
        'iframe[src*="doubleclick"]',
        'iframe[src*="facebook.com/tr"]',
        'iframe[width="0"]',
        'iframe[height="0"]',
        'iframe[style*="display: none"]',
        'iframe[style*="display:none"]'
      ]);
      body.querySelectorAll("[data-aos], [data-aos-delay], [data-aos-duration], [onclick], [data-gtm], [data-ga]").forEach((el) => {
        ["data-aos", "data-aos-delay", "data-aos-duration", "data-aos-easing", "onclick", "data-gtm", "data-ga"].forEach((a) => el.removeAttribute(a));
      });
      removeEmptyWrappers(body);
    }
  }

  // tools/importer/transformers/hrdf-sections.js
  var MARKER = "data-excat-section-id";
  var FIRST_MARKER = "data-excat-section-first";
  function findSectionElement(document, section) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (let i = 0; i < selectors.length; i += 1) {
      const sel = selectors[i];
      if (!sel) continue;
      try {
        const el = document.querySelector(sel);
        if (el) return el;
      } catch (e) {
      }
    }
    return null;
  }
  function transform2(hookName, element, payload) {
    const document = element.ownerDocument || element;
    const template = payload && payload.template || {};
    const sections = Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) return;
    if (hookName === "beforeTransform") {
      const resolved = sections.map((s) => ({ section: s, el: findSectionElement(document, s) }));
      const firstFoundIndex = resolved.findIndex((r) => r.el);
      for (let i = resolved.length - 1; i >= 0; i -= 1) {
        const { section, el } = resolved[i];
        if (!el || !el.parentNode) continue;
        const isFirst = i === firstFoundIndex;
        if (isFirst && !section.style) continue;
        const hr = document.createElement("hr");
        if (section.style) hr.setAttribute(MARKER, section.id);
        if (isFirst) hr.setAttribute(FIRST_MARKER, "true");
        el.parentNode.insertBefore(hr, el);
      }
      return;
    }
    if (hookName === "afterTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        if (!section.style) continue;
        const marker = document.querySelector(`hr[${MARKER}="${section.id}"]`);
        if (!marker) continue;
        let end = marker.nextElementSibling;
        while (end && end.tagName !== "HR") end = end.nextElementSibling;
        const meta = WebImporter.Blocks.createBlock(document, {
          name: "Section Metadata",
          cells: { style: section.style }
        });
        if (end) end.parentNode.insertBefore(meta, end);
        else marker.parentNode.appendChild(meta);
        if (marker.hasAttribute(FIRST_MARKER)) marker.remove();
        else marker.removeAttribute(MARKER);
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    "name": "homepage",
    "urls": [
      "https://www.hrdf.org.sa/",
      "https://www.hrdf.org.sa/en/"
    ],
    "description": "Home page with hero banner, intro columns, tabbed card carousels, statistics cards and icon link tiles",
    "blocks": [
      {
        "name": "hero-banner",
        "instances": [
          "main > div.hero.hero--banner"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/": [
            "#main-content > div.hero.hero--banner"
          ],
          "https://www.hrdf.org.sa/en/": [
            "#main-content > div.hero.hero--banner"
          ]
        }
      },
      {
        "name": "columns-intro",
        "instances": [
          "main > div.about > div.container > div.row.align-items-center"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/": [
            "#main-content > div.about > div > div.row.g-5.px-0.mb-5.align-items-center"
          ],
          "https://www.hrdf.org.sa/en/": [
            "#main-content > div.about > div > div.row.g-5.px-0.mb-5.align-items-center"
          ]
        }
      },
      {
        "name": "carousel-tabbed",
        "instances": [
          "main > div.about > div.container > div.about-details",
          "main > section.media-center"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/": [
            "#main-content > div.about > div > div.about-details.pt-4",
            "#main-content > section"
          ],
          "https://www.hrdf.org.sa/en/": [
            "#main-content > div.about > div > div.about-details.pt-4",
            "#main-content > section"
          ]
        }
      },
      {
        "name": "cards-stats",
        "instances": [
          "main > div.open-data .statistics-slider > div.swiper-wrapper"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/": [
            "#swiper-wrapper-3c8b4a51101dbcacf"
          ],
          "https://www.hrdf.org.sa/en/": [
            "#swiper-wrapper-d29cbc128cede858"
          ]
        }
      },
      {
        "name": "cards-icon-link",
        "instances": [
          "main > div.contact-us > div.container > div.row"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/": [
            "#main-content > div.contact-us > div > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/en/": [
            "#main-content > div.contact-us > div > div.row.g-4.mb-4"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "hero",
        "name": "Hero banner",
        "selector": [
          "main > div.hero.hero--banner"
        ],
        "style": null,
        "blocks": [
          "hero-banner"
        ],
        "defaultContent": []
      },
      {
        "id": "about",
        "name": "About intro and tabs",
        "selector": [
          "main > div.about"
        ],
        "style": null,
        "blocks": [
          "columns-intro",
          "carousel-tabbed"
        ],
        "defaultContent": []
      },
      {
        "id": "media-center",
        "name": "Media center",
        "selector": [
          "main > section.media-center"
        ],
        "style": "green",
        "blocks": [
          "carousel-tabbed"
        ],
        "defaultContent": []
      },
      {
        "id": "statistics",
        "name": "Fund statistics",
        "selector": [
          "main > div.open-data"
        ],
        "style": null,
        "blocks": [
          "cards-stats"
        ],
        "defaultContent": [
          "#OpenDataStatistics > div > div.section-header"
        ]
      },
      {
        "id": "help",
        "name": "How can we help",
        "selector": [
          "main > div.contact-us"
        ],
        "style": "light-mint",
        "blocks": [
          "cards-icon-link"
        ],
        "defaultContent": [
          "#main-content > div.contact-us > div > div.contact-us-title"
        ]
      }
    ],
    "pageCleanup": {
      "https://www.hrdf.org.sa/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ]
    }
  };
  var parsers = {
    "hero-banner": parse,
    "columns-intro": parse2,
    "carousel-tabbed": parse3,
    "cards-stats": parse4,
    "cards-icon-link": parse5
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
      matches.forEach((element) => {
        if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
        pageBlocks.push({ name: blockDef.name, selector, element });
      });
    };
    template.blocks.forEach((blockDef) => {
      const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
      (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
    });
    template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
    return pageBlocks;
  }
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target) return section;
      target.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_homepage_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
