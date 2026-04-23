/* eslint-disable */
/* global WebImporter */

/**
 * Parser for carousel-hero variant.
 * Base block: carousel
 * Source: https://wknd.site/
 * Source selector: .cmp-carousel--hero
 * Target structure: Each row = 1 slide. Col 1: image. Col 2: heading, description, CTA link.
 */
export default function parse(element, { document }) {
  // Each slide is a .cmp-carousel__item containing a .cmp-teaser
  const slides = element.querySelectorAll('.cmp-carousel__item');
  const cells = [];

  slides.forEach((slide) => {
    const teaser = slide.querySelector('.cmp-teaser');
    if (!teaser) return;

    // Col 1: Image
    const img = teaser.querySelector('.cmp-teaser__image img');

    // Col 2: Content (heading, description, CTA)
    const heading = teaser.querySelector('.cmp-teaser__title');
    const description = teaser.querySelector('.cmp-teaser__description');
    const cta = teaser.querySelector('.cmp-teaser__action-link');

    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    if (cta) contentCell.push(cta);

    cells.push([img || '', contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-hero', cells });
  element.replaceWith(block);
}
