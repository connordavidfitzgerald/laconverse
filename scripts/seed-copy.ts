/* Write the client's page copy (src/lib/copy.ts) into Sanity, French and
 * English: sections (description + newsroom question), Je donne, Studio,
 * the homepage's École block, École Converse and its three programs (MC
 * Converse's music videos included), À propos, and the Balados, Se réunir
 * and S'impliquer pages.
 *
 *   npm run seed:copy           # write it
 *   npm run seed:copy -- --dry  # print the patches, change nothing
 *
 * Only the fields the copy covers are set: photos, booking links, video
 * posters, team, partners and SEO stay as they are. An open draft of a
 * document gets the same patch, so publishing it doesn't undo this. Needs
 * PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env. Rerunning
 * overwrites Studio edits to these fields. */
import { createClient } from "@sanity/client";

import {
  ABOUT,
  CATEGORY_COPY,
  DONATE,
  ECOLE,
  EVENTS_PAGE,
  HOME_ECOLE,
  INVOLVE_PAGE,
  MUSIC_VIDEOS,
  PODCASTS_PAGE,
  PROGRAM_COPY,
  STUDIO,
  blocks,
  type L,
  type Para,
} from "../src/lib/copy";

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
  perspective: "raw",
});

/* ---- Locale field builders --------------------------------------------- */

const str = (v: L<string>) => ({ _type: "localeString", fr: v.fr, en: v.en });
const txt = (v: L<string>) => ({ _type: "localeText", fr: v.fr, en: v.en });
const rich = (v: L<Para[]>, key: string) => ({
  _type: "localeRichText",
  fr: blocks(v.fr, `${key}f`),
  en: blocks(v.en, `${key}e`),
});
const cta = (c: { label: L<string>; url: L<string> | null } | null) =>
  c && { _type: "localeCta", label: str(c.label), ...(c.url && { url: str(c.url) }) };
const urlOnly = (url: L<string>) => ({ _type: "localeCta", url: str(url) });

/* ---- The patches ------------------------------------------------------- */

type Patch = {
  id: string;
  type?: string; // create the document first when it doesn't exist (new singletons)
  set?: Record<string, unknown>;
  unset?: string[];
};
const patches: Patch[] = [];

// Sections: find each by its French slug.
const cats = await sanity.fetch<{ _id: string; slug: string }[]>(
  `*[_type == "category" && !(_id in path("drafts.**"))]{ _id, "slug": slug.fr.current }`,
);
for (const [slug, copy] of Object.entries(CATEGORY_COPY)) {
  const doc = cats.find((c) => c.slug === slug);
  if (!doc) throw new Error(`No section with the French slug ${slug}`);
  patches.push({
    id: doc._id,
    set: { description: txt(copy.description), question: str(copy.question) },
  });
}

patches.push({
  id: "donatePage",
  set: {
    intro: rich(DONATE.intro, "intro"),
    support: { title: str(DONATE.support.title), text: txt(DONATE.support.text) },
    sections: DONATE.sections.map((x) => ({
      _key: x._key,
      _type: "section",
      label: str(x.label),
      body: rich(x.body, x._key),
    })),
  },
});

patches.push({
  id: "studioPage",
  set: {
    kicker: str(STUDIO.kicker),
    intro: txt(STUDIO.intro),
    ...Object.fromEntries(
      STUDIO.studios.flatMap((x) => [
        [`studios[_key=="${x._key}"].name`, str(x.name)],
        [`studios[_key=="${x._key}"].text`, txt(x.text)],
      ]),
    ),
  },
});

patches.push({
  id: "homePage",
  set: { "ecole.title": str(HOME_ECOLE.title), "ecole.text": txt(HOME_ECOLE.text) },
});

patches.push({
  id: "laRelevePage",
  set: {
    title: str(ECOLE.title),
    kicker: str(ECOLE.kicker),
    introTitle: str(ECOLE.introTitle),
    intro: rich(ECOLE.intro, "intro"),
    "approach.body": rich(ECOLE.approach, "approach"),
    "why.title": str(ECOLE.why.title),
    "why.body": rich(ECOLE.why.body, "why"),
    "why.aside": rich(ECOLE.why.aside, "aside"),
  },
});

for (const [id, copy] of Object.entries(PROGRAM_COPY))
  patches.push({
    id,
    set: {
      tagline: txt(copy.tagline),
      body: rich(copy.body, "body"),
      about: rich(copy.about, "about"),
    },
  });

// MC Converse's music videos, keeping a poster already set on one.
const mc = await sanity.fetch<{ musicVideos?: { _key: string; poster?: unknown }[] } | null>(
  `*[_id == "program-mc-converse"][0]{ musicVideos }`,
);
patches.push({
  id: "program-mc-converse",
  set: {
    musicVideos: MUSIC_VIDEOS.map((v) => {
      const poster = mc?.musicVideos?.find((x) => x._key === v._key)?.poster;
      return {
        _key: v._key,
        _type: "musicVideo",
        title: str(v.title),
        year: v.year,
        url: v.url,
        text: txt(v.text),
        artists: str(v.artists),
        mentor: str({ fr: v.mentor, en: v.mentor }),
        ...(poster ? { poster } : {}),
      };
    }),
  },
});

