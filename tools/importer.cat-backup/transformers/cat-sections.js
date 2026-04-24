/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: cat.com sections.
 * Adds section breaks and section-metadata blocks based on template sections.
 * Selectors from captured DOM of https://www.cat.com/en_US.html
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.after) {
    const { template } = payload || {};
    const sections = template?.sections;
    if (!sections || sections.length < 2) return;

    // Process sections in reverse order to avoid offset issues
    const reversedSections = [...sections].reverse();

    reversedSections.forEach((section) => {
      // Find section element using selector(s)
      const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
      let sectionEl = null;
      for (const sel of selectors) {
        sectionEl = element.querySelector(sel);
        if (sectionEl) break;
      }

      if (!sectionEl) return;

      // Add section-metadata block if section has a style
      if (section.style) {
        const sectionMetadata = WebImporter.Blocks.createBlock(element.ownerDocument, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(sectionMetadata);
      }

      // Add section break (hr) before section (except for the first section)
      if (section.id !== sections[0].id) {
        const hr = element.ownerDocument.createElement('hr');
        sectionEl.before(hr);
      }
    });
  }
}
