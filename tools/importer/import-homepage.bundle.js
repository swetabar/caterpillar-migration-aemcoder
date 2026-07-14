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

  // tools/importer/parsers/hero-intro.js
  function parse(element, { document }) {
    const bgImage = element.querySelector('img[class*="background"], img[class*="bkg"], img[class*="hero"], .bg-overlay img, .wp-block-column img');
    const heading = element.querySelector("h1._title, h1, h2, h3");
    const description = element.querySelector(".__content > ._description > p, ._description p") || element.querySelector('._description, [class*="_description"]');
    const ctaLinks = Array.from(element.querySelectorAll(".content-box a, .__content a, a.button, a.wp-block-button__link"));
    if (!heading && !description) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    contentCell.push(...ctaLinks);
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-intro", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-media.js
  function parse2(element, { document }) {
    const columnsWrapper = element.querySelector(".wp-block-columns") || element;
    let columns = Array.from(columnsWrapper.querySelectorAll(":scope > .wp-block-column"));
    if (columns.length === 0) {
      columns = Array.from(element.querySelectorAll(".wp-block-column"));
    }
    const rowCells = [];
    columns.forEach((col) => {
      const cellContent = [];
      const heading = col.querySelector("h2._title, h1, h2, h3");
      const description = col.querySelector("._description p") || col.querySelector('._description, [class*="_description"]');
      const ctaLinks = Array.from(col.querySelectorAll("._buttons a, a.__button, a.wp-block-button__link"));
      if (heading) cellContent.push(heading);
      if (description) cellContent.push(description);
      cellContent.push(...ctaLinks);
      const images = Array.from(col.querySelectorAll(".images-block img, figure img, img"));
      images.forEach((img) => cellContent.push(img));
      if (cellContent.length === 0) {
        cellContent.push(...col.childNodes);
      }
      rowCells.push(cellContent);
    });
    if (rowCells.length === 0 || rowCells.every((c) => c.length === 0)) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [rowCells];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-media", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-links.js
  function parse3(element, { document }) {
    const columnsWrapper = element.querySelector(".wp-block-columns") || element;
    let columns = Array.from(columnsWrapper.querySelectorAll(":scope > .wp-block-column"));
    if (columns.length === 0) {
      columns = Array.from(element.querySelectorAll(".wp-block-column"));
    }
    const rowCells = [];
    columns.forEach((col) => {
      const cellContent = [];
      const heading = col.querySelector("h2._title, h1, h2, h3");
      if (heading) cellContent.push(heading);
      const links = Array.from(col.querySelectorAll("._buttons a, a.__button, a"));
      cellContent.push(...links);
      rowCells.push(cellContent.length ? cellContent : "");
    });
    if (rowCells.length === 0 || rowCells.every((c) => c === "" || Array.isArray(c) && c.length === 0)) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [rowCells];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-links", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-team.js
  function parse4(element, { document }) {
    const container = element.querySelector(".card_list, .wp-block-columns") || element;
    let cardColumns = Array.from(container.querySelectorAll(":scope > .wp-block-column"));
    if (cardColumns.length === 0) {
      cardColumns = Array.from(element.querySelectorAll(".wp-block-column"));
    }
    const cells = [];
    cardColumns.forEach((col) => {
      const image = col.querySelector("figure img, img");
      const textContent = [];
      const surtitle = col.querySelector("._surtitle");
      const heading = col.querySelector("h3._title, h3.__title, h2, h3, h4");
      const description = col.querySelector("._description p") || col.querySelector(".__description > p, ._description");
      const ctaLinks = Array.from(col.querySelectorAll("._buttons a, .card-atelier-block > a, a.button, a.__button"));
      if (surtitle) textContent.push(surtitle);
      if (heading) textContent.push(heading);
      if (description) textContent.push(description);
      ctaLinks.forEach((a) => {
        if (a.getAttribute("href")) textContent.push(a);
      });
      if (!image && textContent.length === 0) return;
      cells.push([image || "", textContent]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-team", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-editorial.js
  function parse5(element, { document }) {
    const container = element.querySelector(".card_list, .news_list, .wp-block-columns") || element;
    let cardColumns = Array.from(container.querySelectorAll(":scope > .wp-block-column"));
    if (cardColumns.length === 0) {
      cardColumns = Array.from(element.querySelectorAll(".wp-block-column"));
    }
    const cells = [];
    cardColumns.forEach((col) => {
      const image = col.querySelector("figure img, img");
      const textContent = [];
      const heading = col.querySelector("h3.__title, h2, h3, h4");
      const description = col.querySelector("p.__text, .__description p, ._description p, p");
      const ctaLinks = Array.from(col.querySelectorAll(".card-atelier-block > a, ._buttons a, a.button, a.__button"));
      if (heading) textContent.push(heading);
      if (description) textContent.push(description);
      ctaLinks.forEach((a) => {
        if (a.getAttribute("href")) textContent.push(a);
      });
      if (!image && textContent.length === 0) return;
      cells.push([image || "", textContent]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-editorial", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/roche-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [
        "#onetrust-consent-sdk",
        // line 766: OneTrust consent SDK container
        "#ot-sdk-btn"
        // line 742: "Cookie Preferences" trigger button
      ]);
      WebImporter.DOMUtils.remove(element, [
        "div.dialog-container.main-search",
        // line 335: search dialog wrapping ajaxsearchpro1_2
        ".ajaxsearchpro",
        // lines 36, 339: ajax search pro widget instances
        "#asp_hidden_data"
        // line 753: ajax search pro hidden data / svg filters
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header.sticky.search_on_slide",
        // line 2: site header + nav + first search widget
        "footer#main-footer"
        // line 645: site footer (NOT the in-block footer._buttons CTAs)
      ]);
      WebImporter.DOMUtils.remove(element, [
        "#a11y-speak-intro-text",
        // line 761
        "#a11y-speak-assertive",
        // line 762
        "#a11y-speak-polite"
        // line 764
      ]);
      WebImporter.DOMUtils.remove(element, [
        "link",
        // lines 757-760: plugin stylesheet <link> tags
        "iframe",
        // line 1030: onetrust-text-resize iframe
        "noscript"
      ]);
    }
  }

  // tools/importer/transformers/roche-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const template = payload && payload.template;
      const sections = template && Array.isArray(template.sections) ? template.sections : [];
      if (sections.length < 2) return;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        if (!section || !section.selector) continue;
        const sectionEl = element.querySelector(section.selector);
        if (!sectionEl) continue;
        if (section.style) {
          const block = WebImporter.Blocks.createBlock(payload.document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(block);
        }
        if (i > 0) {
          const hr = payload.document.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Institut Roche homepage with header/nav, hero content, multi-column content blocks, article/card grids, and footer",
    urls: [
      "https://institut.roche.com/"
    ],
    blocks: [
      {
        name: "hero-intro",
        instances: ["#main-content > div.__block_1.container"]
      },
      {
        name: "columns-media",
        instances: ["#main-content > div.__block_2.container", "#main-content > div.__block_6.container"]
      },
      {
        name: "columns-links",
        instances: ["#main-content > div.__block_4.container", "#main-content > div.__block_7.container"]
      },
      {
        name: "cards-team",
        instances: ["#main-content > div.__block_5.container"]
      },
      {
        name: "cards-editorial",
        instances: ["#main-content > div.__block_8.container"]
      }
    ],
    sections: [
      {
        id: "section-1-hero",
        name: "Hero Intro Section",
        selector: "#main-content > div.__block_1.container",
        style: "grey",
        blocks: ["hero-intro"],
        defaultContent: []
      },
      {
        id: "section-2-intro",
        name: "Editorial Intro Columns",
        selector: "#main-content > div.__block_2.container",
        style: null,
        blocks: ["columns-media"],
        defaultContent: []
      },
      {
        id: "section-4-team-header",
        name: "Our Team Header",
        selector: "#main-content > div.__block_4.container",
        style: null,
        blocks: ["columns-links"],
        defaultContent: []
      },
      {
        id: "section-5-team-cards",
        name: "Team Cards Grid",
        selector: "#main-content > div.__block_5.container",
        style: null,
        blocks: ["cards-team"],
        defaultContent: []
      },
      {
        id: "section-6-approach",
        name: "R&D Approach Columns",
        selector: "#main-content > div.__block_6.container",
        style: null,
        blocks: ["columns-media"],
        defaultContent: []
      },
      {
        id: "section-7-news-header",
        name: "News Header",
        selector: "#main-content > div.__block_7.container",
        style: null,
        blocks: ["columns-links"],
        defaultContent: []
      },
      {
        id: "section-8-news-cards",
        name: "News Cards Grid",
        selector: "#main-content > div.__block_8.container",
        style: null,
        blocks: ["cards-editorial"],
        defaultContent: []
      }
    ]
  };
  var parsers = {
    "hero-intro": parse,
    "columns-media": parse2,
    "columns-links": parse3,
    "cards-team": parse4,
    "cards-editorial": parse5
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
      const {
        document,
        url,
        html,
        params
      } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        if (!block.element.parentNode) return;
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
