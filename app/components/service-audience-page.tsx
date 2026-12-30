import Link from "next/link";
import { SiteShell } from "./site-shell";

type AudiencePage = {
  eyebrow: string;
  title: string;
  intro: string;
  audience: string;
  services: Array<[string, string, string]>;
  heroImage?: string;
  heroImageAlt?: string;
};

export function ServiceAudiencePage({ page }: { page: AudiencePage }) {
  return (
    <SiteShell>
      <section className={`page-hero${page.heroImage ? " audience-page-hero" : ""}`}>
        <div className="page-hero-inner">
          <p className="eyebrow"><span />{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="page-intro">{page.intro}</p>
        </div>
        {page.heroImage && (
          <div className="audience-page-hero-image">
            <img src={page.heroImage} alt={page.heroImageAlt || ""} />
          </div>
        )}
      </section>
      <section className="audience-intro section-wrap">
        <p className="eyebrow"><span />WHO THIS IS FOR</p>
        <h2>{page.audience}</h2>
        <p>Our team will listen with care, understand your strengths and goals, and help identify a supportive next conversation.</p>
      </section>
      <section className="audience-services section-wrap">
        {page.services.map(([number, title, copy]) => (
          <article key={title}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
            <Link className="text-link" href={title === "Group Care" ? "/group-care" : title === "Respite Care" ? "/respite-care" : "/transportation-services"}>Explore this service <span>→</span></Link>
          </article>
        ))}
      </section>
      <section className="core-referral-strip">
        <div><p className="eyebrow"><span />REFERRALS WELCOME</p><h2>Ready to talk?</h2></div>
        <p>Families, guardians, professionals, and community partners can contact Oasis directly.</p>
        <Link className="button button-dark" href="/contact">Start a referral <span>↗</span></Link>
      </section>
    </SiteShell>
  );
}
