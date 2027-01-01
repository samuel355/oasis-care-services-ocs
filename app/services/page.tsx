import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/site-shell";

export const metadata: Metadata = {
  title: "Our Services | Oasis Care Services",
  description:
    "Children and youth care, respite care, and transportation services across Alberta.",
};

const serviceCards = [
  {
    number: "01",
    title: "Children & Youth",
    copy: "Safe, supportive care for children and young people.",
    detail: "Foster Care and Group Care.",
    href: "/services/children-youth",
    image: "/children-youth-care.png",
    alt: "Children engaged in a positive activity with a support worker",
  },
  {
    number: "02",
    title: "Respite Care",
    copy: "Positive temporary care that gives children and caregivers time to recharge.",
    detail: "Focused on children and youth.",
    href: "/respite-care",
    image: "/about-african-family.png",
    alt: "Family members sharing a meaningful activity in a welcoming setting",
  },
  {
    number: "03",
    title: "Transportation Services",
    copy: "Considerate transportation for important journeys and connections across Alberta.",
    detail: "After-hours arrangements available subject to scheduling and availability.",
    href: "/transportation-services",
    image: "/transportation-indigenous-family.png",
    alt: "Parent and child meeting a transportation support worker",
  },
];

function DetailCard({
  eyebrow,
  title,
  copy,
  bullets,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  bullets: string[];
}) {
  return (
    <article>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h3>{title}</h3>
      <p>{copy}</p>
      <ul>
        {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
      </ul>
    </article>
  );
}

export default function ServicesPage() {
  return (
    <SiteShell>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow"><span />OUR SERVICES</p>
          <h1>Care That Recognises<br /><em>Every Individual.</em></h1>
          <p className="page-intro">
            Oasis Care Services provides thoughtful support for children and
            youth, families and caregivers across Alberta.
          </p>
        </div>
      </section>

      <section className="core-service-intro section-wrap">
        <p className="eyebrow"><span />OUR SERVICES</p>
        <h2>Support shaped by understanding.</h2>
        <p>
          Our approach places dignity, emotional wellbeing, personal growth and
          individual needs at the centre of care.
        </p>
      </section>

      <section className="core-service-overview section-wrap">
        {serviceCards.map((service) => (
          <article className="core-service-card" key={service.href}>
            <div className="core-service-card-image">
              <img src={service.image} alt={service.alt} />
            </div>
            <div className="core-service-card-copy">
              <span>{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.copy}</p>
              <small>{service.detail}</small>
              <Link className="text-link" href={service.href}>
                Learn more <span>→</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="services-detail section-wrap">
        <div className="services-section-heading">
          <p className="eyebrow"><span />CHILDREN &amp; YOUTH</p>
          <h2>Supporting Young People to Feel Safe, Valued and Understood</h2>
          <p>
            Every child deserves a safe and supportive environment in which to
            grow, learn and develop. Our approach focuses on stability,
            positive relationships and consistent support.
          </p>
        </div>
        <div className="core-service-sections">
          <DetailCard
            eyebrow="FOSTER CARE"
            title="A Safe Place to Grow. A Supportive Environment to Belong."
            copy="Foster Care provides children with a supportive family-based care environment when they are unable to remain in their usual home circumstances. The focus is on stability, nurturing relationships and a sense of belonging."
            bullets={[
              "A safe, stable and nurturing care environment.",
              "Recognition of each child's background, experiences and needs.",
              "Positive relationships and a sense of belonging.",
              "Support for emotional wellbeing, confidence and development.",
              "Respect for identity, dignity and individual circumstances.",
            ]}
          />
          <DetailCard
            eyebrow="GROUP CARE - CHILDREN & YOUTH"
            title="Building Stability, Confidence and Positive Connections."
            copy="Group Care provides children and young people with a structured, supportive living environment where individual needs are recognised and development is encouraged."
            bullets={[
              "Consistent routines and appropriate boundaries.",
              "Positive communication and healthy relationships.",
              "Support for emotional wellbeing and development.",
              "Age-appropriate responsibilities and independence.",
              "Participation in education, recreation and meaningful activities where appropriate.",
            ]}
          />
        </div>
      </section>

      <section className="services-detail services-detail-alt">
        <div className="section-wrap">
          <div className="services-section-heading">
            <p className="eyebrow"><span />RESPITE CARE</p>
            <h2>Meaningful Support for Children and Reassurance for Caregivers</h2>
            <p>
              Respite Care provides temporary support for children and youth
              while their usual caregivers rest, attend appointments or manage
              personal responsibilities. Arrangements depend on assessed needs,
              scheduling and availability.
            </p>
          </div>
          <div className="core-service-sections">
            <DetailCard
              eyebrow="RESPITE SUPPORT FOR CHILDREN & YOUTH"
              title="Positive, comfortable and familiar temporary care."
              copy="Support is shaped around the child's age, needs, preferences and established routines, with comfort, dignity and wellbeing kept central."
              bullets={[
                "A safe and welcoming temporary care environment.",
                "Familiar routines and appropriate daily activities.",
                "Positive interaction and engagement.",
                "Communication with caregivers to support continuity.",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="services-detail section-wrap">
        <div className="services-section-heading">
          <p className="eyebrow"><span />TRANSPORTATION SERVICES</p>
          <h2>Safe, Considerate and Coordinated Transportation Support</h2>
          <p>
            Transportation is available across Alberta, including after-hours
            transportation subject to scheduling and availability.
          </p>
        </div>
        <div className="core-service-sections">
          <DetailCard
            eyebrow="TRANSPORTATION INCLUDES"
            title="Helping children and families stay connected to what matters."
            copy="Arrangements are coordinated around approved destinations, individual needs, authorised instructions and the timing of each journey."
            bullets={[
              "Family Visits",
              "Sibling Reunification and Connections",
              "Community and Cultural Engagements",
              "Recreational Outings with Families",
              "After-Hours Transportation",
            ]}
          />
        </div>
      </section>

      <section className="core-referral-strip">
        <div>
          <p className="eyebrow"><span />A CONVERSATION CAN HELP</p>
          <h2>Let&apos;s talk about the support you need.</h2>
        </div>
        <p>Contact Oasis Care Services to discuss your circumstances and next steps.</p>
        <Link className="button button-dark" href="/contact">
          Get in Touch <span>↗</span>
        </Link>
      </section>
    </SiteShell>
  );
}
