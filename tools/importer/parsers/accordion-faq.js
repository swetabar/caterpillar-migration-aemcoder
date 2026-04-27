/* eslint-disable */
/* global WebImporter */
/**
 * Parser for accordion-faq variant. Base block: accordion.
 * Source: https://www.wknd-trendsetters.site/ (FAQ section)
 * Generated: 2026-04-27
 *
 * Target structure (from block library):
 *   Row 1: block name "accordion-faq" (added by createBlock)
 *   Row 2..N: 2 columns per FAQ item:
 *     - Cell 1 (Title): the clickable question text
 *     - Cell 2 (Content): the answer body
 *
 * Source DOM (validated against migration-work/block-context/accordion-faq/source.html):
 *   .faq-list                                      -> outer element (the block element)
 *     > details.faq-item (multiple)                -> one per FAQ entry
 *         > summary.faq-question                   -> question header
 *             > span                               -> question text
 *             > img                                -> decorative icon (excluded)
 *         > .faq-answer                            -> answer container
 *             > p                                  -> answer paragraph(s)
 *
 * Extraction strategy:
 *   - Question: use the <span> inside summary.faq-question (ignore the decorative icon).
 *   - Answer: use the .faq-answer container's children (preserves <p> and any nested elements).
 *   - Handles variations: missing span (fallback to summary text), missing .faq-answer,
 *     multiple answer paragraphs or nested elements.
 */
export default function parse(element, { document }) {
  // --- Extract each accordion item from source DOM ---
  const faqItems = Array.from(
    element.querySelectorAll(':scope > details.faq-item, details.faq-item'),
  );

  // --- Build cells array matching the block library 2-column table structure ---
  const cells = [];

  faqItems.forEach((item) => {
    // --- Title cell: question text from <span> inside summary.faq-question ---
    const summary = item.querySelector('summary.faq-question, summary');
    let titleCell = '';
    if (summary) {
      const questionSpan = summary.querySelector('span');
      if (questionSpan && questionSpan.textContent.trim().length > 0) {
        titleCell = questionSpan.textContent.trim();
      } else {
        // Fallback: use summary text content, excluding nested img alt text
        titleCell = summary.textContent.trim();
      }
    }

    // --- Content cell: body from .faq-answer ---
    const answerContainer = item.querySelector('.faq-answer');
    let contentCell;
    if (answerContainer) {
      // Use the children of the answer container (typically <p>) so semantic
      // markup is preserved. If there is only one child, pass it directly;
      // otherwise collect all element children.
      const answerChildren = Array.from(answerContainer.children);
      if (answerChildren.length === 1) {
        contentCell = answerChildren[0];
      } else if (answerChildren.length > 1) {
        contentCell = answerChildren;
      } else {
        // No element children – fall back to text content wrapped in a <p>
        const p = document.createElement('p');
        p.textContent = answerContainer.textContent.trim();
        contentCell = p;
      }
    } else {
      contentCell = '';
    }

    cells.push([titleCell, contentCell]);
  });

  // --- Create block using exact variant name and replace the source element ---
  const block = WebImporter.Blocks.createBlock(document, {
    name: 'accordion-faq',
    cells,
  });
  element.replaceWith(block);
}
