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
    document.body.classList.replace("theme-light", "theme-dark");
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

check("sidebar active file uses medium weight and a 2px inset bar", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const active = await page.evaluate(() => {
    const style = getComputedStyle(document.getElementById("nav-active"));
    return { weight: style.fontWeight, shadow: style.boxShadow };
  });

  assert.equal(active.weight, "500", `sidebar active file weight should be 500, got ${active.weight}`);
  assert.match(active.shadow, /inset/, `sidebar active file should have an inset bar, got ${active.shadow}`);
  assert.match(active.shadow, /2px/, `sidebar active file inset bar should be 2px, got ${active.shadow}`);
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
    document.body.classList.replace("theme-light", "theme-dark");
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

check("Properties blend into paper with flat pills and tabular-nums values", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const props = await page.evaluate(() => {
    const container = getComputedStyle(document.getElementById("props-container"));
    const value = getComputedStyle(document.getElementById("props-value"));
    const pill = getComputedStyle(document.getElementById("props-pill"));
    return {
      containerBg: container.backgroundColor,
      containerBottomWidth: container.borderBottomWidth,
      valueNumeric: value.fontVariantNumeric,
      pillShadow: pill.boxShadow,
      pillBorderWidth: pill.borderTopWidth,
      pillBorderColor: pill.borderTopColor,
    };
  });

  assert.equal(props.containerBg, "rgba(0, 0, 0, 0)", `Properties container should stay transparent, got ${props.containerBg}`);
  assert.equal(props.containerBottomWidth, "1px", `Properties bottom rule should be 1px, got ${props.containerBottomWidth}`);
  assert.match(props.valueNumeric, /tabular-nums/, `Properties values should use tabular-nums, got ${props.valueNumeric}`);
  assert.equal(props.pillShadow, "none", `Properties pills should stay flat, got ${props.pillShadow}`);
  assert.equal(props.pillBorderWidth, "1px", `Properties pills should reserve 1px border to prevent hover shift, got ${props.pillBorderWidth}`);
  assert.equal(props.pillBorderColor, "rgba(0, 0, 0, 0)", `Properties pills should stay borderless at rest, got ${props.pillBorderColor}`);
  await ctx.close();
});

check("Bases, PDF viewer, Canvas controls, and Mobile navbar stay flat on warm paper", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const desktop = await page.evaluate(() => {
    const basesCell = getComputedStyle(document.getElementById("bases-cell"));
    const basesCard = getComputedStyle(document.getElementById("bases-card"));
    const pdfToolbar = getComputedStyle(document.getElementById("pdf-toolbar"));
    const pdfPageInput = getComputedStyle(document.getElementById("pdf-page-input"));
    const canvasControls = getComputedStyle(document.getElementById("canvas-controls"));
    return {
      basesNumeric: basesCell.fontVariantNumeric,
      basesCardShadow: basesCard.boxShadow,
      basesCardBorder: basesCard.borderTopWidth,
      pdfToolbarShadow: pdfToolbar.boxShadow,
      pdfToolbarBorder: pdfToolbar.borderBottomWidth,
      pdfNumeric: pdfPageInput.fontVariantNumeric,
      canvasControlsBorder: canvasControls.borderTopWidth,
    };
  });

  assert.match(desktop.basesNumeric, /tabular-nums/, `Bases cells should use tabular-nums, got ${desktop.basesNumeric}`);
  assert.equal(desktop.basesCardShadow, "none", `Bases cards should stay flat, got ${desktop.basesCardShadow}`);
  assert.equal(desktop.basesCardBorder, "1px", `Bases cards should have 1px border, got ${desktop.basesCardBorder}`);
  assert.equal(desktop.pdfToolbarShadow, "none", `PDF toolbar should stay flat, got ${desktop.pdfToolbarShadow}`);
  assert.equal(desktop.pdfToolbarBorder, "1px", `PDF toolbar should have 1px bottom rule, got ${desktop.pdfToolbarBorder}`);
  assert.match(desktop.pdfNumeric, /tabular-nums/, `PDF page input should use tabular-nums, got ${desktop.pdfNumeric}`);
  assert.equal(desktop.canvasControlsBorder, "1px", `Canvas controls should have 1px border, got ${desktop.canvasControlsBorder}`);

  await page.evaluate(() => {
    document.body.classList.add("is-mobile");
  });
  const mobile = await page.evaluate(() => {
    const nav = getComputedStyle(document.getElementById("mobile-navbar"));
    return {
      shadow: nav.boxShadow,
      borderTop: nav.borderTopWidth,
    };
  });
  assert.equal(mobile.shadow, "none", `Mobile navbar should stay flat, got ${mobile.shadow}`);
  assert.equal(mobile.borderTop, "1px", `Mobile navbar should have 1px top border, got ${mobile.borderTop}`);
  await ctx.close();
});

