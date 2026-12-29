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

  // tools/importer/import-service-page.js
  var import_service_page_exports = {};
  __export(import_service_page_exports, {
    default: () => import_service_page_default
  });

  // tools/importer/parsers/breadcrumb-tools.js
  function parse(element, { document }) {
    const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
    const crumbs = [...element.querySelectorAll("ol.breadcrumb > li, nav[aria-label] ol > li")].filter((li, i, arr) => arr.indexOf(li) === i);
    const trail = document.createElement("ul");
    crumbs.forEach((li, i) => {
      const text = clean(li.textContent);
      if (!text) return;
      const item = document.createElement("li");
      const link = li.querySelector("a[href]");
      const isLast = i === crumbs.length - 1;
      if (link && !isLast && !li.classList.contains("active")) {
        const a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.textContent = clean(link.textContent);
        item.append(a);
      } else {
        item.textContent = text;
      }
      trail.append(item);
    });
    const actions = element.querySelector(".page-actions");
    const tools = document.createElement("ul");
    if (actions) {
      const buttons = [...actions.querySelectorAll("a.page-action-btn")];
      buttons.forEach((btn) => {
        const href = btn.getAttribute("href") || "";
        let type = null;
        let toolHref = null;
        if (btn.classList.contains("dropdown-toggle") || btn.closest(".dropdown")) {
          type = "share";
          toolHref = "#share";
        } else if (/^mailto:/i.test(href) || btn.classList.contains("send_friend")) {
          type = "email";
          toolHref = /^mailto:/i.test(href) ? href : "#email";
        } else if (btn.classList.contains("readspeak-action") || /readspeaker/i.test(href)) {
          type = "listen";
          toolHref = "#listen";
        } else {
          const src = btn.querySelector("img") && btn.querySelector("img").getAttribute("src") || "";
          if (/print/i.test(src) || href === "#" || href === "") {
            type = "print";
            toolHref = "#print";
          }
        }
        if (!type) return;
        const item = document.createElement("li");
        const a = document.createElement("a");
        a.href = toolHref;
        const srcImg = btn.querySelector("img");
        if (srcImg) {
          const img = document.createElement("img");
          img.src = srcImg.src || srcImg.getAttribute("src");
          img.alt = srcImg.getAttribute("alt") || "";
          a.append(img);
        } else {
          a.textContent = clean(btn.getAttribute("title")) || type;
        }
        item.append(a);
        tools.append(item);
      });
    }
    const cells = [];
    cells.push([trail]);
    if (tools.children.length) cells.push([tools]);
    const block = WebImporter.Blocks.createBlock(document, { name: "breadcrumb-tools", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-title-bar.js
  function parse2(element, { document }) {
    const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
    const srcHeading = element.querySelector("h1, h2, h3");
    if (!srcHeading || !clean(srcHeading.textContent)) return;
    const level = /^H[1-6]$/.test(srcHeading.tagName) ? srcHeading.tagName.toLowerCase() : "h1";
    const heading = document.createElement(level);
    heading.textContent = clean(srcHeading.textContent);
    const links = [...element.querySelectorAll("a[href]")].filter((a) => !srcHeading.contains(a)).filter((a) => !a.closest(".page-actions, .dropdown-menu")).filter((a) => clean(a.textContent));
    const ctaCell = [];
    links.forEach((link) => {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = link.getAttribute("href");
      a.textContent = clean(link.textContent);
      const title = link.getAttribute("title");
      if (title) a.title = clean(title);
      p.append(a);
      ctaCell.push(p);
    });
    const cells = [[heading, ctaCell.length ? ctaCell : ""]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-title-bar", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/page-feedback.js
  function parse3(element, { document }) {
    const clean = (t) => (t || "").replace(/[\s\u00a0\u200b]+/g, " ").trim();
    if (element.matches(".last-editwith-border, .last-edit") || !element.querySelector(".feedback-section__header, .btnPageRate") && element.querySelector(".last-edit")) {
      const out = [];
      const src = element.querySelector(".last-edit > p, .last-edit p") || element.querySelector("p");
      const text = clean(src && src.textContent);
      if (text) {
        const p = document.createElement("p");
        p.textContent = text;
        out.push(p);
      }
      const views = element.querySelector(".views");
      if (views) {
        const label = clean(views.querySelector(".views-text, label") && views.querySelector(".views-text, label").textContent);
        const count2 = clean(views.querySelector("#views-count, span") && views.querySelector("#views-count, span").textContent);
        const line = [label, count2].filter(Boolean).join(" : ");
        if (line) {
          const p = document.createElement("p");
          p.textContent = line;
          out.push(p);
        }
      }
      if (out.length) element.replaceWith(...out);
      else element.remove();
      return;
    }
    if (element.matches(".section-header") || !element.querySelector(".feedback-section__header, .btnPageRate") && element.querySelector(".section-title, .header-actions")) {
      const out = [];
      const h = element.querySelector("h1, h2, h3");
      if (h && clean(h.textContent)) {
        const heading = document.createElement(h.tagName.toLowerCase());
        heading.textContent = clean(h.textContent);
        out.push(heading);
      }
      [...element.querySelectorAll(".header-actions a[href], a.btn[href]")].forEach((link) => {
        if (!clean(link.textContent)) return;
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.textContent = clean(link.textContent);
        p.append(a);
        out.push(p);
      });
      if (out.length) element.replaceWith(...out);
      else element.remove();
      return;
    }
    const titleEl = element.querySelector(".feedback-section__title") || element.querySelector("h2, h3, .h3");
    const question = clean(titleEl && titleEl.textContent);
    const answerLinks = [...element.querySelectorAll(".btnPageRate")];
    const yes = answerLinks.find((a) => a.getAttribute("data-val") === "true") || answerLinks[0];
    const no = answerLinks.find((a) => a.getAttribute("data-val") === "false") || answerLinks[1];
    const cells = [];
    cells.push([question]);
    cells.push([clean(yes && yes.textContent), clean(no && no.textContent)]);
    const count = element.querySelector(".feedback-section__count");
    const thanks = element.querySelector(".feedback-section__header .successful-response-message, .successful-response-message");
    const countText = clean(count && count.textContent);
    const thanksText = clean(thanks && thanks.textContent);
    if (countText || thanksText) cells.push([countText, ""]);
    if (thanksText) cells.push([thanksText, ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "page-feedback", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/detail-summary.js
  function parse4(element, { document }) {
    const clean = (t) => (t || "").replace(/[\s\u00a0\u200b]+/g, " ").trim();
    const mainSrc = element.querySelector(".col-lg-8 .card, .col-lg-8") || element.firstElementChild;
    const mainCell = [];
    if (mainSrc) {
      const clone = mainSrc.cloneNode(true);
      clone.querySelectorAll('[style*="display: none"], [style*="display:none"], script, style').forEach((n) => n.remove());
      clone.querySelectorAll("div").forEach((d) => d.replaceWith(...d.childNodes));
      [...clone.childNodes].forEach((n) => {
        if (n.nodeType === 1) {
          if (!clean(n.textContent) && !n.querySelector("img, picture, iframe, video, a[href]")) return;
          mainCell.push(n);
        } else if (n.nodeType === 3 && clean(n.textContent)) {
          const p = document.createElement("p");
          p.textContent = clean(n.textContent);
          mainCell.push(p);
        }
      });
    }
    const cells = [[mainCell.length ? mainCell : ""]];
    const factsRoot = element.querySelector(".consulting-details-card") || element.querySelector(".col-lg-4");
    if (factsRoot) {
      [...factsRoot.querySelectorAll(".details-item")].forEach((item) => {
        const title = item.querySelector(".info-title");
        const info = item.querySelector(".info");
        if (title && info) {
          const label = clean(title.textContent);
          const list = info.querySelector("ul");
          let value;
          if (list) {
            value = document.createElement("ul");
            [...list.querySelectorAll("li")].forEach((li) => {
              const t = clean(li.textContent);
              if (!t) return;
              const nli = document.createElement("li");
              nli.textContent = t;
              value.append(nli);
            });
          } else {
            const link = info.querySelector("a[href]");
            const href = link ? link.getAttribute("href") : "";
            if (link && href && href !== "#" && !/^javascript:/i.test(href)) {
              value = document.createElement("p");
              const a = document.createElement("a");
              a.href = href;
              a.textContent = clean(link.textContent);
              value.append(a);
            } else {
              const parts = [...info.children].filter((c) => c !== title).map((c) => clean(c.textContent)).filter(Boolean);
              value = document.createElement("p");
              value.textContent = parts.join(" ");
            }
          }
          if (!clean(value.textContent)) {
            if (label) cells.push([label]);
            return;
          }
          cells.push([label, value]);
          return;
        }
        const status = item.querySelector(".consulting-status, .consulting-tags__item");
        if (status && clean(status.textContent)) {
          const p = document.createElement("p");
          p.textContent = clean(status.textContent);
          cells.push([p]);
          return;
        }
        const dates = [...item.querySelectorAll(".date")].map((d) => clean(d.textContent)).filter(Boolean);
        if (dates.length) {
          const p = document.createElement("p");
          p.textContent = dates.join(" - ");
          cells.push([p]);
          return;
        }
        const text = clean(item.textContent);
        if (text) {
          const p = document.createElement("p");
          p.textContent = text;
          cells.push([p]);
        }
      });
    }
    const greenDark = !!(element.querySelector(".consulting-details-card") || element.closest(".consulting-details"));
    const name = greenDark ? "detail-summary (green-dark)" : "detail-summary";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-listing.js
  function parse5(element, { document }) {
    const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
    const slides = [...element.querySelectorAll(".swiper-slide")].filter((s) => !s.classList.contains("swiper-slide-duplicate"));
    const gridCards = [...element.querySelectorAll(".item-card")];
    const bordered = !slides.length && gridCards.length > 0;
    let cards;
    if (slides.length) {
      cards = slides.map((s) => s.querySelector(".about-card") || s);
    } else if (gridCards.length) {
      cards = gridCards;
    } else {
      cards = [...element.querySelectorAll(".about-card")];
    }
    if (!cards.length) return;
    const seen = /* @__PURE__ */ new Set();
    cards = cards.filter((card) => {
      const titleEl = card.querySelector(".item-card__title, .title, h2, h3, h4");
      const link = card.querySelector("a[href]");
      const key = `${clean(titleEl && titleEl.textContent)}|${link ? link.getAttribute("href") : ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    const cells = cards.map((card) => {
      const srcImg = card.querySelector(".item-card__icon img, .details-icon img, img");
      let iconCell = "";
      if (srcImg) {
        const img = document.createElement("img");
        img.src = srcImg.src || srcImg.getAttribute("src");
        img.alt = srcImg.getAttribute("alt") || "";
        iconCell = img;
      }
      const body = [];
      const titleEl = card.querySelector(".item-card__title, .about-card__body > .title, .title, h2, h3, h4");
      if (titleEl && clean(titleEl.textContent)) {
        const h3 = document.createElement("h3");
        h3.textContent = clean(titleEl.textContent);
        body.push(h3);
      }
      const desc = card.querySelector(".item-card__description");
      if (desc && clean(desc.textContent) && !/display\s*:\s*none/i.test(desc.getAttribute("style") || "")) {
        const p = document.createElement("p");
        p.textContent = clean(desc.textContent);
        body.push(p);
      }
      const tagItems = [...card.querySelectorAll(".tags li")].map((li) => clean(li.textContent)).filter(Boolean);
      if (tagItems.length) {
        const ul = document.createElement("ul");
        tagItems.forEach((t) => {
          const li = document.createElement("li");
          li.textContent = t;
          ul.append(li);
        });
        body.push(ul);
      }
      const link = card.querySelector("a.btn[href], .about-card__footer a[href], a[href]");
      if (link) {
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.textContent = clean(link.textContent);
        p.append(a);
        body.push(p);
      }
      return [iconCell, body];
    });
    const sectionHeading = [...element.querySelectorAll("h1, h2")].find((h) => !h.closest(".item-card, .about-card, .swiper-slide"));
    if (sectionHeading && clean(sectionHeading.textContent)) {
      const h = document.createElement(sectionHeading.tagName.toLowerCase());
      h.textContent = clean(sectionHeading.textContent);
      element.before(h);
    }
    const name = bordered ? "cards-listing (bordered)" : "cards-listing";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-product.js
  function parse6(element, { document }) {
    const clean = (t) => (t || "").replace(/[\s\u00a0\u200b]+/g, " ").trim();
    let root = element;
    while (root && !root.querySelector(".tab-content") && root.parentElement && root.parentElement.tagName !== "MAIN" && root.parentElement.tagName !== "BODY") {
      if (root.parentElement.id === "page-content-div") break;
      root = root.parentElement;
    }
    if (!root || !root.querySelector(".tab-content")) root = element;
    function sanitize(src) {
      const box = document.createElement("div");
      box.innerHTML = src.innerHTML;
      box.querySelectorAll("script, style, button.btn-close, iframe").forEach((n) => n.remove());
      box.querySelectorAll("[style]").forEach((n) => {
        if (/display\s*:\s*none/i.test(n.getAttribute("style"))) n.remove();
      });
      box.querySelectorAll(".accordion-item").forEach((item) => {
        const q = item.querySelector(".accordion-button, .accordion-header");
        const body = item.querySelector(".accordion-body") || item.querySelector(".accordion-collapse");
        const frag = [];
        if (q && clean(q.textContent)) {
          const h = document.createElement("h3");
          h.textContent = clean(q.textContent);
          frag.push(h);
        }
        if (body) frag.push(...body.childNodes);
        item.replaceWith(...frag);
      });
      box.querySelectorAll("div, span, font, section, article").forEach((n) => n.replaceWith(...n.childNodes));
      box.querySelectorAll("table").forEach((table) => {
        const rows = [...table.querySelectorAll("tr")].map((tr) => [...tr.children].map((c) => clean(c.textContent)));
        const ul = document.createElement("ul");
        if (rows.length > 1) {
          const [head, ...data] = rows;
          data.forEach((r) => r.forEach((v, i) => {
            if (!v && !head[i]) return;
            const li = document.createElement("li");
            if (head[i]) {
              const s = document.createElement("strong");
              s.textContent = head[i];
              li.append(s, `: ${v}`);
            } else li.textContent = v;
            ul.append(li);
          }));
        } else {
          rows.flat().filter(Boolean).forEach((v) => {
            const li = document.createElement("li");
            li.textContent = v;
            ul.append(li);
          });
        }
        table.replaceWith(ul);
      });
      box.querySelectorAll("*").forEach((n) => {
        [...n.attributes].forEach((attr) => {
          if (!["href", "src", "alt", "title", "colspan", "rowspan"].includes(attr.name)) n.removeAttribute(attr.name);
        });
      });
      box.querySelectorAll("p, li, h1, h2, h3, h4, h5, h6, strong, b, em").forEach((n) => {
        if (!clean(n.textContent) && !n.querySelector("img, a[href], br + *")) n.remove();
      });
      [...box.querySelectorAll("ul, ol")].forEach((list) => {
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
            const p = document.createElement("p");
            p.textContent = clean(n.textContent);
            n.replaceWith(p);
          } else n.remove();
        }
      });
      return [...box.childNodes];
    }
    const headingEl = [...root.querySelectorAll("h1, h2, .sub-title")].find((h) => !h.closest(".tab-content, .nav-tabs"));
    const buttons = [...root.querySelectorAll('.nav-tabs .nav-link, [role="tablist"] [role="tab"]')].filter((b, i, arr) => arr.indexOf(b) === i);
    const panes = [...root.querySelectorAll(".tab-content > .tab-pane")];
    const tabRows = [];
    buttons.forEach((btn, i) => {
      const label = clean(btn.textContent);
      if (!label) return;
      const target = (btn.getAttribute("data-bs-target") || "").replace(/^#/, "") || btn.getAttribute("aria-controls") || "";
      let pane = target ? panes.find((p) => p.id === target) : null;
      if (!pane && !target) pane = panes[i];
      if (!pane) return;
      const content = sanitize(pane);
      if (!content.some((n) => clean(n.textContent) || n.querySelector && n.querySelector("img"))) return;
      tabRows.push([label, content]);
    });
    if (!tabRows.length && !headingEl) return;
    const cells = [];
    if (headingEl && clean(headingEl.textContent)) {
      const h = document.createElement("h2");
      h.textContent = clean(headingEl.textContent);
      cells.push([h]);
    }
    cells.push(...tabRows);
    let name = "tabs-product";
    if (!headingEl) name = buttons.length > 1 ? "tabs-product (alt-2)" : "tabs-product (alt)";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    root.replaceWith(block);
  }

  // tools/importer/parsers/service-rating.js
  function parse7(element, { document }) {
    const clean = (t) => (t || "").replace(/[\s\u00a0\u200b]+/g, " ").trim();
    const root = element.querySelector(".rating-section") || element;
    const titleEl = root.querySelector(".rating-section__title");
    let summary = "";
    let average = "";
    if (titleEl) {
      const clone = titleEl.cloneNode(true);
      const avg = clone.querySelector("#rateAverage");
      if (avg) {
        average = clean(avg.textContent);
        avg.remove();
      }
      summary = clean(clone.textContent);
    }
    const countEl = root.querySelector(".rating-section__count");
    const count = clean(countEl && countEl.textContent);
    const toggle = root.querySelector('.rating-section__header button[data-bs-toggle="collapse"], .rating-section__header button');
    const toggleLabel = clean(toggle && toggle.textContent);
    const intro = [];
    const card = root.querySelector(".rating-card") || root;
    const panelTitle = card.querySelector(".rating-card__title");
    if (panelTitle && clean(panelTitle.textContent)) {
      const h = document.createElement("h3");
      h.textContent = clean(panelTitle.textContent);
      intro.push(h);
    }
    card.querySelectorAll(".rating-card__description, .rating-section__question__title, .rating-section__question__description").forEach((el) => {
      if (!clean(el.textContent)) return;
      const p = document.createElement("p");
      p.textContent = clean(el.textContent);
      intro.push(p);
    });
    const commentLabel = card.querySelector('label[for="Comments"], label.form-label');
    if (commentLabel && clean(commentLabel.textContent)) {
      const p = document.createElement("p");
      p.textContent = clean(commentLabel.textContent);
      intro.push(p);
    }
    const info = [...card.querySelectorAll("p")].find((p) => p.querySelector("a[href]"));
    if (info) {
      const p = document.createElement("p");
      [...info.childNodes].forEach((n) => {
        if (n.nodeType === 1 && n.tagName === "A") {
          const a = document.createElement("a");
          a.href = n.getAttribute("href");
          a.textContent = clean(n.textContent);
          p.append(a);
        } else {
          p.append(document.createTextNode((n.textContent || "").replace(/[\s\u00a0]+/g, " ")));
        }
      });
      intro.push(p);
    }
    const submit = card.querySelector('button[type="submit"]');
    const submitLabel = clean(submit && submit.textContent);
    const thanks = root.querySelector(".successful-response-message");
    const thanksText = clean(thanks && thanks.textContent);
    const cells = [];
    cells.push([summary, average, count]);
    cells.push([toggleLabel, "", ""]);
    if (intro.length || submitLabel) cells.push([intro.length ? intro : "", submitLabel, ""]);
    if (thanksText) cells.push([thanksText, "", ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "service-rating", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/service-detail.js
  function parse8(element, { document }) {
    const clean = (t) => (t || "").replace(/[\s\u00a0\u200b]+/g, " ").trim();
    const mainCol = element.querySelector(".col-lg-8") || element;
    const sideCol = element.querySelector(".col-lg-4");
    const makeLinkP = (link, keepImg) => {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = link.getAttribute("href");
      const srcImg = keepImg ? link.querySelector("img") : null;
      let img = null;
      if (srcImg) {
        img = document.createElement("img");
        img.src = srcImg.src || srcImg.getAttribute("src");
        img.alt = srcImg.getAttribute("alt") || "";
      }
      if (img && keepImg !== "after") a.append(img, " ");
      a.append(clean(link.textContent));
      if (img && keepImg === "after") a.append(" ", img);
      const title = link.getAttribute("title");
      if (title) a.title = clean(title);
      p.append(a);
      return p;
    };
    const videos = [];
    const toVideoUrl = (src) => {
      if (!src) return null;
      let url;
      try {
        url = new URL(src, "https://www.hrdf.org.sa/");
      } catch (e) {
        return null;
      }
      const host = url.hostname.replace(/^www\./, "");
      if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
        const id = url.pathname.split("/").filter(Boolean).pop();
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      if (host === "youtu.be") return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
      if (host.endsWith("vimeo.com")) return url.href.split("?")[0];
      if (/\.mp4$/i.test(url.pathname)) return url.href;
      return null;
    };
    mainCol.querySelectorAll("iframe[src], video[src], video source[src]").forEach((v) => {
      if (v.closest(".tab-pane")) return;
      const u = toVideoUrl(v.getAttribute("src"));
      if (u && !videos.includes(u)) videos.push(u);
    });
    function sanitize(src) {
      const box = document.createElement("div");
      box.innerHTML = src.innerHTML;
      box.querySelectorAll("script, style").forEach((n) => n.remove());
      box.querySelectorAll("iframe, video").forEach((n) => {
        const src2 = n.getAttribute("src") || (n.querySelector("source[src]") || { getAttribute: () => null }).getAttribute("src");
        const u = toVideoUrl(src2);
        if (!u) {
          n.remove();
          return;
        }
        const a = document.createElement("a");
        a.href = u;
        a.textContent = u;
        if (n.closest("p")) {
          n.replaceWith(a);
          return;
        }
        const para = document.createElement("p");
        para.append(a);
        n.replaceWith(para);
      });
      box.querySelectorAll("[style]").forEach((n) => {
        if (/display\s*:\s*none/i.test(n.getAttribute("style"))) n.remove();
      });
      box.querySelectorAll(".accordion-item").forEach((item) => {
        const q = item.querySelector(".accordion-button, .accordion-header");
        const body = item.querySelector(".accordion-body") || item.querySelector(".accordion-collapse");
        const frag = [];
        if (q && clean(q.textContent)) {
          const h = document.createElement("h3");
          h.textContent = clean(q.textContent);
          frag.push(h);
        }
        if (body) frag.push(...body.childNodes);
        item.replaceWith(...frag);
      });
      box.querySelectorAll("div, span, font, section, article").forEach((n) => n.replaceWith(...n.childNodes));
      box.querySelectorAll("table").forEach((table) => {
        const rows = [...table.querySelectorAll("tr")].map((tr) => [...tr.children].map((c) => clean(c.textContent)));
        const ul = document.createElement("ul");
        if (rows.length > 1) {
          const [head, ...data] = rows;
          data.forEach((r) => r.forEach((v, i) => {
            if (!v && !head[i]) return;
            const li = document.createElement("li");
            if (head[i]) {
              const s = document.createElement("strong");
              s.textContent = head[i];
              li.append(s, `: ${v}`);
            } else li.textContent = v;
            ul.append(li);
          }));
        } else {
          rows.flat().filter(Boolean).forEach((v) => {
            const li = document.createElement("li");
            li.textContent = v;
            ul.append(li);
          });
        }
        table.replaceWith(ul);
      });
      box.querySelectorAll("*").forEach((n) => {
        [...n.attributes].forEach((attr) => {
          if (!["href", "src", "alt", "title", "colspan", "rowspan"].includes(attr.name)) n.removeAttribute(attr.name);
        });
      });
      box.querySelectorAll("p, li, h1, h2, h3, h4, h5, h6, strong, b, em").forEach((n) => {
        if (!clean(n.textContent) && !n.querySelector("img, a[href]")) n.remove();
      });
      [...box.querySelectorAll("ul, ol")].forEach((list) => {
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
            const p = document.createElement("p");
            p.textContent = clean(n.textContent);
            n.replaceWith(p);
          } else n.remove();
        }
      });
      return [...box.childNodes];
    }
    const cells = [];
    const header = mainCol.querySelector(".details-header");
    if (header) {
      const h = header.querySelector("h1, h2");
      const row = [];
      if (h && clean(h.textContent)) {
        const h1 = document.createElement(h.tagName.toLowerCase());
        h1.textContent = clean(h.textContent);
        row.push(h1);
      }
      header.querySelectorAll("a[href]").forEach((a) => {
        if (clean(a.textContent)) row.push(makeLinkP(a, false));
      });
      if (row.length) cells.push([row]);
    }
    const tags = [...mainCol.querySelectorAll(".tags li")].map((li) => clean(li.textContent)).filter(Boolean);
    if (tags.length) {
      const ul = document.createElement("ul");
      tags.forEach((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        ul.append(li);
      });
      cells.push([ul]);
    }
    const cardBody = header && header.parentElement || mainCol;
    const desc = [];
    [...cardBody.children].forEach((child) => {
      if (child === header || child.matches('.tags, .nav-tabs, .tab-content, ul[role="tablist"]')) return;
      if (/display\s*:\s*none/i.test(child.getAttribute("style") || "")) return;
      if (child.tagName === "A" && child.getAttribute("href")) {
        if (clean(child.textContent)) desc.push(makeLinkP(child, "after"));
        return;
      }
      if (child.querySelector("iframe") && !clean(child.textContent)) return;
      if (!clean(child.textContent) && !child.querySelector("img")) return;
      desc.push(...sanitize({ innerHTML: child.outerHTML }));
    });
    if (desc.length) cells.push([desc]);
    const buttons = [...cardBody.querySelectorAll('.nav-tabs .nav-link, [role="tablist"] [role="tab"]')].filter((b, i, arr) => arr.indexOf(b) === i);
    const panes = [...cardBody.querySelectorAll(".tab-content > .tab-pane")];
    buttons.forEach((btn, i) => {
      const label = clean(btn.textContent);
      if (!label) return;
      const target = (btn.getAttribute("data-bs-target") || "").replace(/^#/, "") || btn.getAttribute("aria-controls") || "";
      let pane = target ? panes.find((p) => p.id === target) : null;
      if (!pane && !target) pane = panes[i];
      if (!pane) return;
      const content = sanitize(pane);
      if (!content.some((n) => clean(n.textContent) || n.querySelector && n.querySelector("img"))) return;
      cells.push([label, content]);
    });
    const structuredSoFar = cells.some((r) => r.length > 1);
    const videoRows = videos.map((u) => {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = u;
      a.textContent = u;
      p.append(a);
      return [[p]];
    });
    const sideRows = [];
    if (sideCol) {
      const items = [...sideCol.querySelectorAll(".details-item")];
      items.forEach((item) => {
        const title = item.querySelector(".info-title");
        const iconImg = item.querySelector(":scope > .icon img, .icon img");
        const info = item.querySelector(".info");
        if (title && info) {
          const label = clean(title.textContent);
          const valueParts = [];
          [...info.children].forEach((c) => {
            if (c === title) return;
            if (c.tagName === "A") {
              const href = c.getAttribute("href") || "";
              const text2 = clean(c.textContent);
              if (!text2) return;
              if (href && href !== "#" && !/^javascript:/i.test(href)) {
                const a = document.createElement("a");
                a.href = href;
                a.textContent = text2;
                valueParts.push(a);
              } else {
                valueParts.push(document.createTextNode(text2));
              }
            } else if (c.tagName === "UL") {
              const ul = document.createElement("ul");
              [...c.querySelectorAll("li")].forEach((li) => {
                if (!clean(li.textContent)) return;
                const nli = document.createElement("li");
                nli.textContent = clean(li.textContent);
                ul.append(nli);
              });
              valueParts.push(ul);
            } else if (clean(c.textContent)) {
              valueParts.push(document.createTextNode(clean(c.textContent)));
            }
          });
          if (!valueParts.length) {
            if (label) {
              const h = document.createElement("h3");
              h.textContent = label;
              sideRows.push([[h]]);
            }
            return;
          }
          let iconCell = "";
          if (iconImg) {
            const img = document.createElement("img");
            img.src = iconImg.src || iconImg.getAttribute("src");
            img.alt = iconImg.getAttribute("alt") || "";
            iconCell = img;
          }
          const value = document.createElement("p");
          valueParts.forEach((v, i) => {
            if (i > 0 && v.nodeType !== 1) value.append(" ");
            value.append(v);
          });
          const valueCell = valueParts.some((v) => v.tagName === "UL") ? valueParts : value;
          sideRows.push([iconCell, label, valueCell]);
          return;
        }
        const links = [...item.querySelectorAll("a[href]")].filter((a) => clean(a.textContent));
        if (links.length) {
          sideRows.push([links.map((a) => makeLinkP(a, true))]);
          return;
        }
        const text = clean(item.textContent);
        if (text) {
          const p = document.createElement("p");
          p.textContent = text;
          sideRows.push([[p]]);
        }
      });
      const storeLinks = [...sideCol.querySelectorAll("a.store-btn[href]")].filter((a) => a.querySelector("img"));
      if (storeLinks.length) {
        const holder = storeLinks[0].closest(".flex-container") || storeLinks[0].parentElement;
        let headingSrc = holder && holder.previousElementSibling;
        while (headingSrc && headingSrc.tagName === "HR") headingSrc = headingSrc.previousElementSibling;
        const row = [];
        if (headingSrc && /^H[1-6]$/.test(headingSrc.tagName) && clean(headingSrc.textContent)) {
          const h = document.createElement("h3");
          h.textContent = clean(headingSrc.textContent);
          row.push(h);
        }
        const p = document.createElement("p");
        storeLinks.forEach((link, i) => {
          const srcImg = link.querySelector("img");
          const a = document.createElement("a");
          a.href = link.getAttribute("href");
          const img = document.createElement("img");
          img.src = srcImg.src || srcImg.getAttribute("src");
          img.alt = srcImg.getAttribute("alt") || "";
          a.append(img);
          if (i > 0) p.append(" ");
          p.append(a);
        });
        row.push(p);
        sideRows.push([row]);
      }
    }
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
    const block = WebImporter.Blocks.createBlock(document, { name: "service-detail", cells });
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

  // tools/importer/import-service-page.js
  var PAGE_TEMPLATE = {
    "name": "service-page",
    "urls": [
      "https://www.hrdf.org.sa/about/e-participation/co-creation/",
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/",
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/",
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/",
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/",
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/",
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/",
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/",
      "https://www.hrdf.org.sa/about/e-participation/open-data/data-events/",
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/",
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/",
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/",
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/",
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/",
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/",
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/",
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/",
      "https://www.hrdf.org.sa/en/about/e-participation/open-data/data-events/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/",
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/",
      "https://www.hrdf.org.sa/en/visitor-permission/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/",
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/",
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/",
      "https://www.hrdf.org.sa/visitor-permission/"
    ],
    "description": "Program or service page: title bar with a get-the-service button over long default content, page feedback",
    "blocks": [
      {
        "name": "breadcrumb-tools",
        "instances": [
          "main.inner-page > div.title-section"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/about/e-participation/co-creation/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/open-data/data-events/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/open-data/data-events/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/en/visitor-permission/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
            "body > main > div.title-section"
          ],
          "https://www.hrdf.org.sa/visitor-permission/": [
            "body > main > div.title-section"
          ]
        }
      },
      {
        "name": "columns-title-bar",
        "instances": [
          "#page-content-div > div.programe-details.programes > div > div > div.details-header"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/about/e-participation/co-creation/": [
            "#page-content-div > div.page-content > div > div"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/": [
            "#page-content-div > div.page-content > div > div"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
            "body > main > div.title-section > div > div > div > div"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.details-header"
          ]
        }
      },
      {
        "name": "page-feedback",
        "instances": [
          "main.inner-page > div.wrapper > div.feedback-section",
          "main.inner-page > div.wrapper > div.last-editwith-border"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/about/e-participation/co-creation/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/about/e-participation/open-data/data-events/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
            "#page-content-div > div.consulting-details > div.section-header.mb-4",
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/open-data/data-events/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/en/visitor-permission/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ],
          "https://www.hrdf.org.sa/visitor-permission/": [
            "body > main > div.wrapper > div.last-editwith-border",
            "body > main > div.wrapper > div.feedback-section"
          ]
        }
      },
      {
        "name": "detail-summary",
        "instances": [
          "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ],
          "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
            "#page-content-div > div.consulting-details > div.row.g-4.mb-4"
          ]
        }
      },
      {
        "name": "cards-listing",
        "instances": [
          "#page-content-div > div.program-products > div.program-slider"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "#swiper-wrapper-c6183a1b110811011a"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "#swiper-wrapper-4f3fcf2414ea4474"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "#swiper-wrapper-5239f7797fc3e854"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "#swiper-wrapper-910f37c14f9251f5c"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "#swiper-wrapper-1dbcdbaaaefc107d"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "#swiper-wrapper-12b6975d33d88b10f"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "#swiper-wrapper-7df1b224ca7e6dcd"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "#swiper-wrapper-dffbc5259b8ff84f"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "#swiper-wrapper-54cf2b08ec6d4110d"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "#swiper-wrapper-351e02e63db05aa0"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "#swiper-wrapper-d54fee8c4b1c8cb3"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "#swiper-wrapper-bc2d1fb10072b21d1"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
            "#swiper-wrapper-8642c589e6c105d4e"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#swiper-wrapper-c9224f8c51028e729"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "#swiper-wrapper-11022755297b34c0f"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)",
            "#swiper-wrapper-2af93adf733e58103"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)",
            "#swiper-wrapper-5d5963a182596fe4"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#swiper-wrapper-f297da788a69ff52"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
            "#swiper-wrapper-6db76a2f6e21cb47"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "#swiper-wrapper-dbb58e82d877b405"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "#swiper-wrapper-2c7fabfcaeb8756e"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "#swiper-wrapper-18a3da1e7dc11f7d"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "#swiper-wrapper-e54b879aa0ab9bda"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "#swiper-wrapper-1aba6fc538fca179"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "#swiper-wrapper-2ea98243f3442a6a"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "#swiper-wrapper-51012910dd766cd3ed"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "#swiper-wrapper-432aef164f3eea5a"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "#swiper-wrapper-7f3cd756dee4edc2"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "#swiper-wrapper-8e5c57b2aedfddf2"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "#swiper-wrapper-73fdc9ecf1859acc"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "#swiper-wrapper-4b82e7b5f5d6a1dd"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "#swiper-wrapper-65c4ca7fc5963789"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "#swiper-wrapper-6c9bef13d9fb3a0d"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "#swiper-wrapper-6b1aab6e94773265"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
            "#swiper-wrapper-ec4b4049d57c310fe"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#swiper-wrapper-44d4d39c72510aa85"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "#swiper-wrapper-91107a7609f100bad10"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)",
            "#swiper-wrapper-4e23db1dd7c4dda2"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#swiper-wrapper-68d21109fda2f9f97"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
            "#swiper-wrapper-1a9a699e9c8ffefb"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
            "#swiper-wrapper-5a10e690193ff196a"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "#swiper-wrapper-8cc9b41a51e297aa"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "#swiper-wrapper-b58d034f97c7e9fb"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "#swiper-wrapper-12198c77d4adce7f"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "#swiper-wrapper-5f50ffb6e14dd05f"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "#swiper-wrapper-2e10add10e029a610e8"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "#swiper-wrapper-67a108e761dc2119"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "#swiper-wrapper-b469ecd44aea4ba8"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "#swiper-wrapper-e45a9eb30c89c1e2"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "#swiper-wrapper-1792cf4c9fe740ee"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "#swiper-wrapper-3bb93ec10e4c97d12"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "#swiper-wrapper-f528702d83eb7ccb"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "#swiper-wrapper-7e3fee0f8bebe533"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
            "#swiper-wrapper-d36a5349ed9e55e7"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#swiper-wrapper-c7f6af6e23f5aac4"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "#swiper-wrapper-1d4ee263810c34c40"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#swiper-wrapper-833a73c3db4fe66c"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)",
            "#swiper-wrapper-4efe10436a598637f"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#swiper-wrapper-ef7c987c758dc9a3"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
            "#swiper-wrapper-6c30af1086c5045f3"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "#swiper-wrapper-e88ff882d148eedc"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "#swiper-wrapper-1a2b7416eb05a8c5"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "#swiper-wrapper-31058e5eeefb25a4d"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "#swiper-wrapper-9c478d41a423c66e"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "#swiper-wrapper-f266b30364775aaa"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "#swiper-wrapper-7964716473a100965"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "#swiper-wrapper-c264fd2bf85d23f5"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "#swiper-wrapper-323193cbcbc6fa88"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "#swiper-wrapper-ed912beceda1d769"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "#swiper-wrapper-03c3c2ea0dfdba85"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "#swiper-wrapper-f892b4410ecdd4bf6"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "#swiper-wrapper-6e29eb3ce2495326"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "#swiper-wrapper-2f3fab44f7fef94f"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "#swiper-wrapper-b63228e710be3dc11"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "#swiper-wrapper-c10f910b5c6b534e12"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
            "#swiper-wrapper-5175e51a72b33d35"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#swiper-wrapper-9c1a2b29cebe8fe0"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "#swiper-wrapper-90b10d4ca26a2f663"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div",
            "#swiper-wrapper-d43623e25d9ad31d"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)",
            "#swiper-wrapper-fbe8e2510a419ea7c"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "#page-content-div > div.program-products > div.swiper.program-slider.swiper-initialized.swiper-horizontal.swiper-pointer-events.swiper-rtl.swiper-backface-hidden"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
            "#swiper-wrapper-83422fc24317042d"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
            "#swiper-wrapper-8101d183d34da6dbc"
          ]
        }
      },
      {
        "name": "tabs-product",
        "instances": [
          "#page-content-div > div.programe-details.programes > div:has(.nav-tabs)"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3) > div > ul"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > ul"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > ul"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(2)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
            "#page-content-div > div.programe-details.programes > div:nth-child(3)"
          ]
        }
      },
      {
        "name": "service-rating",
        "instances": [
          "main.inner-page > div.wrapper > div.rating-section"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
            "body > main > div.wrapper > div.rating-section"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
            "body > main > div.wrapper > div.rating-section"
          ]
        }
      },
      {
        "name": "service-detail",
        "instances": [
          "#page-content-div > div.programe-details:not(.programes)"
        ],
        "pageInstances": {
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
            "#page-content-div > div.programe-details"
          ],
          "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
            "#page-content-div > div.programe-details"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "title-bar",
        "name": "Title bar",
        "selector": [
          "main.inner-page > div.title-section"
        ],
        "style": "light-green",
        "blocks": [
          "breadcrumb-tools",
          "columns-title-bar"
        ],
        "defaultContent": []
      },
      {
        "id": "content",
        "name": "Page content",
        "selector": [
          "main.inner-page > div.wrapper"
        ],
        "style": null,
        "blocks": [
          "columns-title-bar",
          "page-feedback",
          "detail-summary",
          "cards-listing",
          "tabs-product",
          "service-rating",
          "service-detail"
        ],
        "defaultContent": [
          "#page-content-div > div.page-content > div > p.section__description",
          "#page-content-div > div.page-content > div > p:nth-child(3)",
          "#page-content-div > div.page-content > div > p:nth-child(4)",
          "#page-content-div > div.program-products > div.container",
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > a",
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc",
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc > div:nth-child(1)",
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc > div:nth-child(2)",
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc > div:nth-child(3)",
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.desc > div:nth-child(5)",
          "#page-content-div > div.programe-details.programes > div:nth-child(1) > div > div.tags",
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div > div > div > div.d-flex.flex-column.align-items-start.gap-4.mt-auto > a",
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div > div > div > div.d-flex.flex-column.align-items-start.gap-4.mt-auto > div",
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div > div > div > div.item-card__icon",
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > div > div > div > h3",
          "#page-content-div > div.programe-details.programes > div:nth-child(2) > div > h2",
          "#page-content-div > div.programe-details.programes > div:nth-child(3) > div > h2",
          "#swiper-wrapper-0a34560107e24a6be > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-0a34560107e24a6be > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-0a34560107e24a6be > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-0a34560107e24a6be > div > div > div.about-card__footer",
          "#swiper-wrapper-1e11f32d181e86e1 > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-1e11f32d181e86e1 > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-1e11f32d181e86e1 > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-1e11f32d181e86e1 > div > div > div.about-card__footer",
          "#swiper-wrapper-39e9ba584108c93be > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-39e9ba584108c93be > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-39e9ba584108c93be > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-39e9ba584108c93be > div > div > div.about-card__footer",
          "#swiper-wrapper-69561ba0bfcba29a > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-69561ba0bfcba29a > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-69561ba0bfcba29a > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-69561ba0bfcba29a > div > div > div.about-card__footer",
          "#swiper-wrapper-7aaa470502bdaca10 > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-7aaa470502bdaca10 > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-7aaa470502bdaca10 > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-7aaa470502bdaca10 > div > div > div.about-card__footer",
          "#swiper-wrapper-8f3f993ebb104fd4f > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-8f3f993ebb104fd4f > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-8f3f993ebb104fd4f > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-8f3f993ebb104fd4f > div > div > div.about-card__footer",
          "#swiper-wrapper-a10ab1615893c10d4b > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-a10ab1615893c10d4b > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-a10ab1615893c10d4b > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-a10ab1615893c10d4b > div > div > div.about-card__footer",
          "#swiper-wrapper-a817596af7fba08e > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-a817596af7fba08e > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-a817596af7fba08e > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-a817596af7fba08e > div > div > div.about-card__footer",
          "#swiper-wrapper-b94a9f3bb1fc6446 > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-b94a9f3bb1fc6446 > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-b94a9f3bb1fc6446 > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-b94a9f3bb1fc6446 > div > div > div.about-card__footer",
          "#swiper-wrapper-c2525d7edccc59f2 > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-c2525d7edccc59f2 > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-c2525d7edccc59f2 > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-c2525d7edccc59f2 > div > div > div.about-card__footer",
          "#swiper-wrapper-de19d95f633ee901 > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-de19d95f633ee901 > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-de19d95f633ee901 > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-de19d95f633ee901 > div > div > div.about-card__footer",
          "#swiper-wrapper-eb1e2f78a729ccc4 > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-eb1e2f78a729ccc4 > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-eb1e2f78a729ccc4 > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-eb1e2f78a729ccc4 > div > div > div.about-card__footer",
          "#swiper-wrapper-f7c651e8705b2b4c > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-f7c651e8705b2b4c > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-f7c651e8705b2b4c > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-f7c651e8705b2b4c > div > div > div.about-card__footer",
          "#swiper-wrapper-f8a565149e28b510c > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-f8a565149e28b510c > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-f8a565149e28b510c > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-f8a565149e28b510c > div > div > div.about-card__footer",
          "#swiper-wrapper-ff00ac383c735cea > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-ff00ac383c735cea > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-ff00ac383c735cea > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-ff00ac383c735cea > div > div > div.about-card__footer",
          "#swiper-wrapper-ff3b81068a9285101f > div > div > div.about-card__body > div.details-icon",
          "#swiper-wrapper-ff3b81068a9285101f > div > div > div.about-card__body > div.tags.mt-4",
          "#swiper-wrapper-ff3b81068a9285101f > div > div > div.about-card__body > div.title",
          "#swiper-wrapper-ff3b81068a9285101f > div > div > div.about-card__footer"
        ]
      }
    ],
    "pageCleanup": {
      "https://www.hrdf.org.sa/about/e-participation/co-creation/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/about/e-participation/open-data/data-events/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/access-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/creative-ideas/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/doroob-platform/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/job-search-assistance-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/kidney-dialysis-support-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/labor-market/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/about/e-participation/co-creation/initiatives/initiatives/survey-of-measurement/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/about/e-participation/open-data/data-events/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/enable/employment-support/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/cooperative-training/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/add-course/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/issue-certificate/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/maharat-product-training-providers/manage-applications/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/establishments/training/professional-experience/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/enable/wusool/locate/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/jadarat/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/recruitment-services/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/tawteen-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/other/unemployment-financial-assistance/withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/cooperative-training/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/professional-experience/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/en/visitor-permission/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/acceptance-of-pending-reservation-at-the-center/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/how-to-add-services-to-the-center-account/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/childcare-support-for-working-women/registration-for-the-childcare-support-product/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/dialysis-support-program/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/enable/employment-support/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/jadarat/oppurtunites-mangement/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-arbitration/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-create-projects/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-e-payment/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/bahr-payment-withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-account-management/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-bidding-management/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-branch-management/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-management/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/forsah-tender-submissions/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-host/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-registration/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/other/nine-tenths-program/tojjar-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/cooperative-training/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/exclusion/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/manage-training/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/graduate-development/opportunity/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/hadaf-leadership-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/financial-claims/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/institute-approval/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/institutions-for-strategic-partnership/program-approval/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/add-course/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/issue-certificate/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/maharat-product/manage-applications/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/add-content/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/edit-content/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/online-training-doroob/manage-employees/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/establishments/training/professional-experience/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/adding-a-child/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/booking-the-service/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/childcare-support-for-working-women/individuals-registration-1/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-objection/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/directed-transportation-support/direct-transport-withdraw/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-objection/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/financial-aid-for-delivery-app-workers/delivery-withdraw/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/freelancers-objection/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-register/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/freelance-support-general/general-track-withdraw/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/enable/wusool/locate/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-career-interest-assessment/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/conducting-a-skills-confidence-test/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/create-a-smart-cv/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-group-career-guidance/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-a-workshop/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/guidance/career-guidance-sobol/register-for-an-individual-career-guidance-session/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/jadarat/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/job-search-subsidy/withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-arbitration/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-create-projects/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-e-payment/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-payment-withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/bahr-submit/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-host/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-registration/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/tojjar-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/nine-tenths-program/zaad-reports/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/recruitment-services/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/other/tawteen-program/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/cooperative-training/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/upload-certificate/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/graduate-development/withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/institutions-for-strategic-partnership/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/apply-internship/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/maharat-product/withdrawal/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/courses/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/programs/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/tracks/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/verify-certificate/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/online-training-doroob-individuals/webinar/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/direct-support/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-experience/apply/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ],
      "https://www.hrdf.org.sa/visitor-permission/": [
        "#cookies",
        "div.loader.fade-out",
        "div.search-popup",
        "#myModal",
        "#memberModal",
        "#ideaModal",
        "#hrdfAwardsModal",
        "#suppliersComplaintModal",
        "#openDataModal",
        "#dataSharingModal",
        "#myModal_for_callReason",
        "#partnershipRequestModal",
        "div.modalOverlayVidCall",
        "#wit-chat-widget"
      ]
    }
  };
  var parsers = {
    "breadcrumb-tools": parse,
    "columns-title-bar": parse2,
    "page-feedback": parse3,
    "detail-summary": parse4,
    "cards-listing": parse5,
    "tabs-product": parse6,
    "service-rating": parse7,
    "service-detail": parse8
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
  var import_service_page_default = {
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
  return __toCommonJS(import_service_page_exports);
})();
