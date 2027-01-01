import Link from "next/link";
import { SiteShell } from "./site-shell";

type AudiencePage = {
  eyebrow: string;
  title: string;
  intro: string;
  audience: string;
  introCopy: string;
  services: Array<{
    number: string;
    title: string;
    heading: string;
    copy: string;
    href: string;
  }>;
  heroImage?: string;
  heroImageAlt?: string;
  approach: string[];
  closingTitle: string;
  closingCopy: string;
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
        <p>{page.introCopy}</p>
      </section>
      <section className="audience-services section-wrap">
        {page.services.map((service) => (
          <article key={service.title}>
            <span>{service.number}</span>
            <h3>{service.heading}</h3>
            <p>{service.copy}</p>
            <Link className="text-link" href={service.href}>Learn more <span>→</span></Link>
          </article>
        ))}
      </section>
      <section className="audience-approach section-wrap">
        <div>
          <p className="eyebrow"><span />OUR APPROACH</p>
          <h2>Support shaped around the person.</h2>
          <p>We work with care, consistency and respect so each person can experience safety, connection and meaningful growth.</p>
        </div>
        <ul>
          {page.approach.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>
      <section className="core-referral-strip">
        <div><p className="eyebrow"><span />REFERRALS WELCOME</p><h2>{page.closingTitle}</h2></div>
        <p>{page.closingCopy}</p>
        <Link className="button button-dark" href="/contact">Contact Us <span>↗</span></Link>
      </section>
    </SiteShell>
  );
}
