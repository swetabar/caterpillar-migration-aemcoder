/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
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

  // tools/importer/parsers/carousel-hero.js
  function parse(element, { document }) {
    const slides = element.querySelectorAll(".cmp-carousel__item");
    const cells = [];
    slides.forEach((slide) => {
      const teaser = slide.querySelector(".cmp-teaser");
      if (!teaser) return;
      const img = teaser.querySelector(".cmp-teaser__image img");
      const heading = teaser.querySelector(".cmp-teaser__title");
      const description = teaser.querySelector(".cmp-teaser__description");
      const cta = teaser.querySelector(".cmp-teaser__action-link");
      const contentCell = [];
      if (heading) contentCell.push(heading);
      if (description) contentCell.push(description);
      if (cta) contentCell.push(cta);
      cells.push([img || "", contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-hero", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-featured.js
  function parse2(element, { document }) {
    const teaser = element.querySelector(".cmp-teaser") || element;
    const img = teaser.querySelector(".cmp-teaser__image img");
    const pretitle = teaser.querySelector(".cmp-teaser__pretitle");
    const heading = teaser.querySelector(".cmp-teaser__title");
    const description = teaser.querySelector(".cmp-teaser__description");
    const cta = teaser.querySelector(".cmp-teaser__action-link");
    const cells = [];
    if (img) cells.push([img]);
    const contentItems = [];
    if (pretitle) contentItems.push(pretitle);
    if (heading) contentItems.push(heading);
    if (description) contentItems.push(description);
    if (cta) contentItems.push(cta);
    cells.push([contentItems]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-featured", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-editorial.js
  function parse3(element, { document }) {
    const items = element.querySelectorAll(".cmp-image-list__item");
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(".cmp-image-list__item-image img");
      const titleLink = item.querySelector(".cmp-image-list__item-title-link");
      const title = item.querySelector(".cmp-image-list__item-title");
      const description = item.querySelector(".cmp-image-list__item-description");
      const contentCell = [];
      if (titleLink) {
        const h3 = document.createElement("h3");
        const link = document.createElement("a");
        link.href = titleLink.href;
        link.textContent = title ? title.textContent : titleLink.textContent;
        h3.append(link);
        contentCell.push(h3);
      } else if (title) {
        const h3 = document.createElement("h3");
        h3.textContent = title.textContent;
        contentCell.push(h3);
      }
      if (description) {
        const p = document.createElement("p");
        p.textContent = description.textContent;
        contentCell.push(p);
      }
      cells.push([img || "", contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-editorial", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-banner.js
  function parse4(element, { document }) {
    const teaser = element.querySelector(".cmp-teaser") || element;
    const heading = teaser.querySelector(".cmp-teaser__title");
    const description = teaser.querySelector(".cmp-teaser__description");
    const ctaLink = teaser.querySelector(".cmp-teaser__action-link");
    const bgImage = teaser.querySelector(".cmp-teaser__image img");
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentItems = [];
    if (heading) contentItems.push(heading);
    if (description) contentItems.push(description);
    if (ctaLink) contentItems.push(ctaLink);
    if (contentItems.length > 0) {
      cells.push([contentItems]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-cleanup.js
  var H = { before: "beforeTransform", after: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === H.before) {
      WebImporter.DOMUtils.remove(element, [
        'iframe[id^="destination_publishing"]'
      ]);
    }
    if (hookName === H.after) {
      WebImporter.DOMUtils.remove(element, [
        "header.cmp-experiencefragment--header",
        "footer.cmp-experiencefragment--footer",
        "#mobileNav",
        "#toggleNav",
        "noscript",
        "link"
      ]);
    }
  }

  // tools/importer/transformers/wknd-sections.js
  var H2 = { before: "beforeTransform", after: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === H2.after) {
      const { document } = payload;
      const sections = payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const resolvedSections = [];
      for (const section of sections) {
        const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
        let el = null;
        for (const sel of selectors) {
          el = element.querySelector(sel);
          if (el) break;
        }
        if (el) {
          resolvedSections.push({ section, el });
        }
      }
      for (let i = resolvedSections.length - 1; i >= 0; i--) {
        const { section, el } = resolvedSections[i];
        if (section.style) {
          const metaBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          el.after(metaBlock);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          el.before(hr);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  if (typeof globalThis.process === "undefined") {
    globalThis.process = { cwd: () => "/", chdir: () => {
    }, umask: () => 0 };
  } else if (typeof globalThis.process.cwd !== "function") {
    globalThis.process.cwd = () => "/";
  }
  var parsers = {
    "carousel-hero": parse,
    "hero-featured": parse2,
    "cards-editorial": parse3,
    "hero-banner": parse4
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "WKND site homepage with hero carousel, featured content, article listings, and adventure listings",
    urls: [
      "https://wknd.site/"
    ],
    blocks: [
      {
        name: "carousel-hero",
        instances: [".cmp-carousel--hero"]
      },
      {
        name: "hero-featured",
        instances: [".cmp-teaser--featured"]
      },
      {
        name: "cards-editorial",
        instances: [".image-list.list"]
      },
      {
        name: "hero-banner",
        instances: [".cmp-teaser--hero.cmp-teaser--imagebottom"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero Carousel",
        selector: ".cmp-carousel--hero",
        style: null,
        blocks: ["carousel-hero"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Featured Article and Recent Articles",
        selector: "main.cmp-layout-container--fixed:first-of-type",
        style: null,
        blocks: ["hero-featured", "cards-editorial"],
        defaultContent: [
          ".cmp-title--underline .cmp-title__text",
          ".cmp-button--primary",
          ".cmp-separator"
        ]
      },
      {
        id: "section-3",
        name: "Climbing New Zealand Hero",
        selector: ".cmp-teaser--hero.cmp-teaser--imagebottom",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: []
      },
      {
        id: "section-4",
        name: "Adventures List",
        selector: "main.cmp-layout-container--fixed:last-of-type",
        style: null,
        blocks: ["cards-editorial"],
        defaultContent: [
          ".cmp-title .cmp-title__text",
          ".cmp-button--primary",
          ".cmp-separator"
        ]
      }
    ]
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = Object.assign({}, payload, { template: PAGE_TEMPLATE });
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
      let pathname;
      try {
        pathname = new URL(params.originalURL).pathname;
      } catch (e) {
        pathname = "/";
      }
      pathname = pathname.replace(/\/$/, "").replace(/\.html$/, "");
      if (!pathname) pathname = "/index";
      const path = WebImporter.FileUtils.sanitizePath(pathname);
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
