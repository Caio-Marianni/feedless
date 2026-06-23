import { injectCosmetics } from "@ghostery/adblocker-webextension-cosmetics";

// Hides ad/tracker elements. Rules come from the blocker in the background via
// sendMessage; if ad-block is off there, this simply does nothing. The second
// argument enables a MutationObserver so dynamically added ads are caught too.
injectCosmetics(window, true);
