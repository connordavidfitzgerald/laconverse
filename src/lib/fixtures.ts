/* Stand-in content, lifted from the Figma frames, served whenever no Sanity
   project is configured (see content.ts). Once the Webflow import has run the
   site never reads this file. Images are left empty on purpose — cards render
   their placeholder tone instead. */
import type { Lang } from "../i18n";
import type {
  AboutData,
  Article,
  ArticleCard,
  Category,
  ContactData,
  DonateData,
  EventsData,
  InvolveData,
  PodcastsPageData,
  StudioData,
  GiveYourVoiceData,
  Guide,
  GuidesData,
  HomeData,
  EcoleData,
  Person,
  Podcast,
  PodcastCard,
  Program,
  ProgramCard,
  Settings,
  Video,
  RichText,
} from "./types";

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
  type Para,
} from "./copy";
import { GUIDE_CATEGORIES, GUIDES } from "./guides";
import { slugify } from "./slugify";

type L<T> = Record<Lang, T>;

let k = 0;
const key = () => `k${(k++).toString(36)}`;
const p = (text: string, style = "normal") => ({
  _type: "block",
  _key: key(),
  style,
  markDefs: [],
  children: [{ _type: "span", _key: key(), text, marks: [] }],
});
const paras = (...texts: string[]): RichText => texts.map((t) => p(t)) as RichText;
const rich = (list: Para[]): RichText => blocks(list, key()) as RichText;

/* ---- Categories --------------------------------------------------------- */

const CATS: { slug: L<string>; title: L<string> }[] = [
  {
    slug: { en: "democracy-power", fr: "democratie-pouvoir" },
    title: { en: "Democracy & Power", fr: "Démocratie & pouvoir" },
  },
  { slug: { en: "society", fr: "societe" }, title: { en: "Society", fr: "Société" } },
  { slug: { en: "migration", fr: "migrations" }, title: { en: "Migration", fr: "Migrations" } },
  {
    slug: { en: "neighbourhoods", fr: "quartiers" },
    title: { en: "Neighbourhoods", fr: "Quartiers" },
  },
  { slug: { en: "world", fr: "monde" }, title: { en: "World", fr: "Monde" } },
  {
    slug: { en: "nothing-but-love", fr: "que-du-love" },
    title: { en: "Nothing but Love", fr: "Que du love" },
  },
  { slug: { en: "solutions", fr: "solutions" }, title: { en: "Solutions", fr: "Solutions" } },
];
const cat = (i: number, lang: Lang) => ({ title: CATS[i].title[lang], slug: CATS[i].slug[lang] });

/* ---- People ------------------------------------------------------------- */

const PEOPLE: {
  name: string;
  slug: string;
  role: L<string>;
  bio?: L<string>;
  group: "team" | "collaborator";
}[] = [
  {
    name: "Lela Savić",
    slug: "lela-savic",
    role: { en: "Editor-in-chief", fr: "Rédactrice en chef" },
    group: "team",
  },
  {
    name: "Aya Boucenna",
    slug: "aya-boucenna",
    role: { en: "Video journalist", fr: "Journaliste vidéo" },
    group: "team",
  },
  {
    name: "Nouri Nesrouche",
    slug: "nouri-nesrouche",
    group: "team",
    role: { en: "Senior journalist", fr: "Journaliste sénior" },
    bio: {
      en: "Active in community and cultural development, Nouri draws on more than twenty years of journalism experience.",
      fr: "Actif dans le développement communautaire et culturel, Nouri s’appuie sur plus de vingt ans d’expérience en journalisme.",
    },
  },
  {
    name: "Labib Benslama",
    slug: "labib-benslama",
    role: { en: "Videographer", fr: "Vidéaste" },
    group: "team",
  },
  {
    name: "Nada Kheddiem",
    slug: "nada-kheddiem",
    role: { en: "Journalist", fr: "Journaliste" },
    group: "team",
  },
  {
    name: "María Gabriela Aguzzi",
    slug: "maria-gabriela-aguzzi",
    role: { en: "Freelance journalist", fr: "Journaliste pigiste" },
    group: "collaborator",
  },
  {
    name: "Pablo A. Ortiz",
    slug: "pablo-a-ortiz",
    role: { en: "Photographer", fr: "Photographe" },
    group: "collaborator",
  },
  {
    name: "Sonia Ekiyor-Katimi",
    slug: "sonia-ekiyor-katimi",
    role: { en: "Illustrator", fr: "Illustratrice" },
    group: "collaborator",
  },
];

export const people = (lang: Lang): Person[] =>
  PEOPLE.map((x) => ({
    name: x.name,
    slug: x.slug,
    role: x.role[lang],
    bio: x.bio?.[lang] ?? null,
    image: null,
  }));

const nouri = { name: "Nouri Nesrouche", slug: "nouri-nesrouche" };

/* ---- Articles ----------------------------------------------------------- */

