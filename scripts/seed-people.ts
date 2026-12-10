/* Fill out the team from Webflow's People, Photographers and Illustrators
 * exports (.migration/csv/, as for the migration) and sort everyone into
 * About or École Converse.
 *
 *   npm run seed:people           # write to Sanity
 *   npm run seed:people -- --dry  # print who goes where, change nothing
 *
 * What it writes:
 *   - each person's École Converse cohorts (“Cohorte Class” + “Cohorte Year”),
 *     and their cohort bio where they have no bio yet;
 *   - People items missing from Sanity (with their portrait);
 *   - About's team and collaborators: the people pinned in ABOUT below.
 *     Everyone else is still sorted into a group (team or collaborator). Anyone
 *     tied to École Converse (a cohort, or the ecole-converse tag) stays off
 *     About, unless they are active staff: they show on École Converse instead;
 *   - MC Converse's cohort track, so its page lists the MC cohorts.
 *
 * Rerunning replaces About's two lists (hand edits to them are lost). Needs
 * PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env. */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { createClient } from "@sanity/client";

import { slugify } from "../src/lib/slugify";

const DRY = process.argv.includes("--dry");
const DIR = join(process.cwd(), ".migration/csv");

const { PUBLIC_SANITY_PROJECT_ID, SANITY_WRITE_TOKEN } = process.env;
if (!PUBLIC_SANITY_PROJECT_ID || !SANITY_WRITE_TOKEN)
  throw new Error("Set PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env");
const sanity = createClient({
  projectId: PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-09-01",
  token: SANITY_WRITE_TOKEN,
  useCdn: false,
});

/* ---- CSV ---------------------------------------------------------------- */

type Row = Record<string, string>;

function parseCsv(input: string): Row[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const text = input.replace(/^﻿/, "");
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') ((field += '"'), i++);
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") (row.push(field), (field = ""));
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      (row.push(field), rows.push(row), (row = []), (field = ""));
    } else field += ch;
  }
  if (field || row.length) (row.push(field), rows.push(row));
  const [header, ...body] = rows.filter((r) => r.some((c) => c !== ""));
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, (r[i] ?? "").trim()])));
}

const load = (name: string): Row[] => {
  const file = readdirSync(DIR).find((f) => f.startsWith(`La Converse - ${name} - `));
  if (!file) throw new Error(`No ${name} export in ${DIR}`);
  return parseCsv(readFileSync(join(DIR, file), "utf8")).filter(
    (r) => r.Archived !== "true" && r.Draft !== "true",
  );
};
const people = load("People");
const credits = [...load("Photographers"), ...load("Illustrators")];

/* ---- Sanity ------------------------------------------------------------- */

interface Doc {
  _id: string;
  name: string;
  slug: string;
  webflowId?: string;
  bio?: { fr?: string; en?: string } | null;
  hasImage: boolean;
  credited: number;
}
const docs = await sanity.fetch<Doc[]>(
  `*[_type == "person" && !(_id in path("drafts.**"))]{
    _id, name, "slug": slug.current, webflowId, bio, "hasImage": defined(image.asset),
    "credited": count(*[_type in ["article", "video"] && references(^._id)])
  }`,
);
const byId = new Map(docs.map((d) => [d._id, d]));
const bySlug = new Map(docs.map((d) => [d.slug, d]));
const docFor = (r: Row) => byId.get(`person-${r["Item ID"]}`) ?? bySlug.get(r.Slug);

/* ---- Missing people ----------------------------------------------------- */

