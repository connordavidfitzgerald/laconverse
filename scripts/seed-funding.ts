/* Write the Notre financement page (title, intro title, intro and partners with their
 * logos, from FUNDING in src/lib/copy.ts) into the `fundingPage` document.
 *
 *   npx tsx --env-file=.env scripts/seed-funding.ts <logo folder>
 *   npx tsx --env-file=.env scripts/seed-funding.ts <logo folder> --dry
 *
 * Each partner's `file` is looked up in the logo folder and uploaded (Sanity
 * dedupes identical files, so rerunning doesn't pile up assets). Needs
 * PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env. Rerunning
 * overwrites Studio edits to these fields. */
import { createReadStream } from "node:fs";
import { join } from "node:path";
import { createClient } from "@sanity/client";

import { FUNDING, blocks } from "../src/lib/copy";

const { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET, SANITY_WRITE_TOKEN } = process.env;
if (!PUBLIC_SANITY_PROJECT_ID || !SANITY_WRITE_TOKEN)
  throw new Error("Set PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env");

const dir = process.argv[2];
if (!dir || dir.startsWith("--")) throw new Error("Pass the logo folder as the first argument");
const dry = process.argv.includes("--dry");

const client = createClient({
  projectId: PUBLIC_SANITY_PROJECT_ID,
  dataset: PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  token: SANITY_WRITE_TOKEN,
  useCdn: false,
});

const partners = [];
for (const [i, p] of FUNDING.partners.entries()) {
  const path = join(dir, p.file);
  const asset = dry
    ? { _id: `(upload ${p.file})` }
    : await client.assets.upload("image", createReadStream(path), { filename: p.file });
  partners.push({
    _key: `partner${i + 1}`,
    _type: "partner",
    name: p.name,
    ...(p.url ? { url: p.url } : {}),
    logo: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
  });
}

const set = {
  title: { _type: "localeString", ...FUNDING.title },
  introTitle: { _type: "localeString", ...FUNDING.introTitle },
  intro: {
    _type: "localeRichText",
    fr: blocks(FUNDING.intro.fr, "fr"),
    en: blocks(FUNDING.intro.en, "en"),
  },
  partners,
};

if (dry) {
  console.log(JSON.stringify(set, null, 2));
} else {
  await client.createIfNotExists({ _id: "fundingPage", _type: "fundingPage" });
  await client.patch("fundingPage").set(set).commit();
  const draft = await client.getDocument("drafts.fundingPage");
  if (draft) await client.patch("drafts.fundingPage").set(set).commit();
  console.log(`fundingPage: intro and ${partners.length} partners written`);
}