const NOORAN_BODY: L<RichText> = {
  en: [
    p(
      "It was one year ago today that a 15-year-old boy was fatally shot by a Longueuil, Que., police officer responding to a 911 call reporting masked and armed individuals.",
    ),
    p(
      "Nooran Rezayi was with friends, sitting on the curb of a residential street in the Longueuil borough of Saint-Hubert, when officers arrived at the scene.",
    ),
    p("Nooran was shot and killed barely 10 seconds after police showed up."),
    p("He was unarmed."),
    p(
      "The shooting led to three separate investigations, but still the family is looking for answers as to what really happened on that day.",
    ),
    p("A demonstration in front of city hall", "h2"),
    p(
      "“There’s a lot of frustration,” said Fernando Belton, a lawyer representing the Rezayi family.",
    ),
    p(
      "On Monday evening, the family is holding a vigil in honour of Nooran and will walk from the local police station to the quiet street where their son was shot.",
    ),
    p("Many investigations but few answers", "h2"),
    p(
      "The Bureau des enquêtes indépendantes (BEI) was tasked with investigating the circumstances of Nooran’s death and the actions of police officers that day.",
    ),
    p(
      "It’s yet to be determined whether the police officer who shot and killed the teen will be charged.",
    ),
  ] as RichText,
  fr: [
    p(
      "Il y a un an jour pour jour, un garçon de 15 ans était abattu par un policier de Longueuil qui répondait à un appel au 911 signalant des individus masqués et armés.",
    ),
    p(
      "Nooran Rezayi était assis avec des amis sur le bord d’une rue résidentielle de Saint-Hubert lorsque les policiers sont arrivés sur les lieux.",
    ),
    p("Nooran a été tué à peine 10 secondes après l’arrivée de la police."),
    p("Il n’était pas armé."),
    p(
      "Trois enquêtes distinctes ont été ouvertes, mais la famille cherche toujours à comprendre ce qui s’est réellement passé ce jour-là.",
    ),
    p("Une manifestation devant l’hôtel de ville", "h2"),
    p("« Il y a beaucoup de frustration », affirme Fernando Belton, avocat de la famille Rezayi."),
    p(
      "Lundi soir, la famille tiendra une vigile en l’honneur de Nooran et marchera du poste de police jusqu’à la rue tranquille où leur fils a été abattu.",
    ),
    p("Beaucoup d’enquêtes, peu de réponses", "h2"),
    p(
      "Le Bureau des enquêtes indépendantes (BEI) a été chargé d’enquêter sur les circonstances de la mort de Nooran et sur les agissements des policiers ce jour-là.",
    ),
    p("Il reste à déterminer si le policier qui a abattu l’adolescent sera accusé."),
  ] as RichText,
};

const ARTS: { slug: L<string>; title: L<string>; dek?: L<string>; cat: number; date: string }[] = [
  {
    slug: {
      en: "montreal-adopts-amended-motion-on-gaza",
      fr: "montreal-adopte-une-motion-amendee-sur-gaza",
    },
    title: {
      en: "Montreal adopts amended motion on Gaza following a divisive debate",
      fr: "Montréal adopte une motion amendée sur Gaza après un débat qui divise",
    },
    dek: {
      en: "Projet Montréal’s tabled motion was ultimately adopted, but not without some significant amendments.",
      fr: "La motion déposée par Projet Montréal a finalement été adoptée, mais non sans amendements importants.",
    },
    cat: 0,
    date: "2026-09-24",
  },
  {
    slug: { en: "montreal-nord-post-39-scandal", fr: "montreal-nord-scandale-du-poste-39" },
    title: {
      en: "“We’ve been saying it for years” – In Montréal-Nord, the Post 39 scandal surprises no one",
      fr: "« On le dit depuis des années » – À Montréal-Nord, le scandale du poste 39 ne surprend personne",
    },
    cat: 0,
    date: "2026-09-20",
  },
  {
    slug: {
      en: "domestic-violence-beyond-the-bruises",
      fr: "violence-conjugale-au-dela-des-bleus",
    },
    title: {
      en: "Domestic violence – beyond the bruises, the fear of losing your children",
      fr: "Violence conjugale – au-delà des bleus, la peur de perdre ses enfants",
    },
    cat: 1,
    date: "2026-09-17",
  },
  {
    slug: {
      en: "liza-hammar-reframes-the-debate-on-the-veil",
      fr: "liza-hammar-recadre-le-debat-sur-le-voile",
    },
    title: {
      en: "Researcher Liza Hammar reframes the debate on the veil",
      fr: "La chercheuse Liza Hammar recadre le débat sur le voile",
    },
    cat: 5,
    date: "2026-09-12",
  },
  {
    slug: { en: "law-94-confusion-and-fear", fr: "loi-94-confusion-et-peur" },
    title: {
      en: "Law 94: Confusion and fear over inconsistent application",
      fr: "Loi 94 : confusion et peur face à une application incohérente",
    },
    cat: 2,
    date: "2026-09-08",
  },
  {
    slug: { en: "responses-to-police-racism", fr: "reponses-au-racisme-policier" },
    title: {
      en: "Why do responses to police racism struggle to take hold?",
      fr: "Pourquoi les réponses au racisme policier peinent-elles à s’imposer?",
    },
    cat: 0,
    date: "2026-09-02",
  },
  {
    slug: { en: "moose-cree-dictionary", fr: "dictionnaire-cri-de-moose" },
    title: {
      en: "New community-led dictionary helps endangered Moose Cree language thrive",
      fr: "Un dictionnaire communautaire aide la langue crie de Moose, menacée, à survivre",
    },
    cat: 5,
    date: "2026-08-28",
  },
  {
    slug: { en: "one-year-after-nooran-rezayis-death", fr: "un-an-apres-la-mort-de-nooran-rezayi" },
    title: {
      en: "One year after Nooran Rezayi’s death, family and friends demand answers",
      fr: "Un an après la mort de Nooran Rezayi, ses proches réclament des réponses",
    },
    cat: 0,
    date: "2026-08-25",
  },
];

const cardFor = (i: number, lang: Lang): ArticleCard => {
  const a = ARTS[i];
  return {
    _id: `article-${i}-${lang}`,
    title: a.title[lang],
    slug: a.slug[lang],
    dek: a.dek?.[lang] ?? null,
    publishedAt: `${a.date}T12:00:00Z`,
    image: null,
    categories: [cat(a.cat, lang)],
    authors: [nouri],
  };
};

