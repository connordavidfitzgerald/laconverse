/* The client's page copy (December 2026), French as supplied and English
   translated from it. Two readers: fixtures.ts serves it when no Sanity
   project is configured, and `npm run seed:copy` writes it into Sanity.
   Once seeded, Sanity is the source: edit there, not here. */
import { href, type Lang } from "../i18n";

export type L<T> = Record<Lang, T>;

/** A paragraph, a bullet whose lead is set in bold, or a paragraph of
    small print (registration numbers, legal notes). */
export type Para = string | { lead: string; text: string } | { small: string };

/** Portable Text blocks with stable keys (`prefix` + index). */
export function blocks(paras: Para[], prefix: string) {
  return paras.map((para, i) => {
    const _key = `${prefix}${i}`;
    if (typeof para === "object" && "small" in para)
      return {
        _type: "block",
        _key,
        style: "small",
        markDefs: [],
        children: [{ _type: "span", _key: `${_key}s`, text: para.small, marks: [] }],
      };
    return typeof para === "string"
      ? {
          _type: "block",
          _key,
          style: "normal",
          markDefs: [],
          children: [{ _type: "span", _key: `${_key}s`, text: para, marks: [] }],
        }
      : {
          _type: "block",
          _key,
          style: "normal",
          listItem: "bullet",
          level: 1,
          markDefs: [],
          children: [
            { _type: "span", _key: `${_key}a`, text: para.lead, marks: ["strong"] },
            { _type: "span", _key: `${_key}b`, text: ` ${para.text}`, marks: [] },
          ],
        };
  });
}

/** A link in each language: a route, or the same URL in both. */
const to = (route: Parameters<typeof href>[1], slug?: string): L<string> => ({
  fr: href("fr", route, slug),
  en: href("en", route, slug),
});

/* ---- Sections: a line on the site, a question for the newsroom ---------- */

export const CATEGORY_COPY: Record<string, { description: L<string>; question: L<string> }> = {
  "democratie-pouvoir": {
    description: {
      fr: "Décrypter les décisions, les institutions et les rapports de pouvoir.",
      en: "Decoding decisions, institutions and power relations.",
    },
    question: { fr: "Qui exerce le pouvoir et comment ?", en: "Who holds power, and how?" },
  },
  societe: {
    description: {
      fr: "Explorer les réalités, les inégalités et les enjeux de notre société.",
      en: "Exploring the realities, inequalities and issues of our society.",
    },
    question: {
      fr: "Quelles réalités vivent les personnes et pourquoi ?",
      en: "What realities are people living, and why?",
    },
  },
  migrations: {
    description: {
      fr: "Raconter les parcours et les défis des personnes migrantes.",
      en: "Telling the journeys and challenges of migrants.",
    },
    question: {
      fr: "Comment les migrations et les frontières façonnent-elles les vies ?",
      en: "How do migration and borders shape lives?",
    },
  },
  quartiers: {
    description: {
      fr: "Raconter la vie de nos quartiers et donner la parole à ceux qui les font vivre.",
      en: "Telling the life of our neighbourhoods and giving a voice to the people who bring them to life.",
    },
    question: {
      fr: "Que se passe-t-il dans nos quartiers et comment évoluent-ils ?",
      en: "What is happening in our neighbourhoods, and how are they changing?",
    },
  },
  monde: {
    description: {
      fr: "Un journalisme international qui privilégie les voix locales plutôt que les regards importés.",
      en: "International journalism that favours local voices over imported perspectives.",
    },
    question: {
      fr: "Que se passe-t-il ailleurs et pourquoi est-ce important ?",
      en: "What is happening elsewhere, and why does it matter?",
    },
  },
  "que-du-love": {
    description: {
      fr: "Mettre en lumière les personnes et les initiatives qui font du bien à nos communautés.",
      en: "Shining a light on the people and initiatives doing good in our communities.",
    },
    question: {
      fr: "Qui fait une différence dans sa communauté ?",
      en: "Who is making a difference in their community?",
    },
  },
  solutions: {
    description: {
      fr: "Explorer les initiatives et les réponses concrètes aux défis de notre société.",
      en: "Exploring initiatives and concrete responses to the challenges facing our society.",
    },
    question: {
      fr: "Qu’est-ce qui est mis en place pour répondre à un problème, et est-ce que ça fonctionne ?",
      en: "What is being done to address a problem, and is it working?",
    },
  },
};

/* ---- Je donne ----------------------------------------------------------- */

const DONATE_LEAD: L<string> = {
  fr: "Chaque contribution nous rapproche d’un média plus solide, plus indépendant et capable de poursuivre son travail à long terme.",
  en: "Every contribution brings us closer to a stronger, more independent media outlet, able to keep doing its work for the long term.",
};

