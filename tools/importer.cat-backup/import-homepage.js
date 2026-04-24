/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroBannerParser from './parsers/hero-banner.js';
import cardsProductParser from './parsers/cards-product.js';
import cardsEditorialParser from './parsers/cards-editorial.js';
import heroSplitParser from './parsers/hero-split.js';
import columnsLinksParser from './parsers/columns-links.js';
import columnsInfoParser from './parsers/columns-info.js';

// TRANSFORMER IMPORTS
import catCleanupTransformer from './transformers/cat-cleanup.js';
import catSectionsTransformer from './transformers/cat-sections.js';

// PARSER REGISTRY
const parsers = {
  'hero-banner': heroBannerParser,
  'cards-product': cardsProductParser,
  'cards-editorial': cardsEditorialParser,
  'hero-split': heroSplitParser,
  'columns-links': columnsLinksParser,
  'columns-info': columnsInfoParser,
};

// PAGE TEMPLATE CONFIGURATION (embedded from page-templates.json)
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Caterpillar main homepage with hero, product categories, and promotional content',
  urls: [
    'https://www.cat.com/en_US.html',
  ],
  blocks: [
    {
      name: 'hero-banner',
      instances: ['.teaser--hero'],
    },
    {
      name: 'cards-product',
      instances: ['.list--simple-product'],
    },
    {
      name: 'cards-editorial',
      instances: ['.editorial-card--3-col', '.editorial-card--wrapper'],
    },
    {
      name: 'hero-split',
      instances: ['.teaser--checkerboard'],
    },
    {
      name: 'columns-links',
      instances: ['.hp-personalization-quick-links .teaser--tile-text'],
    },
    {
      name: 'columns-info',
      instances: ['.hp-personalization-about .teaser--tile-text'],
    },
  ],
  sections: [
    {
      id: 'section-1-hero',
      name: 'Hero Section',
      selector: '.hp-personlization-teaser-hero',
      style: null,
      blocks: ['hero-banner'],
      defaultContent: ['h1.heading-size-extra-large'],
    },
    {
      id: 'section-2-products',
      name: 'Explore Products Section',
      selector: '.interactive-studio-content-spot',
      style: null,
      blocks: ['cards-product'],
      defaultContent: ['h2.heading-size-large'],
    },
    {
      id: 'section-3-articles',
      name: 'Featured Articles Section',
      selector: '.hp-personalization-articles',
      style: 'light',
      blocks: ['cards-editorial'],
      defaultContent: [],
    },
    {
      id: 'section-4-compact',
      name: 'Compact Equipment Hub Section',
      selector: '.offers-personalization',
      style: null,
      blocks: ['hero-split'],
      defaultContent: [],
    },
    {
      id: 'section-5-quick-links',
      name: 'Services & Support Quick Links',
      selector: ['.hp-personalization-quick-links', '.background-spacing-no-bottom'],
      style: 'light',
      blocks: ['columns-links'],
      defaultContent: [],
    },
    {
      id: 'section-6-about',
      name: 'About / Resources Section',
      selector: ['.hp-personalization-about', '.background-spacing-no-top'],
      style: null,
      blocks: ['columns-info'],
      defaultContent: [],
    },
  ],
};

// TRANSFORMER REGISTRY
const transformers = [
  catCleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [catSectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };
  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];
  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
        });
      });
    });
  });
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;

    // 1. Execute beforeTransform transformers
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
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

    // 4. Execute afterTransform transformers (cleanup + section breaks)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, ''),
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
