/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: institut.roche.com site-wide cleanup.
 *
 * All selectors are validated against migration-work/cleaned.html.
 *
 * NOTE: `footer._buttons` elements appear INSIDE content blocks (e.g. line 441,
 * 473 of cleaned.html) as authorable call-to-action buttons. They must NOT be
 * removed. Only the site footer `footer#main-footer` is non-authorable chrome.
 */

const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Cookie consent / OneTrust (cleaned.html line 766, 742) - blocks/overlays authoring
    WebImporter.DOMUtils.remove(element, [
      '#onetrust-consent-sdk', // line 766: OneTrust consent SDK container
      '#ot-sdk-btn', // line 742: "Cookie Preferences" trigger button
    ]);

    // Ajax search widgets and their dialog / hidden data (cleaned.html lines 36, 335, 339, 753)
    WebImporter.DOMUtils.remove(element, [
      'div.dialog-container.main-search', // line 335: search dialog wrapping ajaxsearchpro1_2
      '.ajaxsearchpro', // lines 36, 339: ajax search pro widget instances
      '#asp_hidden_data', // line 753: ajax search pro hidden data / svg filters
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Non-authorable site chrome (cleaned.html lines 2, 645)
    WebImporter.DOMUtils.remove(element, [
      'header.sticky.search_on_slide', // line 2: site header + nav + first search widget
      'footer#main-footer', // line 645: site footer (NOT the in-block footer._buttons CTAs)
    ]);

    // Accessibility live regions (cleaned.html lines 761-765)
    WebImporter.DOMUtils.remove(element, [
      '#a11y-speak-intro-text', // line 761
      '#a11y-speak-assertive', // line 762
      '#a11y-speak-polite', // line 764
    ]);

    // Leftover non-authorable elements (cleaned.html lines 757-760, 1030)
    WebImporter.DOMUtils.remove(element, [
      'link', // lines 757-760: plugin stylesheet <link> tags
      'iframe', // line 1030: onetrust-text-resize iframe
      'noscript',
    ]);
  }
}
