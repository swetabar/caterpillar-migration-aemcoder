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

  // tools/importer/parsers/hero-showcase.js
  function parse(element, { document }) {
    const heading = element.querySelector(
      ".h1-heading, h1, h2, h3, h4"
    );
    const subheading = element.querySelector(
      ".subheading, p.subheading, p"
    );
    const ctaLinks = Array.from(
      element.querySelectorAll(
        ".button-group a, a.button"
      )
    );
    const imageGallery = element.querySelector(
      ":scope > .grid-layout, :scope > div.grid-layout"
    );
    const images = imageGallery ? Array.from(imageGallery.querySelectorAll("img")) : Array.from(element.querySelectorAll("img.cover-image, img"));
    const cells = [];
    if (imageGallery && images.length > 0) {
      cells.push([imageGallery]);
    } else if (images.length > 0) {
      cells.push([images]);
    }
    const contentWrapper = document.createElement("div");
    if (heading) contentWrapper.append(heading);
    if (subheading) contentWrapper.append(subheading);
    ctaLinks.forEach((link) => contentWrapper.append(link));
    cells.push([contentWrapper]);
    const block = WebImporter.Blocks.createBlock(document, {
      name: "hero-showcase",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-article.js
  function parse2(element, { document }) {
    const columns = Array.from(element.querySelectorAll(":scope > div"));
    const image = element.querySelector(
      'img.cover-image, img[class*="cover"], img'
    );
    const textColumn = columns.find((col) => !col.querySelector("img.cover-image")) || columns.find((col) => col !== (image && image.closest(":scope > div"))) || columns[1] || null;
    const textCell = [];
    if (textColumn) {
      const breadcrumbs = textColumn.querySelector(".breadcrumbs");
      if (breadcrumbs) {
        const crumbLinks = Array.from(
          breadcrumbs.querySelectorAll('a.text-link, a[class*="text-link"], a')
        );
        if (crumbLinks.length) {
          const crumbP = document.createElement("p");
          crumbLinks.forEach((a, idx) => {
            crumbP.appendChild(a);
            if (idx < crumbLinks.length - 1) {
              crumbP.appendChild(document.createTextNode(" \u203A "));
            }
          });
          textCell.push(crumbP);
        }
      }
      const heading = textColumn.querySelector(
        'h1.h2-heading, h2.h2-heading, h2, h1, h3, [class*="heading"]'
      );
      if (heading) textCell.push(heading);
      const bylineWrapper = Array.from(textColumn.children).find(
        (child) => child !== breadcrumbs && child !== heading && child.querySelector('.flex-horizontal, [class*="flex-"]')
      );
      if (bylineWrapper) {
        const bylineRows = Array.from(
          bylineWrapper.querySelectorAll(":scope > .flex-horizontal, :scope > div")
        );
        bylineRows.forEach((row) => {
          const text = row.textContent.replace(/\s+/g, " ").trim();
          if (text) {
            const p = document.createElement("p");
            p.textContent = text;
            textCell.push(p);
          }
        });
      } else {
        const bylineSpans = Array.from(
          textColumn.querySelectorAll('.paragraph-sm, span[class*="paragraph"]')
        );
        if (bylineSpans.length) {
          const text = bylineSpans.map((s) => s.textContent.trim()).filter(Boolean).join(" ");
          if (text) {
            const p = document.createElement("p");
            p.textContent = text;
            textCell.push(p);
          }
        }
      }
    }
    const cells = [
      [image || "", textCell.length ? textCell : ""]
    ];
    const block = WebImporter.Blocks.createBlock(document, {
      name: "columns-article",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-gallery.js
  function parse3(element, { document }) {
    let items = Array.from(
      element.querySelectorAll(':scope > .utility-aspect-1x1, :scope > [class*="aspect"]')
    );
    if (!items.length) {
      items = Array.from(element.querySelectorAll(":scope > div")).filter(
        (div) => div.querySelector(":scope > img")
      );
    }
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector("img.cover-image, picture img, img");
      if (img) {
        cells.push([img]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, {
      name: "cards-gallery",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-testimonial.js
  function parse4(element, { document }) {
    const tabPanes = Array.from(
      element.querySelectorAll(":scope > .tabs-content > .tab-pane, .tabs-content > .tab-pane")
    );
    const tabButtons = Array.from(
      element.querySelectorAll(":scope > .tab-menu > button.tab-menu-link, .tab-menu > button.tab-menu-link")
    );
    const cells = [];
    const tabCount = Math.max(tabPanes.length, tabButtons.length);
    for (let i = 0; i < tabCount; i += 1) {
      const pane = tabPanes[i];
      const button = tabButtons[i];
      const labelCell = document.createElement("div");
      if (button) {
        const avatarImg = button.querySelector(".avatar img, img");
        if (avatarImg) labelCell.append(avatarImg);
        const labelTextDivs = Array.from(button.querySelectorAll(".paragraph-sm"));
        const roleDiv = labelTextDivs.find(
          (d) => !d.querySelector("strong") && d.textContent.trim().length > 0
        );
        const labelNameStrong = button.querySelector("strong");
        if (labelNameStrong) {
          const nameWrap = document.createElement("p");
          nameWrap.append(labelNameStrong.cloneNode(true));
          labelCell.append(nameWrap);
        }
        if (roleDiv) labelCell.append(roleDiv.cloneNode(true));
      }
      const contentCell = document.createElement("div");
      if (pane) {
        const personImg = pane.querySelector("img.cover-image, img");
        if (personImg) contentCell.append(personImg);
        const nameContainer = pane.querySelector(".paragraph-xl.utility-margin-bottom-0");
        let roleEl = null;
        if (nameContainer && nameContainer.parentElement) {
          const siblings = Array.from(nameContainer.parentElement.children);
          const idx = siblings.indexOf(nameContainer);
          const candidate = siblings[idx + 1];
          if (candidate && candidate.tagName !== "P" && candidate.textContent.trim().length > 0) {
            roleEl = candidate;
          }
        }
        const paneNameStrong = pane.querySelector(".paragraph-xl strong, strong");
        if (paneNameStrong) {
          const nameWrap = document.createElement("p");
          nameWrap.append(paneNameStrong.cloneNode(true));
          contentCell.append(nameWrap);
        }
        if (roleEl) contentCell.append(roleEl.cloneNode(true));
        const quote = pane.querySelector("p.paragraph-xl");
        if (quote) contentCell.append(quote);
      }
      cells.push([labelCell, contentCell]);
    }
    const block = WebImporter.Blocks.createBlock(document, {
      name: "tabs-testimonial",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-editorial.js
  function parse5(element, { document }) {
    const items = Array.from(
      element.querySelectorAll(
        ':scope > a.article-card, :scope > a.card-link, :scope > a[class*="article-card"]'
      )
    );
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(
        ".article-card-image img, img.cover-image, img"
      );
      const tag = item.querySelector(
        '.article-card-meta .tag, .tag, [class*="tag"]:not([class*="tags"])'
      );
      const date = item.querySelector(
        ".article-card-meta .paragraph-sm, .article-card-meta .utility-text-secondary, .article-card-meta time"
      );
      const heading = item.querySelector(
        'h1, h2, h3, h4, h5, h6, [class*="heading"]'
      );
      const cardHref = item.getAttribute("href") || null;
      const linkTitle = heading && heading.textContent.trim() || tag && tag.textContent.trim() || cardHref || "";
      const textCell = [];
      if (tag && tag.textContent.trim()) {
        textCell.push(tag);
      }
      if (heading && heading.textContent.trim()) {
        textCell.push(heading);
      }
      if (date && date.textContent.trim()) {
        textCell.push(date);
      }
      if (cardHref) {
        const a = document.createElement("a");
        a.href = cardHref;
        a.textContent = linkTitle;
        textCell.push(a);
      }
      if (img || textCell.length) {
        cells.push([img || "", textCell.length ? textCell : ""]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, {
      name: "cards-editorial",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse6(element, { document }) {
    const faqItems = Array.from(
      element.querySelectorAll(":scope > details.faq-item, details.faq-item")
    );
    const cells = [];
    faqItems.forEach((item) => {
      const summary = item.querySelector("summary.faq-question, summary");
      let titleCell = "";
      if (summary) {
        const questionSpan = summary.querySelector("span");
        if (questionSpan && questionSpan.textContent.trim().length > 0) {
          titleCell = questionSpan.textContent.trim();
        } else {
          titleCell = summary.textContent.trim();
        }
      }
      const answerContainer = item.querySelector(".faq-answer");
      let contentCell;
      if (answerContainer) {
        const answerChildren = Array.from(answerContainer.children);
        if (answerChildren.length === 1) {
          contentCell = answerChildren[0];
        } else if (answerChildren.length > 1) {
          contentCell = answerChildren;
        } else {
          const p = document.createElement("p");
          p.textContent = answerContainer.textContent.trim();
          contentCell = p;
        }
      } else {
        contentCell = "";
      }
      cells.push([titleCell, contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, {
      name: "accordion-faq",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-cta.js
  function parse7(element, { document }) {
    const bgImage = element.querySelector(
      'img.cover-image, img.utility-overlay, img[class*="cover"], img'
    );
    const heading = element.querySelector(
      ".h1-heading, h1, h2, h3, h4"
    );
    const subheading = element.querySelector(
      ".subheading, p.subheading, .card-body p, p"
    );
    const ctaLinks = Array.from(
      element.querySelectorAll(
        ".button-group a, a.button"
      )
    );
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentWrapper = document.createElement("div");
    if (heading) contentWrapper.append(heading);
    if (subheading) contentWrapper.append(subheading);
    ctaLinks.forEach((link) => contentWrapper.append(link));
    if (contentWrapper.childNodes.length > 0) {
      cells.push([contentWrapper]);
    }
    const block = WebImporter.Blocks.createBlock(document, {
      name: "hero-cta",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  var TransformHook = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [
        ".navbar",
        "a.skip-link"
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "footer.footer",
        "footer.inverse-footer",
        "footer",
        "script",
        "style",
        "noscript",
        "link",
        "iframe"
      ]);
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  var TransformHook2 = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function findSectionElement(root, selector) {
    if (!root || !selector) return null;
    const doc = root.ownerDocument;
    if (doc) {
      try {
        const hit = doc.querySelector(selector);
        if (hit) return hit;
      } catch (e) {
      }
    }
    try {
      const hit = root.querySelector(selector);
      if (hit) return hit;
    } catch (e) {
    }
    const stripped = selector.replace(/^main\s*>?\s*/i, "").trim();
    if (stripped && stripped !== selector) {
      try {
        const hit = root.querySelector(stripped);
        if (hit) return hit;
      } catch (e) {
      }
      try {
        const hit = root.querySelector(`:scope > ${stripped}`);
        if (hit) return hit;
      } catch (e) {
      }
    }
    return null;
  }
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const template = payload && payload.template;
      const sections = template && Array.isArray(template.sections) ? template.sections : [];
      if (sections.length < 2) return;
      const document = element.ownerDocument;
      if (!document) return;
      const resolved = sections.map((section) => ({
        section,
        el: findSectionElement(element, section.selector)
      }));
      for (let i = resolved.length - 1; i >= 0; i -= 1) {
        const { section, el } = resolved[i];
        if (!el || !el.parentNode) continue;
        if (section.style) {
          const meta = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          el.parentNode.insertBefore(meta, el.nextSibling);
        }
        if (i > 0 && el.previousSibling) {
          const hr = document.createElement("hr");
          el.parentNode.insertBefore(hr, el);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-showcase": parse,
    "columns-article": parse2,
    "cards-gallery": parse3,
    "tabs-testimonial": parse4,
    "cards-editorial": parse5,
    "accordion-faq": parse6,
    "hero-cta": parse7
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Homepage template for wknd-trendsetters.site",
    urls: [
      "https://www.wknd-trendsetters.site/"
    ],
    blocks: [
      {
        name: "hero-showcase",
        instances: ["header.secondary-section .grid-layout.tablet-1-column.grid-gap-xxl"]
      },
      {
        name: "columns-article",
        instances: ["main > section:nth-of-type(1) .grid-layout.tablet-1-column.grid-gap-lg"]
      },
      {
        name: "cards-gallery",
        instances: ["main > section:nth-of-type(2) .grid-layout.desktop-4-column"]
      },
      {
        name: "tabs-testimonial",
        instances: ["main > section:nth-of-type(3) .tabs-wrapper"]
      },
      {
        name: "cards-editorial",
        instances: ["main > section:nth-of-type(4) .grid-layout.desktop-4-column"]
      },
      {
        name: "accordion-faq",
        instances: ["main > section:nth-of-type(5) .faq-list"]
      },
      {
        name: "hero-cta",
        instances: ["main > section.inverse-section .grid-layout"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero Showcase",
        selector: "header.secondary-section",
        style: null,
        blocks: ["hero-showcase"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Featured Article Teaser",
        selector: "main > section:nth-of-type(1)",
        style: null,
        blocks: ["columns-article"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Style in Every Snapshot",
        selector: "main > section:nth-of-type(2)",
        style: null,
        blocks: ["cards-gallery"],
        defaultContent: [
          "main > section:nth-of-type(2) .utility-text-align-center h2",
          "main > section:nth-of-type(2) .utility-text-align-center p"
        ]
      },
      {
        id: "section-4",
        name: "Testimonial Tabs",
        selector: "main > section:nth-of-type(3)",
        style: null,
        blocks: ["tabs-testimonial"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Latest Articles",
        selector: "main > section:nth-of-type(4)",
        style: "light-grey",
        blocks: ["cards-editorial"],
        defaultContent: [
          "main > section:nth-of-type(4) .utility-text-align-center h2",
          "main > section:nth-of-type(4) .utility-text-align-center p"
        ]
      },
      {
        id: "section-6",
        name: "FAQ",
        selector: "main > section:nth-of-type(5)",
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: [
          "main > section:nth-of-type(5) h2",
          "main > section:nth-of-type(5) .subheading"
        ]
      },
      {
        id: "section-7",
        name: "CTA Overlay",
        selector: "main > section.inverse-section",
        style: null,
        blocks: ["hero-cta"],
        defaultContent: []
      }
    ]
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element,
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
