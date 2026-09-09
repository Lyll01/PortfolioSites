import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { NEWSLETTER_BREVO as NEWSLETTER } from "@/app/data/services";

/**
 * Bloc prestation : mise en place d'une newsletter Brevo.
 *
 * Même anatomie que <NfcPlaque /> (promesse, bénéfices, contenu, note, CTA)
 * mais en traitement neutre — bordure cream plutôt que vermillon : deux blocs
 * vermillon qui se suivent se voleraient l'attention. Pas d'illustration ici,
 * la prestation est un service : la colonne de gauche porte le prix.
 */
export function NewsletterOffer() {
  return (
    <Reveal>
      <article
        id="newsletter-brevo"
        className="mt-6 scroll-mt-20 border border-cream/15 transition-colors hover:border-cream/25"
      >
        <div className="grid grid-cols-1 gap-10 p-7 lg:grid-cols-12 lg:gap-14 lg:p-10">
          {/* Identité, prix, promesse */}
          <div className="lg:col-span-5">
            <p className="mono-label !text-cream/50">{NEWSLETTER.tagline}</p>
            <h3 className="font-display mt-2 text-3xl text-cream lg:text-4xl">
              {NEWSLETTER.name}{" "}
              <em className="italic-display text-vermillion">
                {NEWSLETTER.italic}
              </em>
            </h3>
            <p className="font-display mt-5 text-4xl text-vermillion lg:text-5xl">
              {NEWSLETTER.price}
            </p>
            <p className="mono-label mt-1 !text-cream/45">
              {NEWSLETTER.priceNote}
            </p>
            <p className="mt-6 leading-relaxed text-cream/80">
              {NEWSLETTER.intro}
            </p>
          </div>

          {/* Bénéfices et contenu de la prestation */}
          <div className="lg:col-span-7">
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {NEWSLETTER.benefits.map((b) => (
                <div key={b.title}>
                  <dt className="font-display text-lg text-cream">{b.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-cream/70">
                    {b.text}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-t border-cream/15 pt-6">
              <p className="mono-label !text-cream/50">
                INCLUS DANS LES {NEWSLETTER.price}
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {NEWSLETTER.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-cream/85"
                  >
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
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-6 sm:flex-row sm:items-end">
              <p className="max-w-md text-xs italic leading-relaxed text-cream/50">
                {NEWSLETTER.note}
              </p>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 border border-cream/25 px-6 py-3 text-sm font-medium text-cream transition-colors hover:border-vermillion hover:text-vermillion"
              >
                Mettre en place ma newsletter
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
