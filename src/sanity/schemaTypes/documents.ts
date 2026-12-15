import { defineArrayMember, defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { TagIcon } from "@sanity/icons/Tag";
import { TagsIcon } from "@sanity/icons/Tags";
import { StackIcon } from "@sanity/icons/Stack";
import { UserIcon } from "@sanity/icons/User";
import { PlayIcon } from "@sanity/icons/Play";
import { MicrophoneIcon } from "@sanity/icons/Microphone";
import { RocketIcon } from "@sanity/icons/Rocket";
import { CaseIcon } from "@sanity/icons/Case";
import { LinkIcon } from "@sanity/icons/Link";
import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { BookIcon } from "@sanity/icons/Book";
import { FolderIcon } from "@sanity/icons/Folder";

import { LANGUAGES } from "../languages";
import { frenchRequired, localeSlugField, perLanguage } from "./shared";
import { FORMATS } from "../../lib/formats";
import { VIDEO_KINDS } from "../../lib/videoKinds";

const hiddenWebflowId = defineField({
  name: "webflowId",
  title: "Webflow ID",
  type: "string",
  readOnly: true,
  hidden: ({ value }) => !value,
  description: "Set by the Webflow import. Used for re-imports and redirects.",
});

/* Set by Auto-translate (and the Webflow import) on the language it filled
   in; the page then says it was translated. Editors clear it once the
   translation has been reviewed. */
const machineTranslated = defineField({
  name: "machineTranslated",
  title: "Machine-translated",
  type: "string",
  description: "This language was translated automatically. Clear it once reviewed.",
  options: {
    list: LANGUAGES.map(({ id, title }) => ({ value: id, title })),
    layout: "radio",
    direction: "horizontal",
  },
  hidden: ({ value }) => !value,
});

/* Articles, videos, podcasts, programs and positions are one document for
   both languages. A document is on the site in each language whose slug is
   set, so an article can be French only until its English side is filled. */
const title = defineField({
  name: "title",
  type: "localeString",
  validation: (r) =>
    r.custom((value: { fr?: string; en?: string } | undefined) =>
      value?.fr || value?.en ? true : "A French or an English title is required.",
    ),
});
const slug = localeSlugField("title", { require: "any" });
const seo = defineField({ name: "seo", type: "localeSeo" });

/* French title first; the subtitle says which languages the document is
   published in. Partner stories have no slug, so their titles say it. */
const bilingualPreview = (extra: Record<string, string> = {}, by: "slug" | "title" = "slug") => ({
  select: {
    fr: "title.fr",
    en: "title.en",
    hasFr: by === "slug" ? "slug.fr.current" : "title.fr",
    hasEn: by === "slug" ? "slug.en.current" : "title.en",
    ...extra,
  },
  prepare: ({ fr, en, hasFr, hasEn, media, date }: Record<string, string | undefined>) => ({
    title: fr ?? en ?? "Untitled",
    media: media as never,
    subtitle: [
      [hasFr && "FR", hasEn && "EN"].filter(Boolean).join(" · ") || "No language yet",
      date?.slice(0, 10),
    ]
      .filter(Boolean)
      .join(" — "),
  }),
});

export const articleType = defineType({
  name: "article",
  title: "Article",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    title,
    slug,
    defineField({ name: "dek", title: "Summary", type: "localeText" }),
    defineField({ name: "image", title: "Main image", type: "figure" }),
    defineField({
      name: "category",
      title: "Section",
      description:
        "The rubrique the story is filed under: pick the one whose question (under each name) the story answers. La Converse's own news goes under Coulisses.",
      type: "reference",
      to: [{ type: "category" }],
    }),
    defineField({
      name: "tags",
      title: "Topics",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "tag" }],
        }),
      ],
    }),
    defineField({
      name: "authors",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "person" }] })],
    }),
    defineField({
      name: "format",
      type: "string",
      options: { list: FORMATS.map(({ value, fr, en }) => ({ value, title: `${fr} / ${en}` })) },
    }),
    defineField({
      name: "series",
      type: "reference",
      to: [{ type: "series" }],
    }),
    defineField({
      name: "photographers",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "person" }] })],
    }),
    defineField({
      name: "illustrators",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "person" }] })],
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "authorsNote",
      title: "Transparency note",
      description:
        "A note from the journalist on how the story came about (“Salut, c’est Nouri !…”). Opens in an overlay from the line under the byline.",
      type: "localeNote",
    }),
    defineField({
      name: "storyPrompt",
      title: "Story prompt",
      description:
        "The question on the black call-out in the article body that asks readers for their story (“Have you ever been racially profiled?”). Leave empty for the generic “Got a story to tell?”.",
      type: "localeString",
    }),
    defineField({ name: "trending", type: "boolean", initialValue: false }),
    defineField({
      name: "localJournalismInitiative",
      title: "Local Journalism Initiative",
      description: "Shows the LJI credit line on the article.",
      type: "boolean",
      initialValue: false,
    }),
    perLanguage("listen", () => ({ type: "file", options: { accept: "audio/*" } }), {
      title: "Audio version",
      description:
        "Shown as “Listen to the article”. Generated by `npm run tts`; upload a file here to use a human reading instead.",
    }),
    defineField({
      name: "listenSource",
      title: "Audio source hash",
      type: "object",
      readOnly: true,
      hidden: true,
      description: "Set by `npm run tts`: which version of the text each audio file reads.",
      fields: LANGUAGES.map(({ id }) => defineField({ name: id, type: "string" })),
    }),
    defineField({ name: "body", type: "localeRichText" }),
    seo,
    machineTranslated,
    hiddenWebflowId,
  ],
  orderings: [
    { title: "Newest", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: bilingualPreview({ media: "image", date: "publishedAt" }),
});

