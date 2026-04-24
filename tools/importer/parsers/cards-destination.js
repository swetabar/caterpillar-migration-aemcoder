/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-destination.
 * Base block: cards
 * Source: https://wknd.site/ (section: ".cmp-layout-container--fixed .cmp-layout-container--fixed .image-list.list")
 *
 * Produces a 2-column Cards block:
 *   - Row 1: block name header
 *   - Each subsequent row = one destination tile:
 *       Col 1: image element
 *       Col 2: short label/link (title only, no description)
 */
export default function parse(element, { document }) {
  // Collect card items. Mirror the cards-editorial selector style (no `li.` prefix)
  // so we handle source DOM variations (missing <ul>, alternate tag names).
  const items = Array.from(
    element.querySelectorAll(
      '.cmp-image-list__item, li[class*="image-list__item"]',
    ),
  );

  const cells = [];

  items.forEach((item) => {
    // --- IMAGE CELL ---
    const img = item.querySelector(
      'img.cmp-image__image, .cmp-image-list__item-image img, img',
    );

    // --- LABEL CELL (title link only; description intentionally omitted for this variant) ---
    const titleLink = item.querySelector(
      'a.cmp-image-list__item-title-link, a[class*="title-link"]',
    );
    const titleSpan = item.querySelector(
      '.cmp-image-list__item-title, [class*="item-title"]:not([class*="title-link"])',
    );
    const imageLink = item.querySelector(
      'a.cmp-image-list__item-image-link, a[class*="image-link"]',
    );

    const cardHref = (titleLink && titleLink.getAttribute('href'))
      || (imageLink && imageLink.getAttribute('href'))
      || null;
    const titleText = (titleSpan && titleSpan.textContent.trim())
      || (titleLink && titleLink.textContent.trim())
      || '';

    let labelCell = '';
    if (cardHref && titleText) {
      // Build a clean anchor with just the title text (no description)
      const a = document.createElement('a');
      a.href = cardHref;
      a.textContent = titleText;
      labelCell = a;
    } else if (titleLink) {
      labelCell = titleLink;
    } else if (titleText) {
      labelCell = titleText;
    }

    // Only emit a row if we have at least an image or a label
    if (img || labelCell) {
      cells.push([img || '', labelCell]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'cards-destination',
    cells,
  });

  element.replaceWith(block);
}