export const DONATE = {
  support: { title: { fr: "Soutenir La Converse", en: "Support La Converse" }, text: DONATE_LEAD },
  intro: {
    fr: [
      DONATE_LEAD.fr,
      "Depuis nos débuts, nous écoutons, nous racontons, nous créons des espaces de dialogue et nous faisons émerger d’autres perspectives et solutions. Notre journalisme prend racine dans les communautés marginalisées et donne la parole à celles et ceux qu’on entend trop peu.",
      "Depuis 2020, l’École Converse a aussi formé plus de 100 jeunes au journalisme, en ouvrant les portes du métier à des personnes issues de communautés sous-représentées dans les médias.",
      "C’est grâce à vous. ♥",
    ],
    en: [
      DONATE_LEAD.en,
      "Since we started, we have listened, told stories, created spaces for dialogue and brought other perspectives and solutions to light. Our journalism is rooted in marginalized communities and gives a voice to those we hear from too rarely.",
      "Since 2020, École Converse has also trained more than 100 young people in journalism, opening the doors of the profession to people from communities underrepresented in the media.",
      "That’s thanks to you. ♥",
    ],
  } as L<Para[]>,
  sections: [
    {
      _key: "about",
      label: {
        fr: "Ce journalisme est accessible gratuitement. Votre soutien nous permet de le faire vivre.",
        en: "This journalism is free to access. Your support keeps it alive.",
      },
      body: {
        fr: [
          "La Converse est un média indépendant à but non lucratif. Nous ne diffusons aucune publicité ni aucun contenu journalistique commandité. Notre financement repose sur les dons du public, les fondations, certaines subventions gouvernementales, les crédits d’impôt destinés aux organisations journalistiques et les revenus de nos activités. Aucun donateur, partenaire ou bailleur de fonds ne peut choisir nos sujets, orienter nos reportages ou intervenir dans nos décisions éditoriales.",
          "Plus nous pouvons compter sur le soutien direct de nos lecteurs, plus nous renforçons notre indépendance.",
          {
            small:
              "La Converse est une organisation journalistique enregistrée (OJE) auprès de l’Agence du revenu du Canada, sous le numéro 761651744 RR0001. Les dons admissibles peuvent donner droit à un reçu fiscal conformément aux règles applicables.",
          },
        ],
        en: [
          "La Converse is an independent non-profit media outlet. We run no advertising and no sponsored journalistic content. We are funded by public donations, foundations, some government grants, tax credits for journalism organizations and revenue from our activities. No donor, partner or funder can choose our topics, steer our reporting or intervene in our editorial decisions.",
          "The more we can count on direct support from our readers, the stronger our independence.",
          {
            small:
              "La Converse is a registered journalism organization (RJO) with the Canada Revenue Agency, under number 761651744 RR0001. Eligible donations may qualify for a tax receipt under the applicable rules.",
          },
        ],
      } as L<Para[]>,
    },
    {
      _key: "support",
      label: { fr: "À quoi serviront vos dons ?", en: "What will your donations support?" },
      body: {
        fr: [
          "Tous les revenus de La Converse sont réinvestis dans notre mission et dans le fonctionnement de notre organisation.",
          "Votre contribution nous permet de :",
          {
            lead: "Enquêter et informer.",
            text: "Rémunérer nos journalistes, approfondir les enjeux, vérifier les faits et interroger les institutions.",
          },
          {
            lead: "Faire vivre le dialogue.",
            text: "Aller à la rencontre des communautés et créer des espaces où les gens peuvent échanger sur les questions qui les concernent.",
          },
          {
            lead: "Former la relève.",
            text: "Accompagner les jeunes de l’École Converse dans l’apprentissage du journalisme et la production de leurs propres reportages.",
          },
          {
            lead: "Construire un média durable.",
            text: "Investir dans les personnes, les outils et les ressources nécessaires à notre organisme.",
          },
        ],
        en: [
          "All of La Converse’s revenue is reinvested in our mission and in running our organization.",
          "Your contribution allows us to:",
          {
            lead: "Investigate and inform.",
            text: "Pay our journalists, dig deeper into issues, check the facts and question institutions.",
          },
          {
            lead: "Keep the dialogue going.",
            text: "Meet communities and create spaces where people can talk about the issues that concern them.",
          },
          {
            lead: "Train the next generation.",
            text: "Support École Converse youth as they learn journalism and produce their own stories.",
          },
          {
            lead: "Build a lasting media outlet.",
            text: "Invest in the people, tools and resources our organization needs.",
          },
        ],
      } as L<Para[]>,
    },
  ],
};

/* ---- Studio Converse ---------------------------------------------------- */

export const STUDIO = {
  kicker: {
    fr: "Studio de podcast au cœur de la Petite Italie – Montréal",
    en: "Podcast studio in the heart of Little Italy – Montréal",
  },
  intro: {
    fr: "À la pointe de la technologie, nos studios d’enregistrement sont désormais disponibles pour la location, l’accompagnement de production et la production. Entrez dans le studio de votre choix, installez-vous confortablement et faites-vous emporter par la magie de cet espace.",
    en: "Equipped with the latest technology, our recording studios are now available for rental, production support and full production. Step into the studio of your choice, make yourself comfortable and let the magic of the space carry you away.",
  },
  /* Keyed as in Sanity, so seeding keeps each studio's photo and link. */
  studios: [
    {
      _key: "studio0",
      name: { fr: "Studio A", en: "Studio A" },
      text: {
        fr: "Ce studio enveloppé de parois en verre est lumineux et chaleureux. À la pointe de la technologie, notre studio offre une meilleure qualité audio à votre contenu grâce à un équipement de qualité professionnelle et un espace créatif qui vous permet de donner vie à votre vision.",
        en: "Wrapped in glass walls, this studio is bright and warm. Equipped with the latest technology, it gives your content better sound through professional-grade equipment and a creative space that lets you bring your vision to life.",
      },
    },
    {
      _key: "studio1",
      name: { fr: "Studio B", en: "Studio B" },
      text: {
        fr: "Ce studio privé, spacieux et parfaitement équipé vous permettra de libérer votre potentiel. Dans cet espace conçu pour les créateurs comme vous, vous ferez l’expérience d’un confort où vos idées pourront enfin prendre vie.",
        en: "This private, spacious, fully equipped studio lets you unleash your potential. In a space designed for creators like you, you’ll find the kind of comfort where your ideas can finally come to life.",
      },
    },
    {
      _key: "studio2",
      name: { fr: "Espace chill", en: "Chill space" },
      text: {
        fr: "Évadez-vous dans la tranquillité grâce à notre espace chill. Cette oasis, conçue pour vous décontracter, permet de laisser place à la créativité et à la réflexion afin de créer dans le confort.",
        en: "Escape into calm in our chill space. Designed to help you unwind, this oasis leaves room for creativity and reflection so you can create in comfort.",
      },
    },
    {
      _key: "studio3",
      name: { fr: "Espace de travail partagé", en: "Shared workspace" },
      text: {
        fr: "Notre espace de travail partagé vous fera découvrir une façon de travailler dynamique! Conçu pour inspirer, il vous permet d’être productif tout en ayant le plaisir de profiter d’un espace collaboratif pour que votre journée de travail soit tout sauf ordinaire.",
        en: "Our shared workspace will show you a dynamic way to work! Designed to inspire, it lets you be productive while enjoying a collaborative space that makes your workday anything but ordinary.",
      },
    },
  ],
};

