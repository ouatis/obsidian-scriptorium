#!/usr/bin/env node
/**
 * Captures deterministic light/dark visual specimens (desktop 1280px + mobile 390px)
 * of tests/fixture.html into artifacts/specimen/ (gitignored, uploaded as a CI artifact).
 *
 * Usage: node scripts/capture-specimen.mjs [outDir]
 */
import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const fixtureUrl = pathToFileURL(path.join(rootDir, "tests", "fixture.html")).href;
const outDir = path.resolve(rootDir, process.argv[2] ?? "artifacts/specimen");

const MATRIX = [
  { name: "scriptorium-light-1280", theme: "theme-light", mobile: false, width: 1280, height: 900 },
  { name: "scriptorium-dark-1280", theme: "theme-dark", mobile: false, width: 1280, height: 900 },
  { name: "scriptorium-light-390", theme: "theme-light", mobile: true, width: 390, height: 844 },
  { name: "scriptorium-dark-390", theme: "theme-dark", mobile: true, width: 390, height: 844 },
];

await mkdir(outDir, { recursive: true });

const launchOptions = process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH }
  : {};
const browser = await chromium.launch(launchOptions);
const summary = [];

try {
  for (const item of MATRIX) {
    const ctx = await browser.newContext({
      viewport: { width: item.width, height: item.height },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const page = await ctx.newPage();
    await page.goto(fixtureUrl, { waitUntil: "load" });
    await page.addStyleTag({
      content: "*, *::before, *::after { transition: none !important; animation: none !important; }",
    });
    await page.evaluate(
      ({ theme, mobile }) => {
        document.body.classList.remove("theme-light", "theme-dark", "is-mobile");
        document.body.classList.add(theme);
        if (mobile) document.body.classList.add("is-mobile");
      },
      { theme: item.theme, mobile: item.mobile },
    );
    await page.waitForTimeout(100);

    const pngPath = path.join(outDir, `${item.name}.png`);
    await page.screenshot({ path: pngPath, fullPage: true });
    const { size } = await stat(pngPath);

    const metrics = await page.evaluate(() => {
      const bodyCs = getComputedStyle(document.body);
      const paperCs = getComputedStyle(document.getElementById("reading-paper"));
      const sourceCs = getComputedStyle(document.getElementById("source-view"));
      const proseCs = getComputedStyle(document.getElementById("prose-p"));
      const link = document.querySelector("#prose-p a.internal-link");
      return {
        bodyBg: bodyCs.backgroundColor,
        paperBg: paperCs.backgroundColor,
        proseColor: proseCs.color,
        linkColor: link ? getComputedStyle(link).color : null,
        previewSmoothing: paperCs.webkitFontSmoothing,
        sourceSmoothing: sourceCs.webkitFontSmoothing,
        proseFontSize: proseCs.fontSize,
        proseLineHeight: proseCs.lineHeight,
      };
    });

    summary.push({
      name: item.name,
      theme: item.theme,
      viewport: `${item.width}x${item.height}`,
      bytes: size,
      ...metrics,
    });
    await ctx.close();
  }
} finally {
  await browser.close();
}

const summaryPath = path.join(outDir, "specimen-summary.json");
await writeFile(summaryPath, JSON.stringify({ capturedAt: new Date().toISOString(), shots: summary }, null, 2) + "\n");
const totalKb = Math.round(summary.reduce((acc, s) => acc + s.bytes, 0) / 1024);
console.log(`specimen: captured ${summary.length} PNGs (${totalKb} KB total) + summary in ${path.relative(rootDir, outDir)}`);
