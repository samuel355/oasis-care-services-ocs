import Link from "next/link";
import { SiteShell } from "./components/site-shell";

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
    title: "Adults",
    copy: "Personalised support that promotes wellbeing and belonging.",
    detail: "Group Care.",
    href: "/services/adults",
    image: "/community-cultural-participation.png",
    alt: "Adults and community members sharing time together",
  },
  {
    number: "03",
    title: "Families",
    copy: "Support for stronger relationships and positive family life.",
    detail: "Family Support and Family Reunification.",
    href: "/services/families",
    image: "/families-care.png",
    alt: "Family members spending meaningful time together with a support professional",
  },
  {
    number: "04",
    title: "Respite Care",
    copy: "Positive temporary care, with time for caregivers to recharge.",
    detail: "For children and youth, adults, families and caregivers.",
    href: "/respite-care",
    image: "/about-african-family.png",
    alt: "Family members sharing a meaningful activity in a welcoming setting",
  },
  {
    number: "05",
    title: "Transportation Services",
    copy: "Considerate transportation for important journeys and connections.",
    detail: "General Transportation and Supervised Transportation.",
    href: "/transportation-services",
    image: "/transportation-indigenous-family.png",
    alt: "Parent and child meeting a transportation support worker",
  },
];

const principles = [
  ["01", "Person-Centred Care", "Support shaped around the individual."],
  ["02", "Trauma-Informed Understanding", "Patience, sensitivity and emotional safety."],
  ["03", "Strength-Based Development", "Confidence built through positive experiences."],
  ["04", "Relationship-Based Support", "Trust created through consistency and connection."],
];

export default function HomePage() {
  return (
    <SiteShell>
      <section className="core-home-hero">
        <div>
          <p className="eyebrow"><span />OASIS CARE SERVICES</p>
          <h1>Care That Understands.<br /><em>Support That Empowers.</em></h1>
          <p>Compassionate, personalised care that recognises each person&apos;s strengths, supports wellbeing and creates a sense of belonging.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/services">Explore Our Services <span>↗</span></Link>
            <Link className="text-link" href="/contact">Contact Us <span>→</span></Link>
          </div>
        </div>
        <div className="core-home-hero-art">
          <img src="/community-cultural-participation.png" alt="People sharing time together in a welcoming community setting" />
          <span>PEOPLE, FAMILY, COMMUNITY</span>
        </div>
      </section>

      <section className="home-story-section section-wrap">
        <div className="home-story-copy">
          <p className="eyebrow"><span />EVERY PERSON HAS A STORY</p>
          <h2>Every Person Has a Story.<br /><em>Every Person Deserves to Thrive.</em></h2>
          <p>Understanding comes first. From there, care can feel respectful, consistent and meaningful.</p>
        </div>
        <div className="home-story-points">
          <article><span>01</span><strong>Listen first</strong><p>We begin with the person, not a label.</p></article>
          <article><span>02</span><strong>See strengths</strong><p>We notice abilities, choices and aspirations.</p></article>
          <article><span>03</span><strong>Build belonging</strong><p>We create space for connection and confidence.</p></article>
        </div>
      </section>

      <section className="home-philosophy-section">
        <div className="home-philosophy-inner">
          <div>
            <p className="eyebrow"><span />OUR PHILOSOPHY</p>
            <h2>Care Beyond <em>Everyday Support.</em></h2>
          </div>
          <div className="home-philosophy-grid">
            <span>Emotional safety</span>
            <span>Positive relationships</span>
            <span>Meaningful participation</span>
          </div>
        </div>
      </section>

      <section className="values-band">
        <p className="eyebrow"><span />OUR APPROACH</p>
        <h2>Support shaped by<br /><em>understanding.</em></h2>
        <div className="values-grid">{principles.map(([number, title, copy]) => <details className="principle-card" key={number}><summary><b>{number}</b><span>{title}</span><i aria-hidden="true">+</i></summary><p>{copy}</p></details>)}</div>
      </section>

      <section className="core-home-services section-wrap">
        <div className="core-home-services-heading">
          <p className="eyebrow"><span />OUR SERVICES</p>
          <h2>Support for Every Stage of Life.</h2>
          <p>Explore thoughtful support for children, adults, families, caregivers and everyday journeys.</p>
        </div>
        {serviceCards.map((service) => (
          <article className="core-home-service-card" key={service.href}>
            <div className="core-home-service-image"><img src={service.image} alt={service.alt} /></div>
            <div><span>{service.number}</span><h3>{service.title}</h3><p>{service.copy}</p><small>{service.detail}</small><Link className="text-link" href={service.href}>Explore {service.title} <span>→</span></Link></div>
          </article>
        ))}
      </section>

      <section className="mission-vision section-wrap">
        <article><span>OUR MISSION</span><h3>Compassionate care that promotes dignity, wellbeing, growth and independence.</h3></article>
        <article><span>OUR VISION</span><h3>A community where every individual feels valued, supported and empowered.</h3></article>
      </section>

      <section className="why-oasis section-wrap">
        <div><p className="eyebrow"><span />WHY CHOOSE OASIS</p><h2>Where Compassion Meets <em>Understanding.</em></h2><p className="why-oasis-intro">Care grounded in dignity, trust and individual strengths.</p></div>
        <div className="why-oasis-list">
          <p><strong>Compassionate</strong>Dignity in every relationship.</p>
          <p><strong>Individualised</strong>Support shaped around real needs.</p>
          <p><strong>Emotionally aware</strong>Safety, reassurance and respect.</p>
          <p><strong>Growth-focused</strong>Confidence through meaningful opportunity.</p>
        </div>
      </section>

      <section className="core-referral-strip">
        <div><p className="eyebrow"><span />A NEXT STEP STARTS HERE</p><h2>The Right Support Begins With Understanding.</h2></div>
        <p>Tell us what matters most. We&apos;ll listen and help you explore the next step.</p>
        <Link className="button button-dark" href="/contact">Get in Touch <span>↗</span></Link>
      </section>
    </SiteShell>
  );
}
