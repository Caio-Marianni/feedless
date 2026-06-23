import browser from "webextension-polyfill";
import { defaultSettings, type Settings } from "../types/settings";

const KEY = "settings";

/** Merge stored values over defaults so new fields always have a value. */
function withDefaults(stored: Partial<Settings> | undefined): Settings {
  return {
    youtube: { ...defaultSettings.youtube, ...stored?.youtube },
    instagram: { ...defaultSettings.instagram, ...stored?.instagram },
    adblock: { ...defaultSettings.adblock, ...stored?.adblock }
  };
}

export async function loadSettings(): Promise<Settings> {
  const result = await browser.storage.sync.get(KEY);
  return withDefaults(result[KEY] as Partial<Settings> | undefined);
}

export async function saveSettings(settings: Settings): Promise<void> {
  await browser.storage.sync.set({ [KEY]: settings });
}

export function onSettingsChanged(callback: (settings: Settings) => void): void {
  browser.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync" || !changes[KEY]) return;
    callback(withDefaults(changes[KEY].newValue as Partial<Settings> | undefined));
  });
}
