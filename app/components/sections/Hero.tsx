import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { ValueProps } from "../ui/ValueProps";

const AUDIENCES = [
  "PME",
  "Associations",
  "Auto-entrepreneurs",
  "Indépendants",
  "Artisans",
] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] flex-col justify-between pt-32 pb-12 lg:min-h-[92vh] lg:pt-40 lg:pb-16"
    >
      <Container className="flex-1">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Main content */}
          <div className="lg:col-span-9">
            <Reveal>
              <h1 className="display text-5xl text-ink sm:text-6xl lg:text-[88px] xl:text-[104px]">
                Site internet pro, pas cher et sur-mesure qui amène vraiment
                des clients.
              </h1>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-10 flex flex-col gap-4">
                <span className="small-label text-ash">
                  C&apos;est fait pour vous si vous êtes&nbsp;:
                </span>
                <ul className="flex flex-wrap gap-2.5">
                  {AUDIENCES.map((audience) => (
                    <li
                      key={audience}
                      className="rounded-full border border-ink/15 bg-ink/[0.03] px-4 py-2 text-sm font-medium text-ink"
                    >
                      {audience}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <p className="mt-8 max-w-[560px] text-lg leading-relaxed text-ink-soft md:text-xl">
                Je m&apos;occupe de la conception, du design, du développement et
                du référencement Google. Vous avez un site à votre image, à un
                prix accessible et livré rapidement, partout en France.
              </p>
            </Reveal>

            <Reveal delay={440}>
              <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Button href="#contact" variant="primary" size="lg">
                  Discuter du projet →
                </Button>
                <Button href="/realisations" variant="ghost" size="lg">
                  Voir les réalisations
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Meta column */}
          <aside className="lg:col-span-3 lg:pt-6">
            <Reveal delay={560}>
              <dl className="flex flex-col gap-8 border-t border-ink/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div>
                  <dt className="small-label">Zone d&apos;intervention</dt>
                  <dd className="mt-2 text-sm text-ink">Toute la France</dd>
                </div>
                <div>
                  <dt className="small-label">Rendez-vous</dt>
                  <dd className="mt-2 text-sm text-ink">
                    En visio ou par téléphone
                  </dd>
                </div>
                <div>
                  <dt className="small-label">Devis</dt>
                  <dd className="mt-2 text-sm text-ink">
                    Gratuit, sans engagement
                  </dd>
                </div>
              </dl>
            </Reveal>
          </aside>
        </div>
      </Container>

      {/* 4 value props — visible above the fold */}
      <Reveal delay={680}>
        <Container className="mt-12 lg:mt-16">
          <ValueProps />
        </Container>
      </Reveal>
    </section>
  );
}