check("title rules are drawn in ink, never in the accent", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });
  await page.evaluate(() => {
    const gap = document.createElement("p");
    gap.textContent = "An epigraph keeps the first heading apart from the note title.";
    document.querySelector(".inline-title").after(gap);
    const editor = document.createElement("div");
    editor.className = "markdown-source-view mod-cm6";
    editor.innerHTML = '<div class="cm-line HyperMD-header HyperMD-header-1" id="live-h1">Live Preview heading</div>';
    document.getElementById("reading-paper").after(editor);
  });

  for (const theme of ["theme-light", "theme-dark"]) {
    const rules = await page.evaluate((name) => {
      document.body.classList.remove("theme-light", "theme-dark");
      document.body.classList.add(name);
      const probe = document.createElement("span");
      document.getElementById("reading-paper").append(probe);
      const resolve = (token) => {
        probe.style.color = `var(${token})`;
        return getComputedStyle(probe).color;
      };
      const firstStop = (el) => {
        const image = getComputedStyle(el).backgroundImage;
        const match = image.match(/^linear-gradient\(90deg, ((?:rgb|color)\([^)]*\))/);
        return match ? match[1] : image;
      };
      const out = {
        inkStrong: resolve("--scrip-ink-strong"),
        inkFaint: resolve("--scrip-ink-faint"),
        accent: resolve("--interactive-accent"),
        title: firstStop(document.querySelector(".inline-title")),
        h1: firstStop(document.querySelector("#reading-paper h1")),
        liveH1: firstStop(document.getElementById("live-h1")),
      };
      probe.remove();
      return out;
    }, theme);

    assert.equal(rules.title, rules.inkStrong, `${theme}: the note title rule should start in --scrip-ink-strong ${rules.inkStrong}, got ${rules.title}`);
    assert.equal(rules.h1, rules.inkFaint, `${theme}: the H1 rule should start in --scrip-ink-faint ${rules.inkFaint}, got ${rules.h1}`);
    assert.equal(rules.liveH1, rules.inkFaint, `${theme}: the Live Preview H1 rule should start in --scrip-ink-faint ${rules.inkFaint}, got ${rules.liveH1}`);
    assert.notEqual(rules.title, rules.accent, `${theme}: the note title rule should not use the accent`);
    assert.notEqual(rules.h1, rules.accent, `${theme}: the H1 rule should not use the accent`);
  }
  await ctx.close();
});

