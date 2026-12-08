/* Placeholder guides for S'outiller, in both languages: the fixtures serve
   them when no Sanity project is configured, and `npm run seed:guides`
   writes them into Sanity. Swap for the newsroom's own guides. */
import type { L, Para } from "./copy";

export interface GuideCategoryCopy {
  key: string;
  title: L<string>;
  slug: L<string>;
  description: L<string>;
}

export interface GuideCopy {
  key: string;
  category: string;
  title: L<string>;
  slug: L<string>;
  summary: L<string>;
  date: string;
  body: L<Para[]>;
}

export const GUIDE_CATEGORIES: GuideCategoryCopy[] = [
  {
    key: "logement",
    title: { fr: "Logement", en: "Housing" },
    slug: { fr: "logement", en: "housing" },
    description: {
      fr: "Bail, hausses de loyer, réparations : connaître vos droits comme locataire.",
      en: "Leases, rent increases, repairs: know your rights as a tenant.",
    },
  },
  {
    key: "immigration",
    title: { fr: "Immigration", en: "Immigration" },
    slug: { fr: "immigration", en: "immigration" },
    description: {
      fr: "Statuts, démarches et services pour les personnes nouvellement arrivées.",
      en: "Status, paperwork and services for newcomers.",
    },
  },
  {
    key: "travail",
    title: { fr: "Travail", en: "Work" },
    slug: { fr: "travail", en: "work" },
    description: {
      fr: "Normes du travail, salaire, congés et recours en emploi.",
      en: "Labour standards, pay, leave and recourse at work.",
    },
  },
  {
    key: "sante",
    title: { fr: "Santé", en: "Health" },
    slug: { fr: "sante", en: "health" },
    description: {
      fr: "S’orienter dans le réseau de la santé et trouver du soutien.",
      en: "Finding your way through the health system and getting support.",
    },
  },
  {
    key: "droits",
    title: { fr: "Droits & recours", en: "Rights & recourse" },
    slug: { fr: "droits-recours", en: "rights-recourse" },
    description: {
      fr: "Porter plainte, se faire accompagner, faire valoir ses droits.",
      en: "Filing a complaint, getting help, standing up for your rights.",
    },
  },
];

const PLACEHOLDER: L<Para[]> = {
  fr: [
    "Ce guide est un exemple de contenu. Il sera remplacé par un guide rédigé par l’équipe de La Converse.",
    { lead: "Avant de commencer", text: "rassemblez vos documents et notez les dates importantes." },
    { lead: "Les étapes", text: "suivez-les dans l’ordre et gardez une trace de chaque échange." },
    { lead: "Où trouver de l’aide", text: "des organismes communautaires peuvent vous accompagner gratuitement." },
    "Une question sur ce guide? Écrivez-nous : nous le mettrons à jour.",
  ],
  en: [
    "This guide is placeholder content. It will be replaced by a guide written by the La Converse team.",
    { lead: "Before you start", text: "gather your documents and note the key dates." },
    { lead: "The steps", text: "follow them in order and keep a record of every exchange." },
    { lead: "Where to get help", text: "community organizations can support you free of charge." },
    "A question about this guide? Write to us and we’ll update it.",
  ],
};

const guide = (
  key: string,
  category: string,
  date: string,
  title: L<string>,
  slug: L<string>,
  summary: L<string>,
): GuideCopy => ({ key, category, date, title, slug, summary, body: PLACEHOLDER });

