/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-testimonial variant. Base block: tabs.
 * Source: https://www.wknd-trendsetters.site/ (testimonial tabs section)
 * Generated: 2026-04-27
 *
 * Target structure (from block library):
 *   Row 1: block name "tabs-testimonial" (added by createBlock)
 *   Row 2..N: 2 columns per tab:
 *     - Cell 1 (Tab Label): avatar image + name + role
 *     - Cell 2 (Tab Content): person image + name + role + quote
 *
 * Source DOM (validated against migration-work/block-context/tabs-testimonial/source.html):
 *   .tabs-wrapper                                 -> outer element
 *     > .tabs-content                             -> panels container
 *         > .tab-pane (multiple, one per tab)     -> tab panel
 *             img.cover-image                     -> person image
 *             .paragraph-xl > strong              -> name
 *             div (sibling of above)              -> role
 *             p.paragraph-xl                      -> quote
 *     > .tab-menu                                 -> tab buttons container
 *         > button.tab-menu-link (multiple)       -> tab label button
 *             .avatar img                         -> avatar image
 *             .paragraph-sm > strong              -> name
 *             .paragraph-sm (without strong)      -> role
 *
 * Tab labels and panels are matched by index (1st button -> 1st pane, etc.).
 * Handles variations: missing avatar/image, missing role.
 */
export default function parse(element, { document }) {
  // --- Extract tab panels and tab buttons from source DOM ---
  const tabPanes = Array.from(
    element.querySelectorAll(':scope > .tabs-content > .tab-pane, .tabs-content > .tab-pane'),
  );
  const tabButtons = Array.from(
    element.querySelectorAll(':scope > .tab-menu > button.tab-menu-link, .tab-menu > button.tab-menu-link'),
  );

  // --- Build cells array matching the block library 2-column table structure ---
  const cells = [];

  // Iterate each tab (match label button to panel by index)
  const tabCount = Math.max(tabPanes.length, tabButtons.length);
  for (let i = 0; i < tabCount; i += 1) {
    const pane = tabPanes[i];
    const button = tabButtons[i];

    // --- Tab Label cell (from tab menu button) ---
    const labelCell = document.createElement('div');
    if (button) {
      const avatarImg = button.querySelector('.avatar img, img');
      if (avatarImg) labelCell.append(avatarImg);

      // Collect label text divs BEFORE moving nodes (so we can identify the
      // role div as the one that doesn't contain the name strong).
      const labelTextDivs = Array.from(button.querySelectorAll('.paragraph-sm'));
      const roleDiv = labelTextDivs.find(
        (d) => !d.querySelector('strong') && d.textContent.trim().length > 0,
      );

      // Name (strong) inside the button, wrapped in a <p> for proper markdown
      const labelNameStrong = button.querySelector('strong');
      if (labelNameStrong) {
        const nameWrap = document.createElement('p');
        nameWrap.append(labelNameStrong.cloneNode(true));
        labelCell.append(nameWrap);
      }

      if (roleDiv) labelCell.append(roleDiv.cloneNode(true));
    }

    // --- Tab Content cell (from tab panel) ---
    const contentCell = document.createElement('div');
    if (pane) {
      const personImg = pane.querySelector('img.cover-image, img');
      if (personImg) contentCell.append(personImg);

      // Identify the role div BEFORE moving the name strong. The role div is
      // the sibling of the .paragraph-xl.utility-margin-bottom-0 (name wrapper)
      // and not a <p>.
      const nameContainer = pane.querySelector('.paragraph-xl.utility-margin-bottom-0');
      let roleEl = null;
      if (nameContainer && nameContainer.parentElement) {
        const siblings = Array.from(nameContainer.parentElement.children);
        const idx = siblings.indexOf(nameContainer);
        const candidate = siblings[idx + 1];
        if (candidate && candidate.tagName !== 'P' && candidate.textContent.trim().length > 0) {
          roleEl = candidate;
        }
      }

      // Name (strong) inside the panel, wrapped in a <p> for proper markdown
      const paneNameStrong = pane.querySelector('.paragraph-xl strong, strong');
      if (paneNameStrong) {
        const nameWrap = document.createElement('p');
        nameWrap.append(paneNameStrong.cloneNode(true));
        contentCell.append(nameWrap);
      }

      if (roleEl) contentCell.append(roleEl.cloneNode(true));

      // Quote paragraph
      const quote = pane.querySelector('p.paragraph-xl');
      if (quote) contentCell.append(quote);
    }

    cells.push([labelCell, contentCell]);
  }

  // --- Create block using exact variant name and replace the source element ---
  const block = WebImporter.Blocks.createBlock(document, {
    name: 'tabs-testimonial',
    cells,
  });
  element.replaceWith(block);
}
