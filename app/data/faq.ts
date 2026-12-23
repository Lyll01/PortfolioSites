export type FaqItem = {
  question: string;
  answer: string;
};

/**
 * Source unique des questions fréquentes : rendues visiblement sur /tarifs
 * ET injectées en JSON-LD (FAQPage). Google exige que le balisage FAQ
 * corresponde à un contenu réellement affiché sur la page.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Combien coûte la création d'un site internet professionnel ?",
    answer:
      "La création d'un site internet pro et sur-mesure coûte 349 € pour un site one-page et 749 € pour un site vitrine de 4 à 6 pages, textes et photos fournis par vos soins. Le paiement se fait en deux fois : 40 % à la commande, 60 % à la livraison. TVA non applicable (article 293 B du CGI). Les projets spécifiques sont sur devis gratuit. Des prix volontairement bas et transparents, sans engagement.",
  },
  {
    question: "En combien de temps mon site est-il livré ?",
    answer:
      "Un site one-page est livré sous 7 jours, et un site vitrine multi-pages en 1 à 3 semaines selon le projet. La livraison rapide est l'un de nos engagements.",
  },
  {
    question: "Pour qui sont vos sites internet ?",
    answer:
      "Nous créons des sites internet sur-mesure pour les TPE, PME, indépendants, auto-entrepreneurs, artisans et associations qui veulent une présence en ligne professionnelle à prix accessible.",
  },
  {
    question: "Intervenez-vous partout en France ?",
    answer:
      "Oui, nous créons des sites internet dans toute la France. Le projet se déroule entièrement à distance, du premier rendez-vous en visio ou par téléphone jusqu'à la mise en ligne, et les tarifs sont les mêmes quelle que soit votre ville. Le studio étant basé à Toulouse, un rendez-vous en personne est aussi possible dans le secteur.",
  },
  {
    question: "Aidez-vous à apparaître sur Google ?",
    answer:
      "Oui. Chaque site est livré avec un SEO technique de base (balises, sitemap, vitesse). Nous créons aussi votre fiche Google Business Profile pour que vos clients vous trouvent sur Google et Google Maps : 99 € seule, ou offerte avec l'abonnement Visibilité locale.",
  },
  {
    question: "Comment fonctionne la plaque NFC pour les avis Google ?",
    answer:
      "La plaque contient une puce NFC programmée sur votre fiche Google Business. Votre client pose son téléphone dessus et la page pour laisser un avis s'ouvre directement : rien à installer, aucun QR code à cadrer, aucune adresse à taper. Elle fonctionne sur iPhone et sur Android, se colle sur un comptoir, une table ou une vitrine, et coûte 39 € livrée configurée, sans abonnement (offerte avec l'abonnement Visibilité locale).",
  },
  {
    question: "Pouvez-vous mettre en place une newsletter ?",
    answer:
      "Oui, pour 139 € en une fois. Nous créons votre compte Brevo à votre nom, intégrons un formulaire d'inscription à votre site, préparons un modèle d'email à vos couleurs et configurons SPF, DKIM et DMARC sur votre domaine pour que vos envois arrivent en boîte de réception. Le formulaire est protégé des robots (honeypot et captcha invisible) pour garder une liste propre, et le double opt-in comme la désinscription conformes au RGPD sont inclus. Il s'agit d'une mise en place : vous rédigez et envoyez ensuite vos campagnes vous-même, sans abonnement chez nous.",
  },
  {
    question: "L'hébergement et le nom de domaine sont-ils inclus ?",
    answer:
      "L'hébergement du site et le certificat SSL (HTTPS) sont offerts la première année avec tous les packs de création. Ensuite, l'hébergement est inclus dans nos abonnements (dès 12 €/mois), ou facturé 59 €/an seul. Le nom de domaine reste à votre charge et à votre nom (environ 10 à 15 €/an) : nous le configurons pour qu'il pointe vers votre site.",
  },
];