check("Style Settings controls (--file-line-width and --scrip-line-height-prose) drive reading view", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const initial = await page.evaluate(() => {
    const paper = document.getElementById("reading-paper");
    const p = document.getElementById("prose-p");
    const bodyCs = getComputedStyle(document.body);
    const pCs = getComputedStyle(p);
    const em = parseFloat(getComputedStyle(paper).fontSize);
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const vw = window.innerWidth / 100;
    const gutter = Math.min(Math.max(3.2 * rem, 6 * vw), 5.2 * rem);
    return {
      fileLineWidth: bodyCs.getPropertyValue("--file-line-width").trim(),
      paperWidth: paper.getBoundingClientRect().width,
      expectedPaper: Math.min(40 * em + gutter, 100 * vw - 4 * rem),
      ratio: parseFloat(pCs.lineHeight) / parseFloat(pCs.fontSize),
    };
  });

  assert.equal(initial.fileLineWidth, "40em", `default --file-line-width should be 40em, got "${initial.fileLineWidth}"`);
  assert.ok(
    Math.abs(initial.paperWidth - initial.expectedPaper) < 1,
    `default reading paper should be 40em plus the gutter (${initial.expectedPaper.toFixed(1)}px), got ${initial.paperWidth.toFixed(1)}px`,
  );
  assert.ok(Math.abs(initial.ratio - 1.8) < 0.05, `default reading prose line-height ratio should be ~1.8, got ${initial.ratio.toFixed(2)}`);

  const narrow = await page.evaluate(() => {
    document.body.style.setProperty("--file-line-width", "30em");
    document.body.style.setProperty("--scrip-line-height-prose", "1.5");
    const paper = document.getElementById("reading-paper");
    const pCs = getComputedStyle(document.getElementById("prose-p"));
    return {
      paperWidth: paper.getBoundingClientRect().width,
      ratio: parseFloat(pCs.lineHeight) / parseFloat(pCs.fontSize),
    };
  });

  assert.ok(
    narrow.paperWidth < initial.paperWidth - 100,
    `setting --file-line-width to 30em should narrow reading paper (${narrow.paperWidth.toFixed(1)}px vs ${initial.paperWidth.toFixed(1)}px)`,
  );
  assert.ok(
    Math.abs(narrow.ratio - 1.58) < 0.05,
    `setting --scrip-line-height-prose to 1.5 should move reading line-height to ~1.58, got ${narrow.ratio.toFixed(2)}`,
  );

  const wide = await page.evaluate(() => {
    document.body.style.setProperty("--file-line-width", "56em");
    document.body.style.setProperty("--scrip-line-height-prose", "2");
    const paper = document.getElementById("reading-paper");
    const pCs = getComputedStyle(document.getElementById("prose-p"));
    return {
      paperWidth: paper.getBoundingClientRect().width,
      ratio: parseFloat(pCs.lineHeight) / parseFloat(pCs.fontSize),
    };
  });

  assert.ok(
    wide.paperWidth > initial.paperWidth + 150,
    `setting --file-line-width to 56em should widen reading paper beyond 75ch cap (${wide.paperWidth.toFixed(1)}px vs ${initial.paperWidth.toFixed(1)}px)`,
  );
  assert.ok(
    Math.abs(wide.ratio - 2.08) < 0.05,
    `setting --scrip-line-height-prose to 2 should move reading line-height to ~2.08, got ${wide.ratio.toFixed(2)}`,
  );
  await ctx.close();
});

const APP_CSS_TOKENS = [
  "--file-line-width",
  "--line-height-normal",
  "--radius-xl",
  "--shadow-s",
  "--shadow-l",
  "--input-shadow",
  "--input-shadow-hover",
];

check("theme values win over app.css for the variables both declare", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  for (const theme of ["theme-light", "theme-dark"]) {
    const { withApp, themeOnly } = await page.evaluate(({ name, tokens }) => {
      document.body.classList.remove("theme-light", "theme-dark");
      document.body.classList.add(name);
      const sheet = document.getElementById("app-css").sheet;
      const read = () => {
        const cs = getComputedStyle(document.getElementById("reading-paper"));
        return Object.fromEntries(tokens.map((token) => [token, cs.getPropertyValue(token).trim()]));
      };
      const withApp = read();
      sheet.disabled = true;
      const themeOnly = read();
      sheet.disabled = false;
      return { withApp, themeOnly };
    }, { name: theme, tokens: APP_CSS_TOKENS });

    for (const token of APP_CSS_TOKENS) {
      assert.ok(themeOnly[token], `${theme}: the theme should declare ${token}`);
      assert.equal(
        withApp[token],
        themeOnly[token],
        `${theme}: app.css overrides the theme's ${token} (theme "${themeOnly[token]}", with app.css "${withApp[token]}")`,
      );
    }
  }
  await ctx.close();
});

