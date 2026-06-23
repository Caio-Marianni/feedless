/**
 * Central place for site selectors. These sites change their markup often,
 * so keeping the selectors here makes maintenance a single-file edit.
 */
export const SELECTORS = {
  youtube: {
    hide: [
      // Shorts shelf on the home feed (whole section to avoid empty gaps).
      "ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts])",
      // Shorts shelf in subscriptions / search results.
      "ytd-reel-shelf-renderer",
      // Shorts entry in the left sidebar (full and collapsed).
      'ytd-guide-entry-renderer:has(a[title="Shorts"])',
      'ytd-mini-guide-entry-renderer:has(a[title="Shorts"])',
      // Individual Shorts cards mixed into grids.
      'ytd-rich-item-renderer:has(a[href^="/shorts/"])'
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
