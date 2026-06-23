import { SELECTORS } from "../config/sites";
import { loadSettings, onSettingsChanged } from "../storage/settings";
import { defaultSettings, type Settings } from "../types/settings";
import { createHider } from "./style-hider";
import { onUrlChange } from "./spa";

const hider = createHider("feedless-instagram", SELECTORS.instagram.hide);
let current: Settings = defaultSettings;

/** Block the Reels feed (/reels/) but keep single shared reels (/reel/<id>). */
function redirectReelsToHome(): void {
  if (/^\/reels\//.test(location.pathname)) {
    location.replace("https://www.instagram.com/");
  }
}

function apply(): void {
  if (!current.instagram.enabled) {
    hider.disable();
    return;
  }
  hider.enable();
  if (current.instagram.blockReelsFeed) {
    redirectReelsToHome();
  }
}

// Hide early to avoid a flash; reconciled with real settings in init().
hider.enable();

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
