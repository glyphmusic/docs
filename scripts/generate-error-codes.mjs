// Generates `help/error-codes.md` from `glyph-apps/crates/glyph-errors/catalog.json`
// so the documentation always stays in sync with the canonical error table.
//
// Usage:
//   node scripts/generate-error-codes.mjs          # write help/error-codes.md
//   node scripts/generate-error-codes.mjs --check  # verify help/error-codes.md matches catalog

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = new URL("../", import.meta.url);
const outUrl = new URL("help/error-codes.md", root);
const checkOnly = process.argv.includes("--check");

function findCatalog() {
  if (process.env.GLYPH_ERRORS_CATALOG) {
    return pathToFileURL(process.env.GLYPH_ERRORS_CATALOG);
  }
  const candidates = [
    new URL("../glyph-apps/crates/glyph-errors/catalog.json", root),
    new URL("../apps/crates/glyph-errors/catalog.json", root),
  ];
  return candidates.find((u) => existsSync(u)) ?? null;
}

const catalogUrl = findCatalog();
if (!catalogUrl) {
  throw new Error(
    "Cannot find glyph-errors catalog.json. Set GLYPH_ERRORS_CATALOG or place glyph-apps next to glyph-docs."
  );
}

const catalog = JSON.parse(readFileSync(catalogUrl, "utf8"));
const seen = new Set();
for (const entry of catalog.codes) {
  if (!/^GX-[A-Z]{2,4}-\d{3}$/.test(entry.code)) {
    throw new Error(`Invalid error code format: ${entry.code}`);
  }
  if (seen.has(entry.code)) {
    throw new Error(`Duplicate error code in catalog: ${entry.code}`);
  }
  seen.add(entry.code);
}

const byArea = new Map();
for (const area of catalog.areas) {
  byArea.set(area.id, []);
}
for (const entry of catalog.codes) {
  if (!byArea.has(entry.area)) {
    throw new Error(`Code ${entry.code} references unknown area ${entry.area}`);
  }
  byArea.get(entry.area).push(entry);
}

const RELATED_GUIDE = {
  PLAY: ["playback.md", "Playback help"],
  SRC: ["../using-glyph/search-and-sources.md", "Search and sources"],
  SRCH: ["search-and-transfer.md", "Search, links and transfer help"],
  LIB: ["../using-glyph/library-and-queue.md", "Library, playlists and queue"],
  IMP: ["search-and-transfer.md", "Search, links and transfer help"],
  SYNC: ["accounts-and-sync.md", "Accounts and sync help"],
  AUTH: ["accounts-and-sync.md", "Accounts and sync help"],
  JAM: ["jam.md", "Jam help"],
  DEV: ["../using-glyph/devices.md", "Speakers and TVs"],
  DL: ["../using-glyph/downloads-and-quality.md", "Downloads and audio quality"],
  UPD: ["install-and-updates.md", "Install and updates help"],
  PLG: ["../plugins/troubleshooting.md", "Plugin troubleshooting"],
  NET: ["README.md", "Help overview"],
  CFG: ["../using-glyph/config-file.md", "Settings file"],
  FS: ["../using-glyph/local-files.md", "Local files"],
  MOB: ["../using-glyph/mobile.md", "Android app"],
  WEB: ["../using-glyph/web-player.md", "Web player"],
  MCP: ["../using-glyph/ai-assistants.md", "AI assistants (MCP)"],
  SRV: ["server.md", "Your own server help"],
  CMP: ["../self-hosting/companion.md", "YouTube companion"],
  RDLP: ["../components/r-dlp.md", "r-dlp"],
};

