/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND site cleanup.
 * Selectors from captured DOM of https://wknd.site/
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // Remove Adobe tracking iframe (found: iframe#destination_publishing_iframe_wkndsite_0)
    WebImporter.DOMUtils.remove(element, [
      'iframe[id^="destination_publishing"]',
    ]);
  }
  if (hookName === H.after) {
    // Remove non-authorable content from captured DOM:
    // - header.cmp-experiencefragment--header (experience fragment header with nav, logo, search, language)
    // - footer.cmp-experiencefragment--footer (experience fragment footer with logo, nav, social, copyright)
    // - div#mobileNav (mobile navigation overlay)
    // - div#toggleNav (mobile nav toggle button)
    // - noscript, link elements
    WebImporter.DOMUtils.remove(element, [
      'header.cmp-experiencefragment--header',
      'footer.cmp-experiencefragment--footer',
      '#mobileNav',
      '#toggleNav',
      'noscript',
      'link',
    ]);
  }
}
