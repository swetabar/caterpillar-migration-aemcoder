/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND section management.
 *
 * Walks the template sections from the payload (page-templates.json) and
 * inserts `<hr>` section break elements between them, plus a
 * `Section Metadata` block for any section with a `style` property.
 *
 * All selectors come from template.sections (validated against
 * migration-work/cleaned.html):
 *   1. #carousel-43c8d133ed                              (line 166)
 *   2. .teaser.cmp-teaser--featured                      (line 256)
 *   3. main.cmp-layout-container--fixed                  (line 253)
 *   4. .cmp-teaser--hero.cmp-teaser--imagebottom         (line 364)
 *   5. .cmp-layout-container--fixed .cmp-layout-container--fixed (line 383)
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

function findSectionElement(root, selector) {
  if (!root || !selector) return null;
  try {
    return root.querySelector(selector);
  } catch (e) {
    return null;
  }
}

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const template = payload && payload.template;
    const sections = template && Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) return;

    const document = element.ownerDocument;

    // Resolve each section to its first DOM element once, so nested selectors
    // (e.g. ".cmp-layout-container--fixed .cmp-layout-container--fixed" sits
    // inside an earlier "main.cmp-layout-container--fixed" match) resolve to
    // the expected element in the document.
    const resolved = sections.map((section) => ({
      section,
      el: findSectionElement(element, section.selector),
    }));

    // Walk in reverse so prior insertions do not shift later selectors.
    for (let i = resolved.length - 1; i >= 0; i -= 1) {
      const { section, el } = resolved[i];
      if (!el) continue;

      // Insert a Section Metadata block after this section if a style is set.
      if (section.style) {
        const meta = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        if (el.parentNode) {
          el.parentNode.insertBefore(meta, el.nextSibling);
        }
      }

      // Insert an <hr> before every non-first section that has content before it.
      if (i > 0 && el.parentNode && el.previousSibling) {
        const hr = document.createElement('hr');
        el.parentNode.insertBefore(hr, el);
      }
    }
  }
}
