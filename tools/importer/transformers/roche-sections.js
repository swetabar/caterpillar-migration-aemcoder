/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: institut.roche.com section breaks + section metadata.
 *
 * Runs in afterTransform only. Uses payload.template.sections from
 * page-templates.json. For each section (processed in reverse so inserts
 * don't shift earlier selectors):
 *   - insert a <hr> before the section when it is not the first section
 *   - when section.style is set, append a "Section Metadata" block after it
 *
 * Section selectors are the DOM selectors defined per section in
 * tools/importer/page-templates.json (validated against cleaned.html):
 *   #main-content > div.__block_1.container ... div.__block_8.container
 *
 * NOTE: div.__block_3.container is an empty spacer and is intentionally NOT
 * listed as a section in the template, so no break/metadata is emitted for it.
 */

const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const template = payload && payload.template;
    const sections = template && Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) return;

    // Reverse order so DOM inserts don't invalidate subsequent section lookups.
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      if (!section || !section.selector) continue;

      const sectionEl = element.querySelector(section.selector);
      if (!sectionEl) continue;

      // Append Section Metadata block after the section when a style is defined.
      if (section.style) {
        const block = WebImporter.Blocks.createBlock(payload.document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(block);
      }

      // Insert a section break before every section except the first.
      if (i > 0) {
        const hr = payload.document.createElement('hr');
        sectionEl.before(hr);
      }
    }
  }
}
