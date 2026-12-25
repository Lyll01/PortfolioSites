export type Service = {
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  price: string;
  delay: string;
  featured?: boolean;
  custom?: boolean;
};

export const SERVICES: Service[] = [
  {
    title: "Pack Starter",
    tagline: "Pour démarrer sur internet",
    description:
      "Pour auto-entrepreneurs et débutants qui veulent un site rapidement, sans se ruiner.",
    deliverables: [
      "Site one-page sur-mesure",
      "Sections : présentation, services, zone d'intervention, contact",
      "Formulaire de contact",
      "Textes et photos fournis par vos soins",
      "Design responsive (mobile, tablette, desktop)",
      "SEO technique de base inclus",
      "HTTPS & pack RGPD inclus",
      "2 allers-retours de corrections",
    ],
    price: "349 €",
    delay: "Livré sous 7 jours",
  },
  {
    title: "Pack Business",
    tagline: "Site vitrine complet",
    description:
      "Pour TPE, artisans, associations et restaurants qui veulent générer des clients locaux avec un vrai site multi-pages.",
    deliverables: [
      "4 à 6 pages (accueil, services, à propos, contact, galerie)",
      "Formulaire de contact complet",
      "Textes et photos fournis par vos soins",
      "Optimisation mobile avancée",
      "SEO technique de base inclus (balises, sitemap, vitesse)",
      "HTTPS & pack RGPD inclus",
      "3 allers-retours de corrections",
    ],
    price: "749 €",
    delay: "Livré en 1 à 3 semaines",
    featured: true,
  },
  {
    title: "Pack Sur mesure",
    tagline: "Projet spécifique",
    description:
      "Votre projet sort du cadre des packs ? Parlons-en, je vous proposerai une solution adaptée.",
    deliverables: [
      "Évaluation gratuite de votre besoin",
      "Devis détaillé et transparent",
      "Solution pensée pour votre projet",
      "Textes et photos fournis par vos soins",
      "SEO technique de base inclus",
      "Accompagnement de bout en bout",
    ],
    price: "Sur devis",
    delay: "Délai à définir ensemble",
    custom: true,
  },
  //Bientot. dispo
  // {
  //   title: "Pack Pro",
  //   tagline: "Marque et autonomie",
  //   description:
  //     "Pour PME, marques et entreprises qui veulent un site qui marque les esprits et garder la main pour le faire évoluer eux-mêmes.",
  //   deliverables: [
  //     "Jusqu'à 10 pages, design 100% sur-mesure",
  //     "Animations et micro-interactions soignées",
  //   ],
  //   price: "990 €",
  //   delay: "3 à 4 semaines",
  // },
];

// Modalités communes à toutes les créations de site (affichées sur /tarifs,
// alignées sur les articles 3, 4 et 10 des CGV).
export const CREATION_TERMS: { title: string; text: string }[] = [
  {
    title: "Paiement en 2 fois",
    text: "Acompte de 40 % à la commande, solde de 60 % à la livraison du site.",
  },
  {
    title: "TVA non applicable",
    text: "Article 293 B du CGI : le prix affiché est le prix que vous payez.",
  },
  {
    title: "Textes et photos",
    text: "Fournis par vos soins. La création démarre à réception de vos contenus et de l'acompte.",
  },
];

// Services additionnels (affichés à la carte, après les abonnements)
export type ExtraService = {
  label: string;
  price: string;
  pricePrefix?: string;
  description?: string;
  note?: string;
};

export const EXTRA_SERVICES: ExtraService[] = [
  {
    label: "Refonte de site existant",
    price: "299 €",
    pricePrefix: "À partir de",
    description:
      "Votre site est daté, lent ou pas responsive ? Je le refais entièrement, avec un design actuel, adapté au mobile et plus rapide.",
  },
  {
    label: "Fiche Google Business & Google Maps",
    price: "99 €",
    description:
      "Apparaissez sur Google Maps et dans la recherche locale. Création et optimisation complète de votre fiche.",
    note: "Offerte avec l'abonnement Visibilité locale (engagement 6 mois minimum).",
  },
];

// Modifications ponctuelles (pour les clients sans abonnement ou hors forfait)
export type Modification = {
  label: string;
  price: string;
  examples: string[];
};

export const MODIFICATIONS: Modification[] = [
  {
    label: "Modification de texte",
    price: "15 €",
    examples: [
      "Correction ou ajout de texte simple",
      "Modification d'informations",
      "Changement horaires / coordonnées",
    ],
  },
  {
    label: "Modification visuelle",
    price: "25 €",
    examples: [
      "Remplacement de photos",
      "Ajustement de sections",
      "Modification légère de mise en page",
    ],
  },
  {
    label: "Modification importante",
    price: "50 €",
    examples: [
      "Ajout d'une nouvelle section importante",
      "Restructuration d'une page existante",
      "Refonte d'une section",
    ],
  },
  {
    label: "Page supplémentaire",
    price: "129 €",
    examples: [
      "Création d'une nouvelle page complète",
      "Design cohérent avec le reste du site",
      "SEO technique de base inclus",
    ],
  },
];

export const MODIFICATIONS_NOTE =
  "Abonnés : −30 % sur toutes les modifications, page supplémentaire comprise (texte 10,50 €, visuelle 17,50 €, importante 35 €, page 90,30 €). Les demandes complexes ou hors forfait peuvent faire l'objet d'un devis complémentaire.";

// Abonnements mensuels Essentiel et Visibilité locale (le 2e temps de l'offre)
export type RecurringPlan = {
  name: string;
  tagline: string;
  price: string;
  /** Durée d'engagement affichée sous le prix (ex. "Engagement 6 mois minimum"). */
  commitment?: string;
  included: string[];
  excluded?: string[];
  note?: string;
  objective: string;
  featured?: boolean;
};