/* ---- Homepage: the École Converse block --------------------------------- */

export const HOME_ECOLE = {
  title: { fr: "L’École Converse", en: "École Converse" },
  text: {
    fr: "À travers des formations en journalisme, en balado, en vidéo et en rap journalistique, elle accompagne une nouvelle génération de journalistes et d’artistes qui souhaitent se réapproprier leurs récits et explorer de nouvelles façons de raconter le monde.",
    en: "Through training in journalism, podcasting, video and journalistic rap, it supports a new generation of journalists and artists who want to reclaim their stories and explore new ways of telling the world.",
  },
};

/* ---- École Converse ----------------------------------------------------- */

export const ECOLE = {
  title: { fr: "L’École Converse", en: "École Converse" },
  kicker: {
    fr: "Former la relève. Raconter nos réalités. Repenser le journalisme.",
    en: "Training the next generation. Telling our realities. Rethinking journalism.",
  },
  introTitle: { fr: "C’est quoi, l’École Converse?", en: "What is École Converse?" },
  intro: {
    fr: [
      "L’École Converse est un espace de formation pensé par et pour les personnes issues de communautés sous-représentées dans les médias.",
      "À travers des formations en journalisme, en balado, en vidéo et en rap journalistique, elle accompagne une nouvelle génération de journalistes et d’artistes qui souhaitent se réapproprier leurs récits et explorer de nouvelles façons de raconter le monde.",
    ],
    en: [
      "École Converse is a training space designed by and for people from communities underrepresented in the media.",
      "Through training in journalism, podcasting, video and journalistic rap, it supports a new generation of journalists and artists who want to reclaim their stories and explore new ways of telling the world.",
    ],
  } as L<Para[]>,
  approach: {
    fr: [
      "Notre approche repose sur l’apprentissage par la pratique. Les jeunes apprennent à produire des reportages avec les communautés, à travers des ateliers, des rencontres avec des journalistes d’expérience et des expériences sur le terrain.",
      "Parce que l’engagement communautaire ne devrait pas être un privilège, l’École Converse offre des bourses de participation qui reconnaissent la valeur du temps et de l’engagement des jeunes.",
      "Leurs productions peuvent être diffusées sur les plateformes de La Converse. Pour certains, cette expérience devient aussi une porte d’entrée vers des collaborations professionnelles ou une place au sein de notre salle de rédaction.",
    ],
    en: [
      "Our approach is based on learning by doing. Young people learn to produce stories with communities, through workshops, meetings with experienced journalists and time in the field.",
      "Because community involvement shouldn’t be a privilege, École Converse offers participation bursaries that recognize the value of young people’s time and commitment.",
      "Their work can be published on La Converse’s platforms. For some, the experience also becomes a way into professional collaborations or a place in our newsroom.",
    ],
  } as L<Para[]>,
  why: {
    title: { fr: "Pourquoi l’École Converse?", en: "Why École Converse?" },
    body: {
      fr: [
        "Tout est parti d’une conviction : les communautés qui sont au cœur de l’actualité devraient aussi pouvoir participer à la manière dont leurs réalités sont racontées.",
        "Pourtant, leurs perspectives demeurent trop souvent absentes des salles de rédaction et des décisions qui façonnent l’information.",
        "Avec l’École Converse, nous souhaitons ouvrir de nouvelles portes vers le journalisme, mais aussi repenser sa pratique. Nous croyons en un journalisme de proximité, fondé sur l’écoute, le dialogue et la collaboration avec les communautés.",
      ],
      en: [
        "It all started with a conviction: the communities at the centre of the news should also have a part in how their realities are told.",
        "Yet their perspectives are still too often missing from newsrooms and from the decisions that shape the news.",
        "With École Converse, we want to open new doors into journalism, and also rethink how it is practised. We believe in close-to-the-ground journalism, built on listening, dialogue and collaboration with communities.",
      ],
    } as L<Para[]>,
    aside: {
      fr: [
        "Au-delà des techniques journalistiques, nous encourageons les jeunes à développer leur curiosité, leur esprit critique et leur sens des responsabilités envers les personnes dont ils racontent les histoires.",
        "Notre ambition : former une relève capable de raconter le monde dans toute sa complexité et de contribuer à un journalisme plus représentatif, accessible et ancré dans les communautés.",
      ],
      en: [
        "Beyond journalistic technique, we encourage young people to develop their curiosity, their critical thinking and their sense of responsibility toward the people whose stories they tell.",
        "Our ambition: to train a new generation able to tell the world in all its complexity and to contribute to journalism that is more representative, accessible and rooted in communities.",
      ],
    } as L<Para[]>,
  },
};

/* ---- École Converse programs -------------------------------------------- */

export interface ProgramCopy {
  tagline: L<string>;
  body: L<Para[]>;
  about: L<Para[]>;
}

