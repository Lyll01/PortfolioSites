import Link from "next/link";
import { ShieldCheck, Check, X, ArrowDown, ServerCog } from "lucide-react";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { ServiceCard } from "./ServiceCard";
import { NfcPlaque } from "./NfcPlaque";
import { NewsletterOffer } from "./NewsletterOffer";
import {
  SERVICES,
  CREATION_TERMS,
  EXTRA_SERVICES,
  MODIFICATIONS,
  MODIFICATIONS_NOTE,
  RECURRING_PLANS,
  type RecurringPlan,
  type Modification,
  type ExtraService,
} from "@/app/data/services";

export const HOSTING_INCLUDED = [
  "Hébergement du site offert la 1re année",
  "Certificat SSL (HTTPS) inclus",
  "Nom de domaine configuré (à votre charge)",
  "Site publié et visible sur Google",
  "Ensuite inclus dans les abonnements, ou 59 €/an",
];

export const RGPD_INCLUDED = [
  "Mentions légales",
  "Politique de confidentialité",
  "Bandeau cookies conforme",
  "Conformité de base RGPD",
];

/**
 * Détail complet de l'offre — page /tarifs uniquement.
 * La home n'affiche que les 3 packs de création (voir <Services />).
 */
export function Pricing() {
  return (
    <section id="offres" className="bg-ink py-20 text-cream lg:py-28">
      <Container>
        {/* =========================================================== */}
        {/* PARTIE 01 — CRÉATION DU SITE (one-shot)                     */}
        {/* =========================================================== */}
        <div id="offre-creation" className="scroll-mt-20">
          <Reveal>
            <PartHeader
              title="Création du site"
              note="Paiement unique, livraison de 7 jours à 3 semaines"
            />
          </Reveal>

          {/* 3 packs de création */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={i * 100} as="article">
                <ServiceCard service={service} ctaHref="/contact" />
              </Reveal>
            ))}
          </div>

          {/* Hosting banner — offert 1 an avec tous les packs */}
          <Reveal>
            <aside
              className="mt-10 flex flex-col gap-5 border border-vermillion/30 bg-vermillion/5 p-6 lg:mt-12 lg:flex-row lg:items-center lg:gap-8 lg:p-7"
              aria-label="Hébergement offert la première année avec tous les packs de création"
            >
              <div className="flex items-center gap-4 lg:shrink-0">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-vermillion text-vermillion">
                  <ServerCog size={22} strokeWidth={1.5} />
                </span>
                <div>
                  <p className="small-label !text-vermillion">
                    Avec tous les packs
                  </p>
                  <p className="font-display mt-1 text-xl text-cream lg:text-2xl">
                    Hébergement offert 1 an
                  </p>
                </div>
              </div>
              <ul className="grid list-disc gap-x-10 gap-y-2 pl-4 text-sm text-cream/80 marker:text-cream/40 sm:grid-cols-2 lg:ml-auto">
                {HOSTING_INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </Reveal>

          {/* RGPD guarantee banner — applies to ALL packs */}
          <Reveal>
            <aside
              className="mt-6 flex flex-col gap-5 border border-cream/15 p-6 lg:flex-row lg:items-center lg:gap-8 lg:p-7"
              aria-label="Inclus dans tous les packs de création"
            >
              <div className="flex items-center gap-4 lg:shrink-0">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-cream/40 text-cream">
                  <ShieldCheck size={22} strokeWidth={1.5} />
                </span>
                <div>
                  <p className="small-label !text-cream/50">
                    Inclus dans tous les packs
                  </p>
                  <p className="font-display mt-1 text-xl text-cream lg:text-2xl">
                    Pack RGPD classique
                  </p>
                </div>
              </div>
              <ul className="grid list-disc gap-x-10 gap-y-2 pl-4 text-sm text-cream/80 marker:text-cream/40 sm:grid-cols-2 lg:ml-auto">
                {RGPD_INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </Reveal>

          {/* Modalités de la création : paiement, TVA, contenus */}
          <Reveal>
            <dl
              className="mt-6 grid grid-cols-1 gap-6 border border-cream/15 p-6 md:grid-cols-3 lg:gap-8 lg:p-7"
              aria-label="Modalités de la création de site"
            >
              {CREATION_TERMS.map((term) => (
                <div key={term.title}>
                  <dt className="font-display text-xl text-cream">
                    {term.title}
                  </dt>
                  <dd className="mt-2 text-sm text-cream/80">{term.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* =========================================================== */}
        {/* PONT — fortement recommandé                                 */}
        {/* =========================================================== */}
        <Reveal>
          <div className="mt-20 flex flex-col items-center text-center lg:mt-28">
            <span
              className="inline-flex h-10 w-10 items-center justify-center border border-cream/30 text-cream/60"
              aria-hidden
            >
              <ArrowDown size={18} strokeWidth={1.5} />
            </span>
            <p className="small-label mt-4 !text-vermillion">
              Recommandé avec la création
            </p>
            <p className="font-display mt-3 max-w-xl text-2xl text-cream lg:text-3xl">
              Une fois le site en ligne, il faut encore qu&apos;on le trouve sur
              Google.
            </p>
          </div>
        </Reveal>

        {/* =========================================================== */}
        {/* PARTIE 02 — ABONNEMENTS MENSUELS (Essentiel, Visibilité)  */}
        {/* =========================================================== */}
        <div id="offre-maintenance" className="mt-16 scroll-mt-20 lg:mt-20">
          <Reveal>
            <PartHeader
              title="Abonnements mensuels"
              note="Essentiel sans engagement, Visibilité locale avec engagement de 6 mois"
            />
          </Reveal>

          <div
            id="offre-referencement"
            className="mt-12 grid scroll-mt-20 grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:max-w-5xl"
          >
            {RECURRING_PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 100}>
                <RecurringCard plan={plan} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* =========================================================== */}
        {/* PARTIE 03 — À LA CARTE (refonte, fiche, NFC, newsletter…)   */}
        {/* =========================================================== */}
        <div id="offre-refonte" className="mt-20 scroll-mt-20 lg:mt-28">
          <Reveal>
            <PartHeader
              title="Prestations à la carte"
              note="Paiement unique, sans abonnement"
            />
          </Reveal>

          <Reveal>
            <div>
              {EXTRA_SERVICES.length > 0 && (
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                  {EXTRA_SERVICES.map((s) => (
                    <ExtraCard key={s.label} extra={s} />
                  ))}
                </div>
              )}

              <NfcPlaque />

              <NewsletterOffer />

              {MODIFICATIONS.length > 0 && (
                <div
                  id="offre-modifications"
                  className={
                    EXTRA_SERVICES.length > 0
                      ? "mt-10 scroll-mt-20 lg:mt-12"
                      : "mt-6 scroll-mt-20"
                  }
                >
                  <p className="small-label !text-cream/40">
                    Modifications ponctuelles, tarifs à l&apos;acte
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
                    {MODIFICATIONS.map((mod) => (
                      <ModificationCard key={mod.label} modification={mod} />
                    ))}
                  </div>
                  <p className="mt-6 text-xs italic text-cream/55">
                    {MODIFICATIONS_NOTE}
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* CTA bottom */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-8 sm:flex-row sm:items-center lg:mt-28">
          <p className="text-cream/70">
            Pas sûr de votre besoin ? Demandez un devis, c&apos;est gratuit et sans engagement.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-vermillion transition-colors hover:text-cream"
          >
            Demander un devis{" "}
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}

function PartHeader({
  title,
  note,
}: {
  title: string;
  note: string;
}) {
  return (
    <div className="flex flex-col gap-4 border-t border-cream/15 pt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div className="max-w-2xl">
        <h2 className="display text-3xl text-cream lg:text-4xl">
          {title}
        </h2>
      </div>
      <p className="small-label !text-cream/50 lg:text-right">{note}</p>
    </div>
  );
}

function ExtraCard({ extra }: { extra: ExtraService }) {
  return (
    <article className="flex h-full flex-col border border-cream/15 p-6 transition-colors hover:border-vermillion/40 lg:p-7">
      <div className="flex items-start justify-between gap-4 border-b border-cream/10 pb-4">
        <h3 className="font-display text-xl text-cream lg:text-2xl">
          {extra.label}
        </h3>
        <div className="shrink-0 text-right">
          {extra.pricePrefix && (
            <p className="small-label !text-cream/45">{extra.pricePrefix}</p>
          )}
          <p className="font-display text-3xl text-vermillion lg:text-4xl">
            {extra.price}
          </p>
        </div>
      </div>

      {extra.description && (
        <p className="mt-4 text-sm text-cream/75">{extra.description}</p>
      )}

      {extra.note && (
        <p className="mt-auto pt-4 text-xs italic text-cream/50">{extra.note}</p>
      )}
    </article>
  );
}

function ModificationCard({ modification }: { modification: Modification }) {
  return (
    <article className="flex h-full flex-col border border-cream/15 p-5 transition-colors hover:border-cream/30 lg:p-6">
      <div className="flex items-baseline justify-between gap-3 border-b border-cream/10 pb-3">
        <h3 className="font-display text-lg text-cream lg:text-xl">
          {modification.label}
        </h3>
        <span className="font-display shrink-0 text-2xl text-vermillion">
          {modification.price}
        </span>
      </div>
      <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-cream/75 marker:text-vermillion">
        {modification.examples.map((ex) => (
          <li key={ex}>{ex}</li>
        ))}
      </ul>
    </article>
  );
}

function RecurringCard({ plan }: { plan: RecurringPlan }) {
  const featured = plan.featured;
  return (
    <article
      className={`relative flex h-full flex-col gap-5 p-7 transition-colors lg:p-8 ${
        featured
          ? "border-2 border-vermillion bg-vermillion/5"
          : "border border-cream/15 hover:border-cream/30"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-7 inline-flex items-center bg-vermillion px-3 py-1 text-xs font-medium text-cream">
          Recommandé
        </span>
      )}

      <header>
        <h3 className="font-display text-2xl text-cream lg:text-3xl">
          {plan.name}
        </h3>
        <p className="mt-1 small-label !text-cream/50">{plan.tagline}</p>
        <p className="mt-5 font-display text-4xl text-cream lg:text-5xl">
          {plan.price}
        </p>
        {plan.commitment && (
          <p
            className={`small-label mt-2 ${
              featured ? "!text-vermillion" : "!text-cream/50"
            }`}
          >
            {plan.commitment}
          </p>
        )}
      </header>

      <ul className="space-y-2 text-sm text-cream/85">
        {plan.included.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Check
              size={16}
              strokeWidth={2}
              className="mt-0.5 shrink-0 text-vermillion"
              aria-hidden
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {plan.excluded && plan.excluded.length > 0 && (
        <ul className="space-y-2 border-t border-cream/10 pt-4 text-sm text-cream/40">
          {plan.excluded.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <X
                size={16}
                strokeWidth={2}
                className="mt-0.5 shrink-0"
                aria-hidden
              />
              <span className="line-through decoration-cream/30">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {plan.note && (
        <p className="border-t border-cream/10 pt-4 text-xs italic text-cream/45">
          {plan.note}
        </p>
      )}

      <footer className="mt-auto border-t border-cream/10 pt-5">
        <p className="small-label !text-cream/50">Objectif</p>
        <p className="mt-2 text-sm italic text-cream/70">{plan.objective}</p>
      </footer>
    </article>
  );
}
