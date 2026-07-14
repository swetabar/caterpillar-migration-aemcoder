/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-team. Base: cards.
 * Source: https://institut.roche.com/ (#main-content > div.__block_5.container)
 * Generated: 2026-07-14
 *
 * Block structure (from library-description.txt, Cards):
 *   2 columns, multiple rows. Row 1: block name.
 *   Each subsequent row = one card:
 *     Cell 1: image/icon.
 *     Cell 2: text content = Title (heading), Description, CTA (link).
 *
 * Source notes: cards are .wp-block-column elements each wrapping a .card-block
 * (member cards) or a .card-atelier-block (the trailing "is_more"/"Discover
 * more" card). Member cards have a <figure><img>, a _surtitle, an h3._title, a
 * ._description, and a footer link (whose text may be empty). The is_more card
 * has no image, so its first cell is padded empty to keep 2 columns per row.
 */
export default function parse(element, { document }) {
  const container = element.querySelector('.card_list, .wp-block-columns') || element;

  // Each direct .wp-block-column is one card.
  let cardColumns = Array.from(container.querySelectorAll(':scope > .wp-block-column'));
  if (cardColumns.length === 0) {
    cardColumns = Array.from(element.querySelectorAll('.wp-block-column'));
  }

  const cells = [];

  cardColumns.forEach((col) => {
    // Image (first cell) - optional for the trailing "is_more" card.
    const image = col.querySelector('figure img, img');

    // Text content (second cell)
    const textContent = [];
    const surtitle = col.querySelector('._surtitle');
    const heading = col.querySelector('h3._title, h3.__title, h2, h3, h4');
    const description = col.querySelector('._description p')
      || col.querySelector('.__description > p, ._description');
    const ctaLinks = Array.from(col.querySelectorAll('._buttons a, .card-atelier-block > a, a.button, a.__button'));

    if (surtitle) textContent.push(surtitle);
    if (heading) textContent.push(heading);
    if (description) textContent.push(description);
    // Only keep CTAs that carry a link target (member CTAs may have empty text
    // but still have an href; keep them so the card remains clickable).
    ctaLinks.forEach((a) => { if (a.getAttribute('href')) textContent.push(a); });

    // Skip a card that has neither image nor text.
    if (!image && textContent.length === 0) return;

    // 2-column row: [image cell, text cell]; pad the image cell when absent.
    cells.push([image || '', textContent]);
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-team', cells });
  element.replaceWith(block);
}
