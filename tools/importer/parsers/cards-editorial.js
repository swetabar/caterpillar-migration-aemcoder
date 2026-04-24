/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-editorial.
 * Base: cards.
 * Source: https://wknd.site/ (section: Recent Articles)
 * Generated: 2026-04-24
 *
 * Source DOM: .image-list.list > ul.cmp-image-list > li.cmp-image-list__item
 *   Each li contains:
 *     - a.cmp-image-list__item-image-link (wraps .cmp-image-list__item-image > .cmp-image > img.cmp-image__image)
 *     - a.cmp-image-list__item-title-link (wraps span.cmp-image-list__item-title)
 *     - span.cmp-image-list__item-description
 *
 * Target block:
 *   Row 1: block name (Cards)
 *   Subsequent rows (one per card): [image, [title + description + link]]
 */
export default function parse(element, { document }) {
  // Collect card items. Fallbacks handle source variations where the
  // wrapping <ul> may be absent or the item class slightly differs.
  const items = Array.from(
    element.querySelectorAll(
      '.cmp-image-list__item, li[class*="image-list__item"]',
    ),
  );

  const cells = [];

  items.forEach((item) => {
    // --- IMAGE CELL ---
    // Prefer the actual <img> node so the importer preserves src/alt/title.
    const img = item.querySelector(
      'img.cmp-image__image, .cmp-image-list__item-image img, img',
    );

    // --- TITLE + DESCRIPTION + LINK CELL ---
    const titleLink = item.querySelector(
      'a.cmp-image-list__item-title-link, a[class*="title-link"]',
    );
    const titleSpan = item.querySelector(
      '.cmp-image-list__item-title, [class*="item-title"]:not([class*="title-link"])',
    );
    const description = item.querySelector(
      '.cmp-image-list__item-description, [class*="item-description"]',
    );

    // Prefer the image link as the card's primary href; fall back to title link.
    const imageLink = item.querySelector(
      'a.cmp-image-list__item-image-link, a[class*="image-link"]',
    );
    const cardHref = (imageLink && imageLink.getAttribute('href'))
      || (titleLink && titleLink.getAttribute('href'))
      || null;

    const textCell = [];

    // Render the title as a strong heading-like element so the Cards block
    // library example's bolded title is preserved.
    if (titleSpan || titleLink) {
      const titleText = (titleSpan && titleSpan.textContent.trim())
        || (titleLink && titleLink.textContent.trim())
        || '';
      if (titleText) {
        const strong = document.createElement('strong');
        strong.textContent = titleText;
        const titleP = document.createElement('p');
        titleP.appendChild(strong);
        textCell.push(titleP);
      }
    }

    if (description && description.textContent.trim()) {
      const descP = document.createElement('p');
      descP.textContent = description.textContent.trim();
      textCell.push(descP);
    }

    // Append a separate link element so the card has a navigable CTA.
    if (cardHref) {
      const linkTitle = (titleSpan && titleSpan.textContent.trim())
        || (titleLink && titleLink.textContent.trim())
        || cardHref;
      const a = document.createElement('a');
      a.href = cardHref;
      a.textContent = linkTitle;
      const linkP = document.createElement('p');
      linkP.appendChild(a);
      textCell.push(linkP);
    }

    // Only emit a row if we have at least an image or some text content.
    if (img || textCell.length) {
      cells.push([img || '', textCell.length ? textCell : '']);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'cards-editorial',
    cells,
  });
  element.replaceWith(block);
}
