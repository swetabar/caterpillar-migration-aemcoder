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
    const heading = element.querySelector("h2.teaserHeading, h2, h1");
    const description = element.querySelector("p.teaser-blog-content, p:not(.teaser-date)");
    const ctaLink = element.querySelector("a.teaserDefaultButtonText, a.button-primary, a.button");
    const bgImage = element.querySelector(".teaser__img-wrap img, figure img, picture img");
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    if (ctaLink) contentCell.push(ctaLink);
    if (contentCell.length > 0) {
      cells.push(contentCell);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-product.js
  function parse2(element, { document }) {
    const items = element.querySelectorAll(".list__item, li");
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector("img.list__item-image, img");
      const name = item.querySelector(".list__name, .accessible-name, p");
      const link = item.querySelector("a.list__item-content, a");
      const imageCell = [];
      if (img) imageCell.push(img);
      const textCell = [];
      if (name && link) {
        const a = document.createElement("a");
        a.href = link.href;
        a.textContent = name.textContent.trim();
        textCell.push(a);
      } else if (name) {
        textCell.push(name);
      }
      if (imageCell.length > 0 || textCell.length > 0) {
        cells.push([imageCell.length > 0 ? imageCell : "", textCell.length > 0 ? textCell : ""]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-product", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-editorial.js
  function parse3(element, { document }) {
    const items = element.querySelectorAll(".editorial-card__item");
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(".editorial-card__item--img-wrap img, figure img, img");
      const heading = item.querySelector('h2, h3, [id="defaultHeadlineText"]');
      const description = item.querySelector(".inner__right p, .editorial-card__item--text-wrap p");
      const link = item.querySelector("a[href]");
      const imageCell = [];
      if (img) imageCell.push(img);
      const textCell = [];
      if (heading) textCell.push(heading);
      if (description) textCell.push(description);
      if (link) {
        const a = document.createElement("a");
        a.href = link.href;
        a.textContent = heading ? heading.textContent.trim() : "Read More";
        textCell.push(a);
      }
      if (imageCell.length > 0 || textCell.length > 0) {
        cells.push([imageCell.length > 0 ? imageCell : "", textCell.length > 0 ? textCell : ""]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-editorial", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-split.js
  function parse4(element, { document }) {
    const heading = element.querySelector("h2.teaserHeading, h2, h1");
    const description = element.querySelector("p.teaser-blog-content, p:not(.teaser-date)");
    const ctaLink = element.querySelector("a.teaserDefaultButtonText, a.button-primary, a.button");
    const bgImage = element.querySelector(".teaser__img-wrap img, figure img, picture img");
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    if (ctaLink) contentCell.push(ctaLink);
    if (contentCell.length > 0) {
      cells.push(contentCell);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-split", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-links.js
  function parse5(element, { document }) {
    const columnGroups = element.querySelectorAll(".responsivegrid.hp-personalization-quick-links > .aem-Grid > .responsivegrid");
    const cells = [];
    const row = [];
    columnGroups.forEach((group) => {
      const heading = group.querySelector("h2");
      const links = group.querySelectorAll("a.teaserDefaultButtonText, a.button-primary, a.button");
      const col = [];
      if (heading) col.push(heading);
      if (links.length > 0) {
        const ul = document.createElement("ul");
        links.forEach((link) => {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = link.href;
          a.textContent = link.textContent.trim();
          li.append(a);
          ul.append(li);
        });
        col.push(ul);
      }
      if (col.length > 0) row.push(col);
    });
    if (row.length > 0) {
      cells.push(row);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-links", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-info.js
  function parse6(element, { document }) {
    const columnGroups = element.querySelectorAll(".responsivegrid.hp-personalization-about > .aem-Grid > .responsivegrid");
    const cells = [];
    const row = [];
    columnGroups.forEach((group) => {
      const heading = group.querySelector("h2.teaserHeading, h2");
      const description = group.querySelector("p.teaser-blog-content, .inner p:not(.teaser-date)");
      const ctaLink = group.querySelector("a.teaserDefaultButtonText, a.button-primary, a.button");
      const col = [];
      if (heading) col.push(heading);
      if (description) col.push(description);
      if (ctaLink) {
        const a = document.createElement("a");
        a.href = ctaLink.href;
        a.textContent = ctaLink.textContent.trim();
        col.push(a);
      }
      if (col.length > 0) row.push(col);
    });
    if (row.length > 0) {
      cells.push(row);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-info", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/cat-cleanup.js
  var H = { before: "beforeTransform", after: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === H.before) {
      WebImporter.DOMUtils.remove(element, [
        "#onetrust-consent-sdk",
        ".onetrust-consent-sdk",
        '[class*="cookie"]',
        ".modal",
        ".skip-to-content",
        ".skip-search-crawl",
        ".floating-system-notification",
        "#google-legal--header",
        "#build-price-modal-productCards",
        "#dealer-price-info-modal",
        "#msrp-info-modal",
        "#msrp-pim-info-modal",
        '[id*="chatbot"]'
      ]);
      element.querySelectorAll('input[type="hidden"], input:not([type])').forEach((el) => el.remove());
    }
    if (hookName === H.after) {
      WebImporter.DOMUtils.remove(element, [
        "header",
        "footer",
        '[role="banner"]',
        '[role="contentinfo"]',
        "nav",
        ".mega--nav",
        ".breadcrumb",
        "iframe",
        "link",
        "noscript",
        "#noiebannerSection",
        "#noiebanner",
        ".xf-content-height"
      ]);
      element.querySelectorAll("*").forEach((el) => {
        el.removeAttribute("data-track");
        el.removeAttribute("data-analytics");
        el.removeAttribute("onclick");
      });
    }
  }

  // tools/importer/transformers/cat-sections.js
  var H2 = { before: "beforeTransform", after: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === H2.after) {
      const { template } = payload || {};
      const sections = template == null ? void 0 : template.sections;
      if (!sections || sections.length < 2) return;
      const reversedSections = [...sections].reverse();
      reversedSections.forEach((section) => {
        const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        for (const sel of selectors) {
          sectionEl = element.querySelector(sel);
          if (sectionEl) break;
        }
        if (!sectionEl) return;
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(element.ownerDocument, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(sectionMetadata);
        }
        if (section.id !== sections[0].id) {
          const hr = element.ownerDocument.createElement("hr");
          sectionEl.before(hr);
        }
      });
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-banner": parse,
    "cards-product": parse2,
    "cards-editorial": parse3,
    "hero-split": parse4,
    "columns-links": parse5,
    "columns-info": parse6
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Caterpillar main homepage with hero, product categories, and promotional content",
    urls: [
      "https://www.cat.com/en_US.html"
    ],
    blocks: [
      {
        name: "hero-banner",
        instances: [".teaser--hero"]
      },
      {
        name: "cards-product",
        instances: [".list--simple-product"]
      },
      {
        name: "cards-editorial",
        instances: [".editorial-card--3-col", ".editorial-card--wrapper"]
      },
      {
        name: "hero-split",
        instances: [".teaser--checkerboard"]
      },
      {
        name: "columns-links",
        instances: [".hp-personalization-quick-links .teaser--tile-text"]
      },
      {
        name: "columns-info",
        instances: [".hp-personalization-about .teaser--tile-text"]
      }
    ],
    sections: [
      {
        id: "section-1-hero",
        name: "Hero Section",
        selector: ".hp-personlization-teaser-hero",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: ["h1.heading-size-extra-large"]
      },
      {
        id: "section-2-products",
        name: "Explore Products Section",
        selector: ".interactive-studio-content-spot",
        style: null,
        blocks: ["cards-product"],
        defaultContent: ["h2.heading-size-large"]
      },
      {
        id: "section-3-articles",
        name: "Featured Articles Section",
        selector: ".hp-personalization-articles",
        style: "light",
        blocks: ["cards-editorial"],
        defaultContent: []
      },
      {
        id: "section-4-compact",
        name: "Compact Equipment Hub Section",
        selector: ".offers-personalization",
        style: null,
        blocks: ["hero-split"],
        defaultContent: []
      },
      {
        id: "section-5-quick-links",
        name: "Services & Support Quick Links",
        selector: [".hp-personalization-quick-links", ".background-spacing-no-bottom"],
        style: "light",
        blocks: ["columns-links"],
        defaultContent: []
      },
      {
        id: "section-6-about",
        name: "About / Resources Section",
        selector: [".hp-personalization-about", ".background-spacing-no-top"],
        style: null,
        blocks: ["columns-info"],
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
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element
          });
        });
      });
    });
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
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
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
