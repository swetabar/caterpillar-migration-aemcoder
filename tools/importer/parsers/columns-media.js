/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-media. Base: columns.
 * Source: https://institut.roche.com/
 *   (#main-content > div.__block_2.container, #main-content > div.__block_6.container)
 * Generated: 2026-07-14
 *
 * Block structure (from library-description.txt):
 *   Multiple columns/rows. Row 1: block name. Row 2: one cell per visual column.
 *   Each cell can hold text, images, or inline elements. Column count derives from
 *   the natural grouping in the source (here: two .wp-block-column children).
 *
 * Source notes: content sits in a .wp-block-columns wrapper containing two
 * .wp-block-column children. One column holds a text group (h2._title,
 * ._description, footer._buttons with a CTA), the other holds an image
 * (.images-block figure img). The two observed instances have the columns in
 * REVERSED order (text|image vs image|text) — we preserve the source DOM order
 * so each instance renders as authored.
 */
export default function parse(element, { document }) {
  const columnsWrapper = element.querySelector('.wp-block-columns') || element;

  // Direct visual columns, in source order.
  let columns = Array.from(columnsWrapper.querySelectorAll(':scope > .wp-block-column'));
  // Fallback: some markup nests columns one level deeper.
  if (columns.length === 0) {
    columns = Array.from(element.querySelectorAll('.wp-block-column'));
  }

  const rowCells = [];

  columns.forEach((col) => {
    const cellContent = [];

    // Text group: heading, description, CTA(s)
    const heading = col.querySelector('h2._title, h1, h2, h3');
    // Prefer the inner paragraph over its ._description wrapper. A comma list
    // would return the wrapper (ancestor precedes descendant in tree order), so
    // query the paragraph explicitly first, then fall back.
    const description = col.querySelector('._description p')
      || col.querySelector('._description, [class*="_description"]');
    const ctaLinks = Array.from(col.querySelectorAll('._buttons a, a.__button, a.wp-block-button__link'));

    if (heading) cellContent.push(heading);
    if (description) cellContent.push(description);
    cellContent.push(...ctaLinks);

    // Media: prefer real image elements
    const images = Array.from(col.querySelectorAll('.images-block img, figure img, img'));
    images.forEach((img) => cellContent.push(img));

    // If nothing recognized was extracted, fall back to the column's own nodes.
    if (cellContent.length === 0) {
      cellContent.push(...col.childNodes);
    }

    rowCells.push(cellContent);
  });

  // Empty-block guard
  if (rowCells.length === 0 || rowCells.every((c) => c.length === 0)) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [rowCells];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-media', cells });
  element.replaceWith(block);
}