/* Sections, topics and series are one document for both languages: the
   title, slug and description each have a French and an English box. */
const taxonomyFields = [
  defineField({
    name: "title",
    type: "localeString",
    validation: (r) => r.custom(frenchRequired),
  }),
  localeSlugField(),
  defineField({ name: "description", type: "localeText" }),
];
const taxonomyPreview = {
  select: { fr: "title.fr", en: "title.en" },
  prepare: ({ fr, en }: { fr?: string; en?: string }) => ({
    title: fr ?? en,
    subtitle: en && en !== fr ? en : undefined,
  }),
};

/* Sections (rubriques): Société, Quartiers, Démocratie & pouvoir… */
export const categoryType = defineType({
  name: "category",
  title: "Section",
  type: "document",
  icon: TagIcon,
  fields: [
    ...taxonomyFields,
    defineField({
      name: "question",
      title: "Guiding question",
      type: "localeString",
      description:
        "For the newsroom, not shown on the site: the question a story filed here answers (“Qui exerce le pouvoir et comment ?”). Shown under the section's name when picking one for a story.",
    }),
    defineField({
      name: "order",
      type: "number",
      description: "Position in the menu and filters.",
    }),
    defineField({
      name: "hidden",
      title: "Hide from menus and filters",
      type: "boolean",
      description: "Stories still show it on their cards and it keeps its page (e.g. Coulisses).",
      initialValue: false,
    }),
    hiddenWebflowId,
  ],
  /* The guiding question under the name, so it shows when a story is filed. */
  preview: {
    select: { fr: "title.fr", en: "title.en", question: "question.fr" },
    prepare: ({ fr, en, question }: { fr?: string; en?: string; question?: string }) => ({
      title: fr ?? en,
      subtitle: question ?? (en && en !== fr ? en : undefined),
    }),
  },
  orderings: [{ title: "Menu order", name: "order", by: [{ field: "order", direction: "asc" }] }],
});

/* Topics that cut across sections (Jeunesse, Racisme, Élections…). */
export const tagType = defineType({
  name: "tag",
  title: "Topic",
  type: "document",
  icon: TagsIcon,
  fields: [...taxonomyFields, hiddenWebflowId],
  preview: taxonomyPreview,
  orderings: [{ title: "Title", name: "title", by: [{ field: "title.fr", direction: "asc" }] }],
});

/* Recurring series: Hood Heroes, Dialogues, Lettres de La Converse… */
export const seriesType = defineType({
  name: "series",
  title: "Series",
  type: "document",
  icon: StackIcon,
  fields: taxonomyFields,
  preview: taxonomyPreview,
});

/* École Converse's tracks, for a person's cohorts and a program's alumni. */
export const COHORT_TRACKS = [
  { title: "Journalism", value: "journalisme" },
  { title: "MC Converse", value: "mc-converse" },
  { title: "Podcasts", value: "balados" },
];

/* Cohorts run twice a year from 2026: spring/summer, then fall/winter. */
export const COHORT_SEASONS = [
  { title: "S/S (spring/summer)", value: "ss" },
  { title: "F/W (fall/winter)", value: "fw" },
];
export const SEASONS_FROM = 2026;

/* Journalists, team members and collaborators — one record per person, shared
   by both languages; only the role and bio are translated. */