// École Converse's podcasts get their own page (/ecole-converse/balados);
// /balados becomes La Converse's podcasts index. Its podcasts, newest first.
const pods = await sanity.fetch<{ _id: string; slug: string }[]>(
  `*[_type == "podcast" && !(_id in path("drafts.**"))]{ _id, "slug": slug.fr.current }`,
);
const podRef = (slug: string) => {
  const doc = pods.find((x) => x.slug === slug);
  if (!doc) throw new Error(`No podcast with the French slug ${slug}`);
  return { _key: slug, _type: "reference", _ref: doc._id };
};
patches.push({
  id: "program-podcasts",
  set: {
    linkTo: "self",
    "slug.fr": { _type: "slug", current: "balados" },
    podcasts: ["pas-tout-montreal", "ma-colere-et-moi", "unboxed"].map(podRef),
  },
});

patches.push({
  id: "aboutPage",
  set: {
    intro: rich(ABOUT.intro, "intro"),
    chapters: ABOUT.chapters.map((c) => ({
      _key: c._key,
      _type: "chapter",
      title: str(c.title),
      body: rich(c.body, c._key),
    })),
    pillarsTitle: str(ABOUT.pillarsTitle),
    pillars: ABOUT.pillars.map((x) => ({
      _key: x._key,
      _type: "pillar",
      title: str(x.title),
      text: txt(x.text),
      cta: urlOnly(x.url),
    })),
    closing: {
      title: str(ABOUT.closing.title),
      body: rich(ABOUT.closing.body, "closing"),
      ctas: ABOUT.closing.ctas.map((c, i) => ({ _key: `cta${i}`, ...cta(c) })),
    },
    principlesTitle: str(ABOUT.principlesTitle),
    principles: ABOUT.principles.fr.map(([fr, frBody], i) => {
      const [en, enBody] = ABOUT.principles.en[i];
      return {
        _key: `p${i}`,
        _type: "principle",
        title: str({ fr, en }),
        body: rich({ fr: frBody, en: enBody }, `p${i}`),
      };
    }),
  },
  // The two statements aren't in the new copy.
  unset: ["statements"],
});

const c = PODCASTS_PAGE.collaborate;
patches.push({
  id: "podcastsPage",
  type: "podcastsPage",
  set: {
    title: str(PODCASTS_PAGE.title),
    kicker: str(PODCASTS_PAGE.kicker),
    intro: txt(PODCASTS_PAGE.intro),
    collaborate: {
      title: str(c.title),
      text: txt(c.text),
      prompt: str(c.prompt),
      options: c.options.map((o, i) => ({
        _key: `option${i}`,
        _type: "option",
        title: str(o.title),
        text: txt(o.text),
        url: str(o.url),
      })),
    },
  },
});

patches.push({
  id: "eventsPage",
  type: "eventsPage",
  set: {
    title: str(EVENTS_PAGE.title),
    kicker: str(EVENTS_PAGE.kicker),
    coffee: {
      title: str(EVENTS_PAGE.coffee.title),
      text: txt(EVENTS_PAGE.coffee.text),
      cta: cta(EVENTS_PAGE.coffee.cta),
    },
    intro: txt(EVENTS_PAGE.intro),
    initiatives: EVENTS_PAGE.initiatives.map((x) => ({
      _key: x._key,
      _type: "initiative",
      title: str(x.title),
      ...(x.text && { text: txt(x.text) }),
      ...(x.cta && { cta: cta(x.cta) }),
    })),
  },
});

patches.push({
  id: "involvePage",
  type: "involvePage",
  set: {
    title: str(INVOLVE_PAGE.title),
    kicker: str(INVOLVE_PAGE.kicker),
    groups: INVOLVE_PAGE.groups.map((g) => ({
      _key: g._key,
      _type: "group",
      title: str(g.title),
      links: g.links.map((l, i) => ({ _key: `link${i}`, ...cta(l) })),
    })),
  },
});

/* ---- Apply --------------------------------------------------------------- */

if (dry) {
  console.log(JSON.stringify(patches, null, 2));
  process.exit(0);
}

const ids = patches.flatMap((p) => [p.id, `drafts.${p.id}`]);
const existing = new Set(await sanity.fetch<string[]>(`*[_id in $ids]._id`, { ids }));
const tx = sanity.transaction();
for (const p of patches) {
  if (p.type && !existing.has(p.id)) tx.createIfNotExists({ _id: p.id, _type: p.type });
  else if (!existing.has(p.id))
    throw new Error(`No ${p.id} document: create it in the Studio first`);
  for (const id of [p.id, `drafts.${p.id}`].filter((x) => x === p.id || existing.has(x)))
    tx.patch(id, (patch) => {
      let q = patch;
      if (p.id === "homePage") q = q.setIfMissing({ ecole: {} });
      if (p.set) q = q.set(p.set);
      if (p.unset) q = q.unset(p.unset);
      return q;
    });
}
const res = await tx.commit();
console.log(`Patched ${res.documentIds.length} documents: ${res.documentIds.join(", ")}`);