/* Enough cards to exercise "load more". */
export const articles = (lang: Lang): ArticleCard[] =>
  Array.from({ length: 16 }, (_, n) => {
    const i = n % ARTS.length;
    const c = cardFor(i, lang);
    return n < ARTS.length ? c : { ...c, _id: `${c._id}-${n}`, slug: `${c.slug}-${n}` };
  });

export function article(lang: Lang, slug: string): Article | null {
  const card = articles(lang).find((a) => a.slug === slug);
  if (!card) return null;
  const i = ARTS.findIndex((a) => slug.startsWith(a.slug[lang]));
  const other: Lang = lang === "en" ? "fr" : "en";
  return {
    ...card,
    body: NOORAN_BODY[lang],
    storyPrompt:
      lang === "en"
        ? "Have you ever been racially profiled?"
        : "Avez-vous déjà été victime de profilage racial?",
    seo: null,
    translations: [{ language: other, slug: ARTS[i].slug[other] }],
    authorsFull: people(lang).filter((x) => x.slug === "nouri-nesrouche"),
  };
}

export const categories = (lang: Lang): (Category & { count: number })[] =>
  CATS.map((_, i) => ({
    ...cat(i, lang),
    description: CATEGORY_COPY[CATS[i].slug.fr]?.description[lang] ?? null,
    count: articles(lang).filter((a) => a.categories[0].slug === cat(i, lang).slug).length,
  }));

export function category(lang: Lang, slug: string) {
  const c = categories(lang).find((x) => x.slug === slug);
  if (!c) return null;
  const list = articles(lang).filter((a) => a.categories.some((x) => x.slug === slug));
  return { ...c, total: list.length, articles: list.slice(0, 12) };
}

export function author(lang: Lang, slug: string) {
  const person = people(lang).find((x) => x.slug === slug);
  if (!person) return null;
  const list = articles(lang).filter((a) => a.authors.some((x) => x.slug === slug));
  return { ...person, total: list.length, articles: list.slice(0, 12) };
}

/* ---- Videos ------------------------------------------------------------- */

export const videos = (lang: Lang): Video[] =>
  [7, 5, 1, 2].map((i, n) => ({
    _id: `video-${n}-${lang}`,
    title: ARTS[i].title[lang],
    slug: ARTS[i].slug[lang],
    poster: null,
    duration: 94,
    publishedAt: `${ARTS[i].date}T12:00:00Z`,
    categories: [cat(ARTS[i].cat, lang)],
    src: null,
    videoUrl: null,
    body: NOORAN_BODY[lang],
    authorsFull: people(lang).filter((x) => x.slug === "nouri-nesrouche"),
    translations: [
      { language: lang === "en" ? "fr" : "en", slug: ARTS[i].slug[lang === "en" ? "fr" : "en"] },
    ],
    seo: null,
  }));

/* ---- Guides (S'outiller) ------------------------------------------------- */

const guideFor = (i: number, lang: Lang): Guide => {
  const g = GUIDES[i];
  const c = GUIDE_CATEGORIES.find((x) => x.key === g.category);
  const other: Lang = lang === "en" ? "fr" : "en";
  return {
    _id: `guide-${g.key}`,
    title: g.title[lang],
    slug: g.slug[lang],
    summary: g.summary[lang],
    image: null,
    publishedAt: `${g.date}T12:00:00Z`,
    category: c ? { title: c.title[lang], slug: c.slug[lang] } : null,
    body: rich(g.body[lang]),
    translations: [{ language: other, slug: g.slug[other] }],
    seo: null,
  };
};