/** Keyed by the program document's _id. */
export const PROGRAM_COPY: Record<string, ProgramCopy> = {
  "program-journalism": {
    tagline: { fr: "Apprendre sur le terrain", en: "Learning in the field" },
    body: {
      fr: [
        "Pilier fondateur de l’École Converse depuis 2020, le volet journalisme vise à démocratiser l’accès au métier et à faire évoluer les pratiques journalistiques.",
        "Ancrée dans le journalisme de dialogue de La Converse et inspirée des approches participatives, la formation encourage les jeunes à développer leur esprit critique, à questionner les récits dominants et à produire des reportages AVEC les communautés.",
      ],
      en: [
        "A founding pillar of École Converse since 2020, the journalism stream aims to open up access to the profession and to move journalistic practice forward.",
        "Rooted in La Converse’s dialogue journalism and inspired by participatory approaches, the training encourages young people to develop their critical thinking, question dominant narratives and produce stories WITH communities.",
      ],
    },
    about: {
      fr: [
        "À travers des ateliers pratiques et une immersion dans notre salle de rédaction, les jeunes apprennent à rechercher, vérifier et approfondir l’information, à mener des entrevues et à développer leurs propres sujets. Ils découvrent un journalisme qui prend naissance sur le terrain, favorise la participation citoyenne et rapproche les médias des communautés qu’il sert.",
      ],
      en: [
        "Through hands-on workshops and immersion in our newsroom, young people learn to research, verify and dig deeper into information, conduct interviews and develop their own stories. They discover a journalism that starts in the field, encourages civic participation and brings the media closer to the communities it serves.",
      ],
    },
  },
  "program-mc-converse": {
    tagline: { fr: "Le rap, c’est du journalisme", en: "Rap is journalism" },
    body: {
      fr: [
        "MC Converse est le volet rap de l’École Converse. Inspiré par la chanson Banlieusards de Kery James, ce programme invite les jeunes à utiliser le rap pour raconter leur vécu, questionner les injustices et porter un regard critique sur les réalités de leurs communautés.",
      ],
      en: [
        "MC Converse is École Converse’s rap stream. Inspired by Kery James’s song Banlieusards, the program invites young people to use rap to tell their lived experience, question injustice and take a critical look at the realities of their communities.",
      ],
    },
    about: {
      fr: [
        "Chaque cohorte réunit sept jeunes accompagnés d’artistes mentors — Raccoon en 2023 et 2024, puis Meryem Saci et Birdzontrack depuis 2025 — autour d’un projet collectif : écrire une chanson et réaliser un vidéoclip.",
        "À travers des ateliers d’écriture rap axés sur l’écoute, le dialogue et la sensibilité, les jeunes puisent dans leurs expériences et celles de leur quartier pour aborder des réalités souvent laissées de côté dans les médias traditionnels.",
        "Avec MC Converse, le rap devient un outil d’expression, de dialogue et de changement social.",
      ],
      en: [
        "Each cohort brings together seven young people, supported by mentor artists — Raccoon in 2023 and 2024, then Meryem Saci and Birdzontrack since 2025 — around a collective project: writing a song and making a music video.",
        "Through rap-writing workshops centred on listening, dialogue and sensitivity, the young people draw on their own experiences and those of their neighbourhoods to address realities often left out of the mainstream media.",
        "With MC Converse, rap becomes a tool for expression, dialogue and social change.",
      ],
    },
  },
  "program-podcasts": {
    tagline: { fr: "L’art du reportage audio", en: "The art of audio reporting" },
    body: {
      fr: [
        "Le volet balado de l’École Converse initie les jeunes au journalisme documentaire audio. Aux côtés de journalistes d’expérience, les jeunes apprennent à manier l’art de l’entrevue, à approfondir un sujet et à construire des récits qui donnent à entendre différentes perspectives. Par la proximité qu’il crée et l’espace qu’il accorde à la parole, le balado permet d’aborder les réalités humaines avec nuance, sensibilité et profondeur.",
      ],
      en: [
        "École Converse’s podcast stream introduces young people to audio documentary journalism. Alongside experienced journalists, they learn the art of the interview, how to explore a subject in depth and how to build stories that let different perspectives be heard. Because of the closeness it creates and the room it gives to people’s voices, the podcast lets us approach human realities with nuance, sensitivity and depth.",
      ],
    },
    about: {
      fr: [
        "Réalisés au sein de l’École Converse ou en partenariat avec des organismes communautaires, ces documentaires sonores placent l’écoute, la curiosité et la rencontre au cœur de la démarche journalistique. Chaque projet part des questions et des préoccupations des jeunes pour ouvrir le dialogue sur des enjeux de société.",
      ],
      en: [
        "Made within École Converse or in partnership with community organizations, these audio documentaries put listening, curiosity and encounter at the heart of the journalistic process. Each project starts from young people’s questions and concerns to open a dialogue on social issues.",
      ],
    },
  },
};

/* MC Converse's music videos, newest first. Keyed as in Sanity (pile-ou-face
   is already there), so seeding keeps any poster set on a video. */
