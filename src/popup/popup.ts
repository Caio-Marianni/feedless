import { loadSettings, saveSettings } from "../storage/settings";
import type { Settings } from "../types/settings";

type Getter = (settings: Settings) => boolean;
type Setter = (settings: Settings, value: boolean) => void;

function bindToggle(id: string, get: Getter, set: Setter, settings: Settings): void {
  const input = document.getElementById(id);
  if (!(input instanceof HTMLInputElement)) return;

  input.checked = get(settings);
  input.addEventListener("change", () => {
    set(settings, input.checked);
    void saveSettings(settings);
  });
}

async function init(): Promise<void> {
  const settings = await loadSettings();

  bindToggle("yt-enabled", (s) => s.youtube.enabled, (s, v) => (s.youtube.enabled = v), settings);
  bindToggle("yt-redirect", (s) => s.youtube.redirectShortsToWatch, (s, v) => (s.youtube.redirectShortsToWatch = v), settings);
  bindToggle("yt-video-ads", (s) => s.youtube.blockVideoAds, (s, v) => (s.youtube.blockVideoAds = v), settings);
  bindToggle("ig-enabled", (s) => s.instagram.enabled, (s, v) => (s.instagram.enabled = v), settings);
  bindToggle("ig-block", (s) => s.instagram.blockReelsFeed, (s, v) => (s.instagram.blockReelsFeed = v), settings);
  bindToggle("ab-enabled", (s) => s.adblock.enabled, (s, v) => (s.adblock.enabled = v), settings);
}

void init();
