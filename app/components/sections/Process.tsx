import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { PROCESS_STEPS, type ProcessStep } from "@/app/data/process";

/**
 * Aperçu de la méthode sur la home : les étapes, sans le détail des livrables.
 * Le déroulé complet est sur /contact ("ce qui se passe après votre message").
 */
export function Process() {
  return (
    <section id="process" className="scroll-mt-20 bg-bone-deep py-24 lg:py-40">
      <Container>
        <SectionHeader
          title="Comment se déroule votre projet"
          intro="Comptez 7 jours pour un site one-page et 1 à 3 semaines pour un site vitrine. Vous savez à chaque étape où on en est."
        />

        <ol className="mt-16 grid [counter-reset:step] grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.number} as="li" delay={i * 80} className="block [counter-increment:step]">
              <div className="flex h-full flex-col gap-4 border border-ink/15 p-7 transition-colors hover:border-ink/35 lg:p-8">
                <h3 className="display text-2xl text-ink before:content-[counter(step)'._']">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">
                  {step.description}
                </p>
                {step.duration && (
                  <p className="small-label mt-auto text-ash">{step.duration}</p>
                )}
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-ink/15 pt-8 sm:flex-row sm:items-center">
          <Link
            href="/contact#process"
            className="group inline-flex items-center gap-2 text-vermillion transition-colors hover:text-vermillion-deep"
          >
            Voir le déroulé détaillé, étape par étape
            <ArrowRight
              size={18}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Button href="#contact" variant="primary" size="lg">
            Discuter du projet →
          </Button>
        </div>
      </Container>
    </section>
  );
}

/**
 * Déroulé complet avec les livrables de chaque étape — page /contact.
 */
export function ProcessDetailed() {
  return (
    <section id="process" className="scroll-mt-20 bg-bone-deep py-24 lg:py-32">
      <Container>
        <SectionHeader
          title="Ce qui se passe après votre message"
          intro="Comptez 7 jours pour un site one-page et 1 à 3 semaines pour un site vitrine. Vous savez à chaque étape où on en est, et ce que vous recevez."
        />

        <ol className="mt-16 [counter-reset:step] lg:mt-24">
          {PROCESS_STEPS.map((step) => (
            <Step key={step.number} step={step} />
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Step({ step }: { step: ProcessStep }) {
  return (
    <Reveal as="li" className="block [counter-increment:step]">
      <div className="grid grid-cols-1 gap-6 border-t border-ink/15 py-12 lg:grid-cols-[1fr_3fr] lg:gap-12 lg:py-20">
        {/* Durée */}
        <p className={`small-label text-ash ${step.duration ? "" : "hidden lg:block"}`}>
          {step.duration}
        </p>

        {/* Content */}
        <div>
          <h3 className="display text-3xl text-ink before:content-[counter(step)'._'] lg:text-4xl">
            {step.title}
          </h3>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {step.description}
          </p>

          <ul className="mt-8 list-disc space-y-3 pl-5 text-sm text-ink-soft marker:text-ash">
            {step.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