const tx = sanity.transaction();
const created: string[] = [];
for (const r of people.filter((r) => !docFor(r) && r["Main Title Tag / Occupation"])) {
  const _id = `person-${r["Item ID"]}`;
  const role = r["Job Title"].replace(/\s*-\s*/, ", ");
  const doc: Record<string, unknown> = {
    _id,
    _type: "person",
    name: r.Name,
    slug: { _type: "slug", current: slugify(r.Slug || r.Name) },
    webflowId: r["Item ID"],
    ...(role && {
      role: { _type: "localeString", fr: role, en: role.replace(/^Journaliste\b/, "Journalist") },
    }),
    ...(r.Email && { email: r.Email }),
  };
  if (r["Profile Picture"] && !DRY) {
    const res = await fetch(r["Profile Picture"]);
    if (res.ok) {
      const asset = await sanity.assets.upload("image", Buffer.from(await res.arrayBuffer()), {
        filename: decodeURIComponent(r["Profile Picture"].split("/").pop() ?? "portrait.jpg"),
      });
      doc.image = { _type: "figure", asset: { _type: "reference", _ref: asset._id } };
    }
  }
  tx.createIfNotExists(doc as { _id: string; _type: string });
  const d: Doc = { _id, name: r.Name, slug: r.Slug, hasImage: Boolean(doc.image), credited: 0 };
  byId.set(_id, d);
  created.push(r.Name);
}

/* ---- Cohorts and cohort bios -------------------------------------------- */

const TRACKS = new Set(["journalisme", "mc-converse", "balados"]);
/* A cohort bio is in French unless it reads as English. */
const isEnglish = (text: string) =>
  (text.match(/\b(the|and|is|his|her|with|based|from)\b/gi)?.length ?? 0) >
  (text.match(/\b(le|la|les|et|est|une|un|des|du|avec)\b/gi)?.length ?? 0);

/* Cohorts left off the site (track-year): their members lose the cohort. */
const DROPPED = new Set(["journalisme-2020"]);

let cohorts = 0;
let bios = 0;
for (const r of people) {
  const d = docFor(r);
  const track = r["Cohorte Class"];
  const year = Number(r["Cohorte Year"]);
  if (!d || !TRACKS.has(track) || !year) continue;
  if (DROPPED.has(`${track}-${year}`)) {
    tx.patch(d._id, (p) => p.unset([`cohorts[_key=="${track}-${year}"]`]));
    continue;
  }
  const set: Record<string, unknown> = {
    cohorts: [{ _key: `${track}-${year}`, _type: "cohort", track, year }],
  };
  cohorts++;
  const cohortBio = r["Cohort Short Bio Description"];
  if (cohortBio && !d.bio?.fr && !d.bio?.en) {
    set[`bio`] = { _type: "localeText", [isEnglish(cohortBio) ? "en" : "fr"]: cohortBio };
    bios++;
  }
  tx.patch(d._id, (p) => p.set(set));
}

/* ---- About: team and collaborators -------------------------------------- */

/* One person can have several records (a stage name, a typo, a photo
   credit): they share a key, and the fullest record stands for them. */
const ALIASES: Record<string, string> = {
  "kathatine norva": "katharine norva",
  "rami berkani": "ramy berkani",
  "pablo ortiz": "pablo a ortiz",
  "rin eadie et sheiha studios": "rin eadie",
};
const key = (name: string) => {
  const k = slugify(name.replace(/\(.*?\)/g, "")).replace(/-/g, " ");
  return ALIASES[k] ?? k;
};
/* Not people: the newsroom's own byline, a correction, a test record. */
const SKIP = new Set(["la converse", "erratum", "example journaliste 2024"]);
const TEAM = new Set(["leadership", "journaliste", "journaliste-junior", "operations"]);

const ecole = new Set(
  people
    .filter((r) => r["Cohorte Class"] || r["Main Title Tag / Occupation"] === "ecole-converse")
    .map((r) => key(r.Name)),
);

interface Candidate {
  doc: Doc;
  group: "team" | "collaborator";
  active: boolean;
  order: number;
  score: number;
}
const best = new Map<string, Candidate>();
const consider = (doc: Doc | undefined, c: Omit<Candidate, "doc" | "score">) => {
  if (!doc) return;
  const k = key(doc.name);
  if (SKIP.has(k)) return;
  if (ecole.has(k) && !c.active) return;
  const score =
    (c.active ? 16 : 0) +
    (c.group === "team" ? 8 : 0) +
    (doc.bio?.fr || doc.bio?.en ? 4 : 0) +
    (doc.hasImage ? 2 : 0);
  const prev = best.get(k);
  if (!prev || score > prev.score) best.set(k, { doc, score, ...c });
};