export const guides = (lang: Lang): GuidesData => ({
  guides: GUIDES.map((_, i) => guideFor(i, lang)).sort((a, b) =>
    (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
  ),
  categories: GUIDE_CATEGORIES.map((c) => ({
    title: c.title[lang],
    slug: c.slug[lang],
    description: c.description[lang],
  })),
});

export function guide(lang: Lang, slug: string): Guide | null {
  const i = GUIDES.findIndex((g) => g.slug[lang] === slug);
  return i < 0 ? null : guideFor(i, lang);
}

/* ---- Podcasts ----------------------------------------------------------- */

const PODS = [
  {
    slug: "ma-colere-et-moi",
    title: "Ma colère et moi",
    description: {
      en: "A four-episode podcast where Neelam, Fatima, Alexey and Matteo talk about anger, unfiltered.",
      fr: "Ma colère et moi, c’est un podcast de 4 épisodes animé par Neelam, Fatima, Alexey et Matteo qui jasent de cette émotion-là sans filtre.",
    },
    episodes: [],
  },
  {
    slug: "elle-veut-elle-veut",
    title: "Elle veut, elle veut",
    description: {
      en: "At the crossroads of media, social and cultural realities, Elle veut, elle veut explores the rise of masculinism and its impact on girls.",
      fr: "Au croisement des réalités médiatiques, sociales et culturelles, Elle veut, elle veut explore la montée du masculinisme et ses impacts sur les filles.",
    },
    episodes: [
      {
        title: "L’homme ou l’ours?",
        description:
          "Dans ce premier épisode du balado Elle veut, elle veut, quatre jeunes journalistes — Melissa, Abigael, Razane et Malika — partent d’une question virale : « L’homme ou l’ours? »",
        duration: 1609,
      },
      {
        title: "Du primaire jusqu’à l’université",
        description:
          "Dans ce deuxième épisode, au tour des jeunes femmes de partager leurs expériences vécues à l’école et sur les réseaux sociaux.",
        duration: 2063,
      },
      {
        title: "Être supérieur(e)",
        description:
          "Les garçons prennent la parole pour ce 3e épisode, où ils partagent leurs perspectives sur la masculinité, examinent les stéréotypes et déconstruisent les attentes.",
        duration: 2496,
      },
      {
        title: "C’est quoi un vrai homme?",
        description:
          "Pour conclure la série, cet épisode cherche à comprendre ce qui se joue réellement derrière ces expériences — et pourquoi ces enjeux prennent aujourd’hui autant de place.",
        duration: 1695,
      },
    ],
  },
  {
    slug: "pas-tout-montreal",
    title: "Pas tout Montréal",
    description: {
      en: "Is a racialized 16-year-old living in Montréal’s neighbourhoods allowed to dream?",
      fr: "Est-ce qu’on s’autorise à rêver quand on est un.e jeune « racisé.e » de 16 ans qui vit dans les quartiers montréalais?",
    },
    episodes: [],
  },
  {
    slug: "unboxed",
    title: "Unboxed",
    description: {
      en: "Hosted in English by Rena, Gheerti, Maiya and Charlie.",
      fr: "Animé en anglais par Rena, Gheerti, Maiya et Charlie.",
    },
    episodes: [],
  },
];

export const podcasts = (lang: Lang): PodcastCard[] =>
  PODS.map((x, i) => ({
    _id: `podcast-${i}-${lang}`,
    title: x.title,
    slug: x.slug,
    cover: null,
    description: x.description[lang],
    episodeCount: x.episodes.length || 12,
  }));

export function podcast(lang: Lang, slug: string): Podcast | null {
  const i = PODS.findIndex((x) => x.slug === slug);
  if (i < 0) return null;
  const x = PODS[i];
  return {
    ...podcasts(lang)[i],
    image: null,
    intro: x.description[lang],
    episodes: x.episodes.map((e, n) => ({ _key: `e${n}`, ...e, src: null, publishedAt: null })),
    credits: [
      { role: "Journalistes", names: "Melissa, Abigael, Razane et Malika" },
      { role: "Réalisation", names: "Lela Savić" },
      { role: "Montage et narration", names: "Nancy Pettinicchio" },
      { role: "Prise de son", names: "Paloma Daris" },
      { role: "Mixage", names: "Paloma Daris & Taylor Wilson" },
      { role: "Illustration", names: "Kassandra Duchesne" },
    ],
    note: "Ce projet a été réalisé grâce au soutien du ministère de la Culture et des Communications du Québec (MCCQ).",
    translations: [],
    seo: null,
  };
}

/* ---- Programs ----------------------------------------------------------- */

const PROGRAMS: (ProgramCard & { lang?: never })[] = [
  {
    _id: "program-journalism",
    title: "Journalism",
    slug: "journalism",
    image: null,
    linkTo: "self",
  },
  {
    _id: "program-mc-converse",
    title: "MC Converse",
    slug: "mc-converse",
    image: null,
    linkTo: "self",
  },
  { _id: "program-podcasts", title: "Podcasts", slug: "podcasts", image: null, linkTo: "self" },
];

export const programs = (lang: Lang): ProgramCard[] =>
  PROGRAMS.map((x) => ({
    ...x,
    title:
      lang === "fr" && x.slug === "podcasts"
        ? "Balados"
        : lang === "fr" && x.slug === "journalism"
          ? "Journalisme"
          : x.title,
    // The French slugs, as in Sanity.
    slug:
      lang === "fr" && x.slug === "podcasts"
        ? "balados"
        : lang === "fr" && x.slug === "journalism"
          ? "journalisme"
          : x.slug,
  }));

const ALUMNI = ["lela-savic", "nouri-nesrouche", "labib-benslama", "aya-boucenna"];

/* École Converse's cohorts (in Sanity: each person's `cohorts`). */
const COHORT_PEOPLE: [name: string, track: string, year: number, bio?: string][] = [
  ["Akashi", "mc-converse", 2025],
  ["Kitana", "mc-converse", 2025],
  ["Genki", "mc-converse", 2024],
  ["Versatol", "mc-converse", 2024],
  [
    "Kamille (Kamilou)",
    "mc-converse",
    2023,
    "Kamille (Kamilou) est une jeune auteure compositrice et interprète originaire de Rosemont La Petite Patrie.",
  ],
  ["Sabrina Laradji", "journalisme", 2024],
  ["Sènan Guèdègbé", "journalisme", 2024],
  ["Melissa Moktefi", "balados", 2026],
  ["Maiya", "balados", 2023],
];

const cohortPeople = (track?: string): Person[] =>
  COHORT_PEOPLE.filter(([, t]) => !track || t === track)
    .map(([name, t, year, bio]) => ({
      name,
      slug: slugify(name),
      image: null,
      role: null,
      bio: bio ?? null,
      cohorts: [{ track: t, year }],
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

export function program(lang: Lang, slug: string): Program | null {
  const card = programs(lang).find((x) => x.slug === slug);
  const copy = card && PROGRAM_COPY[card._id];
  if (!card || !copy) return null;
  const en = lang === "en";
  return {
    ...card,
    tagline: copy.tagline[lang],
    body: rich(copy.body[lang]),
    about: rich(copy.about[lang]),
    cta: {
      label: en ? "Join École Converse" : "Rejoindre l’École Converse",
      url: "mailto:info@laconverse.com?subject=%C3%89cole%20Converse",
    },
    quote: null,
    video: null,
    articles: card._id === "program-journalism" ? articles(lang).slice(0, 3) : [],
    musicVideos:
      card._id === "program-mc-converse"
        ? MUSIC_VIDEOS.map((v) => ({
            _key: v._key,
            title: v.title[lang],
            year: v.year,
            url: v.url,
            text: v.text[lang],
            artists: v.artists[lang],
            mentor: v.mentor,
            poster: null,
          }))
        : [],
    podcasts: card._id === "program-podcasts" ? podcasts(lang) : [],
    cohortTrack: card._id === "program-mc-converse" ? "mc-converse" : null,
    alumni:
      card._id === "program-mc-converse"
        ? cohortPeople("mc-converse")
        : people(lang).filter((x) => ALUMNI.includes(x.slug)),
    support: false,
    form: null,
    translations: [
      {
        language: (en ? "fr" : "en") as Lang,
        slug: programs(en ? "fr" : "en").find((x) => x._id === card._id)!.slug,
      },
    ],
    seo: null,
  };
}

/* ---- Singletons --------------------------------------------------------- */

export const settings = (lang: Lang): Settings => ({
  email: "info@laconverse.com",
  donateUrl: null,
  newsletterAction: null,
  // From the live Webflow site. The design also shows WhatsApp and Facebook;
  // add them in Site settings once the accounts are confirmed.
  socials: [
    { platform: "instagram", url: "https://www.instagram.com/conversecommunaute/" },
    { platform: "tiktok", url: "https://www.tiktok.com/@laconversemedia" },
    { platform: "linkedin", url: "https://www.linkedin.com/company/laconversemedia/" },
    { platform: "youtube", url: "https://www.youtube.com/channel/UCoygPvRVMFlixEecSAErqlw" },
  ],
  menuCategories: CATS.map((_, i) => cat(i, lang)),
  voicePrompt: null,
  seo: {
    title: "La Converse",
    description:
      lang === "en"
        ? "La Converse is an independent, non-profit news outlet in Montréal."
        : "La Converse est un média indépendant et sans but lucratif à Montréal.",
  },
});

export const home = (lang: Lang): HomeData => {
  const list = articles(lang);
  return {
    lead: list[0],
    topStories: list.slice(1, 7),
    videos: videos(lang),
    podcasts: podcasts(lang),
    partnerStories: [6, 7].map((i, n) => ({
      _id: `partner-${n}`,
      title: ARTS[i].title[lang],
      url: "https://example.com",
      image: null,
      partner: "Media partner",
      partnerLogo: null,
      publishedAt: ARTS[i].date,
    })),
    categories: categories(lang),
    ecole: { title: HOME_ECOLE.title[lang], text: HOME_ECOLE.text[lang], image: null },
    seo: null,
  };
};

export const VALUES_TITLE: L<string> = {
  fr: "Nos 10 valeurs pour un journalisme dialogue",
  en: "Our 10 values for a journalism of dialogue",
};

export const VALUES: L<[string, string][]> = {
  fr: [
    [
      "Un journalisme respectueux",
      "En tant que média, nous sommes conscients que nos choix ont des répercussions sur la vie des gens. Pour nous, les mots et les actions ont leur importance. À La Converse, vous n’êtes pas des sujets d’articles, vous faites partie d’une communauté. Nous prenons le temps de vous écouter et nous travaillons avec vous avant, pendant et après la publication de nos reportages.",
    ],
    [
      "Un journalisme propulsé par vos besoins",
      "Nous ne croyons pas à la pornographie de la pauvreté. Nos reportages doivent répondre aux besoins, questions et préoccupations des collectivités. Notre équipe pratique un journalisme anti-oppressif, sensible au trauma, et elle comprend qu’il y a souvent des sous-courants historiques et politiques qui affectent les communautés d’aujourd’hui.",
    ],
    [
      "Un journalisme relationnel",
      "Nous ne nous contentons pas de survoler un sujet pour en extraire une histoire ; nous nous engageons à avoir des conversations consensuelles, à établir des relations humaines ainsi qu’à partager des histoires nuancées et inédites qui révèlent une palette de vérités.",
    ],
    [
      "Un journalisme transparent",
      "Les journalistes sont parmi les personnes dont on se méfie le plus aujourd’hui. Nous voulons regagner votre confiance en partageant avec vous la façon dont nous élaborons nos articles. Pourquoi choisit-on un sujet ? Comment effectue-t-on nos recherches ? Quelle est notre position ? Qu’est-ce qu’on ignore ? Quelles sont nos erreurs ? Qu’a-t-on appris ?",
    ],
    [
      "Une approche ascendante",
      "Nos sujets partent de vous. Nous nous concentrons sur les systèmes – et non sur les symptômes. Nous ne voulons pas parler des gens, nous voulons que les gens nous parlent de sujets importants pour eux.",
    ],
    [
      "Une structure équitable",
      "Être journaliste vient avec beaucoup de responsabilités. À La Converse, nous tenons à honorer cet engagement et à construire une équipe de journalistes représentatifs de notre société. Nous allons mettre en pratique la diversité et l’inclusion au-delà des mots-clés et des photos de groupe.",
    ],
    [
      "L’impact avant les clics",
      "Notre raison d’être est la recherche d’histoires non virales. Nous voulons prendre le temps de fouiller des sujets qui sont d’intérêt pour vous.",
    ],
    [
      "L’introspection",
      "À La Converse, nous essayerons toujours de mieux faire et de ne jamais partir du principe que nous avons toutes les réponses. Nous nous engageons à toujours remettre en question l’impact de nos choix afin de méditer sur les meilleures façons de vous servir.",
    ],
    [
      "Une constante évolution",
      "Nous valorisons les idées et écoutons les préoccupations de tous. Nous nous efforçons de créer une communauté dans laquelle le désaccord est accepté, la prise de risque encouragée, et l’échec considéré comme un apprentissage précieux. Participez à cette évolution avec nous.",
    ],
    [
      "Collaborer pour avoir plus d’impact",
      "Nous collaborons avec des organes de presse et d’autres organisations qui partagent nos valeurs afin de regrouper nos ressources, nos données et nos histoires. Dans la mesure du possible, nous mettons à la disposition du public les données à l’origine de nos enquêtes.",
    ],
  ],
  en: [
    [
      "Respectful journalism",
      "As a media outlet, we know our choices affect people’s lives. To us, words and actions matter. At La Converse, you are not the subjects of articles; you are part of a community. We take the time to listen to you, and we work with you before, during and after our stories are published.",
    ],
    [
      "Journalism driven by your needs",
      "We do not believe in poverty porn. Our reporting must answer the needs, questions and concerns of communities. Our team practises anti-oppressive, trauma-informed journalism, and understands that historical and political undercurrents often shape communities today.",
    ],
    [
      "Relational journalism",
      "We don’t skim the surface of a subject to extract a story; we commit to consensual conversations, to building human relationships, and to sharing nuanced, untold stories that reveal a range of truths.",
    ],
    [
      "Transparent journalism",
      "Journalists are among the most distrusted people today. We want to win back your trust by sharing how we put our stories together. Why do we choose a subject? How do we research it? Where do we stand? What don’t we know? What mistakes have we made? What have we learned?",
    ],
    [
      "A bottom-up approach",
      "Our stories start with you. We focus on systems, not symptoms. We don’t want to talk about people; we want people to talk to us about the issues that matter to them.",
    ],
    [
      "An equitable structure",
      "Being a journalist comes with great responsibility. At La Converse, we are determined to honour that commitment and build a team of journalists who reflect our society. We will put diversity and inclusion into practice beyond keywords and group photos.",
    ],
    [
      "Impact before clicks",
      "Our purpose is to seek out stories that aren’t viral. We want to take the time to dig into the subjects that matter to you.",
    ],
    [
      "Introspection",
      "At La Converse, we will always try to do better and never assume we have all the answers. We commit to always questioning the impact of our choices, so we can reflect on the best ways to serve you.",
    ],
    [
      "Constant evolution",
      "We value ideas and listen to everyone’s concerns. We strive to build a community where disagreement is accepted, risk-taking encouraged, and failure seen as a valuable lesson. Join us in this evolution.",
    ],
    [
      "Collaborating for greater impact",
      "We work with news organizations and other groups that share our values to pool our resources, data and stories. Wherever possible, we make the data behind our investigations available to the public.",
    ],
  ],
};

export const about = (lang: Lang): AboutData => ({
  title: lang === "en" ? "About us" : "À propos",
  image: null,
  intro: rich(ABOUT.intro[lang]),
  chapters: ABOUT.chapters.map((c) => ({
    _key: c._key,
    title: c.title[lang],
    body: rich(c.body[lang]),
  })),
  pillarsTitle: ABOUT.pillarsTitle[lang],
  pillars: ABOUT.pillars.map((x) => ({
    _key: x._key,
    title: x.title[lang],
    text: x.text[lang],
    cta: { label: null, url: x.url[lang] },
  })),
  closing: {
    title: ABOUT.closing.title[lang],
    body: rich(ABOUT.closing.body[lang]),
    ctas: ABOUT.closing.ctas.map((c) => ({ label: c.label[lang], url: c.url?.[lang] ?? null })),
  },
  statements: [],
  principlesTitle: ABOUT.principlesTitle[lang],
  principlesImage: null,
  principles: ABOUT.principles[lang].map(([title, body], i) => ({
    _key: `p${i}`,
    title,
    body: paras(...body),
    image: null,
  })),
  valuesTitle: VALUES_TITLE[lang],
  values: VALUES[lang].map(([title, text], i) => ({ _key: `v${i}`, title, text })),
  team: people(lang).filter((_, i) => PEOPLE[i].group === "team"),
  collaborators: people(lang).filter((_, i) => PEOPLE[i].group === "collaborator"),
  sections: [
    {
      _key: "news",
      title: lang === "en" ? "News" : "Nouvelles",
      kind: "series",
      articles: articles(lang).slice(0, 3),
    },
  ],
  partners: [],
  seo: null,
});

export const ecole = (lang: Lang): EcoleData => {
  const en = lang === "en";
  return {
    title: ECOLE.title[lang],
    image: null,
    kicker: ECOLE.kicker[lang],
    introTitle: ECOLE.introTitle[lang],
    intro: rich(ECOLE.intro[lang]),
    cta: {
      label: en ? "Join École Converse" : "Rejoindre l’École Converse",
      url: "mailto:info@laconverse.com?subject=%C3%89cole%20Converse",
    },
    approach: {
      title: en ? "Approach" : "Approche",
      image: null,
      body: rich(ECOLE.approach[lang]),
    },
    why: {
      title: ECOLE.why.title[lang],
      image: null,
      body: rich(ECOLE.why.body[lang]),
      aside: rich(ECOLE.why.aside[lang]),
    },
    stats: en
      ? [
          { value: "8", label: "cohorts since 2021" },
          { value: "50+", label: "young people trained" },
          { value: "3", label: "streams: journalism, podcasting, creative writing" },
          { value: "100%", label: "of participants paid" },
        ]
      : [
          { value: "8", label: "cohortes depuis 2021" },
          { value: "50+", label: "jeunes formé·e·s" },
          { value: "3", label: "volets : journalisme, balado, écriture créative" },
          { value: "100%", label: "des participant·e·s rémunéré·e·s" },
        ],
    steps: en
      ? [
          {
            title: "Apply",
            text: "Tell us about yourself and the stories that matter in your community.",
          },
          {
            title: "Train, paid",
            text: "Join a cohort and learn through a series of hands-on workshops with mentors from the newsroom and the arts. Every participant is paid.",
          },
          {
            title: "Report with your community",
            text: "Produce reports, portraits, podcasts and creative projects with people largely unseen in mainstream media, published on La Converse.",
          },
          {
            title: "Join the newsroom",
            text: "After the program, participants can go on to join the La Converse newsroom.",
          },
        ]
      : [
          {
            title: "Postulez",
            text: "Parlez-nous de vous et des histoires qui comptent dans votre communauté.",
          },
          {
            title: "Formez-vous, rémunéré·e",
            text: "Joignez une cohorte et apprenez au fil d’ateliers pratiques avec des mentors de la salle de presse et du milieu artistique. Chaque participant·e est rémunéré·e.",
          },
          {
            title: "Racontez avec votre communauté",
            text: "Produisez des reportages, des portraits, des balados et des projets créatifs avec des personnes invisibles dans les médias traditionnels, publiés sur La Converse.",
          },
          {
            title: "Joignez la salle de presse",
            text: "Après le programme, les participant·e·s peuvent se joindre à la salle de presse de La Converse.",
          },
        ],
    programs: programs(lang),
    cohorts: (
      [
        [2025, "MC Converse", "MC Converse", 7],
        [2024, "Journalism", "Journalisme", 6],
        [2024, "MC Converse", "MC Converse", 4],
        [2024, "Podcasts", "Balados", 9],
        [2023, "MC Converse", "MC Converse", 7],
        [2023, "Podcasts", "Balados", 4],
        [2022, "Journalism", "Journalisme", 10],
        [2021, "Journalism", "Journalisme", 5],
      ] as const
    ).map(([year, trackEn, trackFr, count]) => ({ year, track: en ? trackEn : trackFr, count })),
    alumni: cohortPeople(),
    support: {
      title: en ? "Support École Converse" : "Soutenez l’École Converse",
      body: en
        ? paras(
            "Every participant at École Converse is paid for their work, so the school depends on the foundations, institutions and individuals who fund it. Your support goes directly to paying participants and mentors, and to producing the stories, podcasts and songs each cohort publishes.",
            "Past cohorts have produced the podcasts Pas tout Montréal and Ma colère et moi, the MC Converse rap song “Jamais trop tard” and reporting published on La Converse. To fund a cohort or propose a partnership, write to us.",
          )
        : paras(
            "Chaque participant·e de l’École Converse est rémunéré·e pour son travail : l’école dépend donc des fondations, des institutions et des personnes qui la financent. Votre soutien sert directement à rémunérer les participant·e·s et les mentors, et à produire les reportages, balados et chansons que publie chaque cohorte.",
            "Les cohortes passées ont produit les balados Pas tout Montréal et Ma colère et moi, la chanson rap « Jamais trop tard » de MC Converse et des reportages publiés sur La Converse. Pour financer une cohorte ou proposer un partenariat, écrivez-nous.",
          ),
      ctas: [
        {
          label: en ? "Fund a cohort" : "Financez une cohorte",
          url: "mailto:info@laconverse.com?subject=%C3%89cole%20Converse",
        },
        {
          label: en ? "Donate" : "Faire un don",
          url: en ? "/en/donate" : "/donner",
        },
      ],
      partners: [{ name: "Fondation Filles d’Action", logo: null, url: null }],
    },
    form: en
      ? {
          title: "Join École Converse",
          text: "Tell us a little about yourself and we will be in touch before the next cohort begins.",
        }
      : {
          title: "Rejoignez l’École Converse",
          text: "Parlez-nous un peu de vous et nous vous écrirons avant le début de la prochaine cohorte.",
        },
    seo: null,
  };
};

export const giveYourVoice = (lang: Lang): GiveYourVoiceData => {
  const en = lang === "en";
  const pos = (slug: string, title: string, meta: string) => ({
    _id: `position-${slug}`,
    slug,
    title,
    meta,
    summary: en
      ? "Report on the neighbourhoods, people and issues that mainstream media too often overlook — working hand in hand with the communities concerned."
      : "Couvrir les quartiers, les gens et les enjeux que les grands médias négligent trop souvent — main dans la main avec les communautés concernées.",
    responsibilities: en
      ? [
          "Develop story ideas with community members and partners",
          "Report, write and fact-check articles in French or English",
          "Collaborate with our video and podcast teams",
          "Take part in public events and editorial meetings",
        ]
      : [
          "Développer des idées de reportages avec la communauté et nos partenaires",
          "Enquêter, rédiger et vérifier des articles en français ou en anglais",
          "Collaborer avec nos équipes vidéo et balado",
          "Participer aux événements publics et aux réunions de rédaction",
        ],
    profile: en
      ? [
          "Rooted in, or closely connected to, a Montréal community",
          "Curious, rigorous and a strong listener",
          "Experience in journalism is an asset, not a requirement",
        ]
      : [
          "Ancré·e dans une communauté montréalaise, ou proche d’elle",
          "Curieux·se, rigoureux·se et à l’écoute",
          "Une expérience en journalisme est un atout, pas une exigence",
        ],
    translations: [],
  });
  return {
    title: en ? "Give your voice" : "Donnez votre voix",
    intro: en
      ? "We are looking for journalists, freelancers and collaborators from the communities we cover. Help us tell the stories that too often go unheard."
      : "Nous cherchons des journalistes, pigistes et collaborateur·rice·s issu·e·s des communautés que nous couvrons. Aidez-nous à raconter les histoires qu’on entend trop peu.",
    openApplication: en
      ? {
          title: "Can’t find your profile?",
          text: "We are always looking for motivated journalists and collaborators. Send us an open application.",
        }
      : {
          title: "Vous ne trouvez pas votre profil?",
          text: "Nous sommes toujours à la recherche de journalistes et collaborateur·rice·s motivé·e·s. Envoyez-nous une candidature spontanée.",
        },
    culture: {
      title: "Culture",
      image: null,
      text: en
        ? "La Converse is a small, close-knit newsroom. We work in French and English, share our editorial decisions openly and make space for every voice around the table."
        : "La Converse est une petite rédaction tissée serré. Nous travaillons en français et en anglais, partageons ouvertement nos décisions éditoriales et faisons de la place à chaque voix autour de la table.",
    },
    apply: en
      ? { title: "Apply", text: "Tell us who you are and why this role speaks to you." }
      : { title: "Postuler", text: "Dites-nous qui vous êtes et pourquoi ce poste vous parle." },
    positions: en
      ? [
          pos("community-journalist", "Community journalist", "Full-time · Montréal"),
          pos("freelance-reporter", "Freelance reporter", "Freelance · Remote"),
          pos("video-producer", "Video producer", "Contract · Montréal"),
          pos("social-media-coordinator", "Social media coordinator", "Part-time · Hybrid"),
        ]
      : [
          pos("journaliste-communautaire", "Journaliste communautaire", "Temps plein · Montréal"),
          pos("journaliste-pigiste", "Journaliste pigiste", "Pige · À distance"),
          pos("producteur-video", "Producteur·rice vidéo", "Contrat · Montréal"),
          pos(
            "coordination-medias-sociaux",
            "Coordination médias sociaux",
            "Temps partiel · Hybride",
          ),
        ],
    seo: null,
  };
};

export const contact = (lang: Lang): ContactData => {
  const en = lang === "en";
  return {
    title: "Contact",
    subtitle: en ? "Questions? Leave us a message." : "Des questions? Laissez-nous un message.",
    image: null,
    intro: null,
    links: [
      {
        prompt: en ? "Want to write for La Converse?" : "Envie d’écrire pour La Converse?",
        cta: {
          label: en ? "Careers" : "Carrières",
          url: en ? "/en/get-involved/give-your-voice" : "/engagez-vous/donnez-votre-voix",
        },
      },
      {
        prompt: en
          ? "Want to learn more about journalism?"
          : "Envie d’en apprendre plus sur le journalisme?",
        cta: {
          label: "École Converse",
          url: en ? "/en/ecole-converse" : "/ecole-converse",
        },
      },
    ],
    seo: null,
  };
};

export const donate = (lang: Lang): DonateData => {
  const en = lang === "en";
  return {
    title: en ? "Donate" : "Je donne",
    image: null,
    intro: rich(DONATE.intro[lang]),
    support: { title: DONATE.support.title[lang], text: DONATE.support.text[lang] },
    sections: DONATE.sections.map((x) => ({
      _key: x._key,
      label: x.label[lang],
      body: rich(x.body[lang]),
    })),
    zeffyForms: {},
    zeffyUrl: null,
    goal: 50000,
    raised: 22135,
    presets: {
      monthly: [5, 10, 15, 25],
      annually: [120, 200, 350, 500],
      once: [50, 100, 150, 200],
    },
    seo: null,
  };
};

export const studio = (lang: Lang): StudioData => ({
  title: "Studio Converse",
  image: null,
  kicker: STUDIO.kicker[lang],
  intro: STUDIO.intro[lang],
  studios: STUDIO.studios.map((x) => ({
    _key: x._key,
    name: x.name[lang],
    text: x.text[lang],
    image: null,
    bookUrl: "mailto:info@laconverse.com?subject=Studio%20Converse",
  })),
  seo: null,
});

export const podcastsPage = (lang: Lang): PodcastsPageData => {
  const c = PODCASTS_PAGE.collaborate;
  return {
    title: PODCASTS_PAGE.title[lang],
    kicker: PODCASTS_PAGE.kicker[lang],
    intro: PODCASTS_PAGE.intro[lang],
    podcasts: podcasts(lang),
    collaborate: {
      title: c.title[lang],
      text: c.text[lang],
      image: null,
      prompt: c.prompt[lang],
      options: c.options.map((o) => ({
        title: o.title[lang],
        text: o.text[lang],
        url: o.url[lang],
      })),
      cta: null,
    },
    seo: null,
  };
};

export const events = (lang: Lang): EventsData => ({
  title: EVENTS_PAGE.title[lang],
  kicker: EVENTS_PAGE.kicker[lang],
  coffee: {
    title: EVENTS_PAGE.coffee.title[lang],
    text: EVENTS_PAGE.coffee.text[lang],
    cta: { label: EVENTS_PAGE.coffee.cta.label[lang], url: EVENTS_PAGE.coffee.cta.url[lang] },
  },
  intro: EVENTS_PAGE.intro[lang],
  initiatives: EVENTS_PAGE.initiatives.map((x) => ({
    _key: x._key,
    title: x.title[lang],
    text: x.text?.[lang] ?? null,
    image: null,
    videoUrl: null,
    cta: x.cta ? { label: x.cta.label[lang], url: x.cta.url[lang] } : null,
  })),
  seo: null,
});

export const involve = (lang: Lang): InvolveData => ({
  title: INVOLVE_PAGE.title[lang],
  image: null,
  kicker: INVOLVE_PAGE.kicker[lang],
  groups: INVOLVE_PAGE.groups.map((g) => ({
    _key: g._key,
    title: g.title[lang],
    links: g.links.map((l) => ({ label: l.label[lang], url: l.url?.[lang] ?? null })),
  })),
  seo: null,
});
