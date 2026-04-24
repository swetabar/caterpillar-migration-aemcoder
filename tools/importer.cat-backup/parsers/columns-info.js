/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-info. Base: columns.
 * Source: https://www.cat.com/en_US.html
 * Selector: .hp-personalization-about .teaser--tile-text
 * Columns block: 1 row with 3 columns. Each column = heading + description + CTA link.
 * Source has 3 teaser tiles: Dealer Network, Cat Blog, Product News.
 */
export default function parse(element, { document }) {
  const columnGroups = element.querySelectorAll('.responsivegrid.hp-personalization-about > .aem-Grid > .responsivegrid');
  const cells = [];
  const row = [];

  columnGroups.forEach((group) => {
    const heading = group.querySelector('h2.teaserHeading, h2');
    const description = group.querySelector('p.teaser-blog-content, .inner p:not(.teaser-date)');
    const ctaLink = group.querySelector('a.teaserDefaultButtonText, a.button-primary, a.button');
    const col = [];

    if (heading) col.push(heading);
    if (description) col.push(description);
    if (ctaLink) {
      const a = document.createElement('a');
      a.href = ctaLink.href;
      a.textContent = ctaLink.textContent.trim();
      col.push(a);
    }

    if (col.length > 0) row.push(col);
  });

  if (row.length > 0) {
    cells.push(row);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-info', cells });
  element.replaceWith(block);
}
