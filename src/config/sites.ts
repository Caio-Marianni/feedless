/**
 * Central place for site selectors. These sites change their markup often,
 * so keeping the selectors here makes maintenance a single-file edit.
 */
export const SELECTORS = {
  youtube: {
    hide: [
      // Whole section wrapping a Shorts shelf (home, search, subscriptions).
      // Hiding the section avoids an empty box with a leftover "Shorts" title.
      "ytd-item-section-renderer:has(ytm-shorts-lockup-view-model)",
      "ytd-rich-section-renderer:has(ytm-shorts-lockup-view-model)",
      // The Shorts carousel itself (new lockup markup, late-2024+).
      "grid-shelf-view-model:has(ytm-shorts-lockup-view-model)",
      // Individual Shorts cards mixed into grids / search (new + old markup).
      "ytm-shorts-lockup-view-model",
      'ytd-rich-item-renderer:has(a[href^="/shorts/"])',
      // Old shelf markup, kept as fallback for older YouTube clients.
      "ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts])",
      "ytd-reel-shelf-renderer",
      // Shorts entry in the left sidebar (full and collapsed).
      'ytd-guide-entry-renderer:has(a[title="Shorts"])',
      'ytd-mini-guide-entry-renderer:has(a[title="Shorts"])'
    ]
  },
  instagram: {
    hide: [
      // "Reels" link in the left navigation AND the Reels tab on profile pages
      // (/username/reels/). The $= covers both since "/reels/" ends with "/reels/".
      'a[href$="/reels/"]',
      // Reels shelf injected into the home feed (data-testid set by Instagram's React).
      'div[data-testid="reels-tray"]',
      // Reels section header + shelf on the Explore page.
      'div[data-testid="explore-reels"]',
    ]
  }
} as const;
