import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/site-shell";

export const metadata: Metadata = { title: "Our three services" };

const services = [
  {
    number: "01",
    title: "Group Care",
    copy: "Stable residential support, transition planning, and everyday skill-building for people who need a consistent home environment.",
    href: "/group-care",
    image: "/community-cultural-participation.png",
    alt: "People sharing time together in a welcoming community setting",
  },
  {
    number: "02",
    title: "Respite Care",
    copy: "Flexible in-home, community, and overnight respite that gives children, youth, and families more breathing room.",
    href: "/respite-care",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85",
    alt: "Young person engaged in a supported outdoor activity",
  },
  {
    number: "03",
    title: "Transportation Services",
    copy: "Practical coordination for appointments, education, work, programs, and community destinations.",
    href: "/transportation-services",
    image: "/transportation-indigenous-family.png",
    alt: "Road leading through a bright natural landscape",
  },
  {
    number: "04",
    title: "Supervised Transportation",
    copy: "Trauma-informed transportation and supervised transitions for children and youth when ordered, authorized, or coordinated by families and professionals.",
    href: "/supervised-transportation",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85",
    alt: "Young person engaged in a supported outdoor activity",
  },
];

export default function ServicesPage() {
  return (
    <SiteShell>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow"><span />OUR THREE SERVICES</p>
          <h1>Focused support.<br /><em>Clear next steps.</em></h1>
          <p className="page-intro">Oasis Care Services is focused on group care, respite care, and transportation services for people, families, and referring professionals.</p>
        </div>
      </section>
      <section className="core-service-overview section-wrap">
        {services.map((service) => (
          <article className="core-service-card" key={service.href}>
            <div className="core-service-card-image"><img src={service.image} alt={service.alt} /></div>
            <div className="core-service-card-copy">
              <span>{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.copy}</p>
              <Link className="text-link" href={service.href}>Explore {service.title.toLowerCase()} <span>→</span></Link>
            </div>
          </article>
        ))}
      </section>
      <section className="core-referral-strip">
        <div><p className="eyebrow"><span />FOR FAMILIES AND REFERRERS</p><h2>Not sure where to start?</h2></div>
        <p>Tell us what is happening, what matters most, and which service seems closest. We will help clarify the next conversation.</p>
        <Link className="button button-dark" href="/contact">Start a referral <span>↗</span></Link>
      </section>
    </SiteShell>
  );
}