export const MUSIC_VIDEOS = [
  {
    _key: "pile-ou-face",
    title: { fr: "Pile ou face", en: "Pile ou face" },
    year: "2026",
    url: "https://www.youtube.com/watch?v=-tb8Qw2JJJ8",
    text: {
      fr: "Pour cette quatrième cohorte, six jeunes artistes se réunissent autour de Pile ou face, un cypher qui explore les épreuves personnelles, les choix et les chemins parcourus pour aller de l’avant. À travers leurs textes, ils abordent des combats parfois invisibles et rappellent que derrière chaque personne se cache une histoire. Une création collective portée par la résilience et l’espoir de jours meilleurs.",
      en: "For this fourth cohort, six young artists come together around Pile ou face (“Heads or Tails”), a cypher exploring personal hardship, choices and the paths travelled to move forward. In their lyrics, they take on struggles that are sometimes invisible and remind us that behind every person lies a story. A collective creation carried by resilience and the hope of better days.",
    },
    artists: {
      fr: "De Lafe, Zdouki, Lex, Kevynx, Robin et JMK",
      en: "De Lafe, Zdouki, Lex, Kevynx, Robin and JMK",
    },
    mentor: "Meryem Saci",
  },
  {
    _key: "jamais-trop-tard",
    title: { fr: "Jamais trop tard", en: "Jamais trop tard" },
    year: "2025",
    url: "https://www.youtube.com/watch?v=JGBQ7N8UTNY",
    text: {
      fr: "Il n’est jamais trop tard pour changer de trajectoire, se relever ou trouver sa voie. Dans Jamais trop tard, sept jeunes artistes mettent en mots leurs expériences, leurs doutes et leurs ambitions. Entre colère, détermination et désir de réussir, chacun apporte son regard à une œuvre collective sur les obstacles que l’on traverse et la possibilité de prendre un nouveau départ.",
      en: "It’s never too late to change course, get back on your feet or find your way. In Jamais trop tard (“Never Too Late”), seven young artists put their experiences, doubts and ambitions into words. Between anger, determination and the drive to succeed, each brings their own view to a collective work about the obstacles we go through and the chance of a fresh start.",
    },
    artists: {
      fr: "Kitana, Bougelite, ZVCS, Drippy, Akashi Tony, Imene et Le Ptit Kester",
      en: "Kitana, Bougelite, ZVCS, Drippy, Akashi Tony, Imene and Le Ptit Kester",
    },
    mentor: "Meryem Saci",
  },
  {
    _key: "cest-pas-la-fin-du-hood",
    title: { fr: "C’est pas la fin du hood", en: "C’est pas la fin du hood" },
    year: "2024",
    url: "https://www.youtube.com/watch?v=98jzTJuoHrI",
    text: {
      fr: "Violence armée, consommation de drogue, mauvaises influences : les quartiers populaires sont souvent abordés à travers leurs difficultés. Avec C’est pas la fin du hood, six jeunes artistes proposent un autre regard sur ces réalités. Sans nier les obstacles, ils affirment leurs ambitions, leur attachement à leur quartier et leur volonté de construire leur avenir au-delà des préjugés.",
      en: "Gun violence, drug use, bad influences: working-class neighbourhoods are often seen only through their difficulties. With C’est pas la fin du hood (“It’s Not the End of the Hood”), six young artists offer another look at these realities. Without denying the obstacles, they assert their ambitions, their attachment to their neighbourhood and their determination to build a future beyond prejudice.",
    },
    artists: {
      fr: "Genki, The Developer, BigJ Chérubin, Versatol, SMG et YBB Wit Da Heat",
      en: "Genki, The Developer, BigJ Chérubin, Versatol, SMG and YBB Wit Da Heat",
    },
    mentor: "Raccoon",
  },
  {
    _key: "hood-heroes",
    title: { fr: "Hood Heroes", en: "Hood Heroes" },
    year: "2023",
    url: "https://www.youtube.com/watch?v=f-wVWtDsuIo",
    text: {
      fr: "Pour la première cohorte de MC Converse, sept jeunes artistes réunis sous le nom des Messagers Converse explorent les réalités de leurs quartiers. Précarité, pauvreté, isolement social et aspirations personnelles traversent leurs textes. Avec Hood Heroes, ils abordent les difficultés qui marquent leur quotidien tout en affirmant leur volonté de dépasser les circonstances dans lesquelles ils ont grandi et de construire leur propre avenir.",
      en: "For MC Converse’s first cohort, seven young artists brought together as the Messagers Converse explore the realities of their neighbourhoods. Precarity, poverty, social isolation and personal aspirations run through their lyrics. With Hood Heroes, they take on the hardships of their daily lives while asserting their determination to rise above the circumstances they grew up in and build their own future.",
    },
    artists: {
      fr: "Terry Wouj, Kamilou, Youbee, SteinZ, Dreamkid, Snowside et ENOMiS",
      en: "Terry Wouj, Kamilou, Youbee, SteinZ, Dreamkid, Snowside and ENOMiS",
    },
    mentor: "Raccoon",
  },
];

/* ---- Balados (the podcasts index) --------------------------------------- */

export const PODCASTS_PAGE = {
  title: { fr: "Balados", en: "Podcasts" },
  kicker: { fr: "Prendre le temps de dialoguer", en: "Taking the time for dialogue" },
  intro: {
    fr: "À travers des documentaires audio et des conversations, La Converse prend le temps d’explorer les enjeux de société, de croiser les perspectives et de faire place au dialogue.",
    en: "Through audio documentaries and conversations, La Converse takes the time to explore social issues, bring different perspectives together and make room for dialogue.",
  },
  collaborate: {
    title: {
      fr: "Vous avez une histoire à raconter ? Parlons-en.",
      en: "Got a story to tell? Let’s talk.",
    },
    text: {
      fr: "La Converse produit ses propres balados documentaires et collabore également avec des organismes communautaires pour donner vie à des projets audio qui explorent les enjeux et les réalités de notre société.",
      en: "La Converse produces its own documentary podcasts and also works with community organizations to bring to life audio projects that explore the issues and realities of our society.",
    },
    prompt: { fr: "Comment souhaitez-vous collaborer?", en: "How would you like to work with us?" },
    options: [
      {
        title: { fr: "Proposer un sujet", en: "Pitch a story" },
        text: {
          fr: "Soumettre une idée pour l’un de nos projets journalistiques.",
          en: "Submit an idea for one of our journalism projects.",
        },
        url: to("contact"),
      },
      {
        title: { fr: "Produire un balado avec nous", en: "Make a podcast with us" },
        text: {
          fr: "Développer un projet audio en partenariat avec La Converse.",
          en: "Develop an audio project in partnership with La Converse.",
        },
        url: to("contact"),
      },
      {
        title: { fr: "Se former au balado", en: "Learn podcasting" },
        text: {
          fr: "Découvrir le journalisme documentaire audio avec l’École Converse.",
          en: "Discover audio documentary journalism with École Converse.",
        },
        url: { fr: href("fr", "program", "balados"), en: href("en", "program", "podcasts") },
      },
      {
        title: { fr: "Enregistrer au Studio Converse", en: "Record at Studio Converse" },
        text: {
          fr: "Profiter de nos installations pour votre production.",
          en: "Use our facilities for your production.",
        },
        url: to("studio"),
      },
      {
        title: { fr: "Rejoindre nos collaborateurs", en: "Join our collaborators" },
        text: {
          fr: "Contribuer à nos productions grâce à votre expertise en recherche, réalisation, prise de son ou montage.",
          en: "Contribute to our productions with your expertise in research, directing, sound recording or editing.",
        },
        url: to("giveYourVoice"),
      },
    ],
  },
};

