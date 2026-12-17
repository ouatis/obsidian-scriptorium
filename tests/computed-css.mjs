import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixtureUrl = pathToFileURL(path.join(__dirname, "fixture.html")).href;

const checks = [];
function check(name, fn) {
  checks.push({ name, fn });
}

check("light & dark surface tokens resolve to warm paper and deep ink", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const lightBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  assert.equal(lightBg, "rgb(252, 248, 239)", `light body bg should be warm paper #fcf8ef, got ${lightBg}`);

  await page.evaluate(() => {
    document.documentElement.classList.replace("theme-light", "theme-dark");
  });
  const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  assert.equal(darkBg, "rgb(32, 28, 19)", `dark body bg should be deep ink #201c13, got ${darkBg}`);
  assert.notEqual(lightBg, darkBg);
  await ctx.close();
});

check("reading paper measure is bounded and prose line-height is 1.8", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const metrics = await page.evaluate(() => {
    const paper = document.getElementById("reading-paper");
    const p = document.getElementById("prose-p");
    const pCs = getComputedStyle(p);
    return {
      paperWidth: paper.getBoundingClientRect().width,
      fontSize: parseFloat(pCs.fontSize),
      lineHeight: parseFloat(pCs.lineHeight),
    };
  });

  assert.ok(
    metrics.paperWidth >= 450 && metrics.paperWidth <= 820,
    `reading paper width at 1280px should stay bounded (450–820px), got ${metrics.paperWidth.toFixed(1)}px`,
  );
  const ratio = metrics.lineHeight / metrics.fontSize;
  assert.ok(
    Math.abs(ratio - 1.8) < 0.05,
    `prose line-height ratio should be ~1.8, got ${ratio.toFixed(2)}`,
  );
  await ctx.close();
});

check("heading type scale is strictly monotonic (h1 > h2 > h3 > h4 > body)", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const sizes = await page.evaluate(() => {
    const read = (sel) => parseFloat(getComputedStyle(document.querySelector(sel)).fontSize);
    return {
      h1: read("#reading-paper h1"),
      h2: read("#reading-paper h2"),
      h3: read("#reading-paper h3"),
      h4: read("#reading-paper h4"),
      p: read("#prose-p"),
      h1Font: getComputedStyle(document.querySelector("#reading-paper h1")).fontFamily,
      pFont: getComputedStyle(document.getElementById("prose-p")).fontFamily,
    };
  });

  assert.ok(sizes.h1 > sizes.h2, `h1 (${sizes.h1}) must exceed h2 (${sizes.h2})`);
  assert.ok(sizes.h2 > sizes.h3, `h2 (${sizes.h2}) must exceed h3 (${sizes.h3})`);
  assert.ok(sizes.h3 > sizes.h4, `h3 (${sizes.h3}) must exceed h4 (${sizes.h4})`);
  assert.ok(sizes.h4 > sizes.p, `h4 (${sizes.h4}) must exceed body (${sizes.p})`);
  assert.match(sizes.h1Font, /serif/i, `heading stack should include serif, got ${sizes.h1Font}`);
  assert.match(sizes.pFont, /sans-serif/i, `body stack should include sans-serif, got ${sizes.pFont}`);
  await ctx.close();
});

check("horizontal tabs keep constant font-weight across inactive and active states", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const weights = await page.evaluate(() => ({
    inactive: getComputedStyle(document.querySelector("#tab-inactive .workspace-tab-header-inner-title")).fontWeight,
    active: getComputedStyle(document.querySelector("#tab-active .workspace-tab-header-inner-title")).fontWeight,
  }));

  assert.equal(weights.inactive, "500", `inactive tab title weight should be 500, got ${weights.inactive}`);
  assert.equal(
    weights.active,
    weights.inactive,
    `active tab title weight (${weights.active}) must match inactive (${weights.inactive})`,
  );
  await ctx.close();
});

check("tables use tabular-nums for numeric alignment", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const variant = await page.evaluate(
    () => getComputedStyle(document.getElementById("data-table")).fontVariantNumeric,
  );
  assert.match(variant, /tabular-nums/, `table should use tabular-nums, got ${variant}`);
  await ctx.close();
});

check("keyboard focus draws solid 2px accent focus ring", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  await page.keyboard.press("Tab");
  const focusStyle = await page.evaluate(() => {
    const el = document.activeElement;
    const cs = getComputedStyle(el);
    return {
      id: el?.id,
      outlineStyle: cs.outlineStyle,
      outlineWidth: cs.outlineWidth,
    };
  });

  assert.equal(focusStyle.id, "tab-inactive", `first Tab should focus #tab-inactive, got ${focusStyle.id}`);
  assert.equal(focusStyle.outlineStyle, "solid", `focus-visible outline should be solid, got ${focusStyle.outlineStyle}`);
  assert.equal(focusStyle.outlineWidth, "2px", `focus-visible outline should be 2px, got ${focusStyle.outlineWidth}`);
  await ctx.close();
});

check("prefers-reduced-motion collapses durations and strips geometric status-bar transitions", async (browser) => {
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const reduced = await page.evaluate(() => {
    const rootCs = getComputedStyle(document.documentElement);
    const barCs = getComputedStyle(document.getElementById("status-bar"));
    return {
      fast: rootCs.getPropertyValue("--duration-fast").trim(),
      moderate: rootCs.getPropertyValue("--duration-moderate").trim(),
      barTransition: barCs.transitionProperty,
    };
  });

  assert.ok(
    Math.abs(parseFloat(reduced.fast) - 0.01) < 1e-6 && reduced.fast.endsWith("ms"),
    `reduced --duration-fast should be 0.01ms, got ${reduced.fast}`,
  );
  assert.ok(
    Math.abs(parseFloat(reduced.moderate) - 0.01) < 1e-6 && reduced.moderate.endsWith("ms"),
    `reduced --duration-moderate should be 0.01ms, got ${reduced.moderate}`,
  );
  assert.doesNotMatch(
    reduced.barTransition,
    /max-width|padding-left/,
    `reduced status-bar should strip geometric transitions, got ${reduced.barTransition}`,
  );
  await ctx.close();
});

check("print media in dark theme switches Mermaid background to light paper", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });
  await page.evaluate(() => {
    document.documentElement.classList.replace("theme-light", "theme-dark");
  });
  await page.emulateMedia({ media: "print" });

  const printBg = await page.evaluate(() => {
    const probe = document.createElement("div");
    probe.style.backgroundColor = "var(--mermaid-background)";
    document.body.appendChild(probe);
    const bg = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return bg;
  });

  assert.equal(
    printBg,
    "rgb(254, 252, 246)",
    `print dark --mermaid-background should switch to light paper #fefcf6, got ${printBg}`,
  );
  await ctx.close();
});

const launchOptions = process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH }
  : {};
const browser = await chromium.launch(launchOptions);
let failed = 0;

try {
  for (const { name, fn } of checks) {
    try {
      await fn(browser);
      console.log(`✓ ${name}`);
    } catch (err) {
      failed += 1;
      console.error(`✗ ${name}`);
      console.error(`  ${err.message}`);
    }
  }
} finally {
  await browser.close();
}

if (failed > 0) {
  console.error(`\ntest:css: ${failed}/${checks.length} check(s) failed`);
  process.exit(1);
}
console.log(`\ntest:css: ${checks.length}/${checks.length} computed CSS checks passed`);
