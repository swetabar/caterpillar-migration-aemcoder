/* eslint-disable */
/* global WebImporter */
/**
 * Parser for carousel-hero.
 * Base: carousel.
 * Source: https://wknd.site/
 * Generated: 2026-04-24
 *
 * Source structure (validated against migration-work/block-context/carousel-hero/source.html):
 *   .cmp-carousel
 *     .cmp-carousel__content
 *       .cmp-carousel__item (one per slide, 3 instances)
 *         .teaser.cmp-teaser--hero
 *           .cmp-teaser
 *             .cmp-teaser__content
 *               h2.cmp-teaser__title            -> heading
 *               .cmp-teaser__description        -> description (may contain <p>)
 *               .cmp-teaser__action-container
 *                 a.cmp-teaser__action-link    -> CTA link
 *             .cmp-teaser__image
 *               .cmp-image
 *                 img.cmp-image__image         -> slide image
 *
 * Target table (from library-example.md, library-description.txt):
 *   Row 1: block name ("Carousel")
 *   Rows 2..N: one row per slide, 2 columns
 *     Col 1: image
 *     Col 2: heading + description + optional CTA
 */
export default function parse(element, { document }) {
  // Each slide is a carousel item. Use :scope > to avoid any nested carousels.
  const slides = Array.from(
    element.querySelectorAll(':scope > .cmp-carousel__content > .cmp-carousel__item, .cmp-carousel__item'),
  );

  // De-duplicate in case both selectors match (defensive for variations).
  const uniqueSlides = [...new Set(slides)];

  const cells = [];

  uniqueSlides.forEach((slide) => {
    // Image: the teaser image inside the slide.
    const image = slide.querySelector('.cmp-teaser__image img, img.cmp-image__image, img');

    // Heading: h1/h2/h3 teaser title with fallbacks.
    const heading = slide.querySelector(
      '.cmp-teaser__title, h1, h2, h3',
    );

    // Description: may wrap a <p> or be text-only.
    const description = slide.querySelector('.cmp-teaser__description, p');

    // CTA link(s): action link inside the action container.
    const ctaLinks = Array.from(
      slide.querySelectorAll('.cmp-teaser__action-container a, a.cmp-teaser__action-link'),
    );
    // Ensure no duplicates across overlapping selectors.
    const uniqueCtas = [...new Set(ctaLinks)];

    // Build the text content cell in the order defined by the library example:
    // heading, description, then any CTA links.
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    uniqueCtas.forEach((a) => contentCell.push(a));

    // Only add the slide row if we have at least an image or some content.
    if (image || contentCell.length > 0) {
      cells.push([image || '', contentCell]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'carousel-hero',
    cells,
  });

  element.replaceWith(block);
}
