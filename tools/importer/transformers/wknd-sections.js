/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND section breaks and section-metadata.
 * Selectors from captured DOM of https://wknd.site/
 * Template has 4 sections, none with styles — only section breaks needed.
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.after) {
    const { document } = payload;
    const sections = payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;

    // Process sections in reverse order to preserve DOM positions
    const resolvedSections = [];
    for (const section of sections) {
      const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
      let el = null;
      for (const sel of selectors) {
        el = element.querySelector(sel);
        if (el) break;
      }
      if (el) {
        resolvedSections.push({ section, el });
      }
    }

    // Insert section breaks and metadata in reverse order
    for (let i = resolvedSections.length - 1; i >= 0; i--) {
      const { section, el } = resolvedSections[i];

      // Add section-metadata block if section has a style
      if (section.style) {
        const metaBlock = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        el.after(metaBlock);
      }

      // Add section break (<hr>) before each section except the first
      if (i > 0) {
        const hr = document.createElement('hr');
        el.before(hr);
      }
    }
  }
}
