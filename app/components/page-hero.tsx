import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  note,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  note?: string;
}) {
  return (
    <section className="page-hero">
      <div className="hero-sun" aria-hidden="true" />
      <div className="page-hero-inner">
        <p className="eyebrow">
          <span />
          {eyebrow}
        </p>
        <h1>{title}</h1>
        <p className="page-intro">{intro}</p>
        {note && <p className="hero-note">{note}</p>}
      </div>
      <div className="hero-side-note">
        <span>01—03</span>
        <span>Support, your way</span>
      </div>
    </section>
  );
}