export const personType = defineType({
  name: "person",
  title: "Person",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "image", title: "Portrait", type: "figure" }),
    defineField({ name: "role", type: "localeString" }),
    defineField({ name: "bio", type: "localeText" }),
    defineField({ name: "email", type: "string" }),
    defineField({
      name: "group",
      title: "Shown on the About page as",
      type: "string",
      options: {
        list: [
          { title: "Team", value: "team" },
          { title: "Collaborator", value: "collaborator" },
        ],
        layout: "radio",
      },
    }),
    defineField({ name: "order", type: "number" }),
    defineField({
      name: "cohorts",
      title: "École Converse cohorts",
      description:
        "The cohorts this person took part in. Anyone with a cohort is listed on the École Converse page (and their program's page), not on About.",
      type: "array",
      of: [
        defineArrayMember({
          name: "cohort",
          type: "object",
          fields: [
            defineField({
              name: "track",
              type: "string",
              options: { list: COHORT_TRACKS },
              validation: (r) => r.required(),
            }),
            defineField({ name: "year", type: "number", validation: (r) => r.required() }),
            defineField({
              name: "season",
              description: `Shown before the year (“S/S 2026”). From ${SEASONS_FROM} on.`,
              type: "string",
              options: { list: COHORT_SEASONS, layout: "radio", direction: "horizontal" },
              hidden: ({ parent }) => !parent?.year || parent.year < SEASONS_FROM,
            }),
          ],
          preview: {
            select: { title: "track", year: "year", season: "season" },
            prepare: ({ title, year, season }) => ({
              title: COHORT_TRACKS.find((x) => x.value === title)?.title ?? title,
              subtitle: year
                ? [season === "ss" ? "S/S" : season === "fw" ? "F/W" : null, year]
                    .filter(Boolean)
                    .join(" ")
                : undefined,
            }),
          },
        }),
      ],
    }),
    hiddenWebflowId,
  ],
  preview: { select: { title: "name", subtitle: "role.en", media: "image" } },
});

export const videoType = defineType({
  name: "video",
  title: "Video",
  type: "document",
  icon: PlayIcon,
  fields: [
    title,
    slug,
    defineField({ name: "poster", type: "figure" }),
    defineField({
      name: "mux",
      title: "Video",
      type: "mux.video",
      description:
        "Upload the clip here: it streams from Mux at the right quality for each screen.",
    }),
    defineField({
      name: "file",
      title: "Video file (legacy)",
      type: "file",
      options: { accept: "video/*" },
      description: "Played only when there is no Mux video above.",
      hidden: ({ value }) => !value,
    }),
    defineField({
      name: "videoUrl",
      title: "Or video URL",
      type: "url",
      description: "YouTube, Vimeo or a direct .mp4 link.",
    }),
    defineField({ name: "duration", title: "Duration (seconds)", type: "number" }),
    defineField({
      name: "kind",
      title: "Type",
      type: "string",
      options: {
        list: VIDEO_KINDS.map(({ value, fr, en }) => ({ value, title: `${fr} / ${en}` })),
        layout: "radio",
        direction: "horizontal",
      },
    }),
    defineField({
      name: "category",
      title: "Section",
      type: "reference",
      to: [{ type: "category" }],
    }),
    defineField({ name: "series", type: "reference", to: [{ type: "series" }] }),
    defineField({
      name: "authors",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "person" }] })],
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({ name: "body", type: "localeRichText" }),
    seo,
    machineTranslated,
    hiddenWebflowId,
  ],
  orderings: [
    { title: "Newest", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: bilingualPreview({ media: "poster", date: "publishedAt" }),
});

export const podcastType = defineType({
  name: "podcast",
  title: "Podcast",
  type: "document",
  icon: MicrophoneIcon,
  fields: [
    title,
    slug,
    defineField({ name: "cover", title: "Square cover", type: "figure" }),
    defineField({ name: "image", title: "Header photo", type: "figure" }),
    defineField({ name: "description", title: "Short description", type: "localeText" }),
    defineField({ name: "intro", type: "localeText" }),
    defineField({
      name: "episodes",
      type: "array",
      of: [
        defineArrayMember({
          name: "episode",
          type: "object",
          fields: [
            defineField({ name: "title", type: "localeString" }),
            defineField({ name: "description", type: "localeText" }),
            defineField({ name: "audio", type: "file", options: { accept: "audio/*" } }),
            defineField({ name: "audioUrl", title: "Or audio URL", type: "url" }),
            defineField({ name: "duration", title: "Duration (seconds)", type: "number" }),
            defineField({ name: "publishedAt", type: "date" }),
          ],
          preview: {
            select: { fr: "title.fr", en: "title.en", subtitle: "publishedAt" },
            prepare: ({ fr, en, subtitle }) => ({ title: fr ?? en, subtitle }),
          },
        }),
      ],
    }),
    defineField({
      name: "credits",
      type: "array",
      of: [
        defineArrayMember({
          name: "credit",
          type: "object",
          fields: [
            defineField({ name: "role", type: "localeString" }),
            defineField({ name: "names", type: "string" }),
          ],
          preview: { select: { title: "role.fr", subtitle: "names" } },
        }),
      ],
    }),
    defineField({ name: "note", title: "Funding note", type: "localeText" }),
    defineField({ name: "order", type: "number" }),
    seo,
    machineTranslated,
    hiddenWebflowId,
  ],
  preview: bilingualPreview({ media: "cover" }),
});