export const GUIDES: GuideCopy[] = [
  guide(
    "hausse-loyer",
    "logement",
    "2026-11-28",
    { fr: "Refuser une hausse de loyer", en: "Refusing a rent increase" },
    { fr: "refuser-une-hausse-de-loyer", en: "refusing-a-rent-increase" },
    {
      fr: "Les délais à respecter, la lettre à envoyer et ce qui se passe ensuite au Tribunal.",
      en: "The deadlines, the letter to send and what happens next at the Tribunal.",
    },
  ),
  guide(
    "reparations",
    "logement",
    "2026-10-14",
    { fr: "Obtenir des réparations de son propriétaire", en: "Getting your landlord to make repairs" },
    { fr: "obtenir-des-reparations", en: "getting-repairs" },
    {
      fr: "Moisissures, chauffage, infiltrations : comment documenter et exiger les travaux.",
      en: "Mould, heating, leaks: how to document the problem and demand the work.",
    },
  ),
  guide(
    "residence-permanente",
    "immigration",
    "2026-11-20",
    { fr: "Comprendre les étapes de la résidence permanente", en: "Understanding the steps to permanent residency" },
    { fr: "etapes-residence-permanente", en: "permanent-residency-steps" },
    {
      fr: "Les programmes, les documents à prévoir et les délais à connaître.",
      en: "The programs, the documents to plan for and the timelines to know.",
    },
  ),
  guide(
    "ramq",
    "immigration",
    "2026-09-30",
    { fr: "S’inscrire à la RAMQ en arrivant au Québec", en: "Registering with the RAMQ on arrival in Quebec" },
    { fr: "inscription-ramq", en: "ramq-registration" },
    {
      fr: "Qui y a droit, le délai de carence et les ressources en attendant.",
      en: "Who’s eligible, the waiting period and where to turn in the meantime.",
    },
  ),
  guide(
    "salaire-impaye",
    "travail",
    "2026-11-05",
    { fr: "Récupérer un salaire impayé", en: "Recovering unpaid wages" },
    { fr: "recuperer-un-salaire-impaye", en: "recovering-unpaid-wages" },
    {
      fr: "Porter plainte à la CNESST, étape par étape, même sans statut permanent.",
      en: "Filing a complaint with the CNESST, step by step, even without permanent status.",
    },
  ),
  guide(
    "premier-emploi",
    "travail",
    "2026-08-22",
    { fr: "Vos droits à votre premier emploi", en: "Your rights at your first job" },
    { fr: "droits-premier-emploi", en: "rights-first-job" },
    {
      fr: "Salaire minimum, pauses, heures supplémentaires : ce que la loi garantit.",
      en: "Minimum wage, breaks, overtime: what the law guarantees.",
    },
  ),
  guide(
    "medecin-famille",
    "sante",
    "2026-10-30",
    { fr: "Trouver un médecin de famille", en: "Finding a family doctor" },
    { fr: "trouver-un-medecin-de-famille", en: "finding-a-family-doctor" },
    {
      fr: "Le guichet d’accès, les GMF et les options quand l’attente s’étire.",
      en: "The access desk, family medicine groups and options while you wait.",
    },
  ),
  guide(
    "sante-mentale",
    "sante",
    "2026-09-12",
    { fr: "Ressources gratuites en santé mentale", en: "Free mental health resources" },
    { fr: "ressources-sante-mentale", en: "mental-health-resources" },
    {
      fr: "Lignes d’écoute, organismes et services adaptés aux jeunes.",
      en: "Helplines, community groups and services for young people.",
    },
  ),
  guide(
    "plainte-police",
    "droits",
    "2026-11-12",
    { fr: "Porter plainte contre la police", en: "Filing a complaint against the police" },
    { fr: "porter-plainte-contre-la-police", en: "filing-a-police-complaint" },
    {
      fr: "Le Commissaire à la déontologie policière, les délais et l’accompagnement possible.",
      en: "The police ethics commissioner, the deadlines and the support available.",
    },
  ),
  guide(
    "aide-juridique",
    "droits",
    "2026-10-02",
    { fr: "Avoir accès à l’aide juridique", en: "Getting legal aid" },
    { fr: "acces-aide-juridique", en: "getting-legal-aid" },
    {
      fr: "Les critères d’admissibilité et les cliniques juridiques gratuites.",
      en: "Eligibility criteria and free legal clinics.",
    },
  ),
];