/* ---- Se réunir ---------------------------------------------------------- */

export const EVENTS_PAGE = {
  title: { fr: "Se réunir", en: "Events" },
  kicker: {
    fr: "Des espaces pour se rencontrer, échanger et agir ensemble.",
    en: "Spaces to meet, talk and act together.",
  },
  coffee: {
    title: { fr: "Partagez vos réalités avec nous", en: "Share your realities with us" },
    text: {
      fr: "Les conversations qui comptent le plus dans la vie sont parfois partagées autour d’un café. C’est pourquoi La Converse croit au pouvoir d’humaniser les échanges entre la communauté et le journalisme. Autour d’un café, nous laissons la parole libre aux gens qui souhaitent s’exprimer et qui veulent faire lever le voile sur leur réalité.",
      en: "The conversations that matter most in life are sometimes shared over a coffee. That’s why La Converse believes in the power of making exchanges between the community and journalism more human. Over a coffee, we give the floor to people who want to speak up and lift the veil on their reality.",
    },
    cta: {
      label: { fr: "Prenez un café avec un journaliste", en: "Have a coffee with a journalist" },
      url: to("contact"),
    },
  },
  intro: {
    fr: "Découvrez les initiatives communautaires de La Converse : DROP, les dialogues, les rencontres et les événements qui rapprochent les gens autour d’enjeux qui les concernent.",
    en: "Discover La Converse’s community initiatives: DROP, dialogues, meetups and events that bring people together around the issues that concern them.",
  },
  initiatives: [
    {
      _key: "dialogues",
      title: { fr: "Les dialogues de La Converse", en: "La Converse’s dialogues" },
      text: {
        fr: "Comprendre les besoins d’une communauté invisibilisée et créer des relations de confiance sont au cœur des dialogues de La Converse. Ce cercle de partage est un groupe orienté dans lequel tout le monde présent est invité à s’ouvrir sur leurs préoccupations. Un à un, les participants se confient sur les enjeux sociaux qui touchent les communautés de près ou de loin.",
        en: "Understanding the needs of an invisibilized community and building relationships of trust are at the heart of La Converse’s dialogues. This sharing circle is a guided group in which everyone present is invited to open up about their concerns. One by one, participants talk about the social issues that affect communities, closely or from afar.",
      },
      cta: null,
    },
    {
      _key: "drop",
      title: { fr: "DROP", en: "DROP" },
      text: null,
      cta: {
        label: { fr: "Joignez-vous à nos discussions", en: "Join our discussions" },
        url: to("contact"),
      },
    },
  ],
};

/* ---- S'impliquer -------------------------------------------------------- */

const link = (fr: string, en: string, url: L<string> | null) => ({ label: { fr, en }, url });

export const INVOLVE_PAGE = {
  title: { fr: "S’impliquer", en: "Get involved" },
  kicker: {
    fr: "Toutes les façons de s’impliquer auprès de La Converse et de sa communauté.",
    en: "All the ways to get involved with La Converse and its community.",
  },
  groups: [
    {
      _key: "journalism",
      title: { fr: "Contribuer à notre journalisme", en: "Contribute to our journalism" },
      links: [
        link("Proposer un sujet", "Pitch a story", to("contact")),
        link("Transmettre une information", "Share a tip", to("contact")),
        link("Participer à un reportage", "Take part in a story", to("contact")),
      ],
    },
    {
      _key: "collaborate",
      title: { fr: "Collaborer avec La Converse", en: "Work with La Converse" },
      links: [
        link(
          "Rejoindre le bassin de journalistes et pigistes",
          "Join our pool of journalists and freelancers",
          to("giveYourVoice"),
        ),
        link(
          "Proposer une collaboration communautaire",
          "Propose a community collaboration",
          to("contact"),
        ),
      ],
    },
    {
      _key: "time",
      title: { fr: "Donner de son temps", en: "Give your time" },
      links: [
        link("Traduction", "Translation", to("contact")),
        link("Événements", "Events", to("events")),
        link("Mentorat", "Mentoring", to("contact")),
      ],
    },
    {
      _key: "support",
      title: { fr: "Soutenir notre mission", en: "Support our mission" },
      links: [
        link("Faire un don", "Donate", to("donate")),
        link("S’abonner à l’infolettre", "Subscribe to the newsletter", {
          fr: "#newsletter-email",
          en: "#newsletter-email",
        }),
        link("Partager nos reportages", "Share our stories", to("search")),
      ],
    },
  ],
};

/* ---- À propos ----------------------------------------------------------- */

