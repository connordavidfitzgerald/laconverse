/* The policy pages linked from the footer: our journalistic practices
   (copy in ./legal-journalism.ts), the privacy policy (terms and conditions
   included) and the data protection notice. Static copy, both
   languages side by side; the view (src/views/Legal.astro) turns email
   addresses into mailto links. */
import type { Lang } from "../i18n";
import { journalism } from "./legal-journalism";

export type LegalKey = "privacy" | "dataProtection" | "journalism";

export interface LegalSection {
  heading?: string;
  /** A string is a paragraph; an array of strings is a bulleted list. */
  paragraphs: (string | string[])[];
}

export interface LegalPage {
  title: string;
  /** Short line opening the text (shown in caps). */
  lead?: string;
  /** Meta description when there is no lead. */
  description?: string;
  sections: LegalSection[];
}

const pages: Record<LegalKey, Record<Lang, LegalPage>> = {
  journalism,
  dataProtection: {
    en: {
      title: "Data protection policy",
      description: "We are here to serve the community and keep you informed, not to collect your private information.",
      sections: [
        {
          paragraphs: [
            "We are here to serve the community and keep you informed, not to collect your private information. It is important to us that our visitors understand what information is collected on our website, how it is used, and how we protect it. When you choose to visit our website, sign up for our newsletter, or subscribe to La Converse, you consent to the information below being shared with us.",
          ],
        },
        {
          heading: "Collection of personal information",
          paragraphs: [
            "When your computer connects to the La Converse website, our server automatically detects its IP address to exchange data. The data exchanged includes your city, postal code, the pages you have visited, and so on. Your IP address is not linked to your personal information.",
          ],
        },
        {
          heading: "We do not use cookies",
          paragraphs: [
            "Cookies are small pieces of text that inform the server that you have returned to the website. By choosing not to use cookies, La Converse does not collect or use your private information.",
          ],
        },
        {
          heading: "The information we do collect",
          paragraphs: [
            "Usage data is collected automatically when you use the website. This information is also collected through newsletters, donations, and subscriptions to La Converse. Some personal information is not mandatory and does not require your information, which means you are not required to provide it.",
            "It is important to note that your private information will not be shared with any third party without your consent. We may disclose to members of our organization the user data they need to carry out their duties as part of their job.",
            "Do you have any questions? Send an email to info@laconverse.com.",
          ],
        },
      ],
    },
    fr: {
      title: "Politique de protection des données",
      description: "Nous sommes là pour servir la communauté et vous informer, pas pour recueillir vos renseignements personnels.",
      sections: [
        {
          paragraphs: [
            "Nous sommes là pour servir la communauté et vous informer, pas pour recueillir vos renseignements personnels. Il est important pour nous que nos visiteur·euse·s comprennent quels renseignements sont recueillis sur notre site, comment ils sont utilisés et comment nous les protégeons. En choisissant de visiter notre site, de vous inscrire à notre infolettre ou de vous abonner à La Converse, vous consentez à ce que les renseignements ci-dessous nous soient transmis.",
          ],
        },
        {
          heading: "Collecte de renseignements personnels",
          paragraphs: [
            "Lorsque votre ordinateur se connecte au site de La Converse, notre serveur détecte automatiquement son adresse IP afin d’échanger des données. Les données échangées comprennent votre ville, votre code postal, les pages que vous avez consultées, etc. Votre adresse IP n’est pas liée à vos renseignements personnels.",
          ],
        },
        {
          heading: "Nous n’utilisons pas de témoins (cookies)",
          paragraphs: [
            "Les témoins sont de petits fichiers texte qui indiquent au serveur que vous êtes revenu·e sur le site. En choisissant de ne pas utiliser de témoins, La Converse ne recueille ni n’utilise vos renseignements personnels.",
          ],
        },
        {
          heading: "Les renseignements que nous recueillons",
          paragraphs: [
            "Des données d’utilisation sont recueillies automatiquement lorsque vous utilisez le site. Ces renseignements sont aussi recueillis par l’entremise de l’infolettre, des dons et des abonnements à La Converse. Certains renseignements personnels sont facultatifs : vous n’êtes pas tenu·e de les fournir.",
            "Il est important de noter que vos renseignements personnels ne seront communiqués à aucun tiers sans votre consentement. Nous pouvons communiquer aux membres de notre organisation les données d’utilisateur·rice·s dont ils et elles ont besoin pour exercer leurs fonctions.",
            "Vous avez des questions? Écrivez-nous à info@laconverse.com.",
          ],
        },
      ],
    },
  },

  privacy: {
    en: {
      title: "Privacy policy",
      description: "Privacy policy, terms and conditions of La Converse",
      sections: [
        {
          paragraphs: [
            "This page provides the terms and conditions for visiting and using this website. On this page, when we refer to “us” or “our” or “La Converse”, we mean La Converse Media.",
            "La Converse is a registered non-profit journalism organization.",
            "We created this page to ensure that you and all visitors to our website are aware of how you may use La Converse content, and are aware of what information we collect about you, how we use it, and how we work to protect it. By using our website and/or registering to become a member or subscribing to our newsletter, you agree to the terms and conditions set out here and consent to the information practices described in our privacy policy below.",
            "This page was last updated on November 11th, 2025.",
          ],
        },
        {
          heading: "Copyright",
          paragraphs: [
            "The content of this site is protected by Canadian intellectual property laws. As a reader, you are allowed to browse La Converse content as you navigate the site. You may also share links to our content with your networks and email these links to pages on our site to people you know, provided that: (i) the link does not indicate or imply an affiliation, connection, sponsorship, or endorsement of your site by La Converse or does not create the false appearance that an entity is associated with or sponsored by La Converse; (ii) the link does not infringe on the reputation associated with La Converse's trademarks, and; (iii) the link is not for commercial purposes. You are also authorized to print copies of any article or page from this site for your personal use. However, you may not republish or make any other use of our content without written permission from La Converse. All rights to all images, materials, and content published on La Converse are reserved.",
            "If you are looking for information about reusing photos, please contact editor@laconverse.ca. You'll also need permission from the photographer to use their photos, without which you can't access them. If you or a publication you represent is interested in republishing content from La Converse, please contact our editorial team at republishing [@] laconverse [.] ca.",
          ],
        },
        {
          heading: "Restrictions on the use of the website",
          paragraphs: [
            "You agree not to use any robot, spider, device, artificial intelligence software, or mechanism, or any manual process to monitor, search, or copy the website or its content. You also agree not to use such devices or processes to interfere with the proper functioning of the functionalities of the website. Without limiting the foregoing, you agree not to employ “screen scraping”, “database scraping” or any artificial intelligence technology, machine learning technology, or similar technologies, or any other activity aimed at finding, collecting, storing, reorganizing, summarizing, or manipulating any content or other information (whether via an automatic program or manual process) associated with the website without the express written consent of La Converse.",
          ],
        },
        {
          heading: "Information gathering",
          paragraphs: [
            "We track how our visitors use this site to see what people like and don't like. We may also collect personal information about you through newsletter signups, comments, donations, memberships, surveys, and other areas. When you have the opportunity to provide information about yourself, you may choose not to provide the information requested, but if you do so, you may not be able to use certain features of this website.",
            "We will not disclose your name, email address, or other personal information to anyone outside of La Converse without your consent, unless we are under a legal order to do so, or if there is an emergency involving danger to a person or property.",
            "If you choose to provide your personally identifiable information for the purposes of a third party contest, survey, or newsletter, your consent will be considered given for the disclosure of your personally identifiable information to that third party only, in addition to La Converse. Only authorized La Converse employees or consultants have access to personal information about you. Any employee or consultant who violates our privacy and security policies is subject to disciplinary action.",
            "Occasionally, we have service providers, third party agents, subsidiaries, affiliates, and joint ventures that perform functions on our behalf, including, but not limited to, credit card processing and website hosting. They have access to personal information necessary to perform their functions and are contractually obligated to maintain data confidentiality and security. They are prohibited from using or modifying this data in any way other than to provide the services requested from La Converse.",
            "Remember that any information you share in public areas, such as the La Converse comment area, becomes public and so this privacy policy does not apply to information that you choose to make public. We encourage visitors to La Converse to be careful about what they disclose and not to post personal information that they expect to keep private. Personally identifiable information is information that can be used to contact you or determine your specific identity. If other information is linked to this information, it also becomes personally identifiable information.",
          ],
        },
        {
          heading: "Use and disclosure of anonymous information",
          paragraphs: [
            "Anonymous information is any information other than personally identifiable information, including aggregated information derived from personally identifiable information.",
            "La Converse may use this information: to improve the La Converse website and service, to monitor traffic and general usage patterns and for other general business purposes, to generate information about content that appeals to readers, to inform partners about the usage patterns or characteristics of the interested audience, and to advise potential donors so that they can better understand La Converse's user base.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "A cookie is a small amount of data, which often includes an anonymous unique identifier, sent to your browser from a website's servers and stored on your computer. Each website can send its own cookies to your browser if your browser preferences allow it, but (to protect your privacy) most browsers only allow a website to access cookies that the same website has already sent to you, not cookies sent by other sites.",
            "La Converse may use cookies to identify you as a visitor or returning customer to the website, to maintain session information, and to track usage trends and patterns in order to better understand and improve areas of our website.",
            "You are always free to refuse our cookies if your browser allows it, but you may not be able to take full advantage of the features of our site.",
            "All computers and servers on the Internet use IP addresses to recognize and communicate with each other. We collect IP addresses to administer and analyze our site and to report aggregated, non-personal information (such as the number of visitors we have). When you access our site on your computer, our servers log that computer's IP address. To maintain the anonymity of our users, we do not associate IP addresses with records that contain personal information.",
            "We do not and cannot use cookies or IP address tracking to retrieve personal information from your computer.",
          ],
        },
        {
          heading: "Safety",
          paragraphs: [
            "La Converse employs several security methods designed to prevent unauthorized access, maintain data accuracy, and ensure the correct use of information. Any personal data collected based on your use of the site will be stored in a database located behind a firewall for increased security.",
            "No data transmission over the Internet or over a wireless network can be guaranteed to be secure. Therefore, while we try to protect your personal information, we cannot ensure or warrant the security of any information you transmit to us, and you do so at your own risk. We are not responsible for the illegal actions of third parties.",
            "We do not encrypt normal web sessions, however, any transmission of credit card information to the La Converse website or service uses SSL encryption to help protect the data. All donations made through laconverse.fundjournalism.org are processed directly by Stripe, which follows its own published security standards.",
          ],
        },
        {
          heading: "Links to other sites",
          paragraphs: [
            "La Converse provides links and pointers to websites maintained by other organizations. La Converse provides these links as a service to users, but does not operate or control these sites. La Converse assumes no responsibility for the information on these sites and for any products or services offered there and cannot guarantee the privacy policies of these sites. La Converse makes no warranty or representation that these linked sites, or this site, will function without errors or interruptions, that defects will be corrected, or that the sites and their servers are free of viruses and other problems that may harm your computer.",
          ],
        },
        {
          heading: "Unsubscribe",
          paragraphs: [
            "If at any time you want to unsubscribe from receiving future emails, we include detailed unsubscribe instructions at the bottom of each email.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "La Converse is not directed to children (persons under the age of 13), and we do not knowingly collect, online or offline, personally identifiable information from children. If you believe that we have received information from someone under the age of 13, please contact us by email at editor@laconverse.ca and we will take appropriate action.",
          ],
        },
        {
          heading: "Changes to these terms and conditions and to the privacy policy",
          paragraphs: [
            "La Converse may change its terms and conditions and privacy policy from time to time. If we make changes regarding the disclosure of personally identifiable information to third parties, we will post a notice of the new policy on our website.",
          ],
        },
        {
          heading: "Disclaimer and limitations of liability",
          paragraphs: [
            "While we take reasonable steps to prevent the introduction of viruses, worms, or other destructive materials and programs onto our site, we do not guarantee that our site or materials that may be downloaded from our site are free from such destructive features. We are not responsible for any damage or harm caused by such features. We are not responsible for any claim, loss, or harm based on errors, omissions, interruptions, or other inaccuracies on our site, or for any claim, loss, or harm that results from your use of this site or your violation of any of the provisions of this agreement.",
          ],
        },
        {
          heading: "Questions",
          paragraphs: [
            "If you have any questions about our privacy policy, terms and conditions, or how we use your information, please email info@laconverse.com.",
          ],
        },
      ],
    },
    fr: {
      title: "Politique de confidentialité",
      description: "Politique de confidentialité et conditions d’utilisation de La Converse",
      sections: [
        {
          paragraphs: [
            "Cette page présente les conditions de visite et d’utilisation de ce site. Sur cette page, lorsque nous disons « nous », « notre » ou « La Converse », nous désignons La Converse Média.",
            "La Converse est un organisme de journalisme à but non lucratif enregistré.",
            "Nous avons créé cette page pour que vous, comme tou·te·s les visiteur·euse·s de notre site, sachiez comment vous pouvez utiliser le contenu de La Converse, quels renseignements nous recueillons à votre sujet, comment nous les utilisons et comment nous travaillons à les protéger. En utilisant notre site, en devenant membre ou en vous abonnant à notre infolettre, vous acceptez les conditions énoncées ici et consentez aux pratiques en matière de renseignements décrites dans la politique de confidentialité ci-dessous.",
            "Cette page a été mise à jour le 11 novembre 2025.",
          ],
        },
        {
          heading: "Droit d’auteur",
          paragraphs: [
            "Le contenu de ce site est protégé par les lois canadiennes sur la propriété intellectuelle. En tant que lecteur·rice, vous pouvez consulter le contenu de La Converse en naviguant sur le site. Vous pouvez aussi partager des liens vers notre contenu avec vos réseaux et envoyer par courriel ces liens vers des pages de notre site à des personnes que vous connaissez, à condition que : (i) le lien n’indique ni ne laisse entendre une affiliation, un lien, une commandite ou un appui de votre site par La Converse, et ne crée pas la fausse impression qu’une entité est associée à La Converse ou commanditée par elle; (ii) le lien ne porte pas atteinte à la réputation associée aux marques de La Converse; et (iii) le lien n’est pas utilisé à des fins commerciales. Vous êtes aussi autorisé·e à imprimer des copies de tout article ou de toute page de ce site pour votre usage personnel. Toutefois, vous ne pouvez pas republier notre contenu ni en faire un autre usage sans l’autorisation écrite de La Converse. Tous les droits sur les images, le matériel et le contenu publiés sur La Converse sont réservés.",
            "Pour toute question sur la réutilisation de photos, écrivez à editor@laconverse.ca. Vous aurez aussi besoin de l’autorisation du ou de la photographe pour utiliser ses photos. Si vous, ou une publication que vous représentez, souhaitez republier du contenu de La Converse, écrivez à notre équipe éditoriale à republishing [@] laconverse [.] ca.",
          ],
        },
        {
          heading: "Restrictions d’utilisation du site",
          paragraphs: [
            "Vous acceptez de ne pas utiliser de robot, d’araignée, d’appareil, de logiciel d’intelligence artificielle ou de mécanisme, ni de processus manuel, pour surveiller, fouiller ou copier le site ou son contenu. Vous acceptez aussi de ne pas utiliser de tels appareils ou processus pour nuire au bon fonctionnement du site. Sans limiter ce qui précède, vous acceptez de ne pas recourir au « moissonnage d’écran » (screen scraping), au « moissonnage de bases de données » (database scraping), à des technologies d’intelligence artificielle, d’apprentissage automatique ou à des technologies semblables, ni à toute autre activité visant à trouver, recueillir, stocker, réorganiser, résumer ou manipuler du contenu ou d’autres renseignements associés au site (au moyen d’un programme automatique ou d’un processus manuel) sans le consentement écrit exprès de La Converse.",
          ],
        },
        {
          heading: "Collecte de renseignements",
          paragraphs: [
            "Nous suivons la façon dont nos visiteur·euse·s utilisent ce site pour savoir ce que les gens aiment et n’aiment pas. Nous pouvons aussi recueillir des renseignements personnels à votre sujet par l’entremise de l’inscription à l’infolettre, des commentaires, des dons, des adhésions, des sondages et d’autres sections du site. Lorsque vous avez la possibilité de fournir des renseignements sur vous-même, vous pouvez choisir de ne pas les fournir; vous pourriez alors ne pas avoir accès à certaines fonctionnalités du site.",
            "Nous ne communiquerons votre nom, votre adresse courriel ou d’autres renseignements personnels à personne à l’extérieur de La Converse sans votre consentement, à moins d’y être tenus par une ordonnance légale ou en cas d’urgence mettant en danger une personne ou des biens.",
            "Si vous choisissez de fournir vos renseignements personnels dans le cadre d’un concours, d’un sondage ou d’une infolettre d’un tiers, vous serez réputé·e avoir consenti à ce qu’ils soient communiqués à ce tiers seulement, en plus de La Converse. Seul·e·s les employé·e·s ou consultant·e·s autorisé·e·s de La Converse ont accès à vos renseignements personnels. Tout·e employé·e ou consultant·e qui enfreint nos politiques de confidentialité et de sécurité s’expose à des mesures disciplinaires.",
            "Il arrive que des fournisseurs de services, des agents tiers, des filiales, des sociétés affiliées et des coentreprises exercent des fonctions en notre nom, notamment le traitement des paiements par carte de crédit et l’hébergement du site. Ils ont accès aux renseignements personnels nécessaires à l’exercice de leurs fonctions et sont tenus par contrat d’en préserver la confidentialité et la sécurité. Il leur est interdit d’utiliser ou de modifier ces données à d’autres fins que la prestation des services demandés par La Converse.",
            "N’oubliez pas que tout renseignement que vous partagez dans des espaces publics, comme la section des commentaires de La Converse, devient public : la présente politique de confidentialité ne s’applique donc pas aux renseignements que vous choisissez de rendre publics. Nous invitons les visiteur·euse·s de La Converse à faire attention à ce qu’ils et elles divulguent et à ne pas publier de renseignements personnels qu’ils et elles souhaitent garder privés. Un renseignement personnel est un renseignement qui permet de vous joindre ou de vous identifier. Tout autre renseignement qui y est lié devient lui aussi un renseignement personnel.",
          ],
        },
        {
          heading: "Utilisation et communication de renseignements anonymes",
          paragraphs: [
            "Un renseignement anonyme est tout renseignement autre qu’un renseignement personnel, y compris les renseignements agrégés tirés de renseignements personnels.",
            "La Converse peut utiliser ces renseignements pour améliorer son site et ses services, pour suivre l’achalandage et les tendances générales d’utilisation et à d’autres fins administratives générales, pour savoir quels contenus intéressent son lectorat, pour informer ses partenaires des habitudes ou des caractéristiques de son public, et pour aider d’éventuels donateur·rice·s à mieux comprendre qui la lit.",
          ],
        },
        {
          heading: "Témoins (cookies)",
          paragraphs: [
            "Un témoin est une petite quantité de données, qui comprend souvent un identifiant unique anonyme, envoyée à votre navigateur par les serveurs d’un site et stockée sur votre ordinateur. Chaque site peut envoyer ses propres témoins à votre navigateur si vos préférences le permettent, mais (pour protéger votre vie privée) la plupart des navigateurs ne permettent à un site d’accéder qu’aux témoins qu’il vous a lui-même envoyés, et non à ceux envoyés par d’autres sites.",
            "La Converse peut utiliser des témoins pour vous reconnaître comme visiteur·euse ou comme personne qui revient sur le site, pour conserver les renseignements de session et pour suivre les tendances d’utilisation afin de mieux comprendre et d’améliorer certaines sections du site.",
            "Vous êtes toujours libre de refuser nos témoins si votre navigateur le permet, mais vous pourriez alors ne pas profiter pleinement de toutes les fonctionnalités du site.",
            "Tous les ordinateurs et serveurs d’Internet utilisent des adresses IP pour se reconnaître et communiquer entre eux. Nous recueillons les adresses IP pour administrer et analyser notre site et pour produire des données agrégées et non personnelles (comme le nombre de visiteur·euse·s). Lorsque vous accédez à notre site, nos serveurs enregistrent l’adresse IP de votre ordinateur. Pour préserver l’anonymat de nos utilisateur·rice·s, nous n’associons pas les adresses IP à des dossiers contenant des renseignements personnels.",
            "Nous n’utilisons pas, et ne pouvons pas utiliser, les témoins ou le suivi des adresses IP pour récupérer des renseignements personnels sur votre ordinateur.",
          ],
        },
        {
          heading: "Sécurité",
          paragraphs: [
            "La Converse emploie plusieurs méthodes de sécurité conçues pour empêcher l’accès non autorisé, préserver l’exactitude des données et assurer la bonne utilisation des renseignements. Toute donnée personnelle recueillie dans le cadre de votre utilisation du site est stockée dans une base de données protégée par un pare-feu.",
            "Aucune transmission de données par Internet ou par un réseau sans fil ne peut être garantie comme sécuritaire. Ainsi, bien que nous nous efforcions de protéger vos renseignements personnels, nous ne pouvons garantir la sécurité des renseignements que vous nous transmettez, et vous le faites à vos propres risques. Nous ne sommes pas responsables des actes illégaux de tiers.",
            "Nous ne chiffrons pas les sessions de navigation ordinaires; toutefois, toute transmission de renseignements de carte de crédit au site ou aux services de La Converse utilise le chiffrement SSL pour protéger les données. Tous les dons faits par l’entremise de laconverse.fundjournalism.org sont traités directement par Stripe, selon ses propres normes de sécurité publiées.",
          ],
        },
        {
          heading: "Liens vers d’autres sites",
          paragraphs: [
            "La Converse fournit des liens vers des sites gérés par d’autres organisations. Ces liens sont offerts à titre de service, mais La Converse n’exploite ni ne contrôle ces sites. La Converse n’assume aucune responsabilité quant aux renseignements qui s’y trouvent ni aux produits ou services qui y sont offerts, et ne peut garantir leurs politiques de confidentialité. La Converse ne garantit pas que ces sites, ou le sien, fonctionneront sans erreur ni interruption, que les défauts seront corrigés, ni que ces sites et leurs serveurs sont exempts de virus ou d’autres problèmes susceptibles de nuire à votre ordinateur.",
          ],
        },
        {
          heading: "Désabonnement",
          paragraphs: [
            "Si vous souhaitez à tout moment ne plus recevoir nos courriels, des instructions de désabonnement détaillées figurent au bas de chaque courriel.",
          ],
        },
        {
          heading: "Enfants",
          paragraphs: [
            "La Converse ne s’adresse pas aux enfants (personnes de moins de 13 ans) et ne recueille pas sciemment, en ligne ou hors ligne, de renseignements personnels auprès d’enfants. Si vous croyez que nous avons reçu des renseignements d’une personne de moins de 13 ans, écrivez-nous à editor@laconverse.ca et nous prendrons les mesures appropriées.",
          ],
        },
        {
          heading: "Modifications des conditions d’utilisation et de la politique de confidentialité",
          paragraphs: [
            "La Converse peut modifier ses conditions d’utilisation et sa politique de confidentialité à l’occasion. Si nous apportons des changements concernant la communication de renseignements personnels à des tiers, nous publierons un avis de la nouvelle politique sur notre site.",
          ],
        },
        {
          heading: "Avis de non-responsabilité et limitation de responsabilité",
          paragraphs: [
            "Bien que nous prenions des mesures raisonnables pour empêcher l’introduction de virus, de vers ou d’autres programmes ou contenus destructeurs sur notre site, nous ne garantissons pas que notre site, ou le contenu qui peut en être téléchargé, en est exempt. Nous ne sommes pas responsables des dommages causés par de tels éléments. Nous ne sommes pas responsables de toute réclamation, perte ou de tout dommage découlant d’erreurs, d’omissions, d’interruptions ou d’autres inexactitudes sur notre site, ni de toute réclamation, perte ou de tout dommage découlant de votre utilisation de ce site ou de votre violation de l’une des dispositions de la présente entente.",
          ],
        },
        {
          heading: "Questions",
          paragraphs: [
            "Pour toute question sur notre politique de confidentialité, nos conditions d’utilisation ou l’utilisation de vos renseignements, écrivez à info@laconverse.com.",
          ],
        },
      ],
    },
  },
};

export const getLegal = (key: LegalKey, lang: Lang): LegalPage => pages[key][lang];
