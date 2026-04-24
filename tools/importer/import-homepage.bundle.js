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

  // tools/importer/parsers/carousel-hero.js
  function parse(element, { document }) {
    const slides = Array.from(
      element.querySelectorAll(":scope > .cmp-carousel__content > .cmp-carousel__item, .cmp-carousel__item")
    );
    const uniqueSlides = [...new Set(slides)];
    const cells = [];
    uniqueSlides.forEach((slide) => {
      const image = slide.querySelector(".cmp-teaser__image img, img.cmp-image__image, img");
      const heading = slide.querySelector(
        ".cmp-teaser__title, h1, h2, h3"
      );
      const description = slide.querySelector(".cmp-teaser__description, p");
      const ctaLinks = Array.from(
        slide.querySelectorAll(".cmp-teaser__action-container a, a.cmp-teaser__action-link")
      );
      const uniqueCtas = [...new Set(ctaLinks)];
      const contentCell = [];
      if (heading) contentCell.push(heading);
      if (description) contentCell.push(description);
      uniqueCtas.forEach((a) => contentCell.push(a));
      if (image || contentCell.length > 0) {
        cells.push([image || "", contentCell]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, {
      name: "carousel-hero",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-split.js
  function parse2(element, { document }) {
    const image = element.querySelector(
      ".cmp-teaser__image img, .cmp-image img, img"
    );
    const contentRoot = element.querySelector(".cmp-teaser__content") || element;
    const pretitle = contentRoot.querySelector(
      '.cmp-teaser__pretitle, [class*="eyebrow"], [class*="pretitle"]'
    );
    const heading = contentRoot.querySelector(
      ".cmp-teaser__title, h1, h2, h3"
    );
    const descriptionSource = contentRoot.querySelector(
      '.cmp-teaser__description, [class*="description"]'
    );
    let description = null;
    if (descriptionSource) {
      const descText = descriptionSource.textContent.trim();
      if (descText) {
        description = document.createElement("p");
        description.innerHTML = descriptionSource.innerHTML;
      }
    }
    let headingEl = heading;
    if (headingEl && headingEl.classList && headingEl.classList.contains("cmp-teaser__title")) {
      const innerHeading = headingEl.querySelector("h1, h2, h3, h4, h5, h6");
      if (innerHeading) headingEl = innerHeading;
    }
    const ctaLinks = Array.from(
      contentRoot.querySelectorAll(
        ".cmp-teaser__action-link, .cmp-teaser__action-container a, a.cmp-button, a.button"
      )
    );
    const contentCell = [];
    if (pretitle) contentCell.push(pretitle);
    if (headingEl) contentCell.push(headingEl);
    if (description) contentCell.push(description);
    contentCell.push(...ctaLinks);
    const cells = [
      [image || "", contentCell]
    ];
    const block = WebImporter.Blocks.createBlock(document, {
      name: "hero-split",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-editorial.js
  function parse3(element, { document }) {
    const items = Array.from(
      element.querySelectorAll(
        '.cmp-image-list__item, li[class*="image-list__item"]'
      )
    );
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(
        "img.cmp-image__image, .cmp-image-list__item-image img, img"
      );
      const titleLink = item.querySelector(
        'a.cmp-image-list__item-title-link, a[class*="title-link"]'
      );
      const titleSpan = item.querySelector(
        '.cmp-image-list__item-title, [class*="item-title"]:not([class*="title-link"])'
      );
      const description = item.querySelector(
        '.cmp-image-list__item-description, [class*="item-description"]'
      );
      const imageLink = item.querySelector(
        'a.cmp-image-list__item-image-link, a[class*="image-link"]'
      );
      const cardHref = imageLink && imageLink.getAttribute("href") || titleLink && titleLink.getAttribute("href") || null;
      const textCell = [];
      if (titleSpan || titleLink) {
        const titleText = titleSpan && titleSpan.textContent.trim() || titleLink && titleLink.textContent.trim() || "";
        if (titleText) {
          const strong = document.createElement("strong");
          strong.textContent = titleText;
          const titleP = document.createElement("p");
          titleP.appendChild(strong);
          textCell.push(titleP);
        }
      }
      if (description && description.textContent.trim()) {
        const descP = document.createElement("p");
        descP.textContent = description.textContent.trim();
        textCell.push(descP);
      }
      if (cardHref) {
        const linkTitle = titleSpan && titleSpan.textContent.trim() || titleLink && titleLink.textContent.trim() || cardHref;
        const a = document.createElement("a");
        a.href = cardHref;
        a.textContent = linkTitle;
        const linkP = document.createElement("p");
        linkP.appendChild(a);
        textCell.push(linkP);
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

  // tools/importer/parsers/hero-feature.js
  function parse4(element, { document }) {
    const heading = element.querySelector(
      ".cmp-teaser__title, h1, h2, h3, h4"
    );
    const description = element.querySelector(
      '.cmp-teaser__description, [class*="teaser__description"], [class*="description"]'
    );
    const ctaLinks = Array.from(
      element.querySelectorAll(
        ".cmp-teaser__action-container a, a.cmp-teaser__action-link"
      )
    );
    const image = element.querySelector(
      ".cmp-teaser__image img, .cmp-image img, img"
    );
    const cells = [];
    if (image) {
      cells.push([image]);
    }
    const contentWrapper = document.createElement("div");
    if (heading) contentWrapper.append(heading);
    if (description) contentWrapper.append(description);
    ctaLinks.forEach((link) => contentWrapper.append(link));
    cells.push([contentWrapper]);
    const block = WebImporter.Blocks.createBlock(document, {
      name: "hero-feature",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-destination.js
  function parse5(element, { document }) {
    const items = Array.from(
      element.querySelectorAll(
        '.cmp-image-list__item, li[class*="image-list__item"]'
      )
    );
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(
        "img.cmp-image__image, .cmp-image-list__item-image img, img"
      );
      const titleLink = item.querySelector(
        'a.cmp-image-list__item-title-link, a[class*="title-link"]'
      );
      const titleSpan = item.querySelector(
        '.cmp-image-list__item-title, [class*="item-title"]:not([class*="title-link"])'
      );
      const imageLink = item.querySelector(
        'a.cmp-image-list__item-image-link, a[class*="image-link"]'
      );
      const cardHref = titleLink && titleLink.getAttribute("href") || imageLink && imageLink.getAttribute("href") || null;
      const titleText = titleSpan && titleSpan.textContent.trim() || titleLink && titleLink.textContent.trim() || "";
      let labelCell = "";
      if (cardHref && titleText) {
        const a = document.createElement("a");
        a.href = cardHref;
        a.textContent = titleText;
        labelCell = a;
      } else if (titleLink) {
        labelCell = titleLink;
      } else if (titleText) {
        labelCell = titleText;
      }
      if (img || labelCell) {
        cells.push([img || "", labelCell]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, {
      name: "cards-destination",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-cleanup.js
  var TransformHook = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [
        "iframe#destination_publishing_iframe_wkndsite_0",
        "iframe.aamIframeLoaded",
        "#toggleNav",
        "#mobileNav",
        ".cmp-navigation--mobile"
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header.cmp-experiencefragment--header",
        ".cmp-experiencefragment--header",
        "footer.cmp-experiencefragment--footer",
        ".cmp-experiencefragment--footer",
        "script",
        "style",
        "noscript",
        "link",
        "iframe"
      ]);
    }
  }

  // tools/importer/transformers/wknd-sections.js
  var TransformHook2 = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function findSectionElement(root, selector) {
    if (!root || !selector) return null;
    try {
      return root.querySelector(selector);
    } catch (e) {
      return null;
    }
  }
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const template = payload && payload.template;
      const sections = template && Array.isArray(template.sections) ? template.sections : [];
      if (sections.length < 2) return;
      const document = element.ownerDocument;
      const resolved = sections.map((section) => ({
        section,
        el: findSectionElement(element, section.selector)
      }));
      for (let i = resolved.length - 1; i >= 0; i -= 1) {
        const { section, el } = resolved[i];
        if (!el) continue;
        if (section.style) {
          const meta = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          if (el.parentNode) {
            el.parentNode.insertBefore(meta, el.nextSibling);
          }
        }
        if (i > 0 && el.parentNode && el.previousSibling) {
          const hr = document.createElement("hr");
          el.parentNode.insertBefore(hr, el);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "WKND homepage with hero carousel, featured article, recent articles, next adventures, and destinations",
    urls: [
      "https://wknd.site/"
    ],
    blocks: [
      {
        name: "carousel-hero",
        instances: ["#carousel-43c8d133ed"]
      },
      {
        name: "hero-split",
        instances: [".teaser.cmp-teaser--featured"]
      },
      {
        name: "cards-editorial",
        instances: ["div:has(> #title-c2d2b28d00) + .image-list.list"]
      },
      {
        name: "hero-feature",
        instances: [".cmp-teaser--hero.cmp-teaser--imagebottom"]
      },
      {
        name: "cards-destination",
        instances: ["div:has(> #title-ca6ac0fe65) + .image-list.list"]
      }
    ],
    sections: [
      {
        id: "section-1-hero-carousel",
        name: "Hero Carousel",
        selector: "#carousel-43c8d133ed",
        style: null,
        blocks: ["carousel-hero"],
        defaultContent: []
      },
      {
        id: "section-2-featured-article",
        name: "Featured Article Teaser",
        selector: ".teaser.cmp-teaser--featured",
        style: null,
        blocks: ["hero-split"],
        defaultContent: []
      },
      {
        id: "section-3-recent-articles",
        name: "Recent Articles",
        selector: "main.cmp-layout-container--fixed",
        style: null,
        blocks: ["cards-editorial"],
        defaultContent: ["#title-c2d2b28d00 .cmp-title__text", "#button-2e6d32893a"]
      },
      {
        id: "section-4-next-adventures",
        name: "Next Adventures Featured",
        selector: ".cmp-teaser--hero.cmp-teaser--imagebottom",
        style: null,
        blocks: ["hero-feature"],
        defaultContent: ["#title-971080d74b .cmp-title__text"]
      },
      {
        id: "section-5-destinations",
        name: "Where do you want to go?",
        selector: "main:has(#title-ca6ac0fe65)",
        style: null,
        blocks: ["cards-destination"],
        defaultContent: ["#title-ca6ac0fe65 .cmp-title__text", "#button-b6562c963d"]
      }
    ]
  };
  var parsers = {
    "carousel-hero": parse,
    "hero-split": parse2,
    "cards-editorial": parse3,
    "hero-feature": parse4,
    "cards-destination": parse5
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
        let elements;
        try {
          elements = document.querySelectorAll(selector);
        } catch (e) {
          console.warn(`Invalid selector for block "${blockDef.name}": ${selector}`);
          return;
        }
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
