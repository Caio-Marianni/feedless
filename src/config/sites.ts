/**
 * Central place for site selectors. These sites change their markup often,
 * so keeping the selectors here makes maintenance a single-file edit.
 */
export const SELECTORS = {
  youtube: {
    hide: [
      // Home feed section wrapping a Shorts shelf. Safe because each home
      // section holds a single shelf. (Do NOT use ytd-item-section-renderer
      // here: on the search page that element wraps ALL results, so hiding it
      // blanks the whole page.)
      "ytd-rich-section-renderer:has(ytm-shorts-lockup-view-model)",
      // The Shorts carousel itself — this is what hides the shelf on search /
      // subscriptions without touching the surrounding results.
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
  // YouTube display/banner ads (NOT the in-video ad — that needs a scriptlet,
  // see content/youtube-block-ads.ts). Controlled by the adblock toggle.
  youtubeAds: {
    hide: [
      // Banner across the very top of the home page.
      "#masthead-ad",
      // In-feed ad cards on home / search / subscriptions.
      "ytd-ad-slot-renderer",
      "ytd-in-feed-ad-layout-renderer",
      "ytd-rich-item-renderer:has(ytd-ad-slot-renderer)",
      // Promoted video results.
      "ytd-promoted-sparkles-web-renderer",
      "ytd-promoted-video-renderer",
      "ytd-display-ad-renderer",
      // Companion / sidebar ads next to the watch player (the "Saiba mais" card).
      "ytd-companion-slot-renderer",
      "#player-ads",
      // Promo banners inside playlists / channels.
      "ytd-banner-promo-renderer",
      "ytd-statement-banner-renderer"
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
