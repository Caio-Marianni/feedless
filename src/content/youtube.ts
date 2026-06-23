import { SELECTORS } from "../config/sites";
import { loadSettings, onSettingsChanged } from "../storage/settings";
import { defaultSettings, type Settings } from "../types/settings";
import { createHider } from "./style-hider";
import { onUrlChange } from "./spa";

const hider = createHider("feedless-youtube", SELECTORS.youtube.hide);
const adHider = createHider("feedless-youtube-ads", SELECTORS.youtubeAds.hide);
let current: Settings = defaultSettings;

// The MAIN-world ad-pruning script (youtube-block-ads.ts) reads this attribute
// to know whether to strip in-video ads. It cannot read storage itself.
function syncVideoAdBlocking(): void {
  document.documentElement.setAttribute(
    "data-feedless-block-video-ads",
    current.youtube.blockVideoAds ? "1" : "0"
  );
}

function redirectShortToWatch(): void {
  const match = location.pathname.match(/^\/shorts\/([^/?#]+)/);
  if (!match) return;
  location.replace(`https://www.youtube.com/watch?v=${match[1]}`);
}

function apply(): void {
  syncVideoAdBlocking();

  // Banner/display ads are tied to the ad-block toggle, independent of Shorts.
  if (current.adblock.enabled) {
    adHider.enable();
  } else {
    adHider.disable();
  }

  if (!current.youtube.enabled) {
    hider.disable();
    return;
  }
  hider.enable();
  if (current.youtube.redirectShortsToWatch) {
    redirectShortToWatch();
  }
}

// Set defaults early (before settings load) so the very first player response
// is already pruned and there is no flash of Shorts/ads.
syncVideoAdBlocking();
hider.enable();
adHider.enable();

async function init(): Promise<void> {
  current = await loadSettings();
  apply();
  onSettingsChanged((settings) => {
    current = settings;
    apply();
  });
  onUrlChange(apply);
}

void init();
