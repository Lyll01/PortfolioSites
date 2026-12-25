import { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  title: ReactNode;
  intro?: ReactNode;
  theme?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  title,
  intro,
  theme = "light",
  align = "left",
  className = "",
}: Props) {
  const titleColor = theme === "dark" ? "text-cream" : "text-ink";
  const introColor = theme === "dark" ? "text-cream/70" : "text-ink-soft";
  const alignment = align === "center" ? "text-center mx-auto" : "";

  return (
    <header className={`max-w-3xl ${alignment} ${className}`}>
      <Reveal>
        <h2 className={`display text-4xl sm:text-5xl lg:text-6xl ${titleColor}`}>
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={80}>
          <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${introColor}`}>
            {intro}
          </p>
        </Reveal>
      )}
    </header>
  );
}