/* École Converse programs: MC Converse, Podcasts, Events… */
export const programType = defineType({
  name: "program",
  title: "Program",
  type: "document",
  icon: RocketIcon,
  fields: [
    title,
    slug,
    defineField({ name: "image", type: "figure" }),
    defineField({
      name: "tagline",
      type: "localeText",
      description: "One line under the title (MC Converse : « Le rap, c’est du journalisme »).",
    }),
    defineField({ name: "body", title: "Intro", type: "localeRichText" }),
    defineField({
      name: "about",
      type: "localeRichText",
      description: "Beside the “About” label, over the button.",
    }),
    defineField({ name: "cta", type: "localeCta" }),
    defineField({
      name: "musicVideos",
      title: "Music videos",
      type: "array",
      of: [
        defineArrayMember({
          name: "musicVideo",
          type: "object",
          fields: [
            defineField({ name: "title", type: "localeString" }),
            defineField({ name: "year", type: "string" }),
            defineField({
              name: "url",
              title: "YouTube URL",
              type: "url",
              validation: (r) => r.required(),
            }),
            defineField({ name: "text", type: "localeText" }),
            defineField({ name: "artists", type: "localeString" }),
            defineField({ name: "mentor", title: "Mentor artist", type: "localeString" }),
            defineField({
              name: "poster",
              type: "figure",
              description: "Optional. Defaults to the YouTube thumbnail.",
            }),
          ],
          preview: { select: { title: "title.fr", subtitle: "year", media: "poster" } },
        }),
      ],
    }),
    defineField({
      name: "podcasts",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "podcast" }] })],
    }),
    defineField({
      name: "cohortTrack",
      title: "Cohort track",
      description:
        "List this track's cohorts (people with a cohort in it, filterable by year) in place of the alumni below.",
      type: "string",
      options: { list: COHORT_TRACKS },
    }),
    defineField({
      name: "alumni",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "person" }] })],
      hidden: ({ document }) => Boolean(document?.cohortTrack),
    }),
    defineField({
      name: "quote",
      type: "object",
      fields: [
        defineField({ name: "image", type: "figure" }),
        defineField({ name: "text", type: "localeText" }),
        defineField({ name: "attribution", type: "string" }),
        defineField({ name: "source", type: "localeString" }),
      ],
    }),
    defineField({
      name: "video",
      type: "object",
      description: "A featured video under the quote.",
      fields: [
        defineField({ name: "title", type: "localeString" }),
        defineField({ name: "text", type: "localeText" }),
        defineField({ name: "url", title: "Video URL (YouTube, Vimeo)", type: "url" }),
        defineField({ name: "moreUrl", title: "“See all” link", type: "url" }),
        defineField({ name: "moreLabel", title: "“See all” label", type: "localeString" }),
      ],
    }),
    defineField({
      name: "series",
      type: "reference",
      to: [{ type: "series" }],
      description: "Lists this series' latest articles on the page.",
    }),
    defineField({
      name: "support",
      title: "Show “Support projects like this one”",
      description: "A donate button under the video.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "form",
      title: "Sign-up form",
      type: "object",
      description: "Leave empty for no form.",
      fields: [
        defineField({ name: "title", type: "localeString" }),
        defineField({ name: "text", type: "localeText" }),
      ],
    }),
    defineField({
      name: "linkTo",
      title: "Card links to",
      type: "string",
      description:
        "Where the École Converse card goes. “Podcasts index” shows this program's page at /balados instead of under /ecole-converse.",
      options: {
        list: [
          { title: "This program page", value: "self" },
          { title: "Podcasts index", value: "podcasts" },
        ],
        layout: "radio",
      },
      initialValue: "self",
    }),
    defineField({ name: "order", type: "number" }),
    seo,
    machineTranslated,
  ],
  preview: bilingualPreview({ media: "image" }),
});

