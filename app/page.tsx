import Link from "next/link";
import { SiteShell } from "./components/site-shell";
import { getPageContent } from "./lib/page-content";

const coreServices = [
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
    copy: "Trauma-informed transportation and supervised transitions for children and youth when authorized or coordinated by families and professionals.",
    href: "/supervised-transportation",
    image: "/children-youth-care.png",
    alt: "Children engaged in a supported activity with a care worker",
  },
];

const values = [
  ["01", "Compassion", "We meet people with warmth, patience, and genuine care."],
  ["02", "Respect", "We honour each person’s voice, identity, culture, and choices."],
  ["03", "Belonging", "We create opportunities for meaningful relationships and community connection."],
  ["04", "Growth", "We support strengths, independence, confidence, and hopeful next steps."],
];

export default async function HomePage() {
  const content = await getPageContent("home");
  return (
    <SiteShell>
      <section className="core-home-hero">
        <div>
          <p className="eyebrow"><span />OASIS CARE SERVICES</p>
          <h1>Together, We Create a <em>Brighter Tomorrow.</em></h1>
          <p>Personalized care and support to help you live with dignity, build independence, and feel connected every day.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/contact">Make a referral <span>↗</span></Link>
            <Link className="text-link" href="/services">Explore our services <span>→</span></Link>
          </div>
        </div>
        <div className="core-home-hero-art">
          <img src="/community-cultural-participation.png" alt="People sharing time together in a welcoming community setting" />
          <span>PEOPLE, FAMILY, COMMUNITY</span>
        </div>
      </section>

      <section className="core-service-intro section-wrap">
        <p className="eyebrow"><span />WHAT WE DO</p>
        <h2>Support that meets you where you are,<br /><em>and grows with you.</em></h2>
        <p>We offer focused services that strengthen safety, belonging, confidence, and participation for individuals and families.</p>
      </section>

      <section className="core-home-services section-wrap">
        {coreServices.map((service) => (
          <article className="core-home-service-card" key={service.href}>
            <div className="core-home-service-image"><img src={service.image} alt={service.alt} /></div>
            <div><span>{service.number}</span><h3>{service.title}</h3><p>{service.copy}</p><Link className="text-link" href={service.href}>Learn more <span>→</span></Link></div>
          </article>
        ))}
      </section>

      <section className="mission-section">
        <div><p className="eyebrow"><span />WHO WE ARE</p><h2>Care that nurtures <em>possibility.</em></h2></div>
        <p>Oasis Care Services is a community-minded organization supporting people through meaningful relationships, consistent care, and opportunities to participate in everyday life.</p>
      </section>

      <section className="mission-vision section-wrap">
        <article><span>OUR MISSION</span><h3>To walk alongside individuals and families with compassionate, personalized support that builds dignity, independence, and connection.</h3></article>
        <article><span>OUR VISION</span><h3>A community where every person is supported to belong, discover their strengths, and create a meaningful future.</h3></article>
      </section>

      <section className="values-band">
        <p className="eyebrow"><span />OUR VALUES</p>
        <h2>Values that guide<br /><em>every relationship.</em></h2>
        <div className="values-grid">{values.map(([number, title, copy]) => <article key={number}><b>{number}</b><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>

      <section className="why-oasis section-wrap">
        <div><p className="eyebrow"><span />WHY CHOOSE OASIS</p><h2>Therapeutic support with a <em>human heart.</em></h2></div>
        <div className="why-oasis-list">
          <p><strong>Relationship-based.</strong> Trust and consistency are at the centre of our work.</p>
          <p><strong>Trauma-informed.</strong> We prioritize emotional safety, choice, and each person’s pace.</p>
          <p><strong>Strength-focused.</strong> We notice abilities, celebrate progress, and build on what is already working.</p>
          <p><strong>Community-connected.</strong> We help people feel included, valued, and part of everyday life.</p>
        </div>
      </section>

      <section className="core-referral-strip">
        <div><p className="eyebrow"><span />REFERRALS AND CONTACT</p><h2>Let’s start with a conversation.</h2></div>
        <p>Families, guardians, professionals, and community partners are welcome to contact us about any of our four services.</p>
        <Link className="button button-dark" href="/contact">Contact Oasis <span>↗</span></Link>
      </section>
    </SiteShell>
  );
}
