type Prop = {
  title: string;
  sub: string;
};

const PROPS: Prop[] = [
  { title: "Dès 349 €", sub: "Prix fixe, payé une seule fois" },
  { title: "Sous 7 jours", sub: "Délai pour un site one-page" },
  { title: "1 an offert", sub: "Hébergement et HTTPS compris" },
  { title: "Réponse sous 48h", sub: "En jours ouvrés" },
];

type Props = {
  className?: string;
};

export function ValueProps({ className = "" }: Props) {
  return (
    <ul
      className={`grid grid-cols-2 divide-x divide-y divide-ink/10 border-y border-ink/10 lg:grid-cols-4 lg:divide-y-0 ${className}`}
      aria-label="Mes engagements"
    >
      {PROPS.map(({ title, sub }) => (
        <li
          key={title}
          className="px-5 py-6 lg:px-8 lg:py-8"
        >
          <p className="font-display text-xl text-ink lg:text-2xl">
            {title}
          </p>
          <p className="small-label !text-ash">{sub}</p>
        </li>
      ))}
    </ul>
  );
}