function renderMarkdown() {
  const lines = [];
  lines.push("---");
  lines.push(
    "description: Reference directory of all Glyph error codes (GX-AREA-NNN), what they mean, how to fix them, and when to report an issue."
  );
  lines.push("---");
  lines.push("");
  lines.push("# Error codes");
  lines.push("");
  lines.push(
    "Every error shown in Glyph carries a short code in the form `GX-AREA-NNN` (shown in lowercase inside the app, for example `gx-play-012`). Click the code in Glyph to copy it, or click **Help** to jump straight to its entry below."
  );
  lines.push("");
  lines.push(
    "You can also review recent local errors anytime under **Settings › About › Recent errors**. Codes are never reused; retired codes stay listed as no longer used."
  );
  lines.push("");
  lines.push("{% hint style=\"info\" %}");
  lines.push(
    "**For AI assistants and scripts:** The same catalog is served at [errors.glyph.my](https://errors.glyph.my) with a public MCP server at `https://errors.glyph.my/mcp` (also built into `https://docs.glyph.my/mcp` and Glyph's own MCP), [llms.txt](https://errors.glyph.my/llms.txt), [llms-full.txt](https://errors.glyph.my/llms-full.txt), [errors.json](https://errors.glyph.my/errors.json), and per-code Markdown/JSON (`https://errors.glyph.my/gx-play-012.md`). See [Ask an AI about Glyph](../getting-started/ask-an-ai.md)."
  );
  lines.push("{% endhint %}");
  lines.push("");
  lines.push("| Code | Area | Guide | Summary |");
  lines.push("| --- | --- | --- | --- |");
  for (const area of catalog.areas) {
    const slug = `${area.id} — ${area.name}`
      .toLowerCase()
      .replace(/[^a-z0-9 _-]+/g, "")
      .replace(/[ _-]+/g, "-")
      .replace(/^-|-$/g, "");
    const guide = RELATED_GUIDE[area.id];
    const guideLink = guide ? `[${guide[1]}](${guide[0]})` : "—";
    lines.push(`| \`GX-${area.id}\` | [${area.name}](#${slug}) | ${guideLink} | ${area.description} |`);
  }
  lines.push("");

  for (const area of catalog.areas) {
    const entries = byArea.get(area.id) ?? [];
    const guide = RELATED_GUIDE[area.id];
    const areaLower = area.id.toLowerCase();
    lines.push(`## ${area.id} — ${area.name}`);
    lines.push("");
    lines.push(area.description);
    lines.push("");
    if (guide) {
      lines.push(
        `Related guide: [${guide[1]}](${guide[0]}) · Agent endpoints: [errors.glyph.my/area/${areaLower}.md](https://errors.glyph.my/area/${areaLower}.md) · [JSON](https://errors.glyph.my/area/${areaLower}.json)`
      );
      lines.push("");
    }
    for (const entry of entries) {
      // Heading MUST be the bare code so the docs renderer generates exact anchor `#gx-area-nnn`.
      lines.push(`### ${entry.code}`);
      lines.push("");
      if (entry.deprecated) {
        lines.push(`**${entry.title}** *(no longer used)*`);
      } else {
        lines.push(`**${entry.title}**`);
      }
      lines.push("");
      lines.push(`- **What happened:** ${entry.what_happened}`);
      lines.push(`- **What you can do:** ${entry.what_to_do}`);
      lines.push(`- **When to open an issue:** ${entry.when_to_report}`);
      lines.push("");
    }
  }

  return lines.join("\n");
}

const expected = renderMarkdown();
const normalize = (s) => s.replace(/\r\n/g, "\n");

if (checkOnly) {
  if (!existsSync(outUrl)) {
    console.error("Missing help/error-codes.md — run `node scripts/generate-error-codes.mjs`.");
    process.exit(1);
  }
  const actual = normalize(readFileSync(outUrl, "utf8"));
  // Verify every code in catalog appears as a `### GX-...` heading and no duplicate headings exist.
  const headingMatches = [...actual.matchAll(/^### (GX-[A-Z]{2,4}-\d{3})$/gm)].map((m) => m[1]);
  const docSeen = new Set();
  for (const code of headingMatches) {
    if (docSeen.has(code)) {
      console.error(`Duplicate error code heading in help/error-codes.md: ${code}`);
      process.exit(1);
    }
    docSeen.add(code);
  }
  const missing = catalog.codes.filter((c) => !docSeen.has(c.code)).map((c) => c.code);
  if (missing.length > 0) {
    console.error(`Missing error codes in help/error-codes.md: ${missing.join(", ")}`);
    process.exit(1);
  }
  if (actual !== normalize(expected)) {
    console.error("help/error-codes.md is out of date — run `node scripts/generate-error-codes.mjs`.");
    process.exit(1);
  }
  console.log(`help/error-codes.md matches catalog (${catalog.codes.length} codes, zero duplicates).`);
} else {
  writeFileSync(outUrl, expected, "utf8");
  console.log(`Generated ${fileURLToPath(outUrl)} (${catalog.codes.length} codes across ${catalog.areas.length} areas).`);
}