export const RECURRING_PLANS: RecurringPlan[] = [
  {
    name: "Abonnement Essentiel",
    tagline: "Votre site hébergé, sauvegardé et suivi",
    price: "12 €/mois",
    commitment: "Sans engagement",
    included: [
      "Hébergement & HTTPS inclus (au-delà de la 1re année offerte)",
      "Sauvegardes régulières du site",
      "Support prioritaire (réponse sous 24 à 48h ouvrées)",
      "Tarif membre sur toutes les modifications, page supplémentaire comprise (−30 %)",
      "Bilan de santé du site 2×/an (vitesse, disponibilité, sécurité)",
    ],
    note: "Résiliable à tout moment avec un préavis de 15 jours. Tarif membre : texte 10,50 €, visuelle 17,50 €, importante 35 €, page supplémentaire 90,30 €.",
    objective:
      "Votre site reste en ligne et en bonne santé, et chaque évolution vous revient moins cher.",
  },
  {
    name: "Visibilité locale",
    tagline: "Votre présence locale en place sur Google",
    price: "29 €/mois",
    commitment: "Engagement 6 mois minimum",
    included: [
      "Tout l'abonnement Essentiel",
      "Création et optimisation de votre fiche Google Business Profile offertes (Google Maps et recherche)",
      "Plaque NFC Avis Google offerte",
      "Configuration de votre adresse email professionnelle (contact@votre-domaine.fr) sur Zimbra Mail d'OVHcloud",
      "Modifications réalisées en priorité",
    ],
    note: "Engagement minimum de 6 mois : la création de votre fiche Google Business (99 € seule) et la plaque NFC (39 € seule) sont offertes et réalisées dès la souscription. La boîte mail reste à votre nom et vous est facturée directement par OVHcloud, avec votre nom de domaine. Au-delà des 6 mois, résiliable à tout moment.",
    objective:
      "Vous apparaissez sur Google Maps, vous récoltez des avis, et votre site reste suivi.",
    featured: true,
  },
];

// Prestations mises en avant sur /tarifs : bloc dédié, pas une simple carte
// (plaque NFC, newsletter Brevo).
export type FeaturedProduct = {
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  intro: string;
  benefits: { title: string; text: string }[];
  included: string[];
  note: string;
};

export const NFC_REVIEW_PLAQUE: FeaturedProduct = {
  name: "Plaque NFC Avis Google",
  tagline: "Nouveau",
  price: "39 €",
  priceNote: "Livrée configurée, sans abonnement",
  intro:
    "Beaucoup de clients satisfaits ne laissent pas d'avis parce qu'il faut chercher votre fiche, se connecter et trouver le bouton. Avec la plaque, le client pose son téléphone dessus et la page d'avis de votre fiche Google s'ouvre directement.",
  benefits: [
    {
      title: "Rien à installer",
      text: "Le client n'a pas de QR code à cadrer ni d'adresse à taper. La plaque fonctionne avec les iPhone et les téléphones Android.",
    },
    {
      title: "Une fiche mieux classée",
      text: "Google tient compte du nombre d'avis et de leur date dans son classement local. En recevoir régulièrement aide votre fiche à remonter.",
    },
    {
      title: "Facile à poser",
      text: "Elle est en acrylique, avec un adhésif fort au dos. Vous pouvez la coller sur un comptoir, une table, une vitrine ou un tableau de bord.",
    },
  ],
  included: [
    "Plaque acrylique NFC, adhésif fort au dos",
    "Puce programmée sur votre fiche Google Business",
    "Testée sur iPhone et Android avant l'envoi",
    "Reprogrammable si votre fiche évolue",
  ],
  note: "Nécessite une fiche Google Business active. Vous n'en avez pas ? Je la crée et l'optimise pour 99 €. Fiche et plaque sont offertes avec l'abonnement Visibilité locale.",
};

export const NEWSLETTER_BREVO: FeaturedProduct = {
  name: "Newsletter Brevo",
  tagline: "Emailing",
  price: "139 €",
  priceNote: "Mise en place unique, sans abonnement",
  intro:
    "Une newsletter vous permet de garder le contact avec vos clients sans dépendre des réseaux sociaux. Je crée votre compte Brevo, j'ajoute le formulaire d'inscription à votre site, je prépare un modèle d'email à vos couleurs et je m'occupe des réglages techniques. Vous écrivez et envoyez ensuite vos campagnes quand vous le voulez.",
  benefits: [
    {
      title: "Une liste à vous",
      text: "Vos clients s'inscrivent depuis votre site. Vous les contactez directement, sans payer pour être vu.",
    },
    {
      title: "Moins de spam",
      text: "SPF, DKIM et DMARC sont configurés sur votre domaine et le formulaire est protégé des robots. Vos envois ont ainsi plus de chances d'arriver en boîte de réception.",
    },
    {
      title: "Conforme au RGPD",
      text: "Le double opt-in, la preuve du consentement et la désinscription en un clic sont en place dès l'installation.",
    },
  ],
  included: [
    "Compte Brevo créé et paramétré à votre nom",
    "Formulaire d'inscription intégré à votre site",
    "Protection anti-robots : honeypot et captcha invisible",
    "Modèle d'email repris de votre identité visuelle",
    "SPF, DKIM et DMARC configurés sur votre domaine",
    "Double opt-in et désinscription conformes RGPD",
    "Prise en main pour envoyer votre première campagne",
  ],
  note: "Mise en place uniquement : la rédaction et l'envoi de vos campagnes restent de votre côté. Le compte reste votre propriété, et la formule gratuite de Brevo suffit dans la plupart des cas.",
};
