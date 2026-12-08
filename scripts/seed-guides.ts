/* Write the placeholder S'outiller guides and their categories
 * (src/lib/guides.ts) into Sanity, French and English.
 *
 *   npm run seed:guides           # write them
 *   npm run seed:guides -- --dry  # print the documents, change nothing
 *
 * Documents get fixed IDs (guide-<key>, guideCategory-<key>), so rerunning
 * updates them rather than adding copies, and overwrites Studio edits to
 * them. Delete them in the Studio once the real guides are in. Needs
 * PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env. */
import { createClient } from "@sanity/client";

import { blocks } from "../src/lib/copy";
import { GUIDE_CATEGORIES, GUIDES } from "../src/lib/guides";

const { PUBLIC_SANITY_PROJECT_ID, SANITY_WRITE_TOKEN } = process.env;
if (!PUBLIC_SANITY_PROJECT_ID || !SANITY_WRITE_TOKEN)
  throw new Error("Set PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env");
const dry = process.argv.includes("--dry");

const sanity = createClient({
  projectId: PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-09-01",
  token: SANITY_WRITE_TOKEN,
  useCdn: false,
});

const slug = (v: { fr: string; en: string }) => ({
  fr: { _type: "slug", current: v.fr },
  en: { _type: "slug", current: v.en },
});

const docs: { _id: string; _type: string; [field: string]: unknown }[] = [
  ...GUIDE_CATEGORIES.map((c, i) => ({
    _id: `guideCategory-${c.key}`,
    _type: "guideCategory",
    title: { _type: "localeString", ...c.title },
    slug: slug(c.slug),
    description: { _type: "localeText", ...c.description },
    order: i + 1,
  })),
  ...GUIDES.map((g) => ({
    _id: `guide-${g.key}`,
    _type: "guide",
    title: { _type: "localeString", ...g.title },
    slug: slug(g.slug),
    summary: { _type: "localeText", ...g.summary },
    category: { _type: "reference", _ref: `guideCategory-${g.category}` },
    publishedAt: `${g.date}T12:00:00Z`,
    body: {
      _type: "localeRichText",
      fr: blocks(g.body.fr, `${g.key}f`),
      en: blocks(g.body.en, `${g.key}e`),
    },
  })),
];

if (dry) {
  console.log(JSON.stringify(docs, null, 2));
} else {
  const tx = sanity.transaction();
  docs.forEach((d) => tx.createOrReplace(d));
  await tx.commit();
  console.log(`Wrote ${GUIDE_CATEGORIES.length} guide categories and ${GUIDES.length} guides.`);
}
