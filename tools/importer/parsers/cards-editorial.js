/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-editorial.
 * Base: cards.
 * Source: https://www.wknd-trendsetters.site/ (section: Latest Articles)
 * Generated: 2026-04-27
 *
 * Source DOM: .grid-layout.desktop-4-column > a.article-card.card-link (N times)
 *   Each a.article-card contains:
 *     - .article-card-image > img.cover-image       (card image)
 *     - .article-card-body
 *         - .article-card-meta
 *             - .tag                                (eyebrow/category)
 *             - .paragraph-sm.utility-text-secondary (date)
 *         - h3.h4-heading                           (card title)
 *   The entire card is itself an <a href="..."> (card link).
 *
 * Target block (from library example — 2 columns):
 *   Row 1: block name (cards-editorial)
 *   Subsequent rows (one per card):
 *     Col 1: image element
 *     Col 2: text content cell = [tag, heading, date, link]
 *
 * The cards-editorial variant preserves: image + tag/eyebrow + heading + date,
 * with the card as a link (see library-description.txt).
 */
export default function parse(element, { document }) {
  // Collect card items. Fallbacks handle source variations where the card class
  // may be `.article-card` alone or slightly differ.
  const items = Array.from(
    element.querySelectorAll(
      ':scope > a.article-card, :scope > a.card-link, :scope > a[class*="article-card"]',
    ),
  );

  const cells = [];

  items.forEach((item) => {
    // --- IMAGE CELL ---
    // Prefer the actual <img> node so the importer preserves src/alt/title.
    const img = item.querySelector(
      '.article-card-image img, img.cover-image, img',
    );

    // --- TEXT CONTENT CELL ---
    const tag = item.querySelector(
      '.article-card-meta .tag, .tag, [class*="tag"]:not([class*="tags"])',
    );
    const date = item.querySelector(
      '.article-card-meta .paragraph-sm, .article-card-meta .utility-text-secondary, .article-card-meta time',
    );
    const heading = item.querySelector(
      'h1, h2, h3, h4, h5, h6, [class*="heading"]',
    );

    // Card href comes from the wrapping <a> itself.
    const cardHref = item.getAttribute('href') || null;
    const linkTitle = (heading && heading.textContent.trim())
      || (tag && tag.textContent.trim())
      || cardHref
      || '';

    const textCell = [];

    if (tag && tag.textContent.trim()) {
      textCell.push(tag);
    }

    if (heading && heading.textContent.trim()) {
      textCell.push(heading);
    }

    if (date && date.textContent.trim()) {
      textCell.push(date);
    }

    // Append a separate navigable link so the card has an explicit CTA in the
    // imported table (the wrapping <a> is not preserved in the cell structure).
    if (cardHref) {
      const a = document.createElement('a');
      a.href = cardHref;
      a.textContent = linkTitle;
      textCell.push(a);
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
