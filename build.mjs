import { build, context } from "esbuild";
import { cp, mkdir, rm } from "node:fs/promises";

const OUTDIR = "dist";
const watch = process.argv.includes("--watch");

/** Each content script / background / popup is bundled as a standalone IIFE. */
const buildOptions = {
  entryPoints: {
    "background/index": "src/background/index.ts",
    "content/youtube": "src/content/youtube.ts",
    "content/youtube-block-ads": "src/content/youtube-block-ads.ts",
    "content/instagram": "src/content/instagram.ts",
    "content/adblock": "src/content/adblock-cosmetics.ts",
    "popup/popup": "src/popup/popup.ts"
  },
  outdir: OUTDIR,
  bundle: true,
  format: "iife",
  target: "firefox121",
  logLevel: "info"
};

async function copyStatic() {
  await mkdir(`${OUTDIR}/popup`, { recursive: true });
  await cp("src/manifest.json", `${OUTDIR}/manifest.json`);
  await cp("src/popup/popup.html", `${OUTDIR}/popup/popup.html`);
  await cp("src/popup/popup.css", `${OUTDIR}/popup/popup.css`);
  await cp("icons", `${OUTDIR}/icons`, { recursive: true });
}

await rm(OUTDIR, { recursive: true, force: true });
await mkdir(OUTDIR, { recursive: true });

if (watch) {
  const ctx = await context(buildOptions);
  await ctx.rebuild();
  await copyStatic();
  await ctx.watch();
  console.log("Feedless: watching for changes...");
} else {
  await build(buildOptions);
  await copyStatic();
  console.log("Feedless: build complete -> dist/");
}
