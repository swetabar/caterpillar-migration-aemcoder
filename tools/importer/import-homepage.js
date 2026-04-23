/* eslint-disable */
/* global WebImporter */

// Polyfill process.cwd for browser context (helix-importer requires it)
if (typeof globalThis.process === 'undefined') {
  globalThis.process = { cwd: () => '/', chdir: () => {}, umask: () => 0 };
} else if (typeof globalThis.process.cwd !== 'function') {
  globalThis.process.cwd = () => '/';
}

// PARSER IMPORTS
import carouselHeroParser from './parsers/carousel-hero.js';
import heroFeaturedParser from './parsers/hero-featured.js';
import cardsEditorialParser from './parsers/cards-editorial.js';
import heroBannerParser from './parsers/hero-banner.js';

// TRANSFORMER IMPORTS
import wkndCleanupTransformer from './transformers/wknd-cleanup.js';
import wkndSectionsTransformer from './transformers/wknd-sections.js';

// PARSER REGISTRY
const parsers = {
  'carousel-hero': carouselHeroParser,
  'hero-featured': heroFeaturedParser,
  'cards-editorial': cardsEditorialParser,
  'hero-banner': heroBannerParser,
};

// PAGE TEMPLATE CONFIGURATION (embedded from page-templates.json)
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'WKND site homepage with hero carousel, featured content, article listings, and adventure listings',
  urls: [
    'https://wknd.site/',
  ],
  blocks: [
    {
      name: 'carousel-hero',
      instances: ['.cmp-carousel--hero'],
    },
    {
      name: 'hero-featured',
      instances: ['.cmp-teaser--featured'],
    },
    {
      name: 'cards-editorial',
      instances: ['.image-list.list'],
    },
    {
      name: 'hero-banner',
      instances: ['.cmp-teaser--hero.cmp-teaser--imagebottom'],
    },
  ],
  sections: [
    {
      id: 'section-1',
      name: 'Hero Carousel',
      selector: '.cmp-carousel--hero',
      style: null,
      blocks: ['carousel-hero'],
      defaultContent: [],
    },
    {
      id: 'section-2',
      name: 'Featured Article and Recent Articles',
      selector: 'main.cmp-layout-container--fixed:first-of-type',
      style: null,
      blocks: ['hero-featured', 'cards-editorial'],
      defaultContent: [
        '.cmp-title--underline .cmp-title__text',
        '.cmp-button--primary',
        '.cmp-separator',
      ],
    },
    {
      id: 'section-3',
      name: 'Climbing New Zealand Hero',
      selector: '.cmp-teaser--hero.cmp-teaser--imagebottom',
      style: null,
      blocks: ['hero-banner'],
      defaultContent: [],
    },
    {
      id: 'section-4',
      name: 'Adventures List',
      selector: 'main.cmp-layout-container--fixed:last-of-type',
      style: null,
      blocks: ['cards-editorial'],
      defaultContent: [
        '.cmp-title .cmp-title__text',
        '.cmp-button--primary',
        '.cmp-separator',
      ],
    },
  ],
};

// TRANSFORMER REGISTRY
const transformers = [
  wkndCleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [wkndSectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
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
    let pathname;
    try {
      pathname = new URL(params.originalURL).pathname;
    } catch (e) {
      pathname = '/';
    }
    pathname = pathname.replace(/\/$/, '').replace(/\.html$/, '');
    if (!pathname) pathname = '/index';
    const path = WebImporter.FileUtils.sanitizePath(pathname);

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
