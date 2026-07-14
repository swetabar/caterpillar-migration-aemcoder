/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-editorial. Base: cards.
 * Source: https://institut.roche.com/ (#main-content > div.__block_8.container)
 * Generated: 2026-07-14
 *
 * Block structure (from library-description.txt, Cards):
 *   2 columns, multiple rows. Row 1: block name.
 *   Each subsequent row = one card:
 *     Cell 1: image/icon.
 *     Cell 2: text content = Title (heading), Description, CTA (link).
 *
 * Source notes: news cards are .wp-block-column elements each wrapping a
 * .card-atelier-block with a <figure><img> and a .__content > .__description
 * group. The heading is an h3.__title that begins with a <span> category label
 * (e.g. "Event"/"Awards") followed by the title text; the date sits in a
 * p.__text. There is no explicit anchor text, so no CTA row is added.
 */
export default function parse(element, { document }) {
  const container = element.querySelector('.card_list, .news_list, .wp-block-columns') || element;

  let cardColumns = Array.from(container.querySelectorAll(':scope > .wp-block-column'));
  if (cardColumns.length === 0) {
    cardColumns = Array.from(element.querySelectorAll('.wp-block-column'));
  }

  const cells = [];

  cardColumns.forEach((col) => {
    const image = col.querySelector('figure img, img');

    const textContent = [];
    // Category label (surtitle) - lives as a <span> inside the heading; keep the
    // whole heading so both the label and the title text are preserved.
    const heading = col.querySelector('h3.__title, h2, h3, h4');
    const description = col.querySelector('p.__text, .__description p, ._description p, p');
    const ctaLinks = Array.from(col.querySelectorAll('.card-atelier-block > a, ._buttons a, a.button, a.__button'));

    if (heading) textContent.push(heading);
    if (description) textContent.push(description);
    ctaLinks.forEach((a) => { if (a.getAttribute('href')) textContent.push(a); });

    if (!image && textContent.length === 0) return;

    cells.push([image || '', textContent]);
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-editorial', cells });
  element.replaceWith(block);
}
