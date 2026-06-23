import browser from "webextension-polyfill";

const DATA_KEY = "adblockEngine";
const TIME_KEY = "adblockEngineUpdatedAt";
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

/**
 * Caching contract for the Ghostery engine, backed by browser.storage.local.
 * `read` rejects when the cache is missing or stale, which makes the blocker
 * rebuild from fresh filter lists.
 */
export const engineCaching = {
  path: DATA_KEY,
  async read(path: string): Promise<Uint8Array> {
    const stored = await browser.storage.local.get([path, TIME_KEY]);
    const data = stored[path] as Uint8Array | undefined;
    const updatedAt = stored[TIME_KEY] as number | undefined;
    if (!data || !updatedAt || Date.now() - updatedAt > MAX_AGE_MS) {
      throw new Error("adblock engine cache missing or stale");
    }
    return data;
  },
  async write(path: string, buffer: Uint8Array): Promise<void> {
    await browser.storage.local.set({ [path]: buffer, [TIME_KEY]: Date.now() });
  }
};
