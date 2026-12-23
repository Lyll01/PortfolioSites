export type Service = {
  number: string;
  title: string;
  italic: string;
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
    number: "01",
    title: "Pack",
    italic: "Starter",
    tagline: "PRÉSENCE ESSENTIELLE",
    description:
      "Pour auto-entrepreneurs et débutants qui veulent exister sur internet — vite, simplement, sans se ruiner.",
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
    delay: "Sous 7 jours",
  },
  {
    number: "02",
    title: "Pack",
    italic: "Business",
    tagline: "SITE VITRINE COMPLET",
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
    delay: "1 à 3 semaines",
    featured: true,
  },
  {
    number: "03",
    title: "Pack",
    italic: "Sur mesure",
    tagline: "PROJET SPÉCIFIQUE",
    description:
      "Votre projet sort du cadre des packs ? On en parle pour vous proposer une solution vraiment adaptée.",
    deliverables: [
      "Évaluation gratuite de votre besoin",
      "Devis détaillé et transparent",
      "Solution pensée pour votre projet",
      "Textes et photos fournis par vos soins",
      "SEO technique de base inclus",
      "Accompagnement de bout en bout",
    ],
    price: "Sur devis",
    delay: "À définir ensemble",
    custom: true,
  },
  //Bientot. dispo
  // {
  //   number: "04",
  //   title: "Pack",
  //   italic: "Pro",
  //   tagline: "MARQUE & AUTONOMIE",
  //   description:
  //     "Pour PME, marques et entreprises qui veulent un site qui marque les esprits — et garder la main pour le faire évoluer eux-mêmes.",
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
      "Votre site est daté, lent ou pas responsive ? On le repense entièrement : design moderne, mobile, et plus rapide.",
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
  italic: string;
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
    name: "Abonnement",
    italic: "Essentiel",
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
    name: "Visibilité",
    italic: "locale",
    tagline: "Votre présence locale en place sur Google",
    price: "29 €/mois",
    commitment: "Engagement 6 mois minimum",
    included: [
      "Tout l'abonnement Essentiel",
      "Création & optimisation de votre fiche Google Business Profile (Google Maps + recherche) — offerte",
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
  italic: string;
  tagline: string;
  price: string;
  priceNote: string;
  intro: string;
  benefits: { title: string; text: string }[];
  included: string[];
  note: string;
};

export const NFC_REVIEW_PLAQUE: FeaturedProduct = {
  name: "Plaque NFC",
  italic: "Avis Google",
  tagline: "PLUS D'AVIS, SANS AVOIR À LES DEMANDER",
  price: "39 €",
  priceNote: "Livrée configurée · sans abonnement",
  intro:
    "Vos clients contents ne laissent presque jamais d'avis. Pas par mauvaise volonté : il faut chercher votre fiche, se connecter, trouver le bouton. La plaque supprime toutes ces étapes. Le client pose son téléphone dessus, la page d'avis de votre fiche Google s'ouvre. Il ne lui reste qu'à mettre les étoiles.",
  benefits: [
    {
      title: "Un geste, pas une démarche",
      text: "Rien à installer, aucun QR code à cadrer, aucune adresse à taper. Le téléphone touche la plaque, la page s'ouvre. iPhone comme Android.",
    },
    {
      title: "Des avis qui font monter votre fiche",
      text: "Le nombre et la fraîcheur des avis pèsent lourd dans le classement Google local. Chaque nouvel avis renforce votre position sur les recherches de votre secteur.",
    },
    {
      title: "Posée là où ça compte",
      text: "Acrylique avec adhésif fort au dos : comptoir, caisse, table, vitrine, tableau de bord. Vous la collez une fois, elle travaille tous les jours.",
    },
  ],
  included: [
    "Plaque acrylique NFC, adhésif fort au dos",
    "Puce programmée sur votre fiche Google Business",
    "Testée sur iPhone et Android avant l'envoi",
    "Reprogrammable si votre fiche évolue",
  ],
  note: "Nécessite une fiche Google Business active. Vous n'en avez pas ? Nous la créons et l'optimisons pour 99 €. Fiche et plaque sont offertes avec l'abonnement Visibilité locale.",
};

export const NEWSLETTER_BREVO: FeaturedProduct = {
  name: "Newsletter",
  italic: "Brevo",
  tagline: "À LA CARTE · EMAILING",
  price: "139 €",
  priceNote: "Mise en place unique · sans abonnement",
  intro:
    "Sur les réseaux sociaux, votre audience ne vous appartient pas : l'algorithme décide qui vous lit. Une liste d'emails, elle, est à vous. On met tout en place — compte Brevo, formulaire d'inscription sur votre site, modèle d'email à vos couleurs, réglages techniques pour arriver en boîte de réception. Ensuite, vous écrivez et vous envoyez quand vous le voulez.",
  benefits: [
    {
      title: "Un canal qui vous appartient",
      text: "Vos clients s'inscrivent depuis votre site. Vous les contactez directement, sans dépendre d'une plateforme ni payer pour être vu.",
    },
    {
      title: "Vos emails arrivent vraiment",
      text: "SPF, DKIM et DMARC configurés sur votre domaine, expéditeur à votre nom, formulaire protégé des robots : une liste propre, et des envois qui atterrissent en boîte de réception plutôt qu'en spam.",
    },
    {
      title: "Conforme dès le départ",
      text: "Double opt-in, preuve du consentement et désinscription en un clic : le volet RGPD est traité à l'installation, pas après coup.",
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
  note: "Mise en place uniquement : la rédaction et l'envoi de vos campagnes restent de votre côté. Le compte reste votre propriété, et la formule gratuite de Brevo suffit à la plupart de nos clients.",
};
