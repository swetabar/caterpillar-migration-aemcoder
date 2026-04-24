/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: cat.com cleanup.
 * Selectors from captured DOM of https://www.cat.com/en_US.html
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // Remove cookie consent, chat widget, modals (from captured DOM)
    WebImporter.DOMUtils.remove(element, [
      '#onetrust-consent-sdk',
      '.onetrust-consent-sdk',
      '[class*="cookie"]',
      '.modal',
      '.skip-to-content',
      '.skip-search-crawl',
      '.floating-system-notification',
      '#google-legal--header',
      '#build-price-modal-productCards',
      '#dealer-price-info-modal',
      '#msrp-info-modal',
      '#msrp-pim-info-modal',
      '[id*="chatbot"]',
    ]);

    // Remove hidden input fields used by AEM authoring
    element.querySelectorAll('input[type="hidden"], input:not([type])').forEach((el) => el.remove());
  }

  if (hookName === H.after) {
    // Remove non-authorable content (header, footer, nav)
    WebImporter.DOMUtils.remove(element, [
      'header',
      'footer',
      '[role="banner"]',
      '[role="contentinfo"]',
      'nav',
      '.mega--nav',
      '.breadcrumb',
      'iframe',
      'link',
      'noscript',
      '#noiebannerSection',
      '#noiebanner',
      '.xf-content-height',
    ]);

    // Clean tracking/data attributes
    element.querySelectorAll('*').forEach((el) => {
      el.removeAttribute('data-track');
      el.removeAttribute('data-analytics');
      el.removeAttribute('onclick');
    });
  }
}
