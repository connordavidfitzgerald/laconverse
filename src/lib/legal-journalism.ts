/* "Nos pratiques journalistiques": La Converse's editorial charter. French is
   the source text; the English is a translation of it. */
import type { Lang } from "../i18n";
import type { LegalPage } from "./legal";

export const journalism: Record<Lang, LegalPage> = {
  fr: {
    title: "Nos pratiques journalistiques",
    description: "À La Converse, nous croyons au pouvoir du journalisme pour éclairer le débat public, questionner les rapports de pouvoir et contribuer à la transformation sociale.",
    sections: [
      {
        paragraphs: [
          "À La Converse, nous croyons au pouvoir du journalisme pour éclairer le débat public, questionner les rapports de pouvoir et contribuer à la transformation sociale. Nous ne considérons pas l’objectivité journalistique comme une posture de neutralité absolue. Chaque journaliste porte un regard sur le monde, façonné par ses expériences, ses connaissances et sa position dans la société.",
          "Reconnaître cette subjectivité ne signifie pas renoncer à la rigueur. Au contraire. Nous adhérons fermement aux principes fondamentaux du journalisme : la recherche de la vérité, l’exactitude, la vérification des faits, l’équité, l’indépendance et la responsabilité envers le public.",
          "Notre pratique intègre également une éthique du soin et une démarche d’humilité culturelle. Nous croyons qu’un journalisme rigoureux doit être attentif aux personnes, aux contextes et aux conséquences de son travail. Ces engagements guident nos décisions, du choix des sujets jusqu’à leur publication et au-delà.",
        ],
      },
      {
        heading: "Rechercher la vérité et vérifier les faits",
        paragraphs: [
          "La recherche de la vérité est au cœur de notre métier. Nous nous engageons à produire une information exacte, vérifiée et contextualisée. Nos journalistes doivent distinguer les faits des interprétations, confronter les affirmations aux éléments de preuve disponibles et reconnaître les limites de leurs connaissances.",
          "Nous privilégions les sources de première main, les documents et les données vérifiables, tout en reconnaissant la valeur des savoirs issus de l’expérience vécue.",
          "Nous ne publions pas une information simplement parce qu’elle confirme nos convictions ou celles de notre public. Notre responsabilité est de rapporter les faits avec exactitude, même lorsqu’ils remettent en question nos propres perspectives.",
        ],
      },
      {
        heading: "Reconnaître notre subjectivité sans compromettre notre indépendance",
        paragraphs: [
          "Nous ne croyons pas que les journalistes puissent être entièrement dépourvus de perspectives, de valeurs ou de présupposés. Nous croyons toutefois qu’ils ont la responsabilité de reconnaître leurs angles morts et de ne pas laisser leurs convictions personnelles déterminer les conclusions de leurs reportages. Nos journalistes doivent faire preuve d’ouverture intellectuelle, rechercher les informations susceptibles de contredire leurs hypothèses et distinguer clairement les faits des interprétations.",
          "Nous ne publions ni chroniques d’opinion ni lettres ouvertes. Notre rôle n’est pas de dire aux lecteurs quoi penser, mais de leur donner les moyens de se forger leur propre opinion.",
          "Nous préservons notre autonomie face aux intérêts politiques, économiques, institutionnels et financiers. Aucun donateur, partenaire, bailleur de fonds ou organisme communautaire ne peut intervenir dans nos décisions éditoriales.",
        ],
      },
      {
        heading: "Faire preuve d’équité, sans rechercher un équilibre artificiel",
        paragraphs: [
          "Nous nous engageons à traiter les personnes et les perspectives avec équité. Cela implique de représenter fidèlement les propos recueillis, de vérifier les affirmations et de donner aux personnes ou aux institutions visées par des allégations sérieuses une occasion raisonnable de répondre.",
          "Nous distinguons toutefois l’équité de l’équilibre artificiel. Toutes les affirmations ne se valent pas lorsque les faits ne leur accordent pas le même poids.",
          "Notre responsabilité n’est pas de présenter systématiquement deux positions opposées, mais de permettre une compréhension juste, nuancée et documentée des enjeux. Nous cherchons à multiplier les perspectives pertinentes, sans créer de fausse équivalence entre des informations vérifiées et des affirmations non fondées.",
        ],
      },
      {
        heading: "Refléter la diversité de la société",
        paragraphs: [
          "Nous reconnaissons que les médias ont historiquement accordé une place disproportionnée à certaines expériences, institutions et perspectives. Nous cherchons à élargir les voix, les connaissances et les réalités représentées dans notre journalisme.",
          "Cela implique de diversifier nos sources, de remettre en question les réflexes habituels de sélection des interlocuteurs et de reconnaître les expertises qui existent au-delà des institutions traditionnellement consultées par les médias. Nous veillons également à ne pas présenter les communautés comme des ensembles homogènes.",
          "Refléter la diversité ne consiste pas simplement à multiplier les visages ou les témoignages. Cela signifie aussi diversifier les questions que nous posons et les perspectives à partir desquelles nous racontons le monde.",
        ],
      },
      {
        heading: "Pratiquer un journalisme de dialogue",
        paragraphs: [
          "Notre journalisme part des réalités, des questions et des besoins d’information des communautés que nous servons. Nous croyons que les sujets ne devraient pas être déterminés uniquement dans une salle de rédaction.",
          "Nous allons à la rencontre des personnes, dans leurs quartiers et leurs milieux de vie, pour comprendre leurs préoccupations et les questions auxquelles elles souhaitent obtenir des réponses. L’écoute, la participation et les échanges nourrissent notre travail, du choix des sujets jusqu’à leur publication et au-delà.",
          "Nous cherchons également à créer des occasions de dialogue entre des personnes qui n’ont pas toujours la possibilité de se rencontrer ou de confronter leurs perspectives. Cette participation ne signifie pas que les communautés déterminent nos conclusions. Nous conservons notre indépendance et notre responsabilité de vérifier les faits, d’interroger les institutions et de poser les questions nécessaires.",
        ],
      },
      {
        heading: "Exercer notre métier avec empathie et une éthique du soin",
        paragraphs: [
          "Nous reconnaissons que le journalisme peut avoir des conséquences importantes sur la vie des personnes et des communautés qu’il couvre. Certaines communautés ont historiquement été ignorées, stigmatisées ou mal représentées dans les médias.",
          "Nous intégrons donc une éthique du soin à notre pratique journalistique. Cette approche nous invite à prendre conscience des relations de pouvoir, des vulnérabilités et des conséquences possibles de nos décisions. Nous nous engageons à :",
          [
            "Traiter les personnes rencontrées avec dignité et respect.",
            "Faire preuve d’empathie sans renoncer à notre esprit critique.",
            "Réfléchir aux conséquences possibles de nos reportages.",
            "Éviter les préjudices inutiles, les stéréotypes et les généralisations abusives.",
            "Faire preuve de sensibilité lorsque nous abordons des expériences de violence, de discrimination ou de traumatisme.",
            "Porter une attention particulière aux personnes susceptibles de subir des représailles ou d’autres conséquences à la suite d’une publication.",
          ],
          "Nous reconnaissons que les personnes qui acceptent de témoigner ne mesurent pas toujours pleinement les conséquences possibles de leur participation. Il nous appartient d’expliquer notre démarche, d’évaluer les risques et d’exercer notre jugement avec discernement.",
          "L’empathie ne signifie pas la complaisance. Minimiser les préjudices ne signifie pas éviter les vérités difficiles. Nous demeurons responsables d’informer le public, même lorsque les faits peuvent déranger.",
        ],
      },
      {
        heading: "Faire preuve d’humilité culturelle",
        paragraphs: [
          "Nous reconnaissons que notre compréhension du monde est influencée par nos expériences, nos connaissances et notre position dans la société. Aucun journaliste ne peut prétendre connaître entièrement les réalités d’une communauté.",
          "Nous privilégions donc une démarche d’humilité culturelle, fondée sur l’écoute, la curiosité, la remise en question de nos présupposés et l’apprentissage continu. Nous prenons le temps de comprendre les contextes historiques, sociaux, politiques et culturels des enjeux que nous couvrons.",
          "Nous reconnaissons la diversité des expériences au sein d’une même communauté et cherchons à éviter les raccourcis qui réduisent les personnes à leur identité, leur origine ou leur situation sociale. Cette démarche implique aussi de reconnaître les limites de nos connaissances et de consulter les personnes possédant les expertises pertinentes. L’humilité culturelle fait partie de notre exigence de rigueur journalistique.",
        ],
      },
      {
        heading: "Questionner les pouvoirs et contribuer au débat public",
        paragraphs: [
          "Nous croyons que le journalisme joue un rôle essentiel de contre-pouvoir dans une société démocratique. Notre responsabilité est d’interroger les décisions, les institutions et les systèmes qui façonnent la vie collective.",
          "Nous cherchons à rendre les mécanismes de pouvoir plus compréhensibles et à examiner leurs conséquences, particulièrement pour les personnes dont les réalités sont moins visibles dans le débat public.",
          "Nous croyons également que le journalisme peut contribuer positivement à la société en permettant aux citoyens de mieux comprendre les enjeux, de participer aux conversations publiques et d’explorer différentes pistes de solution. Cela ne signifie pas promouvoir des réponses prédéterminées ou défendre les intérêts d’un groupe au détriment de la vérité. Notre contribution à la transformation sociale passe par une information rigoureuse, accessible et indépendante, qui donne aux citoyens les moyens de comprendre, de questionner et d’agir.",
        ],
      },
      {
        heading: "Porter attention à nos choix de langage et de narration",
        paragraphs: [
          "Les mots, les images et les conventions narratives influencent la manière dont les personnes et les communautés sont représentées. Nous reconnaissons que certains réflexes journalistiques peuvent contribuer à reproduire des stéréotypes ou à simplifier des réalités complexes. Nous portons donc une attention particulière :",
          [
            "Aux mots employés pour décrire les personnes et les communautés.",
            "Aux images choisies pour illustrer nos reportages.",
            "À la manière dont les personnes sont présentées et identifiées.",
            "Aux contextes historiques et sociaux nécessaires à la compréhension d’un récit.",
            "Aux perspectives mises de l’avant et à celles qui pourraient être absentes.",
            "Aux choix narratifs susceptibles de renforcer des préjugés ou de déformer la réalité.",
          ],
          "Nous cherchons à éviter le sensationnalisme et les représentations réductrices, sans édulcorer les faits. Notre objectif est de raconter les réalités dans toute leur complexité, avec précision, nuance et respect.",
        ],
      },
      {
        heading: "Protéger nos sources et respecter les personnes",
        paragraphs: [
          "La confiance est essentielle à notre travail. Nous nous engageons à expliquer clairement notre démarche aux personnes rencontrées et à respecter les engagements pris envers nos sources.",
          "Nous accordons une attention particulière aux personnes en situation de vulnérabilité, notamment les mineurs, les personnes ayant vécu des traumatismes et celles qui pourraient subir des représailles. Nous évaluons avec prudence les demandes d’anonymat et prenons les mesures nécessaires pour protéger les sources auxquelles nous avons accordé la confidentialité.",
          "Nous ne promettons pas aux personnes interviewées un contrôle sur le contenu final de nos reportages. Nous pouvons toutefois vérifier certaines informations factuelles avec elles lorsque cela est nécessaire à l’exactitude ou à la compréhension d’une situation.",
        ],
      },
      {
        heading: "Faire preuve de transparence",
        paragraphs: [
          "Nous croyons que les lecteurs doivent pouvoir comprendre comment l’information qu’ils consultent a été produite. C’est pourquoi nous demandons à nos journalistes de rédiger une note de transparence accompagnant leurs reportages.",
          "Cette note explique notamment la démarche journalistique, les méthodes utilisées, les choix éditoriaux importants et les limites éventuelles du travail réalisé. Elle permet aux lecteurs de mieux comprendre comment une histoire a été construite et d’évaluer notre démarche. Nous considérons la transparence comme une responsabilité envers le public et comme une condition essentielle à la confiance.",
        ],
      },
      {
        heading: "Reconnaître et corriger nos erreurs",
        paragraphs: [
          "Malgré nos efforts de vérification, des erreurs peuvent survenir. Lorsqu’une erreur factuelle est portée à notre attention, nous nous engageons à l’examiner et à la corriger lorsqu’elle est confirmée. Les corrections importantes doivent être signalées clairement.",
          "Nous distinguons les erreurs factuelles des désaccords avec les perspectives ou les conclusions d’un reportage. Nous accueillons les critiques constructives et considérons la remise en question comme une composante de notre responsabilité journalistique.",
        ],
      },
      {
        heading: "Utiliser l’intelligence artificielle de manière responsable",
        paragraphs: [
          "L’intelligence artificielle peut soutenir certaines étapes du travail journalistique, mais elle ne remplace ni le jugement humain, ni le travail de terrain, ni la vérification des faits. Nous demeurons entièrement responsables des contenus que nous publions.",
          "Nous nous engageons à protéger les informations confidentielles, à vérifier les informations produites avec l’aide de ces outils et à ne jamais utiliser l’intelligence artificielle pour fabriquer des témoignages, des citations ou des faits. Nous faisons preuve de transparence lorsque son utilisation contribue de manière significative à un contenu journalistique. Les modalités détaillées de ces engagements sont précisées dans notre politique d’utilisation de l’intelligence artificielle.",
        ],
      },
      {
        heading: "Assumer notre responsabilité au-delà de la publication",
        paragraphs: [
          "Notre travail ne s’arrête pas lorsqu’un reportage est publié. Nous cherchons à maintenir un dialogue avec les personnes et les communautés que nous servons, à écouter leurs commentaires et à réfléchir aux conséquences de notre journalisme.",
          "Nous reconnaissons que nos pratiques doivent évoluer à la lumière des connaissances, des expériences et des critiques.",
          "Notre engagement envers les communautés ne signifie pas que nos reportages feront toujours consensus. Il signifie que nous prenons au sérieux notre responsabilité de produire une information d’intérêt public, de rendre compte de nos décisions et de rester ouverts à la remise en question.",
          "Nous croyons qu’un journalisme peut être à la fois rigoureux, indépendant, humain et conscient de ses responsabilités envers la société.",
        ],
      },
    ],
  },
  en: {
    title: "Our journalistic practices",
    description: "At La Converse, we believe in the power of journalism to inform public debate, question power relations and contribute to social transformation.",
    sections: [
      {
        paragraphs: [
          "At La Converse, we believe in the power of journalism to inform public debate, question power relations and contribute to social transformation. We do not see journalistic objectivity as a stance of absolute neutrality. Every journalist looks at the world through a lens shaped by their experiences, their knowledge and their position in society.",
          "Acknowledging this subjectivity does not mean giving up on rigour. Quite the opposite. We firmly uphold the fundamental principles of journalism: the pursuit of truth, accuracy, fact-checking, fairness, independence and accountability to the public.",
          "Our practice also embraces an ethic of care and an approach grounded in cultural humility. We believe rigorous journalism must be attentive to people, to contexts and to the consequences of its work. These commitments guide our decisions, from choosing a story to publishing it and beyond.",
        ],
      },
      {
        heading: "Seek the truth and verify the facts",
        paragraphs: [
          "The pursuit of truth is at the heart of our work. We are committed to producing information that is accurate, verified and put in context. Our journalists must distinguish facts from interpretation, test claims against the available evidence and acknowledge the limits of what they know.",
          "We favour first-hand sources, documents and verifiable data, while recognizing the value of knowledge that comes from lived experience.",
          "We do not publish information simply because it confirms our beliefs or those of our audience. Our responsibility is to report the facts accurately, even when they challenge our own perspectives.",
        ],
      },
      {
        heading: "Acknowledge our subjectivity without compromising our independence",
        paragraphs: [
          "We do not believe journalists can be entirely free of perspectives, values or assumptions. We do believe, however, that they have a responsibility to recognize their blind spots and not to let their personal convictions determine the conclusions of their reporting. Our journalists must be intellectually open, look for information that may contradict their hypotheses and clearly distinguish facts from interpretation.",
          "We publish neither opinion columns nor open letters. Our role is not to tell readers what to think, but to give them the means to form their own opinions.",
          "We preserve our autonomy from political, economic, institutional and financial interests. No donor, partner, funder or community organization may interfere in our editorial decisions.",
        ],
      },
      {
        heading: "Be fair, without seeking false balance",
        paragraphs: [
          "We are committed to treating people and perspectives fairly. This means faithfully representing what people tell us, verifying claims and giving people or institutions facing serious allegations a reasonable opportunity to respond.",
          "We do, however, distinguish fairness from false balance. Not all claims are equal when the facts do not give them equal weight.",
          "Our responsibility is not to systematically present two opposing positions, but to make possible a fair, nuanced and well-documented understanding of the issues. We seek out a range of relevant perspectives without creating a false equivalence between verified information and unfounded claims.",
        ],
      },
      {
        heading: "Reflect the diversity of society",
        paragraphs: [
          "We recognize that the media have historically given disproportionate space to certain experiences, institutions and perspectives. We seek to broaden the voices, knowledge and realities represented in our journalism.",
          "This means diversifying our sources, questioning habitual reflexes in choosing who we interview and recognizing expertise that exists beyond the institutions the media traditionally consult. We also take care not to present communities as homogeneous groups.",
          "Reflecting diversity is not simply a matter of adding more faces or testimonies. It also means diversifying the questions we ask and the perspectives from which we tell the story of the world.",
        ],
      },
      {
        heading: "Practise a journalism of dialogue",
        paragraphs: [
          "Our journalism starts from the realities, questions and information needs of the communities we serve. We believe stories should not be decided in a newsroom alone.",
          "We go out to meet people in their neighbourhoods and the places they live, to understand their concerns and the questions they want answered. Listening, participation and exchange shape our work, from choosing a story to publishing it and beyond.",
          "We also seek to create opportunities for dialogue between people who do not always have the chance to meet or to confront their perspectives. This participation does not mean that communities determine our conclusions. We retain our independence and our responsibility to verify the facts, question institutions and ask the questions that need asking.",
        ],
      },
      {
        heading: "Practise our craft with empathy and an ethic of care",
        paragraphs: [
          "We recognize that journalism can have significant consequences for the lives of the people and communities it covers. Some communities have historically been ignored, stigmatized or misrepresented in the media.",
          "We therefore build an ethic of care into our journalistic practice. This approach asks us to be aware of power relations, vulnerabilities and the possible consequences of our decisions. We commit to:",
          [
            "Treating the people we meet with dignity and respect.",
            "Showing empathy without giving up our critical thinking.",
            "Considering the possible consequences of our reporting.",
            "Avoiding unnecessary harm, stereotypes and sweeping generalizations.",
            "Showing sensitivity when we address experiences of violence, discrimination or trauma.",
            "Paying particular attention to people who may face reprisals or other consequences after publication.",
          ],
          "We recognize that people who agree to share their stories do not always fully grasp the possible consequences of taking part. It is up to us to explain our approach, assess the risks and exercise our judgment with discernment.",
          "Empathy does not mean complacency. Minimizing harm does not mean avoiding difficult truths. We remain responsible for informing the public, even when the facts may be unsettling.",
        ],
      },
      {
        heading: "Practise cultural humility",
        paragraphs: [
          "We recognize that our understanding of the world is shaped by our experiences, our knowledge and our position in society. No journalist can claim to fully know the realities of a community.",
          "We therefore favour an approach of cultural humility, grounded in listening, curiosity, questioning our assumptions and continuous learning. We take the time to understand the historical, social, political and cultural contexts of the issues we cover.",
          "We recognize the diversity of experiences within a single community and try to avoid shortcuts that reduce people to their identity, their origins or their social situation. This approach also means acknowledging the limits of our knowledge and consulting people with the relevant expertise. Cultural humility is part of our commitment to journalistic rigour.",
        ],
      },
      {
        heading: "Question power and contribute to public debate",
        paragraphs: [
          "We believe journalism plays an essential role as a check on power in a democratic society. Our responsibility is to question the decisions, institutions and systems that shape our collective life.",
          "We seek to make the workings of power easier to understand and to examine their consequences, particularly for people whose realities are less visible in public debate.",
          "We also believe journalism can make a positive contribution to society by helping citizens better understand the issues, take part in public conversations and explore possible solutions. This does not mean promoting predetermined answers or defending the interests of one group at the expense of the truth. Our contribution to social transformation comes through rigorous, accessible and independent information that gives citizens the means to understand, to question and to act.",
        ],
      },
      {
        heading: "Pay attention to our choices of language and narrative",
        paragraphs: [
          "Words, images and narrative conventions influence how people and communities are represented. We recognize that some journalistic reflexes can reproduce stereotypes or oversimplify complex realities. We therefore pay particular attention to:",
          [
            "The words used to describe people and communities.",
            "The images chosen to illustrate our reporting.",
            "How people are presented and identified.",
            "The historical and social context needed to understand a story.",
            "The perspectives brought forward, and those that may be missing.",
            "Narrative choices that could reinforce prejudice or distort reality.",
          ],
          "We seek to avoid sensationalism and reductive portrayals, without watering down the facts. Our goal is to tell these realities in all their complexity, with accuracy, nuance and respect.",
        ],
      },
      {
        heading: "Protect our sources and respect people",
        paragraphs: [
          "Trust is essential to our work. We are committed to clearly explaining our approach to the people we meet and to honouring the commitments we make to our sources.",
          "We pay particular attention to people in vulnerable situations, including minors, people who have experienced trauma and those who could face reprisals. We weigh requests for anonymity carefully and take the necessary steps to protect sources to whom we have granted confidentiality.",
          "We do not promise interviewees control over the final content of our reporting. We may, however, check certain facts with them when this is necessary for accuracy or for understanding a situation.",
        ],
      },
      {
        heading: "Be transparent",
        paragraphs: [
          "We believe readers should be able to understand how the information they read was produced. That is why we ask our journalists to write a transparency note to accompany their reporting.",
          "This note explains, among other things, the journalistic approach, the methods used, the important editorial choices and any limits of the work. It helps readers better understand how a story was put together and assess our approach. We consider transparency a responsibility to the public and an essential condition for trust.",
        ],
      },
      {
        heading: "Acknowledge and correct our mistakes",
        paragraphs: [
          "Despite our verification efforts, mistakes can happen. When a factual error is brought to our attention, we commit to reviewing it and correcting it once it is confirmed. Significant corrections must be clearly flagged.",
          "We distinguish factual errors from disagreements with the perspectives or conclusions of a story. We welcome constructive criticism and see being challenged as part of our journalistic accountability.",
        ],
      },
      {
        heading: "Use artificial intelligence responsibly",
        paragraphs: [
          "Artificial intelligence can support some stages of journalistic work, but it does not replace human judgment, fieldwork or fact-checking. We remain fully responsible for the content we publish.",
          "We are committed to protecting confidential information, verifying information produced with the help of these tools and never using artificial intelligence to fabricate testimonies, quotes or facts. We are transparent when its use contributes significantly to a piece of journalism. The details of these commitments are set out in our artificial intelligence policy.",
        ],
      },
      {
        heading: "Take responsibility beyond publication",
        paragraphs: [
          "Our work does not end when a story is published. We seek to maintain a dialogue with the people and communities we serve, to listen to their feedback and to reflect on the consequences of our journalism.",
          "We recognize that our practices must evolve in light of new knowledge, experiences and criticism.",
          "Our commitment to communities does not mean our reporting will always find consensus. It means we take seriously our responsibility to produce information in the public interest, to account for our decisions and to remain open to being challenged.",
          "We believe journalism can be rigorous, independent, humane and mindful of its responsibilities to society, all at once.",
        ],
      },
    ],
  },
};
