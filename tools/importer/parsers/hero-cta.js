/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-cta variant. Base block: hero.
 * Source: https://www.wknd-trendsetters.site/ (CTA overlay section)
 * Generated: 2026-04-27
 *
 * Target structure (from block library example + description):
 *   Row 1: block name "hero-cta" (added automatically by createBlock)
 *   Row 2: Background image (optional)
 *   Row 3: Title + Subheading + Call-to-Action(s) (all optional)
 *
 * Source DOM (validated against migration-work/block-context/hero-cta/source.html):
 *   .grid-layout.desktop-1-column                   -> outer element (replaced)
 *     .utility-position-relative                    -> card wrapper
 *       img.cover-image (utility-overlay)           -> background image
 *       .overlay                                    -> decorative dark overlay (ignored)
 *       .card-body.utility-text-on-overlay
 *         h2.h1-heading                             -> heading
 *         p.subheading                              -> subheading
 *         .button-group a.button                    -> CTA link(s)
 *
 * Handles variations: missing background image, missing subheading, zero or
 * multiple CTAs, alternative heading levels (h1-h4), and alternative button
 * classes.
 */
export default function parse(element, { document }) {
  // --- Extract content from source DOM (validated selectors with fallbacks) ---

  // Background image: the overlaid cover image sitting inside the card wrapper.
  // Selectors are mutually exclusive from the content area because card-body
  // does not contain images in this variant.
  const bgImage = element.querySelector(
    'img.cover-image, img.utility-overlay, img[class*="cover"], img',
  );

  // Heading (H1-H4 plus class-based fallbacks).
  const heading = element.querySelector(
    '.h1-heading, h1, h2, h3, h4',
  );

  // Subheading / supporting paragraph.
  const subheading = element.querySelector(
    '.subheading, p.subheading, .card-body p, p',
  );

  // CTA links — collect every anchor inside the button group(s) with fallbacks
  // for alternate button classes. Selectors are composed so links are only
  // gathered once.
  const ctaLinks = Array.from(
    element.querySelectorAll(
      '.button-group a, a.button',
    ),
  );

  // --- Build cells array to match block library table structure ---
  // Block library: 1 column, up to 3 rows. Row 1 = block name (added by
  // createBlock). Row 2 = background image (optional). Row 3 = title +
  // subheading + CTA(s), all stacked in a single cell.
  const cells = [];

  // Row 2: background image (optional).
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: heading + subheading + CTA link(s) combined into one cell by
  // wrapping them in a single container element.
  const contentWrapper = document.createElement('div');
  if (heading) contentWrapper.append(heading);
  if (subheading) contentWrapper.append(subheading);
  ctaLinks.forEach((link) => contentWrapper.append(link));
  if (contentWrapper.childNodes.length > 0) {
    cells.push([contentWrapper]);
  }

  // --- Create block using exact variant name and replace the source element ---
  const block = WebImporter.Blocks.createBlock(document, {
    name: 'hero-cta',
    cells,
  });
  element.replaceWith(block);
}
