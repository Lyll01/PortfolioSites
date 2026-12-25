export type CaseResult = {
  label: string;
  before: string;
  after: string;
};

export type Case = {
  client: string;
  sector: string;
  year: string;
  title: string;
  description: string;
  services: string[];
  results: CaseResult[];
  image: { src: string; alt: string; width: number; height: number };
  link?: string;
};

export const CASES: Case[] = [
  {
    client: "Festival Belfield",
    sector: "Association culturelle",
    year: "2025",
    title: "Création du site et référencement local",
    description:
      "Le festival n'avait pas de site web. J'ai créé un site sur-mesure qui reprend son univers, puis travaillé son référencement dans la région pour attirer de nouveaux festivaliers.",
    services: ["Pack Business", "Visibilité locale", "Option newsletter"],
    results: [
  {
    label: "Visites du site",
    before: "0 par mois",
    after: "1 800 par mois"
  },
  {
    label: "Visibilité Google",
    before: "Non visible",
    after: "Présent dans les recherches locales et Google Events"
  }
],
    image: {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cases/belfield.png`,
      alt: "Page d'accueil du site Festival Belfield",
      width: 1600,
      height: 1200,
    },
    link: "https://belfield-festival.fr/",
  },
  {
    client: "Cathy, coiffeuse à domicile",
    sector: "Indépendante locale",
    year: "2025",
    title: "Site vitrine et fiche Google Business",
    description:
      "Cathy ne voulait plus dépendre des annuaires. Je lui ai créé un site simple et rapide, et j'ai travaillé son référencement local autour de Toulouse pour qu'on la trouve et qu'on l'appelle.",
    services: ["Pack Starter", "Visibilité locale", "Fiche Google Business"],
    results: [
  {
    label: "Nouveaux clients",
    before: "1 à 2 par mois",
    after: "5 à 7 par mois"
  },
  {
    label: "Position sur Google",
    before: "Non positionnée",
    after: "Présente dans les recherches locales (coiffeuse + ville)"
  }
],
    image: {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cases/cathy.png`,
      alt: "Page d'accueil du site Cathy coiffeuse à domicile",
      width: 1600,
      height: 1280,
    },
    link: "https://cathy-coiffure.fr",
  },
];
