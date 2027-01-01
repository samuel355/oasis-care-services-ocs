import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/site-shell";

export const metadata: Metadata = { title: "Our Services" };

const services = [
  {
    number: "01",
    title: "Children & Youth",
    copy: "Supportive care that recognises the experiences, needs and development of children and young people, including Foster Care and Group Care.",
    href: "/services/children-youth",
    image: "/children-youth-care.png",
    alt: "Children engaged in a positive activity with a support worker",
  },
  {
    number: "02",
    title: "Adults",
    copy: "Personalised residential support that recognises individual abilities, promotes wellbeing and encourages meaningful everyday experiences.",
    href: "/services/adults",
    image: "/community-cultural-participation.png",
    alt: "Adults and community members sharing time together",
  },
  {
    number: "03",
    title: "Families",
    copy: "Support that recognises family relationships, caregiver responsibilities and the importance of a positive family environment.",
    href: "/services/families",
    image: "/families-care.png",
    alt: "Family members spending meaningful time together with a support professional",
  },
  {
    number: "04",
    title: "Respite Care",
    copy: "Flexible, supportive care that provides positive experiences for individuals while giving families and caregivers valuable time to rest and recharge.",
    href: "/respite-care",
    image: "/about-african-family.png",
    alt: "Family members sharing a meaningful activity in a welcoming setting",
  },
  {
    number: "05",
    title: "Transportation Services",
    copy: "Safe, comfortable and coordinated transportation that helps individuals access important destinations and maintain meaningful connections, including General and Supervised Transportation.",
    href: "/transportation-services",
    image: "/transportation-indigenous-family.png",
    alt: "Parent and child meeting a transportation support worker",
  },
];

export default function ServicesPage() {
  return (
    <SiteShell>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow"><span />OUR SERVICES</p>
          <h1>Support That Understands<br /><em>Every Individual.</em></h1>
          <p className="page-intro">Oasis Care Services provides compassionate support for children, adults and families through personalised care, positive relationships and meaningful everyday experiences.</p>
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
              <Link className="text-link" href={service.href}>Learn more <span>→</span></Link>
            </div>
          </article>
        ))}
      </section>
      <section className="core-referral-strip">
        <div><p className="eyebrow"><span />FOR FAMILIES AND REFERRERS</p><h2>A supported next step starts with a conversation.</h2></div>
        <p>Tell us what is happening, what matters most, and which service feels closest. We will listen carefully and help clarify a thoughtful path forward.</p>
        <Link className="button button-dark" href="/contact">Start a referral <span>↗</span></Link>
      </section>
    </SiteShell>
  );
}
