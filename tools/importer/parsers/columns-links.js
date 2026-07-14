/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-links. Base: columns.
 * Source: https://institut.roche.com/
 *   (#main-content > div.__block_4.container, #main-content > div.__block_7.container)
 * Generated: 2026-07-14
 *
 * Block structure (from library-description.txt):
 *   Multiple columns/rows. Row 1: block name. Row 2: one cell per visual column.
 *   Column count derives from the natural grouping in the source.
 *
 * Source notes: these are section-header rows with a title on one side and a
 * "Discover more" link on the other. Each instance has two .wp-block-column
 * children: the first holds a heading (h2._title, e.g. "Our team" / "News"),
 * the second holds a CTA link (._buttons a). We preserve the source column
 * order and pad any empty column so every content row keeps the same cell count.
 */
export default function parse(element, { document }) {
  const columnsWrapper = element.querySelector('.wp-block-columns') || element;

  let columns = Array.from(columnsWrapper.querySelectorAll(':scope > .wp-block-column'));
  if (columns.length === 0) {
    columns = Array.from(element.querySelectorAll('.wp-block-column'));
  }

  const rowCells = [];

  columns.forEach((col) => {
    const cellContent = [];

    const heading = col.querySelector('h2._title, h1, h2, h3');
    if (heading) cellContent.push(heading);

    const links = Array.from(col.querySelectorAll('._buttons a, a.__button, a'));
    cellContent.push(...links);

    // Keep the column even if empty so cell counts stay consistent across rows.
    rowCells.push(cellContent.length ? cellContent : '');
  });

  // Empty-block guard
  if (rowCells.length === 0 || rowCells.every((c) => c === '' || (Array.isArray(c) && c.length === 0))) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [rowCells];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-links', cells });
  element.replaceWith(block);
}
