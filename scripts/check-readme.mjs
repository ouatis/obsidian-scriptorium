#!/usr/bin/env node
// Guards the compatibility promises the READMEs make by hand: the Obsidian
// version badge, the in-app install link and the community directory link.
// All are plain text, so they drift silently whenever manifest.json changes;
// this turns that drift into a failing build instead of a stale promise.
// The directory spells theme URLs in lower case and answers any other spelling
// with a "Theme Not Found" page served as HTTP 200, so only an exact match counts.
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");

const manifest = JSON.parse(read("manifest.json"));
const min = manifest.minAppVersion;
const install = manifest.id
  ? `obsidian://show-plugin?id=${manifest.id}`
  : `obsidian://show-theme?name=${encodeURIComponent(manifest.name)}`;
const badge = `badge/Obsidian-${min}%2B-`;
const directory = manifest.id
  ? `https://community.obsidian.md/plugins/${manifest.id}`
  : `https://community.obsidian.md/themes/${manifest.name.toLowerCase()}`;

const problems = [];
for (const name of ["README.md", "README.zh-CN.md", "README.ja.md"]) {
  const text = read(name);
  if (!text.includes(badge)) {
    problems.push(`${name}: the version badge should read Obsidian ${min}+ (missing "${badge}")`);
  }
  if (!text.includes(install)) {
    problems.push(`${name}: the install link should be ${install}`);
  }
  const links = text.match(/https:\/\/community\.obsidian\.md\/(?:plugins|themes)\/[^\s"'<>)]+/g) ?? [];
  const wrong = [...new Set(links.filter((link) => link !== directory))];
  if (links.length === 0 || wrong.length > 0) {
    const found = wrong.length > 0 ? ` (found ${wrong.join(", ")})` : " (found none)";
    problems.push(`${name}: every directory link should be ${directory}${found}`);
  }
}

if (problems.length > 0) {
  console.error(`readme badges: ${problems.join("; ")}`);
  process.exit(1);
}
console.log(`readme badges: Obsidian ${min}+, ${install} and ${directory} in all three READMEs`);
