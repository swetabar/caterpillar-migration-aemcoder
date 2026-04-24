/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import carouselHeroParser from './parsers/carousel-hero.js';
import heroSplitParser from './parsers/hero-split.js';
import cardsEditorialParser from './parsers/cards-editorial.js';
import heroFeatureParser from './parsers/hero-feature.js';
import cardsDestinationParser from './parsers/cards-destination.js';

// TRANSFORMER IMPORTS
import wkndCleanupTransformer from './transformers/wknd-cleanup.js';
import wkndSectionsTransformer from './transformers/wknd-sections.js';

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'WKND homepage with hero carousel, featured article, recent articles, next adventures, and destinations',
  urls: [
    'https://wknd.site/',
  ],
  blocks: [
    {
      name: 'carousel-hero',
      instances: ['#carousel-43c8d133ed'],
    },
    {
      name: 'hero-split',
      instances: ['.teaser.cmp-teaser--featured'],
    },
    {
      name: 'cards-editorial',
      instances: ['div:has(> #title-c2d2b28d00) + .image-list.list'],
    },
    {
      name: 'hero-feature',
      instances: ['.cmp-teaser--hero.cmp-teaser--imagebottom'],
    },
    {
      name: 'cards-destination',
      instances: ['div:has(> #title-ca6ac0fe65) + .image-list.list'],
    },
  ],
  sections: [
    {
      id: 'section-1-hero-carousel',
      name: 'Hero Carousel',
      selector: '#carousel-43c8d133ed',
      style: null,
      blocks: ['carousel-hero'],
      defaultContent: [],
    },
    {
      id: 'section-2-featured-article',
      name: 'Featured Article Teaser',
      selector: '.teaser.cmp-teaser--featured',
      style: null,
      blocks: ['hero-split'],
      defaultContent: [],
    },
    {
      id: 'section-3-recent-articles',
      name: 'Recent Articles',
      selector: 'main.cmp-layout-container--fixed',
      style: null,
      blocks: ['cards-editorial'],
      defaultContent: ['#title-c2d2b28d00 .cmp-title__text', '#button-2e6d32893a'],
    },
    {
      id: 'section-4-next-adventures',
      name: 'Next Adventures Featured',
      selector: '.cmp-teaser--hero.cmp-teaser--imagebottom',
      style: null,
      blocks: ['hero-feature'],
      defaultContent: ['#title-971080d74b .cmp-title__text'],
    },
    {
      id: 'section-5-destinations',
      name: 'Where do you want to go?',
      selector: 'main:has(#title-ca6ac0fe65)',
      style: null,
      blocks: ['cards-destination'],
      defaultContent: ['#title-ca6ac0fe65 .cmp-title__text', '#button-b6562c963d'],
    },
  ],
};

// PARSER REGISTRY
const parsers = {
  'carousel-hero': carouselHeroParser,
  'hero-split': heroSplitParser,
  'cards-editorial': cardsEditorialParser,
  'hero-feature': heroFeatureParser,
  'cards-destination': cardsDestinationParser,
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
          section: blockDef.section || null,
        });
      });
    });
  });
  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;

    // 1. Execute beforeTransform (cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find and parse blocks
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

    // 3. Execute afterTransform (sections + final cleanup)
    executeTransformers('afterTransform', main, payload);

    // 4. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 5. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index',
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
