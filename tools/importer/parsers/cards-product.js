/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-product. Base: cards.
 * Source: https://www.cat.com/en_US.html
 * Selector: .list--simple-product
 * Cards block: 2 columns per row. Col 1 = image, Col 2 = title + description + CTA
 */
export default function parse(element, { document }) {
  const items = element.querySelectorAll('.list__item, li');
  const cells = [];

  items.forEach((item) => {
    const img = item.querySelector('img.list__item-image, img');
    const name = item.querySelector('.list__name, .accessible-name, p');
    const link = item.querySelector('a.list__item-content, a');

    const imageCell = [];
    if (img) imageCell.push(img);

    const textCell = [];
    if (name && link) {
      // Create a linked heading
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = name.textContent.trim();
      textCell.push(a);
    } else if (name) {
      textCell.push(name);
    }

    if (imageCell.length > 0 || textCell.length > 0) {
      cells.push([imageCell.length > 0 ? imageCell : '', textCell.length > 0 ? textCell : '']);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-product', cells });
  element.replaceWith(block);
}
