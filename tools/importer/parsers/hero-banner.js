/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-banner variant.
 * Base block: hero
 * Source: https://wknd.site/
 * Selector: .cmp-teaser--hero.cmp-teaser--imagebottom
 * Hero block: row 1 = background image, row 2 = heading + description + CTA
 */
export default function parse(element, { document }) {
  const teaser = element.querySelector('.cmp-teaser') || element;

  const heading = teaser.querySelector('.cmp-teaser__title');
  const description = teaser.querySelector('.cmp-teaser__description');
  const ctaLink = teaser.querySelector('.cmp-teaser__action-link');
  const bgImage = teaser.querySelector('.cmp-teaser__image img');

  const cells = [];

  // Row 1: Background image
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Content (heading + description + CTA in single cell)
  const contentItems = [];
  if (heading) contentItems.push(heading);
  if (description) contentItems.push(description);
  if (ctaLink) contentItems.push(ctaLink);
  if (contentItems.length > 0) {
    cells.push([contentItems]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
