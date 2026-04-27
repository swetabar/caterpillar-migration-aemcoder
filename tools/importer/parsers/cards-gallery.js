/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-gallery.
 * Base block: cards.
 * Source: https://www.wknd-trendsetters.site/ (section: "Style in every snapshot")
 * Generated: 2026-04-27
 *
 * Source DOM:
 *   .grid-layout.desktop-4-column > div.utility-aspect-1x1 > img.cover-image
 *   Each direct child div holds a single <img> — no text, no link, just the image.
 *
 * Target block (cards, gallery variant — images only):
 *   Row 1: block name (Cards + cards-gallery variant)
 *   Subsequent rows: one per card, single-cell with just the image element.
 *   (Per block library description: "For cards-gallery variant: images only
 *   — no text content in second cell, or minimal.")
 */
export default function parse(element, { document }) {
  // Collect gallery tiles. Prefer the exact source class, but fall back to any
  // direct child that wraps an <img> so variations in grid class names still
  // produce rows. Use :scope > to avoid accidentally matching nested imgs
  // (e.g. in badges or overlays) that may live inside a tile wrapper.
  let items = Array.from(
    element.querySelectorAll(':scope > .utility-aspect-1x1, :scope > [class*="aspect"]'),
  );

  // Fallback: if the grid layout ever omits the aspect wrapper class, accept
  // any direct child div that contains exactly one image.
  if (!items.length) {
    items = Array.from(element.querySelectorAll(':scope > div')).filter(
      (div) => div.querySelector(':scope > img'),
    );
  }

  const cells = [];

  items.forEach((item) => {
    // Prefer the cover-image class used consistently in source, with
    // fallbacks for plain <img> and picture > img variations.
    const img = item.querySelector('img.cover-image, picture img, img');

    if (img) {
      // Single-cell row: just the image. The cards-gallery block's
      // decoration treats any row containing only a picture as the
      // card image (see blocks/cards-gallery/cards-gallery.js).
      cells.push([img]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'cards-gallery',
    cells,
  });

  element.replaceWith(block);
}