/* S'outiller: practical guides, filed under their own categories (Logement,
   Immigration…), separate from the newsroom's sections. */
export const guideCategoryType = defineType({
  name: "guideCategory",
  title: "Guide category",
  type: "document",
  icon: FolderIcon,
  fields: [
    ...taxonomyFields,
    defineField({
      name: "order",
      type: "number",
      description: "Position in the S’outiller filters.",
    }),
  ],
  preview: taxonomyPreview,
  orderings: [{ title: "Menu order", name: "order", by: [{ field: "order", direction: "asc" }] }],
});

export const guideType = defineType({
  name: "guide",
  title: "Guide",
  type: "document",
  icon: BookIcon,
  fields: [
    title,
    slug,
    defineField({
      name: "summary",
      type: "localeText",
      description: "One or two lines, shown on the card and under the title.",
    }),
    defineField({ name: "image", type: "figure" }),
    defineField({
      name: "category",
      type: "reference",
      to: [{ type: "guideCategory" }],
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({ name: "body", type: "localeRichText" }),
    seo,
    machineTranslated,
  ],
  orderings: [
    { title: "Newest", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: bilingualPreview({ media: "image", date: "publishedAt" }),
});

export const positionType = defineType({
  name: "position",
  title: "Open position",
  type: "document",
  icon: CaseIcon,
  fields: [
    title,
    slug,
    defineField({
      name: "meta",
      title: "Type · location",
      type: "localeString",
      description: "e.g. Full-time · Montréal",
    }),
    defineField({ name: "summary", type: "localeText" }),
    defineField({ name: "responsibilities", type: "localeStringList" }),
    defineField({ name: "profile", title: "Ideal profile", type: "localeStringList" }),
    defineField({ name: "open", type: "boolean", initialValue: true }),
    defineField({ name: "order", type: "number" }),
    machineTranslated,
  ],
  preview: bilingualPreview(),
});

/* Stories from partner outlets, shown in the Independent Media Portal rail
   of each language whose title is filled in. */
export const partnerStoryType = defineType({
  name: "partnerStory",
  title: "Partner story",
  type: "document",
  icon: LinkIcon,
  fields: [
    title,
    defineField({ name: "url", title: "URL", type: "url", validation: (r) => r.required() }),
    defineField({ name: "image", type: "figure" }),
    defineField({ name: "partner", type: "string", title: "Outlet name" }),
    defineField({ name: "partnerLogo", type: "image" }),
    defineField({ name: "publishedAt", type: "date" }),
  ],
  preview: bilingualPreview({ media: "image", date: "publishedAt" }, "title"),
});

/* Inbox: voice notes, written stories, applications and contact messages sent
   from the site. Created by the API routes, never by hand. */
export const submissionType = defineType({
  name: "submission",
  title: "Submission",
  type: "document",
  icon: EnvelopeIcon,
  readOnly: ({ currentUser }) => !currentUser?.roles.some((r) => r.name === "administrator"),
  fields: [
    defineField({
      name: "kind",
      type: "string",
      options: {
        list: [
          { title: "Voice note", value: "voice" },
          { title: "Written story", value: "text" },
          { title: "Application", value: "application" },
          { title: "Program sign-up", value: "program" },
          { title: "Event sign-up", value: "event" },
          { title: "Contact", value: "contact" },
        ],
      },
    }),
    defineField({
      name: "status",
      type: "string",
      options: { list: ["new", "read", "archived"], layout: "radio" },
      initialValue: "new",
      readOnly: false,
    }),
    defineField({ name: "audio", type: "file" }),
    defineField({ name: "cv", title: "CV", type: "file" }),
    defineField({ name: "message", type: "text" }),
    defineField({ name: "name", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "interests", type: "string" }),
    defineField({
      name: "context",
      type: "string",
      description: "Which form or position it came from.",
    }),
    defineField({ name: "language", type: "string" }),
    defineField({ name: "submittedAt", type: "datetime" }),
  ],
  orderings: [
    { title: "Newest", name: "newest", by: [{ field: "submittedAt", direction: "desc" }] },
  ],
  preview: {
    select: {
      kind: "kind",
      name: "name",
      context: "context",
      date: "submittedAt",
      status: "status",
    },
    prepare: ({ kind, name, context, date, status }) => ({
      title: `${status === "new" ? "● " : ""}${name || "Anonymous"}`,
      subtitle: [kind, context, date?.slice(0, 10)].filter(Boolean).join(" · "),
    }),
  },
});