export const ABOUT = {
  intro: {
    fr: [
      "La Converse est un média indépendant à but non lucratif. Nous pratiquons un journalisme de dialogue, au service des communautés marginalisées.",
    ],
    en: [
      "La Converse is an independent non-profit media outlet. We practise dialogue journalism, in service of marginalized communities.",
    ],
  } as L<Para[]>,
  chapters: [
    {
      _key: "dialogue",
      title: { fr: "Le journalisme de dialogue, c’est quoi?", en: "What is dialogue journalism?" },
      body: {
        fr: [
          "Notre journalisme prend racine dans les réalités, les questions et les besoins des communautés que nous servons. L’écoute, le dialogue et la participation sont au cœur de notre démarche. Nous allons à la rencontre des gens pour entendre et comprendre leurs préoccupations. Ces échanges nourrissent nos reportages, du choix des sujets jusqu’à la publication de nos reportages, et au-delà. Et ce sont ces conversations qui inspirent nos reportages et nous permettent d’aborder l’actualité autrement.",
        ],
        en: [
          "Our journalism is rooted in the realities, questions and needs of the communities we serve. Listening, dialogue and participation are at the heart of our approach. We go out to meet people to hear and understand their concerns. These exchanges feed our reporting, from choosing topics through to publication, and beyond. It is these conversations that inspire our stories and let us cover the news differently.",
        ],
      } as L<Para[]>,
    },
    {
      _key: "history",
      title: { fr: "De la pandémie vers l’avenir", en: "From the pandemic to the future" },
      body: {
        fr: [
          "La Converse débute en 2020, à l’initiative de Lela Savić, et avec l’ambition de repenser la manière dont le journalisme est pratiqué et les communautés qu’il sert. Le média naît d’un constat : trop souvent, les gens ne se reconnaissent pas dans les médias ni dans la manière dont leurs réalités sont abordées.",
          "La Converse fait d’abord ses débuts à titre d’infolettre en 2020, puis le média s’incorpore en tant qu’organisme à but non lucratif en 2021. Depuis ses débuts, notre salle de presse vise à briser les barrières systémiques en construisant une équipe de journalistes qui représentent la société québécoise dans toute sa diversité. Connectée à leurs communautés et aux soucis des autres, notre équipe se distingue par ses intersectionnalités raciales, de classe et de genre.",
          "La Converse a aussi fait le pari de former celles et ceux qui racontent l’actualité. Depuis 2020, à travers les initiatives de l’École Converse, nous avons accompagné plus de 100 jeunes issus de communautés sous-représentées dans l’apprentissage du reportage, du balado, de la vidéo et d’autres formes de narration journalistique.",
        ],
        en: [
          "La Converse began in 2020, on Lela Savić’s initiative, with the ambition of rethinking how journalism is practised and the communities it serves. The outlet grew out of an observation: too often, people don’t recognize themselves in the media or in how their realities are covered.",
          "La Converse started out as a newsletter in 2020, then incorporated as a non-profit in 2021. From the start, our newsroom has worked to break down systemic barriers by building a team of journalists who represent Québec society in all its diversity. Connected to their communities and attentive to others’ concerns, our team stands out for its intersections of race, class and gender.",
          "La Converse also made a bet on training the people who tell the news. Since 2020, through École Converse’s initiatives, we have supported more than 100 young people from underrepresented communities as they learn reporting, podcasting, video and other forms of journalistic storytelling.",
        ],
      } as L<Para[]>,
    },
  ],
  pillarsTitle: { fr: "La Converse, c’est :", en: "La Converse is:" },
  pillars: [
    {
      _key: "media",
      title: { fr: "Le Média", en: "The outlet" },
      text: {
        fr: "Des reportages, des enquêtes et des récits qui éclairent les enjeux de société, donnent une place aux perspectives trop souvent absentes des médias et interrogent les rapports de pouvoir.",
        en: "Reporting, investigations and stories that shed light on social issues, make room for perspectives too often missing from the media and question power relations.",
      },
      url: to("search"),
    },
    {
      _key: "ecole",
      title: { fr: "L’École Converse", en: "École Converse" },
      text: {
        fr: "Une école qui forme les jeunes issus des communautés racisées et autochtones aux métiers du journalisme, à travers des ateliers pratiques de reportage, de balado, de vidéo et de création médiatique.",
        en: "A school that trains young people from racialized and Indigenous communities for careers in journalism, through hands-on workshops in reporting, podcasting, video and media creation.",
      },
      url: to("ecole"),
    },
    {
      _key: "studio",
      title: { fr: "Le Studio Converse", en: "Studio Converse" },
      text: {
        fr: "Un espace de production audiovisuelle à Montréal, offert en location pour la réalisation de balados, de vidéos et d’autres projets créatifs. Les revenus générés contribuent à soutenir les activités de La Converse et son journalisme indépendant.",
        en: "An audiovisual production space in Montréal, available to rent for podcasts, videos and other creative projects. The revenue it generates helps support La Converse’s activities and its independent journalism.",
      },
      url: to("studio"),
    },
  ],
  closing: {
    title: { fr: "Pour poursuivre la conversation", en: "To keep the conversation going" },
    body: {
      fr: [
        "Vous avez une question, un enjeu qui vous touche ? Une histoire à partager ou un sujet qui mérite qu’on s’y attarde ?",
        "À La Converse, vos questions et vos préoccupations nourrissent notre journalisme. Proposez-nous un sujet, participez à nos activités ou soutenez notre travail, et contribuez à faire vivre un média indépendant et à l’écoute.",
      ],
      en: [
        "Do you have a question, or an issue that matters to you? A story to share, or a subject that deserves a closer look?",
        "At La Converse, your questions and concerns feed our journalism. Pitch us a story, take part in our activities or support our work, and help keep an independent, attentive media outlet alive.",
      ],
    } as L<Para[]>,
    ctas: [
      link("Proposer un sujet", "Pitch a story", to("contact")),
      link("Participer à nos activités", "Take part in our activities", to("events")),
      link("Soutenir La Converse", "Support La Converse", to("donate")),
    ],
  },
  principlesTitle: { fr: "Notre promesse", en: "Our promise" },
  principles: {
    fr: [
      [
        "Juste du journalisme, rien que du journalisme",
        [
          "Nous ne publions ni chroniques d’opinion ni lettres ouvertes. Nous croyons que le débat public ne manque pas d’opinions, mais qu’il manque trop souvent de journalisme pour les éclairer.",
          "Notre travail consiste à enquêter, à vérifier les faits, à multiplier les perspectives et à poser les questions qui doivent être posées, y compris aux institutions qui détiennent le pouvoir.",
          "Nous ne cherchons pas à dire aux gens quoi penser, mais à leur donner les moyens de se faire leur propre opinion.",
        ],
      ],
      [
        "Pas de publicité. Pas de commandites.",
        [
          "La Converse est un média indépendant, sans publicité ni contenus journalistiques commandités.",
          "Notre financement repose sur les dons, la philanthropie, certaines subventions publiques, les crédits d’impôt destinés aux organisations journalistiques et les revenus de nos activités, notamment les conférences, les interventions professionnelles et les partenariats avec l’École Converse.",
          "Aucun donateur, partenaire ou bailleur de fonds ne peut intervenir dans nos décisions éditoriales.",
        ],
      ],
      [
        "Notre journalisme commence sur votre perron",
        [
          "Nous croyons que les sujets ne devraient pas être décidés uniquement dans une salle de rédaction. Nous allons à la rencontre des gens, dans leurs quartiers et leurs milieux de vie, pour comprendre leurs préoccupations et les questions qu’ils souhaitent voir approfondies.",
          "Faire du journalisme avec les communautés, ce n’est pas seulement leur tendre un micro. C’est leur permettre de contribuer aux questions que nous posons, tout en conservant notre responsabilité de vérifier les faits et d’interroger les institutions.",
        ],
      ],
      [
        "Ne pas seulement raconter ce qui ne va pas",
        [
          "Les injustices et les inégalités ne sont pas que des statistiques. Derrière elles, il y a des personnes, des parcours et des histoires qui méritent d’être compris.",
          "Nous expliquons les problèmes systémiques et leurs conséquences, mais nous mettons aussi en lumière celles et ceux qui agissent, créent et ouvrent de nouvelles possibilités.",
          "Et notre travail ne s’arrête pas aux reportages : nous créons des espaces de rencontre et de dialogue autour des enjeux qui traversent notre société.",
        ],
      ],
      [
        "Changer qui raconte, pas seulement ce qu’on raconte",
        [
          "Nous croyons que transformer le journalisme passe aussi par celles et ceux qui le pratiquent. Leurs expériences, leurs connaissances et leurs questions influencent ce qui devient une information d’intérêt public.",
          "À travers l’École Converse, nous formons des jeunes issus de communautés sous-représentées à enquêter, à comprendre les enjeux de leur société et à produire leurs propres reportages.",
          "Notre ambition va au-delà de la formation : nous voulons qu’ils puissent se reconnaître comme des personnes capables d’informer, de questionner les institutions et de contribuer au débat public.",
          "Parce que changer qui devient journaliste, c’est aussi changer le regard porté sur nos réalités.",
        ],
      ],
    ],
    en: [
      [
        "Just journalism, nothing but journalism",
        [
          "We don’t publish opinion columns or open letters. We believe public debate has no shortage of opinions, but too often lacks the journalism to inform them.",
          "Our work is to investigate, check the facts, broaden the perspectives and ask the questions that need asking, including of the institutions that hold power.",
          "We don’t try to tell people what to think, but to give them the means to form their own opinions.",
        ],
      ],
      [
        "No advertising. No sponsorships.",
        [
          "La Converse is an independent media outlet, with no advertising and no sponsored journalistic content.",
          "We are funded by donations, philanthropy, some public grants, tax credits for journalism organizations and revenue from our activities, including talks, professional engagements and partnerships with École Converse.",
          "No donor, partner or funder can intervene in our editorial decisions.",
        ],
      ],
      [
        "Our journalism starts on your doorstep",
        [
          "We believe stories shouldn’t be decided only in a newsroom. We go out to meet people, in their neighbourhoods and the places they live, to understand their concerns and the questions they want explored.",
          "Doing journalism with communities isn’t just handing them a microphone. It means letting them contribute to the questions we ask, while keeping our responsibility to check the facts and question institutions.",
        ],
      ],
      [
        "Not just reporting what’s wrong",
        [
          "Injustice and inequality aren’t just statistics. Behind them are people, journeys and stories that deserve to be understood.",
          "We explain systemic problems and their consequences, but we also shine a light on the people who act, create and open up new possibilities.",
          "And our work doesn’t stop at reporting: we create spaces for meeting and dialogue around the issues running through our society.",
        ],
      ],
      [
        "Changing who tells the story, not just what’s told",
        [
          "We believe transforming journalism also depends on the people who practise it. Their experiences, knowledge and questions shape what becomes news in the public interest.",
          "Through École Converse, we train young people from underrepresented communities to investigate, understand the issues facing their society and produce their own stories.",
          "Our ambition goes beyond training: we want them to see themselves as people who can inform, question institutions and contribute to public debate.",
          "Because changing who becomes a journalist also changes how our realities are seen.",
        ],
      ],
    ],
  } as L<[string, string[]][]>,
};
