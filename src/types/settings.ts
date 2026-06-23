export interface YouTubeSettings {
  enabled: boolean;
  redirectShortsToWatch: boolean;
  blockVideoAds: boolean;
}

export interface InstagramSettings {
  enabled: boolean;
  blockReelsFeed: boolean;
}

export interface AdblockSettings {
  enabled: boolean;
}

export interface Settings {
  youtube: YouTubeSettings;
  instagram: InstagramSettings;
  adblock: AdblockSettings;
}

export const defaultSettings: Settings = {
  youtube: { enabled: true, redirectShortsToWatch: true, blockVideoAds: true },
  instagram: { enabled: true, blockReelsFeed: true },
  adblock: { enabled: true }
};
