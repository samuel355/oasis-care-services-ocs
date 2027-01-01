import Link from "next/link";
import { SiteShell } from "./site-shell";
import { EnquiryForm } from "./enquiry-form";

type CoreService = {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  overview: string;
  includes: string[];
  includesTitle?: string;
  audience: string;
  sections?: Array<{
    eyebrow: string;
    title: string;
    copy: string;
    bullets?: string[];
  }>;
  compactImage?: boolean;
  referralTitle?: string;
  referralCopy?: string;
  referralButton?: string;
};

export function CoreServicePage({ service }: { service: CoreService }) {
  return (
    <SiteShell>
      <section className="core-service-hero">
        <div className="core-service-hero-copy">
          <p className="eyebrow"><span />{service.eyebrow}</p>
          <h1>{service.title}</h1>
          <p>{service.intro}</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/contact">Make a referral <span>↗</span></Link>
            <Link className="text-link" href="#enquire">Ask a question <span>→</span></Link>
          </div>
        </div>
        <div className={`core-service-hero-image${service.compactImage ? " core-service-hero-image-compact" : ""}`}>
          <img src={service.image} alt={service.imageAlt} />
        </div>
      </section>
      <section className="core-service-detail section-wrap">
        <div>
          <p className="eyebrow"><span />WHAT THIS SERVICE OFFERS</p>
          <h2>Support that strengthens <em>wellbeing.</em></h2>
          <p>{service.overview}</p>
          <p className="service-audience"><strong>Designed for:</strong> {service.audience}</p>
        </div>
        <div className="core-service-includes">
          <h3>{service.includesTitle || "Support can include:"}</h3>
          <ul>{service.includes.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      {service.sections && service.sections.length > 0 && (
        <section className="core-service-sections section-wrap">
          {service.sections.map((section) => (
            <details className="service-detail-accordion" key={section.title}>
              <summary>
                <span className="eyebrow"><span />{section.eyebrow}</span>
                <strong>{section.title}</strong>
                <i aria-hidden="true">+</i>
              </summary>
              <div className="service-detail-accordion-body">
                <p>{section.copy}</p>
                {section.bullets && (
                  <ul>
                    {section.bullets.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </div>
            </details>
          ))}
        </section>
      )}
      <section className="core-service-referral" id="enquire">
        <div>
          <p className="eyebrow"><span />REFERRALS WELCOME</p>
          <h2>{service.referralTitle || "Let’s talk about the right next step."}</h2>
          <p>{service.referralCopy || "Families, guardians, professionals, and community partners can contact us to ask a question or start a referral conversation."}</p>
        </div>
        <div className="core-service-form">
          <EnquiryForm />
        </div>
      </section>
    </SiteShell>
  );
}
