/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-intro. Base: hero.
 * Source: https://institut.roche.com/ (#main-content > div.__block_1.container)
 * Generated: 2026-07-14
 *
 * Block structure (from library-description.txt):
 *   1 column, up to 3 rows.
 *   Row 1: block name.
 *   Row 2 (optional): background image.
 *   Row 3: content cell = Title (heading), Subheading (text), CTA (link).
 *
 * Source notes: hero content lives in .wp-block-column groups. The title is an
 * <h1 class="_title"> and the description is a <p> inside ._description. There is
 * no background image or CTA in the observed instance, so those rows/elements are
 * conditional (fallbacks added for cross-page variation).
 */
export default function parse(element, { document }) {
  // Background image (optional) - the observed source has none, but keep fallbacks.
  const bgImage = element.querySelector('img[class*="background"], img[class*="bkg"], img[class*="hero"], .bg-overlay img, .wp-block-column img');

  // Title (styled as heading) - prefer the actual heading element so semantics
  // are preserved (the outer .content-box wrappers carry __title-ft classes and
  // would flatten the heading into a div if selected).
  const heading = element.querySelector('h1._title, h1, h2, h3');

  // Subheading / description text - prefer the inner paragraph so the text is
  // not wrapped in an extra div. querySelector returns the first match in tree
  // order, so ._description (the ancestor) would win over ._description p; use
  // explicit paragraph selectors first.
  const description = element.querySelector('.__content > ._description > p, ._description p')
    || element.querySelector('._description, [class*="_description"]');

  // Call-to-action links (optional)
  const ctaLinks = Array.from(element.querySelectorAll('.content-box a, .__content a, a.button, a.wp-block-button__link'));

  // Empty-block guard
  if (!heading && !description) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image (only if present)
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: single content cell holding title, subheading and CTAs
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-intro', cells });
  element.replaceWith(block);
}
