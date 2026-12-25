import type { Metadata } from "next";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { PageHero } from "../components/layout/PageHero";
import { Cases } from "../components/sections/Cases";
import { Testimonials } from "../components/sections/Testimonials";
import { Contact } from "../components/sections/Contact";
import { STUDIO } from "../data/navigation";
import { CASES } from "../data/cases";

const TITLE = "Réalisations : exemples de sites internet créés sur-mesure";
const DESCRIPTION =
  "Exemples concrets de sites internet créés pour des associations, artisans et indépendants : contexte du projet, services mobilisés et résultats chiffrés avant/après.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/realisations/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${STUDIO.url}/realisations/`,
    siteName: STUDIO.name,
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RealisationsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Les sites que j'ai créés et leurs résultats"
          intro="Pour chaque projet, vous trouverez le contexte, le travail réalisé et les chiffres avant/après. Les sites sont en ligne et vous pouvez les visiter."
        />
        <Cases showHeader={false} />
        <Testimonials />
        <Contact />
      </main>
      <Footer />

      {/* JSON-LD — liste des projets présentés sur la page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${STUDIO.url}/realisations/#realisations`,
            name: "Réalisations atelierwebfrance",
            description: DESCRIPTION,
            url: `${STUDIO.url}/realisations/`,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: CASES.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `${c.client} : ${c.title}`,
                description: c.description,
                ...(c.link ? { url: c.link } : {}),
              })),
            },
          }),
        }}
      />
    </>
  );
}
