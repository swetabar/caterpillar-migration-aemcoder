/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-article.
 * Base: columns.
 * Source: https://www.wknd-trendsetters.site/ (section: Featured Article Teaser)
 * Generated: 2026-04-27
 *
 * Source DOM (element is the grid container):
 *   .grid-layout.tablet-1-column.grid-gap-lg
 *     > div  (image column)
 *         > img.cover-image (article cover image)
 *     > div  (text column)
 *         > .breadcrumbs (links with separator icon)
 *         > h2.h2-heading (article title)
 *         > div (byline: author + date/read time)
 *
 * Target block (Columns block library – two-column row):
 *   Row 1: block name (columns-article)
 *   Row 2: [image cell, text cell (breadcrumbs + heading + byline)]
 *
 * We preserve source order (image left, text right) which matches the
 * authored layout for a Columns article teaser.
 */
export default function parse(element, { document }) {
  // Direct-child columns of the grid. Use :scope > div to avoid picking up
  // nested divs (breadcrumbs, byline wrappers) inside the text column.
  const columns = Array.from(element.querySelectorAll(':scope > div'));

  // --- IMAGE CELL ---
  // Find the cover image. Prefer the explicit cover-image class but fall
  // back to any img within the grid to handle variations.
  const image = element.querySelector(
    'img.cover-image, img[class*="cover"], img',
  );

  // --- TEXT CELL ---
  // Identify the text column as the direct-child <div> that is not the
  // image column. This is tolerant of ordering variations.
  const textColumn = columns.find((col) => !col.querySelector('img.cover-image'))
    || columns.find((col) => col !== (image && image.closest(':scope > div')))
    || columns[1]
    || null;

  const textCell = [];

  if (textColumn) {
    // Breadcrumbs: keep the links; drop the inline separator SVG/image so
    // the markdown output remains clean.
    const breadcrumbs = textColumn.querySelector('.breadcrumbs');
    if (breadcrumbs) {
      const crumbLinks = Array.from(
        breadcrumbs.querySelectorAll('a.text-link, a[class*="text-link"], a'),
      );
      if (crumbLinks.length) {
        const crumbP = document.createElement('p');
        crumbLinks.forEach((a, idx) => {
          crumbP.appendChild(a);
          if (idx < crumbLinks.length - 1) {
            crumbP.appendChild(document.createTextNode(' › '));
          }
        });
        textCell.push(crumbP);
      }
    }

    // Article heading.
    const heading = textColumn.querySelector(
      'h1.h2-heading, h2.h2-heading, h2, h1, h3, [class*="heading"]',
    );
    if (heading) textCell.push(heading);

    // Byline block: author and date/read time. Flatten the nested layout
    // wrappers into simple <p> lines so the importer preserves the text.
    const bylineWrapper = Array.from(textColumn.children).find(
      (child) => child !== breadcrumbs
        && child !== heading
        && child.querySelector('.flex-horizontal, [class*="flex-"]'),
    );

    if (bylineWrapper) {
      const bylineRows = Array.from(
        bylineWrapper.querySelectorAll(':scope > .flex-horizontal, :scope > div'),
      );
      bylineRows.forEach((row) => {
        const text = row.textContent.replace(/\s+/g, ' ').trim();
        if (text) {
          const p = document.createElement('p');
          p.textContent = text;
          textCell.push(p);
        }
      });
    } else {
      // Fallback: capture any remaining paragraph-like spans after heading.
      const bylineSpans = Array.from(
        textColumn.querySelectorAll('.paragraph-sm, span[class*="paragraph"]'),
      );
      if (bylineSpans.length) {
        const text = bylineSpans
          .map((s) => s.textContent.trim())
          .filter(Boolean)
          .join(' ');
        if (text) {
          const p = document.createElement('p');
          p.textContent = text;
          textCell.push(p);
        }
      }
    }
  }

  const cells = [
    [image || '', textCell.length ? textCell : ''],
  ];

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'columns-article',
    cells,
  });
  element.replaceWith(block);
}
