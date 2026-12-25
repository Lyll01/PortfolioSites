import { Quote } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { STATS, TESTIMONIALS } from "@/app/data/testimonials";

export function Testimonials() {
  return (
    <section id="temoignages" className="bg-ink py-24 text-cream lg:py-40">
      <Container>
        <SectionHeader
          title="Ce que disent mes clients"
          theme="dark"
        />

        {/* Stats */}
        <dl className="mt-16 flex flex-col gap-8 border-y border-cream/15 py-8 lg:mt-24 lg:py-10">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="flex items-center justify-between gap-6">
                <dt className="small-label !text-cream/60">{s.label}</dt>
                <dd className="font-display shrink-0 text-4xl text-cream lg:text-6xl">
                  {s.value}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        {/* Quotes */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:mt-24 lg:grid-cols-2 lg:gap-16">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.author} delay={i * 150} as="article">
              <figure className="flex h-full flex-col gap-6">
                <Quote
                  size={32}
                  strokeWidth={1.5}
                  className="text-vermillion"
                  aria-hidden
                />
                <blockquote className="font-display text-2xl leading-snug text-cream lg:text-3xl">
                  « {t.quote} »
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4 border-t border-cream/15 pt-6">
                  <div>
                    <p className="font-medium text-cream">{t.author}</p>
                    <p className="small-label !text-cream/50">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
