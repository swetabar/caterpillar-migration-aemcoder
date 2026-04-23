/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-editorial variant.
 * Base block: cards
 * Source: https://wknd.site/
 * Selector: .image-list.list
 * Cards block: 2 columns per row. Col 1 = image, Col 2 = heading + description
 */
export default function parse(element, { document }) {
  const items = element.querySelectorAll('.cmp-image-list__item');
  const cells = [];

  items.forEach((item) => {
    // Col 1: Image
    const img = item.querySelector('.cmp-image-list__item-image img');

    // Col 2: Content (title as linked heading, description)
    const titleLink = item.querySelector('.cmp-image-list__item-title-link');
    const title = item.querySelector('.cmp-image-list__item-title');
    const description = item.querySelector('.cmp-image-list__item-description');

    const contentCell = [];
    if (titleLink) {
      const h3 = document.createElement('h3');
      const link = document.createElement('a');
      link.href = titleLink.href;
      link.textContent = title ? title.textContent : titleLink.textContent;
      h3.append(link);
      contentCell.push(h3);
    } else if (title) {
      const h3 = document.createElement('h3');
      h3.textContent = title.textContent;
      contentCell.push(h3);
    }
    if (description) {
      const p = document.createElement('p');
      p.textContent = description.textContent;
      contentCell.push(p);
    }

    cells.push([img || '', contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-editorial', cells });
  element.replaceWith(block);
}
