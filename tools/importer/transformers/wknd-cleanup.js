/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND site-wide cleanup.
 *
 * Removes non-authorable chrome (header/footer experience fragments, mobile
 * navigation, tracking iframes) and script/style/link remnants so that the
 * import only contains page-level authorable content.
 *
 * All selectors verified against migration-work/cleaned.html:
 *  - header.cmp-experiencefragment--header        (line 5)
 *  - footer.cmp-experiencefragment--footer        (line 471)
 *  - iframe#destination_publishing_iframe_wkndsite_0 / .aamIframeLoaded (line 566)
 *  - #toggleNav                                   (line 568)
 *  - #mobileNav / .cmp-navigation--mobile         (line 574)
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove tracking iframe and mobile nav chrome before block parsing so
    // they cannot interfere with block selector matching.
    WebImporter.DOMUtils.remove(element, [
      'iframe#destination_publishing_iframe_wkndsite_0',
      'iframe.aamIframeLoaded',
      '#toggleNav',
      '#mobileNav',
      '.cmp-navigation--mobile',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove non-authorable site chrome (global header + footer experience
    // fragments) and any leftover script/style/link/noscript/iframe nodes.
    WebImporter.DOMUtils.remove(element, [
      'header.cmp-experiencefragment--header',
      '.cmp-experiencefragment--header',
      'footer.cmp-experiencefragment--footer',
      '.cmp-experiencefragment--footer',
      'script',
      'style',
      'noscript',
      'link',
      'iframe',
    ]);
  }
}
