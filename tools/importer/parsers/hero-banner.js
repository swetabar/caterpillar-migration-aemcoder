/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-banner. Base: hero.
 * Source: https://www.cat.com/en_US.html
 * Selector: .teaser--hero
 * Hero block: row 1 = background image, row 2 = heading + text + CTA
 */
export default function parse(element, { document }) {
  const heading = element.querySelector('h2.teaserHeading, h2, h1');
  const description = element.querySelector('p.teaser-blog-content, p:not(.teaser-date)');
  const ctaLink = element.querySelector('a.teaserDefaultButtonText, a.button-primary, a.button');
  const bgImage = element.querySelector('.teaser__img-wrap img, figure img, picture img');

  const cells = [];

  // Row 1: Background image (optional per block library)
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Content (heading + description + CTA)
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  if (ctaLink) contentCell.push(ctaLink);
  if (contentCell.length > 0) {
    cells.push(contentCell);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
