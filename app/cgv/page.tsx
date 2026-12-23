import type { Metadata } from "next";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { LegalPage, LegalBlock } from "../components/layout/LegalPage";
import { STUDIO } from "../data/navigation";

export const metadata: Metadata = {
  title: "Conditions générales de vente — atelierwebfrance",
  description:
    "Conditions générales de vente d'atelierwebfrance : prestations de création, d'hébergement et de maintenance de sites web.",
  robots: { index: false, follow: true },
};

export default function CgvPage() {
  return (
    <>
      <Header />
      <main>
        <LegalPage
          eyebrow="CONDITIONS GÉNÉRALES DE VENTE"
          title={
            <>
              Conditions générales de <em className="italic-display">vente</em>
            </>
          }
          updatedAt="23 décembre 2026"
        >
          <LegalBlock title="Préambule">
            <p>
              Prestations de création, d&apos;hébergement et de maintenance de
              sites web.
            </p>
            <p>
              Les présentes conditions générales de vente («&nbsp;CGV&nbsp;»)
              régissent les relations entre {STUDIO.displayName}, micro-entreprise
              dont les coordonnées figurent dans les{" "}
              <a
                href="/mentions-legales"
                className="text-vermillion hover:underline"
              >
                mentions légales
              </a>{" "}
              (le «&nbsp;Prestataire&nbsp;»), et tout client (le
              «&nbsp;Client&nbsp;») recourant à ses prestations.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 1 – Objet et champ d'application">
            <p>
              Les présentes CGV s&apos;appliquent à l&apos;ensemble des
              prestations de création, d&apos;hébergement, de maintenance et de
              services associés proposées par le Prestataire. Elles complètent,
              le cas échéant, le contrat ou le devis signé entre les Parties ;
              en cas de contradiction, les stipulations particulières du contrat
              ou du devis prévalent.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 2 – Acceptation">
            <p>
              Toute commande implique l&apos;acceptation sans réserve des
              présentes CGV. La signature du devis ou du contrat, ou le règlement
              de l&apos;acompte, vaut acceptation. Les CGV sont communiquées au
              Client avant la conclusion du contrat et sont accessibles à tout
              moment sur demande.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 3 – Prestations et tarifs">
            <p>
              Les prestations et leurs tarifs sont détaillés dans les offres en
              vigueur du Prestataire : formules de création de site (Starter
              349&nbsp;€, Business 749&nbsp;€, ou Sur mesure), incluant
              l&apos;hébergement et le certificat SSL (HTTPS) sans frais
              supplémentaire pendant la première année, abonnements mensuels
              (Essentiel 12&nbsp;€&nbsp;/&nbsp;mois sans engagement, Visibilité
              locale 29&nbsp;€&nbsp;/&nbsp;mois soumis à l&apos;engagement
              minimal de six (6) mois prévu à l&apos;article&nbsp;8),
              hébergement seul au-delà de la première année
              (59&nbsp;€&nbsp;/&nbsp;an), prestations
              complémentaires (refonte de site à partir de 299&nbsp;€, fiche
              Google Business Profile 99&nbsp;€ lorsqu&apos;elle est souscrite
              seule, plaque NFC d&apos;avis Google 39&nbsp;€, mise en place
              d&apos;une newsletter Brevo 139&nbsp;€) et grille de
              modifications ponctuelles (15&nbsp;€, 25&nbsp;€ ou 50&nbsp;€
              selon la nature de la demande, page supplémentaire 129&nbsp;€,
              ces tarifs, page supplémentaire comprise, étant réduits de
              30&nbsp;% pour les Clients abonnés). Le nom de domaine est acquis et payé par le Client, à
              son nom ; le Prestataire en assure la configuration. Les prix sont
              indiqués en euros et susceptibles de révision ; le tarif
              applicable est celui en vigueur à la date de la commande.
            </p>
            <p>
              L&apos;abonnement Visibilité locale comprend la configuration
              d&apos;une adresse email professionnelle sur le nom de domaine du
              Client (service Zimbra Mail d&apos;OVHcloud). La boîte mail est
              souscrite au nom du Client, qui en règle le coût directement
              auprès d&apos;OVHcloud ; elle n&apos;est pas comprise dans le prix
              de l&apos;abonnement.
            </p>
            <p>
              Le Prestataire relève du régime de la micro-entreprise : TVA non
              applicable, article 293 B du Code général des impôts.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 4 – Commande et acompte">
            <p>
              La création d&apos;un site donne lieu au versement d&apos;un
              acompte de 40&nbsp;% à la commande, le solde de 60&nbsp;% étant
              exigible à la livraison. Les travaux débutent à réception de
              l&apos;acompte et des éléments nécessaires fournis par le Client.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 5 – Modalités et délais de paiement">
            <p>
              Les abonnements sont facturés mensuellement, alignés sur le
              calendrier et payables à compter du 1er de chaque mois. En cas de
              souscription en cours de mois, le premier paiement est calculé au
              prorata des jours restants, l&apos;abonnement passant au tarif
              plein dès le 1er suivant.
            </p>
            <p>
              Le règlement s&apos;effectue par virement bancaire ou par
              prélèvement automatique. Le premier versement est réglé par
              virement ; le prélèvement, lorsqu&apos;il est retenu, prend le
              relais au 1er du mois suivant.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 6 – Pénalités de retard et indemnité de recouvrement">
            <p>
              Conformément à l&apos;article L.&nbsp;441-10 du Code de commerce,
              tout retard de paiement par un Client professionnel entraîne de
              plein droit, dès le jour suivant l&apos;échéance et sans rappel
              préalable :
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                des pénalités de retard au taux de 3 fois le taux d&apos;intérêt
                légal en vigueur (taux révisé semestriellement) ;
              </li>
              <li>
                une indemnité forfaitaire pour frais de recouvrement de
                40&nbsp;€ par facture en retard, une indemnité complémentaire
                pouvant être réclamée sur justificatifs si les frais réels sont
                supérieurs.
              </li>
            </ul>
            <p>Aucun escompte n&apos;est accordé pour paiement anticipé.</p>
          </LegalBlock>

          <LegalBlock title="Article 7 – Défaut de paiement et suspension">
            <p>
              En cas de non-paiement à l&apos;échéance, le Prestataire pourra
              suspendre tout ou partie des services à l&apos;expiration d&apos;un
              délai de sept (7) jours, après information du Client par email, et
              jusqu&apos;à régularisation complète. La suspension ne vaut pas
              résiliation et ne dispense pas du paiement des sommes dues.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 8 – Durée, engagement et résiliation">
            <p>
              L&apos;hébergement fourni avec la création du site est offert
              pendant les douze (12) premiers mois suivant la mise en ligne.
              Au-delà, il est inclus dans les abonnements Essentiel et
              Visibilité locale, ou facturé 59&nbsp;€ par an s&apos;il est
              souscrit seul. À défaut de l&apos;un ou de l&apos;autre, le
              Prestataire remet au Client une copie de son site dans les
              conditions de l&apos;article&nbsp;9.
            </p>
            <p>
              L&apos;abonnement <strong>Essentiel</strong> est sans engagement.
              L&apos;abonnement <strong>Visibilité locale</strong> comporte une
              durée d&apos;engagement minimale de six (6) mois. Cette durée est
              la contrepartie de la création et de l&apos;optimisation de la
              fiche Google Business Profile (99&nbsp;€ lorsqu&apos;elle est
              souscrite seule) et de la plaque NFC d&apos;avis Google
              (39&nbsp;€ seule), comprises sans supplément dans
              l&apos;abonnement et réalisées dès la souscription.
              La période d&apos;engagement court à compter du premier mois
              complet d&apos;abonnement. En cas de résiliation par le Client
              avant le terme de cette période, les mensualités restant à courir
              jusqu&apos;au terme des six (6) mois demeurent exigibles ; le
              Client peut, à son choix, s&apos;en acquitter en une seule fois.
            </p>
            <p>
              À l&apos;issue de la période initiale, l&apos;abonnement se
              reconduit tacitement par mois. Chaque Partie peut alors résilier
              moyennant un préavis de quinze (15) jours. Le mois entamé reste dû
              et n&apos;est pas remboursé. Le présent article s&apos;applique
              sans préjudice du droit de rétractation prévu à
              l&apos;article&nbsp;14.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 9 – Propriété des éléments et réversibilité">
            <p>
              Le Client demeure propriétaire de son nom de domaine, de ses
              comptes Google, de sa fiche Google Business Profile, de ses emails
              professionnels et de son site web ; le Prestataire intervient en
              qualité de technicien pour leur gestion et configuration selon
              l&apos;abonnement souscrit. L&apos;hébergement, le déploiement et la
              maintenance technique sont assurés par le Prestataire pendant la
              durée du contrat.
            </p>
            <p>
              En fin de contrat, l&apos;ensemble des biens du Client lui est
              restitué : lorsqu&apos;il a fait réaliser son site, une copie
              exploitable des fichiers (export / code source) lui est remise
              gratuitement. Une assistance à la migration vers un hébergeur tiers
              peut être réalisée sur devis distinct. La restitution intervient
              sous réserve du paiement de toutes les sommes dues.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 10 – Obligations du Client">
            <p>
              Les textes et les photos nécessaires à la création du site sont
              fournis par le Client. Le Client s&apos;engage à transmettre en
              temps utile ces contenus et les accès nécessaires, à garantir qu&apos;il détient les droits sur les
              éléments transmis, à régler les sommes dues aux échéances et à
              répondre aux sollicitations dans des délais raisonnables.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 11 – Propriété intellectuelle">
            <p>
              Sous réserve du paiement intégral, le Client devient propriétaire
              du site réalisé pour ses besoins propres. Le Prestataire conserve
              la propriété de ses outils, méthodes et briques logicielles
              réutilisables, ainsi que le droit de citer la réalisation à titre
              de référence, sauf opposition écrite du Client. Les composants
              tiers restent soumis à leurs licences.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 12 – Données personnelles (RGPD)">
            <p>
              Pour l&apos;hébergement et la maintenance, le Client agit en
              qualité de responsable de traitement et le Prestataire en qualité
              de sous-traitant au sens du RGPD. Le Prestataire ne traite les
              données que sur instruction du Client et pour les besoins des
              prestations, met en œuvre des mesures de sécurité appropriées, et
              recourt à des sous-traitants ultérieurs (notamment l&apos;hébergeur
              et l&apos;outil de formulaire de contact). Les modalités de
              traitement sont détaillées dans notre{" "}
              <a
                href="/confidentialite"
                className="text-vermillion hover:underline"
              >
                politique de confidentialité
              </a>
              .
            </p>
          </LegalBlock>

          <LegalBlock title="Article 13 – Responsabilité">
            <p>
              Le Prestataire est tenu d&apos;une obligation de moyens. Il ne
              garantit aucun positionnement ou volume de trafic sur les moteurs
              de recherche. Sa responsabilité ne saurait être engagée du fait du
              Client, d&apos;un contenu fourni par lui, d&apos;un défaut de
              paiement ou d&apos;un service tiers ; elle est, dans la mesure
              permise par la loi, limitée aux sommes versées au titre des douze
              (12) derniers mois pour la prestation concernée.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 14 – Droit de rétractation">
            <p>
              Lorsque le Client est un professionnel employant cinq salariés ou
              moins et que le contrat n&apos;entre pas dans le champ de son
              activité principale, il bénéficie du droit de rétractation de
              quatorze (14) jours prévu à l&apos;article L.&nbsp;221-3 du Code de
              la consommation. Le Client peut demander expressément que
              l&apos;exécution débute avant la fin de ce délai.
            </p>
          </LegalBlock>

          <LegalBlock title="Article 15 – Formulaire type de rétractation">
            <p>
              Pour exercer le droit de rétractation prévu à l&apos;article 14,
              le Client peut adresser au Prestataire, par email ou par courrier,
              une déclaration dénuée d&apos;ambiguïté, dont le modèle suit :
            </p>
            <blockquote className="border-l-2 border-ink/20 pl-4 text-sm italic">
              <p>
                À l&apos;attention de {STUDIO.legalName} — {STUDIO.displayName},{" "}
                {STUDIO.address} — {STUDIO.email}
              </p>
              <p>
                Je vous notifie par la présente ma rétractation du contrat
                portant sur la prestation de services ci-dessous : […]
              </p>
              <p>Commandé le : […] — Nom du Client : […] — Adresse : […]</p>
              <p>Date : […] — Signature (si notification papier) : […]</p>
            </blockquote>
          </LegalBlock>

          {/*
            TODO — MÉDIATION DE LA CONSOMMATION (art. L.612-1 et L.616-1 du Code
            de la consommation). Obligatoire dès qu'un client est un
            consommateur. Décommenter et compléter après signature de la
            convention d'adhésion, puis renuméroter « Droit applicable » en
            article 17 — ici comme dans CGV_sites_web.docx et
            Contrat_prestation_site_web.docx, qui suivent la même numérotation.

          <LegalBlock title="Article 16 – Médiation de la consommation">
            <p>
              Conformément à l&apos;article L.612-1 du Code de la consommation,
              le Client consommateur peut recourir gratuitement au médiateur de
              la consommation ci-après, après avoir adressé au Prestataire une
              réclamation écrite restée sans réponse satisfaisante dans un délai
              de deux mois :
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>NOM_DE_L_ENTITE — ADRESSE_POSTALE — URL_DE_SAISINE</li>
            </ul>
          </LegalBlock>
          */}

          <LegalBlock title="Article 16 – Droit applicable et litiges">
            <p>
              Les présentes CGV sont soumises au droit français. En cas de
              différend, les Parties rechercheront une solution amiable avant
              toute action ; à défaut, le litige relèvera des tribunaux
              compétents dans les conditions du droit commun.
            </p>
          </LegalBlock>
        </LegalPage>
      </main>
      <Footer />
    </>
  );
}
