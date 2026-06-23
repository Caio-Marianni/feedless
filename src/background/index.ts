import browser from "webextension-polyfill";
import { WebExtensionBlocker } from "@ghostery/adblocker-webextension";
import { loadSettings, saveSettings, onSettingsChanged } from "../storage/settings";
import { engineCaching } from "./engine-cache";

let blocker: WebExtensionBlocker | null = null;
let blocking = false;

async function getBlocker(): Promise<WebExtensionBlocker> {
  if (!blocker) {
    blocker = await WebExtensionBlocker.fromPrebuiltAdsAndTracking(fetch, engineCaching);
  }
  return blocker;
}

async function setBlocking(enabled: boolean): Promise<void> {
  if (enabled === blocking) return;
  const instance = await getBlocker();
  if (enabled) {
    instance.enableBlockingInBrowser(browser);
  } else {
    instance.disableBlockingInBrowser(browser);
  }
  blocking = enabled;
}

async function syncFromSettings(): Promise<void> {
  const settings = await loadSettings();
  await setBlocking(settings.adblock.enabled);
}

// Persist defaults on install so popup and content scripts read a full object.
browser.runtime.onInstalled.addListener(async () => {
  await saveSettings(await loadSettings());
});

// Apply ad-block toggle changes coming from the popup.
onSettingsChanged((settings) => {
  void setBlocking(settings.adblock.enabled);
});

// Run on every background (event page) load.
void syncFromSettings();
