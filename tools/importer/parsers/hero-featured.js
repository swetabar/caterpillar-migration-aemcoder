/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-featured variant.
 * Base block: hero
 * Source: https://wknd.site/
 * Source selector: .cmp-teaser--featured
 * Target structure: Row 1: image. Row 2: heading, description, CTA.
 */
export default function parse(element, { document }) {
  const teaser = element.querySelector('.cmp-teaser') || element;

  // Row 1: Image
  const img = teaser.querySelector('.cmp-teaser__image img');

  // Row 2: Content
  const pretitle = teaser.querySelector('.cmp-teaser__pretitle');
  const heading = teaser.querySelector('.cmp-teaser__title');
  const description = teaser.querySelector('.cmp-teaser__description');
  const cta = teaser.querySelector('.cmp-teaser__action-link');

  const cells = [];
  if (img) cells.push([img]);

  const contentItems = [];
  if (pretitle) contentItems.push(pretitle);
  if (heading) contentItems.push(heading);
  if (description) contentItems.push(description);
  if (cta) contentItems.push(cta);
  cells.push([contentItems]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-featured', cells });
  element.replaceWith(block);
}
