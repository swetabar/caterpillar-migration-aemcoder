/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters.site site-wide cleanup.
 *
 * Removes non-authorable site chrome so the import contains only page-level
 * authorable content.
 *
 * All selectors verified against migration-work/cleaned.html:
 *   - a.skip-link                  (line 1)  "Skip to main content" utility link
 *   - .navbar                      (line 1)  top navigation bar (logo, mega menu, mobile toggle)
 *   - footer.footer                (line 98) site footer (logo, social icons, nav columns)
 *   - footer.inverse-footer        (line 98) same footer element (dark variant class)
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove the top navigation before block parsing so its inline content
    // (dropdown cards, mega menu) cannot be matched by any block selectors.
    WebImporter.DOMUtils.remove(element, [
      '.navbar',
      'a.skip-link',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove the site footer and any leftover non-authorable elements.
    WebImporter.DOMUtils.remove(element, [
      'footer.footer',
      'footer.inverse-footer',
      'footer',
      'script',
      'style',
      'noscript',
      'link',
      'iframe',
    ]);
  }
}
