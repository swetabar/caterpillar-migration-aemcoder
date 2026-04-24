/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-editorial. Base: cards.
 * Source: https://www.cat.com/en_US.html
 * Selector: .editorial-card--3-col, .editorial-card--wrapper
 * Cards block: 2 columns per row. Col 1 = image, Col 2 = heading + description + link
 */
export default function parse(element, { document }) {
  const items = element.querySelectorAll('.editorial-card__item');
  const cells = [];

  items.forEach((item) => {
    const img = item.querySelector('.editorial-card__item--img-wrap img, figure img, img');
    const heading = item.querySelector('h2, h3, [id="defaultHeadlineText"]');
    const description = item.querySelector('.inner__right p, .editorial-card__item--text-wrap p');
    const link = item.querySelector('a[href]');

    const imageCell = [];
    if (img) imageCell.push(img);

    const textCell = [];
    if (heading) textCell.push(heading);
    if (description) textCell.push(description);
    if (link) {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = heading ? heading.textContent.trim() : 'Read More';
      textCell.push(a);
    }

    if (imageCell.length > 0 || textCell.length > 0) {
      cells.push([imageCell.length > 0 ? imageCell : '', textCell.length > 0 ? textCell : '']);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-editorial', cells });
  element.replaceWith(block);
}
