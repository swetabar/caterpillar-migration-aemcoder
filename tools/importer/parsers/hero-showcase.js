/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-showcase variant. Base block: hero.
 * Source: https://www.wknd-trendsetters.site/ (header showcase)
 * Target structure (from block library):
 *   Row 1: block name "hero-showcase" (added by createBlock)
 *   Row 2: background / showcase image(s) (optional)
 *   Row 3: heading + subheading + CTA link(s)
 *
 * Source DOM (validated against migration-work/block-context/hero-showcase/source.html):
 *   .grid-layout.tablet-1-column.grid-gap-xxl  -> outer element
 *     > div (first child)                      -> content wrapper
 *         h1.h1-heading                        -> heading
 *         p.subheading                         -> subheading
 *         .button-group a.button               -> CTA links (primary + secondary)
 *     > .grid-layout.tablet-1-column.grid-gap-xs (second child) -> image gallery
 *         img.cover-image (multiple)           -> showcase images
 *
 * Handles variations: missing images, missing subheading, zero or multiple CTAs,
 * alternative heading levels (h1-h4), and alternative button classes.
 */
export default function parse(element, { document }) {
  // --- Extract content from source DOM (validated selectors with fallbacks) ---
  const heading = element.querySelector(
    '.h1-heading, h1, h2, h3, h4',
  );

  const subheading = element.querySelector(
    '.subheading, p.subheading, p',
  );

  const ctaLinks = Array.from(
    element.querySelectorAll(
      '.button-group a, a.button',
    ),
  );

  // Showcase gallery: multiple images grouped in a child grid-layout.
  // Fall back to any img.cover-image / img inside the element if the grid wrapper
  // is restructured.
  const imageGallery = element.querySelector(
    ':scope > .grid-layout, :scope > div.grid-layout',
  );
  const images = imageGallery
    ? Array.from(imageGallery.querySelectorAll('img'))
    : Array.from(element.querySelectorAll('img.cover-image, img'));

  // --- Build cells array to match block library table structure ---
  // Target: 1 column, 3 rows (row 1 is the block name row added by createBlock).
  // Row 2: showcase image(s) (optional, stacked in one cell).
  // Row 3: heading + subheading + CTA(s) stacked in a single cell.
  const cells = [];

  // Row 2: image(s) — push the original gallery wrapper so multiple images stay
  // grouped together in one cell. Fall back to an array of image elements.
  if (imageGallery && images.length > 0) {
    cells.push([imageGallery]);
  } else if (images.length > 0) {
    cells.push([images]);
  }

  // Row 3: heading + subheading + CTA link(s) — wrap in a single container
  // so the whole group becomes ONE cell (not multiple columns).
  const contentWrapper = document.createElement('div');
  if (heading) contentWrapper.append(heading);
  if (subheading) contentWrapper.append(subheading);
  ctaLinks.forEach((link) => contentWrapper.append(link));
  cells.push([contentWrapper]);

  // --- Create block using exact variant name and replace the source element ---
  const block = WebImporter.Blocks.createBlock(document, {
    name: 'hero-showcase',
    cells,
  });
  element.replaceWith(block);
}
