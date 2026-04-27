/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroShowcaseParser from './parsers/hero-showcase.js';
import columnsArticleParser from './parsers/columns-article.js';
import cardsGalleryParser from './parsers/cards-gallery.js';
import tabsTestimonialParser from './parsers/tabs-testimonial.js';
import cardsEditorialParser from './parsers/cards-editorial.js';
import accordionFaqParser from './parsers/accordion-faq.js';
import heroCtaParser from './parsers/hero-cta.js';

// TRANSFORMER IMPORTS (for wknd-trendsetters.site)
import cleanupTransformer from './transformers/wknd-trendsetters-cleanup.js';
import sectionsTransformer from './transformers/wknd-trendsetters-sections.js';

// PARSER REGISTRY
const parsers = {
  'hero-showcase': heroShowcaseParser,
  'columns-article': columnsArticleParser,
  'cards-gallery': cardsGalleryParser,
  'tabs-testimonial': tabsTestimonialParser,
  'cards-editorial': cardsEditorialParser,
  'accordion-faq': accordionFaqParser,
  'hero-cta': heroCtaParser,
};

// PAGE TEMPLATE CONFIGURATION - embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Homepage template for wknd-trendsetters.site',
  urls: [
    'https://www.wknd-trendsetters.site/'
  ],
  blocks: [
    {
      name: 'hero-showcase',
      instances: ['header.secondary-section .grid-layout.tablet-1-column.grid-gap-xxl']
    },
    {
      name: 'columns-article',
      instances: ['main > section:nth-of-type(1) .grid-layout.tablet-1-column.grid-gap-lg']
    },
    {
      name: 'cards-gallery',
      instances: ['main > section:nth-of-type(2) .grid-layout.desktop-4-column']
    },
    {
      name: 'tabs-testimonial',
      instances: ['main > section:nth-of-type(3) .tabs-wrapper']
    },
    {
      name: 'cards-editorial',
      instances: ['main > section:nth-of-type(4) .grid-layout.desktop-4-column']
    },
    {
      name: 'accordion-faq',
      instances: ['main > section:nth-of-type(5) .faq-list']
    },
    {
      name: 'hero-cta',
      instances: ['main > section.inverse-section .grid-layout']
    }
  ],
  sections: [
    {
      id: 'section-1',
      name: 'Hero Showcase',
      selector: 'header.secondary-section',
      style: null,
      blocks: ['hero-showcase'],
      defaultContent: []
    },
    {
      id: 'section-2',
      name: 'Featured Article Teaser',
      selector: 'main > section:nth-of-type(1)',
      style: null,
      blocks: ['columns-article'],
      defaultContent: []
    },
    {
      id: 'section-3',
      name: 'Style in Every Snapshot',
      selector: 'main > section:nth-of-type(2)',
      style: null,
      blocks: ['cards-gallery'],
      defaultContent: [
        'main > section:nth-of-type(2) .utility-text-align-center h2',
        'main > section:nth-of-type(2) .utility-text-align-center p'
      ]
    },
    {
      id: 'section-4',
      name: 'Testimonial Tabs',
      selector: 'main > section:nth-of-type(3)',
      style: null,
      blocks: ['tabs-testimonial'],
      defaultContent: []
    },
    {
      id: 'section-5',
      name: 'Latest Articles',
      selector: 'main > section:nth-of-type(4)',
      style: 'light-grey',
      blocks: ['cards-editorial'],
      defaultContent: [
        'main > section:nth-of-type(4) .utility-text-align-center h2',
        'main > section:nth-of-type(4) .utility-text-align-center p'
      ]
    },
    {
      id: 'section-6',
      name: 'FAQ',
      selector: 'main > section:nth-of-type(5)',
      style: null,
      blocks: ['accordion-faq'],
      defaultContent: [
        'main > section:nth-of-type(5) h2',
        'main > section:nth-of-type(5) .subheading'
      ]
    },
    {
      id: 'section-7',
      name: 'CTA Overlay',
      selector: 'main > section.inverse-section',
      style: null,
      blocks: ['hero-cta'],
      defaultContent: []
    }
  ]
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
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

    // 1. beforeTransform cleanup
    executeTransformers('beforeTransform', main, payload);

    // 2. find and parse blocks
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

    // 3. afterTransform cleanup (adds section breaks/metadata)
    executeTransformers('afterTransform', main, payload);

    // 4. WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 5. Sanitize path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index'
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
