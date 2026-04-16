/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-links. Base: columns.
 * Source: https://www.cat.com/en_US.html
 * Selector: .hp-personalization-quick-links .teaser--tile-text
 * Columns block: 1 row with 3 columns. Each column = heading + list of links.
 * Note: Source has 3 separate column containers with h2 + tile links each.
 * We gather the 3 groups (Services & Support, Shop Now, Training) into columns.
 */
export default function parse(element, { document }) {
  // The quick-links section has 3 sub-grids, each with a title and link tiles
  const columnGroups = element.querySelectorAll('.responsivegrid.hp-personalization-quick-links > .aem-Grid > .responsivegrid');
  const cells = [];
  const row = [];

  columnGroups.forEach((group) => {
    const heading = group.querySelector('h2');
    const links = group.querySelectorAll('a.teaserDefaultButtonText, a.button-primary, a.button');
    const col = [];

    if (heading) col.push(heading);

    if (links.length > 0) {
      const ul = document.createElement('ul');
      links.forEach((link) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = link.textContent.trim();
        li.append(a);
        ul.append(li);
      });
      col.push(ul);
    }

    if (col.length > 0) row.push(col);
  });

  if (row.length > 0) {
    cells.push(row);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-links', cells });
  element.replaceWith(block);
}
