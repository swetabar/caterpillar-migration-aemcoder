/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-split.
 * Base block: hero (variant: split — side-by-side image + content).
 * Source: https://wknd.site/ (featured teaser `.teaser.cmp-teaser--featured`).
 * Target table structure (2 columns, 2 rows):
 *   Row 1: block name ("hero-split")
 *   Row 2: [image] | [pretitle, heading, description, CTA]
 */
export default function parse(element, { document }) {
  // --- Image cell ---------------------------------------------------------
  // Pull the teaser image. Fallback tolerates variations where the image
  // wrapper class differs.
  const image = element.querySelector(
    '.cmp-teaser__image img, .cmp-image img, img'
  );

  // --- Content cell -------------------------------------------------------
  // Scope lookups to the teaser content container when present so we don't
  // accidentally pick up stray nodes from the image column.
  const contentRoot = element.querySelector('.cmp-teaser__content') || element;

  // Pretitle / eyebrow text (optional).
  const pretitle = contentRoot.querySelector(
    '.cmp-teaser__pretitle, [class*="eyebrow"], [class*="pretitle"]'
  );

  // Heading — prefer the teaser title, fall back to a concrete heading tag.
  const heading = contentRoot.querySelector(
    '.cmp-teaser__title, h1, h2, h3'
  );

  // Description (optional). Promote inner text into a <p> so markdown
  // conversion reliably renders it (source markup uses a <div>).
  const descriptionSource = contentRoot.querySelector(
    '.cmp-teaser__description, [class*="description"]'
  );
  let description = null;
  if (descriptionSource) {
    const descText = descriptionSource.textContent.trim();
    if (descText) {
      description = document.createElement('p');
      description.innerHTML = descriptionSource.innerHTML;
    }
  }

  // If the teaser title wraps an inline <h2>, prefer that inner heading so
  // markdown renders the correct heading level.
  let headingEl = heading;
  if (headingEl && headingEl.classList && headingEl.classList.contains('cmp-teaser__title')) {
    const innerHeading = headingEl.querySelector('h1, h2, h3, h4, h5, h6');
    if (innerHeading) headingEl = innerHeading;
  }

  // CTA links. Multiple CTAs are supported; fallback selectors cover common
  // button/action class variants.
  const ctaLinks = Array.from(
    contentRoot.querySelectorAll(
      '.cmp-teaser__action-link, .cmp-teaser__action-container a, a.cmp-button, a.button'
    )
  );

  // --- Build content cell in the order defined by the block description ---
  const contentCell = [];
  if (pretitle) contentCell.push(pretitle);
  if (headingEl) contentCell.push(headingEl);
  if (description) contentCell.push(description);
  contentCell.push(...ctaLinks);

  // --- Assemble cells -----------------------------------------------------
  const cells = [
    [image || '', contentCell],
  ];

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'hero-split',
    cells,
  });

  element.replaceWith(block);
}