for (const r of people) {
  const occ = r["Main Title Tag / Occupation"];
  const active = r["Active Staff Member"] === "true";
  const d = docFor(r);
  const group = TEAM.has(occ) || (active && occ !== "collaborateur") ? "team" : "collaborator";
  // Untagged people are guest bylines: collaborators if credited on a story.
  if (!occ && !active && !(d && d.credited)) continue;
  consider(d, { group, active, order: Number(r["Equipe Page Custom Sort order"]) || 9 });
}
for (const r of credits) {
  const d = byId.get(`person-${r["Item ID"]}`) ?? bySlug.get(r.Slug);
  consider(d, { group: "collaborator", active: false, order: 9 });
}

/* A person tagged in both lists keeps their best record's group, once. */
const ranked = [...best.values()].sort(
  (a, b) =>
    Number(b.active) - Number(a.active) ||
    a.order - b.order ||
    a.doc.name.localeCompare(b.doc.name, "fr"),
);
const team = ranked.filter((c) => c.group === "team");
const collaborators = ranked.filter((c) => c.group === "collaborator");
/* About lists only these people, in this order (by key); everyone else keeps
   their group but stays off the page. */
const ABOUT = {
  team: ["aya boucenna", "lela savic", "labib benslama", "nouri nesrouche", "nada khedidem"],
  collaborators: ["maria gabriela aguzzi", "pablo a ortiz", "sonia ekiyor katimi"],
};
const pick = (keys: string[]) =>
  keys.flatMap((k) => {
    const c = best.get(k);
    if (!c) console.warn(`About: no record for “${k}”`);
    return c ? [c] : [];
  });
const refs = (list: Candidate[]) =>
  list.map((c) => ({ _key: c.doc._id.slice(-12), _type: "reference", _ref: c.doc._id }));

const aboutIds = await sanity.fetch<string[]>(`*[_id in ["aboutPage", "drafts.aboutPage"]]._id`);
for (const id of aboutIds)
  tx.patch(id, (p) => p.set({ team: refs(pick(ABOUT.team)), collaborators: refs(pick(ABOUT.collaborators)) }));
const listed = new Set(ranked.map((c) => c.doc._id));
for (const c of ranked) tx.patch(c.doc._id, (p) => p.set({ group: c.group }));
for (const d of await sanity.fetch<string[]>(`*[_type == "person" && defined(group)]._id`))
  if (!listed.has(d)) tx.patch(d, (p) => p.unset(["group"]));

/* ---- MC Converse lists its cohorts -------------------------------------- */

const mc = await sanity.fetch<string[]>(
  `*[_type == "program" && slug.fr.current == "mc-converse"]._id`,
);
for (const id of mc) tx.patch(id, (p) => p.set({ cohortTrack: "mc-converse" }));

/* ---- Report ------------------------------------------------------------- */

const line = (c: Candidate) =>
  `  ${c.active ? "*" : " "} ${c.doc.name}${c.doc.bio?.fr || c.doc.bio?.en ? "" : "  (no bio: not linked)"}`;
console.log(`Team (${team.length}), * = active staff:\n${team.map(line).join("\n")}`);
console.log(`\nCollaborators (${collaborators.length}):\n${collaborators.map(line).join("\n")}`);
console.log(`\nÉcole Converse people kept off About: ${ecole.size}`);
console.log(`Cohorts set: ${cohorts}, cohort bios added: ${bios}`);
console.log(`Created: ${created.join(", ") || "none"}`);
console.log(
  `About documents: ${aboutIds.join(", ") || "none"}; MC Converse: ${mc.join(", ") || "none"}`,
);

if (DRY) console.log("\n--dry: nothing written");
else {
  await tx.commit();
  console.log("\nWritten.");
}