check("macOS and mobile keep Obsidian's flat input shadows", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const platforms = await page.evaluate(() => {
    const read = () => {
      const cs = getComputedStyle(document.body);
      return [cs.getPropertyValue("--input-shadow").trim(), cs.getPropertyValue("--input-shadow-hover").trim()];
    };
    const windows = read();
    document.body.classList.replace("mod-windows", "mod-macos");
    const macos = read();
    document.body.classList.replace("mod-macos", "mod-windows");
    document.body.classList.add("is-mobile");
    const mobile = read();
    return { windows, macos, mobile };
  });

  assert.notEqual(platforms.windows[0], "none", "desktop buttons should carry the theme's tactile shadow");
  assert.deepEqual(platforms.macos, ["none", "none"], `macOS input shadows should stay none, got ${platforms.macos.join(" | ")}`);
  assert.deepEqual(platforms.mobile, ["none", "none"], `mobile input shadows should stay none, got ${platforms.mobile.join(" | ")}`);
  await ctx.close();
});

function parseColor(value) {
  let m = value.match(/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)$/);
  if (m) return { rgb: [m[1], m[2], m[3]].map(Number), alpha: m[4] === undefined ? 1 : Number(m[4]) };
  m = value.match(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)$/);
  if (m) return { rgb: [m[1], m[2], m[3]].map((v) => Number(v) * 255), alpha: m[4] === undefined ? 1 : Number(m[4]) };
  throw new Error(`cannot parse color "${value}"`);
}

