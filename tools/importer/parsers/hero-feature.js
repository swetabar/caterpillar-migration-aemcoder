/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-feature variant. Base block: hero.
 * Source: https://wknd.site/ (Next Adventures featured teaser)
 * Target structure (from block library):
 *   Row 1: block name "hero-feature"
 *   Row 2: background image (optional)
 *   Row 3: heading + description + CTA link(s)
 *
 * Source DOM (validated against migration-work/block-context/hero-feature/source.html):
 *   .cmp-teaser__title         -> heading (h2)
 *   .cmp-teaser__description   -> description (div, contains plain text)
 *   .cmp-teaser__action-link   -> CTA link(s) inside .cmp-teaser__action-container
 *   .cmp-teaser__image img     -> hero image
 *
 * Handles variations: missing image, missing description, zero or multiple CTAs,
 * and alternative heading levels (h1-h4).
 */
export default function parse(element, { document }) {
  // --- Extract content from source DOM (validated selectors with fallbacks) ---
  const heading = element.querySelector(
    '.cmp-teaser__title, h1, h2, h3, h4',
  );

  const description = element.querySelector(
    '.cmp-teaser__description, [class*="teaser__description"], [class*="description"]',
  );

  const ctaLinks = Array.from(
    element.querySelectorAll(
      '.cmp-teaser__action-container a, a.cmp-teaser__action-link',
    ),
  );

  const image = element.querySelector(
    '.cmp-teaser__image img, .cmp-image img, img',
  );

  // --- Build cells array to match block library table structure ---
  // Target: 1 column, 3 rows (row 1 is the block name row added by createBlock).
  // Row 2: background image (optional, single cell).
  // Row 3: heading + description + CTA(s) stacked in a single cell.
  const cells = [];

  // Row 2: background image (optional)
  if (image) {
    cells.push([image]);
  }

  // Row 3: heading + description + CTA link(s) — wrap in a single container
  // so the whole group becomes ONE cell (not multiple columns).
  const contentWrapper = document.createElement('div');
  if (heading) contentWrapper.append(heading);
  if (description) contentWrapper.append(description);
  ctaLinks.forEach((link) => contentWrapper.append(link));
  cells.push([contentWrapper]);

  // --- Create block using exact variant name and replace the source element ---
  const block = WebImporter.Blocks.createBlock(document, {
    name: 'hero-feature',
    cells,
  });
  element.replaceWith(block);
}
