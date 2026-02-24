#!/usr/bin/env node

/**
 * CLI helper to scaffold a new link entry into data/links.json.
 *
 * Usage:
 *   node scripts/add-link.mjs
 *
 * The script prompts for each field interactively. Only `url` is required —
 * press Enter to skip any optional field.
 */

import { createInterface } from "node:readline";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes } from "node:crypto";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = resolve(__dirname, "..", "data", "links.json");

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("\n🔗  Add a new link to LinkHub\n");

  // Required
  let url = "";
  while (!url) {
    url = (await ask("URL (required): ")).trim();
    if (!url) console.log("  ⚠  URL is required.");
    else {
      try {
        new URL(url);
      } catch {
        console.log("  ⚠  Invalid URL. Try again.");
        url = "";
      }
    }
  }

  // Optional fields
  const title = (await ask("Title (optional): ")).trim() || undefined;
  const description = (await ask("Description (optional): ")).trim() || undefined;

  const tagsRaw = (await ask("Tags (comma-separated, optional): ")).trim();
  const tags =
    tagsRaw
      ? tagsRaw
          .split(",")
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean)
      : undefined;

  const thumbnail = (await ask("Thumbnail URL (optional): ")).trim() || undefined;

  const previewRaw = (await ask("Preview image URLs (comma-separated, optional): ")).trim();
  const previewImages =
    previewRaw
      ? previewRaw
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : undefined;

  // Build entry
  const id =
    title
      ? title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "")
      : randomBytes(4).toString("hex");

  const entry = {
    id,
    url,
    ...(title && { title }),
    ...(description && { description }),
    ...(tags && tags.length > 0 && { tags }),
    ...(thumbnail && { thumbnail }),
    ...(previewImages && previewImages.length > 0 && { previewImages }),
    createdAt: new Date().toISOString(),
  };

  // Read, append, write
  const existing = JSON.parse(readFileSync(DATA_PATH, "utf-8"));
  existing.push(entry);
  writeFileSync(DATA_PATH, JSON.stringify(existing, null, 2) + "\n", "utf-8");

  console.log(`\n✅  Added "${entry.title ?? entry.url}" (id: ${entry.id})`);
  console.log(`    → ${DATA_PATH}\n`);

  rl.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

