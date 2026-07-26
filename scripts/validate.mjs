import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "index.html",
  "styles.css",
  "script.js",
  "assets/mark.svg",
  "assets/roman-clay-oxblood.png",
  "assets/roman-clay-emerald.png",
  "README.md",
  "CONTRIBUTING.md",
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  "GOVERNANCE.md",
  "LEGAL.md",
  "NOTICE.md",
  "SECURITY.md",
  "PRIVACY.md",
  "CODE_OF_CONDUCT.md",
  ".github/copilot-instructions.md",
  "docs/POSTING-KIT.md",
  "docs/MAINTAINER-RUNBOOK.md",
  "assets/dashboard-preview.png",
  "robots.txt",
  "sitemap.xml",
  "LICENSE",
];

const failures = [];

await Promise.all(
  requiredFiles.map(async (file) => {
    try {
      await access(file);
    } catch {
      failures.push(`Missing required file: ${file}`);
    }
  }),
);

const [html, css, javascript] = await Promise.all([
  readFile("index.html", "utf8"),
  readFile("styles.css", "utf8"),
  readFile("script.js", "utf8"),
]);

const requiredHtml = [
  ['lang="en"', "HTML language"],
  ['name="viewport"', "responsive viewport"],
  ['Content-Security-Policy', "content security policy"],
  ['rel="canonical"', "canonical page URL"],
  ['property="og:image"', "social preview image"],
  ['class="skip-link"', "keyboard skip link"],
  ['<h1 class="visually-hidden">', "page heading"],
  ['aria-label="An intentionally empty dashboard"', "dashboard accessible name"],
  ['aria-label="Project links"', "project navigation"],
  ["data-invitation", "repository invitation"],
  ['class="invitation-bloom"', "invitation bloom"],
];

for (const [needle, label] of requiredHtml) {
  if (!html.includes(needle)) failures.push(`Missing ${label}`);
}

const localAssetReferences = [...html.matchAll(/(?:src|href)="([^"#]+)"/g), ...css.matchAll(/url\("([^"]+)"\)/g)]
  .map((match) => match[1])
  .filter((reference) => !reference.startsWith("http"));

await Promise.all(
  localAssetReferences.map(async (reference) => {
    try {
      await access(reference);
    } catch {
      failures.push(`Broken local asset reference: ${reference}`);
    }
  }),
);

const externalRuntimeResources = [
  ...html.matchAll(/<(?:script|img)\b[^>]*\bsrc=["']https?:\/\//gi),
  ...html.matchAll(
    /<link\b(?=[^>]*\brel=["'](?:stylesheet|preload|icon)["'])[^>]*\bhref=["']https?:\/\//gi,
  ),
];

if (externalRuntimeResources.length > 0) {
  failures.push("Runtime HTML must not load third-party resources");
}
if (!css.includes("@media (prefers-reduced-motion: reduce)")) {
  failures.push("Missing reduced-motion treatment");
}
if (!javascript.includes('matchMedia("(pointer: fine)")')) {
  failures.push("Custom cursor must be limited to fine pointers");
}
if (!javascript.includes("HOLD_DURATION_MS = 5000")) {
  failures.push("Repository invitation must use the five-second hold");
}
if (!javascript.includes('addEventListener("pointerleave", resetInvitation)')) {
  failures.push("Repository invitation must cancel when the pointer leaves");
}
if (!javascript.includes("EXIT_RADIUS_PADDING_PX = 20")) {
  failures.push("Repository invitation must keep an explicit cancellation radius");
}

if (failures.length > 0) {
  process.stderr.write(`${failures.map((failure) => `- ${failure}`).join("\n")}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(`Validated ${requiredFiles.length} required files and ${localAssetReferences.length} local references.\n`);
}
