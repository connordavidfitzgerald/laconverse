import type { StructureResolver } from "sanity/structure";
import { EnvelopeIcon } from "@sanity/icons/Envelope";

import { schemaTypes, singletonTypes } from "./schemaTypes";
import { COHORT_SEASONS, COHORT_TRACKS } from "./schemaTypes/documents";

const byName = new Map(schemaTypes.map((type) => [type.name, type]));
const titleOf = (name: string) => (byName.get(name)?.title as string | undefined) ?? name;

export const structure: StructureResolver = (S, context) => {
  /* A singleton opens straight into its editor: one document, with French
     and English boxes side by side. */
  const singleton = (type: string) =>
    S.listItem()
      .id(type)
      .title(titleOf(type))
      .icon(byName.get(type)?.icon as never)
      .child(S.document().schemaType(type).documentId(type).title(titleOf(type)));

  /* Editorial types: one list each, newest first where they're dated. Every
     document holds both languages. */
  const editorial = (type: string, ordering?: { field: string; direction: "asc" | "desc" }) =>
    S.listItem()
      .id(type)
      .title(titleOf(type))
      .icon(byName.get(type)?.icon as never)
      .child(() => {
        const list = S.documentTypeList(type).title(titleOf(type));
        return ordering ? list.defaultOrdering([ordering]) : list;
      });
  /* People: everyone, then one list per École Converse cohort (track,
     season, year), newest first, then those with no cohort (About's team
     and collaborators, bylines). */
  const TRACK_ORDER = COHORT_TRACKS.map((t) => t.value);
  const SEASON_RANK: Record<string, number> = { fw: 0, ss: 1 };
  const seasonLabel = (v?: string | null) =>
    COHORT_SEASONS.find((x) => x.value === v)?.title.split(" ")[0];
  const people = () =>
    S.listItem()
      .id("person")
      .title("People")
      .icon(byName.get("person")?.icon as never)
      .child(
        S.list()
          .title("People")
          .items([
            S.listItem()
              .id("all")
              .title("All people")
              .child(S.documentTypeList("person").title("All people")),
            S.listItem()
              .id("cohorts")
              .title("By cohort")
              .child(async () => {
                type C = { track: string; year: number; season?: string | null };
                const rows = await context
                  .getClient({ apiVersion: "2026-09-01" })
                  .fetch<(C | null)[]>(
                    `*[_type == "person" && !(_id in path("drafts.**")) && defined(cohorts)].cohorts[]{ track, year, season }`,
                  );
                const seen = new Map<string, C>();
                for (const c of rows) if (c?.track && c.year) seen.set(`${c.track}-${c.season ?? "none"}-${c.year}`, c);
                const cohorts = [...seen.entries()].sort(
                  ([, a], [, b]) =>
                    b.year - a.year ||
                    (SEASON_RANK[a.season ?? ""] ?? 2) - (SEASON_RANK[b.season ?? ""] ?? 2) ||
                    TRACK_ORDER.indexOf(a.track) - TRACK_ORDER.indexOf(b.track),
                );
                return S.list()
                  .title("By cohort")
                  .items(
                    cohorts.map(([id, c]) => {
                      const title = [
                        COHORT_TRACKS.find((t) => t.value === c.track)?.title ?? c.track,
                        seasonLabel(c.season),
                        c.year,
                      ]
                        .filter(Boolean)
                        .join(" ");
                      return S.listItem()
                        .id(id)
                        .title(title)
                        .child(
                          S.documentList()
                            .title(title)
                            .schemaType("person")
                            .filter(
                              `_type == "person" && count(cohorts[track == $track && year == $year && ${
                                c.season ? "season == $season" : "!defined(season)"
                              }]) > 0`,
                            )
                            .params({ track: c.track, year: c.year, season: c.season ?? null })
                            .defaultOrdering([{ field: "name", direction: "asc" }]),
                        );
                    }),
                  );
              }),
            S.listItem()
              .id("no-cohort")
              .title("No cohort")
              .child(
                S.documentList()
                  .title("No cohort")
                  .schemaType("person")
                  .filter(`_type == "person" && !(count(cohorts[defined(track) && defined(year)]) > 0)`)
                  .defaultOrdering([{ field: "name", direction: "asc" }]),
              ),
          ]),
      );

  const newest = { field: "publishedAt", direction: "desc" } as const;
  const menuOrder = { field: "order", direction: "asc" } as const;

  return S.list()
    .title("La Converse")
    .items([
      editorial("article", newest),
      editorial("video", newest),
      editorial("podcast", menuOrder),
      editorial("guide", newest),
      editorial("guideCategory", menuOrder),
      S.documentTypeListItem("category").title("Sections"),
      S.documentTypeListItem("tag").title("Topics"),
      S.documentTypeListItem("series").title("Series"),
      people(),
      editorial("partnerStory", newest),
      S.divider(),
      ...singletonTypes.filter((t) => t !== "siteSettings").map(singleton),
      editorial("program", menuOrder),
      editorial("position", menuOrder),
      S.divider(),
      S.listItem()
        .id("inbox")
        .title("Inbox")
        .icon(EnvelopeIcon)
        .child(
          S.documentTypeList("submission")
            .title("Inbox")
            .defaultOrdering([{ field: "submittedAt", direction: "desc" }]),
        ),
      singleton("siteSettings"),
    ]);
};
