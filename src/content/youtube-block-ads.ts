/**
 * In-video ad blocking via JSON pruning — the same technique uBlock Origin and
 * AdBlock use. YouTube's player asks /youtubei/v1/player for a JSON describing
 * the video AND its ads (fields `adPlacements`, `playerAds`, `adSlots`). If we
 * strip those fields before the player reads them, the player believes the
 * video has no ads and never plays them. The ad is never even fetched.
 *
 * This runs in the page's MAIN world (see manifest `world: "MAIN"`) so it can
 * patch the same JSON.parse / fetch the YouTube code uses. MAIN-world scripts
 * cannot touch browser.* storage, so the on/off state is read from a data
 * attribute that the isolated content script (youtube.ts) keeps in sync.
 *
 * PERFORMANCE: JSON.parse runs thousands of times per page on YouTube, so the
 * hot path must stay cheap — only `in` checks, no allocation, and the toggle /
 * mutation only run on the rare object that actually carries ad fields.
 */

const FLAG_ATTR = "data-feedless-block-video-ads";

// Minimal, allocation-free diagnostics: only touched on real player responses.
const debug = { installed: true, pruned: 0 };
(window as unknown as { __feedless?: typeof debug }).__feedless = debug;

/** Reads the live toggle so flipping it in the popup takes effect immediately. */
function enabled(): boolean {
  return document.documentElement.getAttribute(FLAG_ATTR) === "1";
}

function hasAdFields(obj: Record<string, unknown>): boolean {
  return "adPlacements" in obj || "adSlots" in obj || "playerAds" in obj;
}

/** Clear the client-side ad fields on a player-response-shaped object. */
function clearAds(obj: Record<string, unknown>): void {
  if (Array.isArray(obj.adPlacements)) obj.adPlacements = [];
  if (Array.isArray(obj.adSlots)) obj.adSlots = [];
  if ("playerAds" in obj) delete obj.playerAds;
  if ("adBreakHeartbeatParams" in obj) delete obj.adBreakHeartbeatParams;
  debug.pruned++;
}

/** Strip ad metadata if the value looks like a player response (incl. nested). */
function prune<T>(value: T): T {
  if (!value || typeof value !== "object") return value;
  const obj = value as Record<string, unknown>;

  if (hasAdFields(obj)) {
    if (enabled()) clearAds(obj);
    return value;
  }

  // Some endpoints wrap the player response under a `playerResponse` key.
  const nested = obj.playerResponse;
  if (nested && typeof nested === "object") {
    const inner = nested as Record<string, unknown>;
    if (hasAdFields(inner) && enabled()) clearAds(inner);
  }
  return value;
}

// 1. JSON.parse — covers XHR responseText and inline bootstrap data.
const originalParse = JSON.parse;
JSON.parse = function (text: string, reviver?: Parameters<typeof originalParse>[1]) {
  return prune(originalParse(text, reviver));
};

// 2. Response.prototype.json — covers fetch() to the player endpoint.
const originalJson = Response.prototype.json;
Response.prototype.json = function (this: Response): Promise<unknown> {
  return originalJson.call(this).then(prune);
};

// 3. ytInitialPlayerResponse — set inline on a cold watch-page load, before any
//    fetch happens. Intercept the assignment so the very first video is clean too.
let initialResponse: unknown;
try {
  Object.defineProperty(window, "ytInitialPlayerResponse", {
    configurable: true,
    get: () => initialResponse,
    set: (value) => {
      initialResponse = prune(value);
    }
  });
} catch {
  // Property already defined (script ran twice) — nothing to do.
}