function contrastRatio(a, b) {
  const luminance = ({ rgb }) => {
    const [r, g, bl] = rgb.map((v) => {
      const c = v / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

check("a hovered button keeps its text at AA contrast", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  for (const theme of ["theme-light", "theme-dark"]) {
    const pair = await page.evaluate((name) => {
      document.body.classList.remove("theme-light", "theme-dark");
      document.body.classList.add(name);
      const probe = document.createElement("span");
      document.body.append(probe);
      probe.style.color = "var(--text-normal)";
      const text = getComputedStyle(probe).color;
      probe.style.color = "var(--interactive-hover)";
      const hover = getComputedStyle(probe).color;
      probe.remove();
      return { text, hover };
    }, theme);

    const text = parseColor(pair.text);
    const hover = parseColor(pair.hover);
    assert.equal(hover.alpha, 1, `${theme}: --interactive-hover should be opaque, got ${pair.hover}`);
    const ratio = contrastRatio(text, hover);
    assert.ok(
      ratio >= 4.5,
      `${theme}: button text ${pair.text} on hover background ${pair.hover} is ${ratio.toFixed(2)}:1, below 4.5:1`,
    );
  }
  await ctx.close();
});

check("font smoothing activates in dark mode only and editor avoids optimizeLegibility", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const read = () =>
    page.evaluate(() => {
      const preview = getComputedStyle(document.getElementById("reading-paper"));
      const source = getComputedStyle(document.getElementById("source-view"));
      const table = getComputedStyle(document.getElementById("data-table"));
      return {
        previewSmoothing: preview.webkitFontSmoothing,
        sourceSmoothing: source.webkitFontSmoothing,
        previewRendering: preview.textRendering,
        sourceRendering: source.textRendering,
        previewFeatures: preview.fontFeatureSettings,
        sourceFeatures: source.fontFeatureSettings,
        tableNumeric: table.fontVariantNumeric,
      };
    });

  const light = await read();
  assert.notEqual(light.previewSmoothing, "antialiased", `light reading view should keep native smoothing, got "${light.previewSmoothing}"`);
  assert.notEqual(light.sourceSmoothing, "antialiased", `light source view should keep native smoothing, got "${light.sourceSmoothing}"`);
  assert.equal(light.previewRendering, "optimizelegibility", `reading view should keep optimizeLegibility, got "${light.previewRendering}"`);
  assert.notEqual(light.sourceRendering, "optimizelegibility", `CodeMirror source view should avoid optimizeLegibility, got "${light.sourceRendering}"`);
  assert.equal(light.previewFeatures, "normal", `reading view should use high-level font-variant instead of raw font-feature-settings, got "${light.previewFeatures}"`);
  assert.equal(light.sourceFeatures, "normal", `source view should use high-level font-variant instead of raw font-feature-settings, got "${light.sourceFeatures}"`);
  assert.equal(light.tableNumeric, "tabular-nums", `data table should preserve tabular-nums, got "${light.tableNumeric}"`);

  await page.evaluate(() => {
    document.body.classList.replace("theme-light", "theme-dark");
  });
  const dark = await read();
  assert.equal(dark.previewSmoothing, "antialiased", `dark reading view should use antialiased smoothing, got "${dark.previewSmoothing}"`);
  assert.equal(dark.sourceSmoothing, "antialiased", `dark source view should use antialiased smoothing, got "${dark.sourceSmoothing}"`);
  await ctx.close();
});

check("font stacks stay strictly IBM Plex plus standard generics and code uses slashed-zero", async (browser) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(fixtureUrl, { waitUntil: "load" });

  const info = await page.evaluate(() => {
    const bodyCs = getComputedStyle(document.body);
    const preCs = getComputedStyle(document.querySelector("#reading-paper pre"));
    return {
      cjkStack: bodyCs.getPropertyValue("--scrip-font-cjk-stack").trim(),
      headingStack: bodyCs.getPropertyValue("--scrip-font-heading-stack").trim(),
      monoStack: bodyCs.getPropertyValue("--scrip-font-mono-stack").trim(),
      preNumeric: preCs.fontVariantNumeric,
    };
  });

  assert.equal(
    info.cjkStack,
    '"IBM Plex Sans", "IBM Plex Sans SC", "IBM Plex Sans JP", system-ui, sans-serif',
    `unexpected body font stack: ${info.cjkStack}`,
  );
  assert.equal(
    info.headingStack,
    '\'??\', "IBM Plex Serif", "IBM Plex Sans SC", "IBM Plex Sans JP", ui-serif, serif',
    `unexpected heading font stack: ${info.headingStack}`,
  );
  assert.equal(
    info.monoStack,
    '"IBM Plex Mono", ui-monospace, monospace',
    `unexpected mono font stack: ${info.monoStack}`,
  );
  assert.equal(info.preNumeric, "slashed-zero", `code block should enable slashed-zero, got "${info.preNumeric}"`);

  // Verify Obsidian Appearance font overrides lead UI, body, headings, and code,
  // while an explicit Style Settings / snippet heading stack can still lock headings.
  const overridden = await page.evaluate(() => {
    document.body.style.setProperty("--font-interface-override", '"Inter"');
    document.body.style.setProperty("--font-text-override", '"LXGW WenKai"');
    document.body.style.setProperty("--font-monospace-override", '"JetBrains Mono"');
    const first = {
      ui: getComputedStyle(document.getElementById("tab-active")).fontFamily,
      body: getComputedStyle(document.getElementById("prose-p")).fontFamily,
      title: getComputedStyle(document.querySelector("#reading-paper .inline-title")).fontFamily,
      h1: getComputedStyle(document.querySelector("#reading-paper h1")).fontFamily,
      code: getComputedStyle(document.querySelector("#reading-paper pre")).fontFamily,
    };
    document.body.style.setProperty(
      "--scrip-font-heading-stack",
      '"IBM Plex Serif", "IBM Plex Sans SC", "IBM Plex Sans JP", ui-serif, serif',
    );
    const locked = {
      body: getComputedStyle(document.getElementById("prose-p")).fontFamily,
      h1: getComputedStyle(document.querySelector("#reading-paper h1")).fontFamily,
    };
    return { first, locked };
  });

  assert.match(overridden.first.ui, /^"?Inter"?\s*,/, `interface override should lead UI font, got ${overridden.first.ui}`);
  assert.ok(overridden.first.body.startsWith('"LXGW WenKai"'), `text override should lead body font, got ${overridden.first.body}`);
  assert.ok(overridden.first.title.startsWith('"LXGW WenKai"'), `text override should lead inline title, got ${overridden.first.title}`);
  assert.ok(overridden.first.h1.startsWith('"LXGW WenKai"'), `text override should lead h1, got ${overridden.first.h1}`);
  assert.ok(overridden.first.code.startsWith('"JetBrains Mono"'), `mono override should lead code font, got ${overridden.first.code}`);
  assert.ok(overridden.locked.body.startsWith('"LXGW WenKai"'), `explicit heading lock should not change body, got ${overridden.locked.body}`);
  assert.ok(overridden.locked.h1.startsWith('"IBM Plex Serif"'), `explicit heading lock should win over text override, got ${overridden.locked.h1}`);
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
