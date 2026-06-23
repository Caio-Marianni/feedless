import { SELECTORS } from "../config/sites";
import { loadSettings, onSettingsChanged } from "../storage/settings";
import { defaultSettings, type Settings } from "../types/settings";
import { createHider } from "./style-hider";
import { onUrlChange } from "./spa";

const hider = createHider("feedless-youtube", SELECTORS.youtube.hide);
let current: Settings = defaultSettings;

function redirectShortToWatch(): void {
  const match = location.pathname.match(/^\/shorts\/([^/?#]+)/);
  if (!match) return;
  location.replace(`https://www.youtube.com/watch?v=${match[1]}`);
}

function apply(): void {
  if (!current.youtube.enabled) {
    hider.disable();
    return;
  }
  hider.enable();
  if (current.youtube.redirectShortsToWatch) {
    redirectShortToWatch();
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
