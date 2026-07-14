/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroIntroParser from './parsers/hero-intro.js';
import columnsMediaParser from './parsers/columns-media.js';
import columnsLinksParser from './parsers/columns-links.js';
import cardsTeamParser from './parsers/cards-team.js';
import cardsEditorialParser from './parsers/cards-editorial.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/roche-cleanup.js';
import sectionsTransformer from './transformers/roche-sections.js';

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Institut Roche homepage with header/nav, hero content, multi-column content blocks, article/card grids, and footer',
  urls: [
    'https://institut.roche.com/',
  ],
  blocks: [
    {
      name: 'hero-intro',
      instances: ['#main-content > div.__block_1.container'],
    },
    {
      name: 'columns-media',
      instances: ['#main-content > div.__block_2.container', '#main-content > div.__block_6.container'],
    },
    {
      name: 'columns-links',
      instances: ['#main-content > div.__block_4.container', '#main-content > div.__block_7.container'],
    },
    {
      name: 'cards-team',
      instances: ['#main-content > div.__block_5.container'],
    },
    {
      name: 'cards-editorial',
      instances: ['#main-content > div.__block_8.container'],
    },
  ],
  sections: [
    {
      id: 'section-1-hero',
      name: 'Hero Intro Section',
      selector: '#main-content > div.__block_1.container',
      style: 'grey',
      blocks: ['hero-intro'],
      defaultContent: [],
    },
    {
      id: 'section-2-intro',
      name: 'Editorial Intro Columns',
      selector: '#main-content > div.__block_2.container',
      style: null,
      blocks: ['columns-media'],
      defaultContent: [],
    },
    {
      id: 'section-4-team-header',
      name: 'Our Team Header',
      selector: '#main-content > div.__block_4.container',
      style: null,
      blocks: ['columns-links'],
      defaultContent: [],
    },
    {
      id: 'section-5-team-cards',
      name: 'Team Cards Grid',
      selector: '#main-content > div.__block_5.container',
      style: null,
      blocks: ['cards-team'],
      defaultContent: [],
    },
    {
      id: 'section-6-approach',
      name: 'R&D Approach Columns',
      selector: '#main-content > div.__block_6.container',
      style: null,
      blocks: ['columns-media'],
      defaultContent: [],
    },
    {
      id: 'section-7-news-header',
      name: 'News Header',
      selector: '#main-content > div.__block_7.container',
      style: null,
      blocks: ['columns-links'],
      defaultContent: [],
    },
    {
      id: 'section-8-news-cards',
      name: 'News Cards Grid',
      selector: '#main-content > div.__block_8.container',
      style: null,
      blocks: ['cards-editorial'],
      defaultContent: [],
    },
  ],
};

// PARSER REGISTRY - Map parser names to functions
const parsers = {
  'hero-intro': heroIntroParser,
  'columns-media': columnsMediaParser,
  'columns-links': columnsLinksParser,
  'cards-team': cardsTeamParser,
  'cards-editorial': cardsEditorialParser,
};

// TRANSFORMER REGISTRY - cleanup runs first, sections last
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 * @param {string} hookName - The hook name ('beforeTransform' or 'afterTransform')
 * @param {Element} element - The DOM element to transform
 * @param {Object} payload - The payload containing { document, url, html, params }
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
 * @param {Document} document - The DOM document
 * @param {Object} template - The embedded PAGE_TEMPLATE object
 * @returns {Array} Array of block instances found on the page
 */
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
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

// EXPORT DEFAULT CONFIGURATION
export default {
  transform: (payload) => {
    const {
      document, url, html, params,
    } = payload;

    const main = document.body;

    // 1. Execute beforeTransform transformers (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return; // Already replaced by earlier parser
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

    // 4. Execute afterTransform transformers (final cleanup + section breaks/metadata)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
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
