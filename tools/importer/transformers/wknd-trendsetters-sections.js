/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters.site section management.
 *
 * Walks the template sections from the payload (page-templates.json) and
 * inserts `<hr>` section-break elements between sections, plus a
 * Section Metadata block for any section with a `style` property.
 *
 * Section selectors come from `payload.template.sections` and were verified
 * against migration-work/cleaned.html:
 *   1. header.secondary-section           (line 47)  - hero showcase
 *   2. main > section:nth-of-type(1)      (line 49)  - columns-article teaser
 *   3. main > section:nth-of-type(2)      (line 49)  - cards-gallery
 *   4. main > section:nth-of-type(3)      (line 56)  - tabs-testimonial
 *   5. main > section:nth-of-type(4)      (line 78)  - cards-editorial (style: light-grey)
 *   6. main > section:nth-of-type(5)      (line 81)  - accordion-faq
 *   7. main > section.inverse-section     (line 81)  - hero-cta overlay
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

/**
 * Resolve a section selector against the main element. The template selectors
 * are authored as if run from the document root (e.g. "main > section:..." or
 * "header.secondary-section"). The transformer receives the `main` element,
 * so we try several fallbacks to find a match.
 */
function findSectionElement(root, selector) {
  if (!root || !selector) return null;

  // 1. Try against the document first (handles "main > section:..." selectors).
  const doc = root.ownerDocument;
  if (doc) {
    try {
      const hit = doc.querySelector(selector);
      if (hit) return hit;
    } catch (e) { /* ignore and try fallbacks */ }
  }

  // 2. Try as-is against the root element.
  try {
    const hit = root.querySelector(selector);
    if (hit) return hit;
  } catch (e) { /* ignore and try fallbacks */ }

  // 3. Strip a leading "main > " or "main " prefix and retry relative to root.
  const stripped = selector.replace(/^main\s*>?\s*/i, '').trim();
  if (stripped && stripped !== selector) {
    try {
      const hit = root.querySelector(stripped);
      if (hit) return hit;
    } catch (e) { /* ignore */ }

    // Also try with a :scope prefix to enforce direct-child semantics.
    try {
      const hit = root.querySelector(`:scope > ${stripped}`);
      if (hit) return hit;
    } catch (e) { /* ignore */ }
  }

  return null;
}

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const template = payload && payload.template;
    const sections = template && Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) return;

    const document = element.ownerDocument;
    if (!document) return;

    // Resolve every section to its root element up-front so later DOM inserts
    // (Section Metadata, <hr>) do not disturb selector matching.
    const resolved = sections.map((section) => ({
      section,
      el: findSectionElement(element, section.selector),
    }));

    // Walk in reverse so prior insertions do not shift later positions.
    for (let i = resolved.length - 1; i >= 0; i -= 1) {
      const { section, el } = resolved[i];
      if (!el || !el.parentNode) continue;

      // Section Metadata block goes *after* the section when a style is set.
      if (section.style) {
        const meta = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        el.parentNode.insertBefore(meta, el.nextSibling);
      }

      // <hr> goes before every non-first section that has a preceding sibling.
      if (i > 0 && el.previousSibling) {
        const hr = document.createElement('hr');
        el.parentNode.insertBefore(hr, el);
      }
    }
  }
}
