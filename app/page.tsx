import Link from "next/link";
import { SiteShell } from "./components/site-shell";

const serviceCards = [
  {
    number: "01",
    title: "Children & Youth",
    copy: "Supportive care that recognises the experiences, needs and development of children and young people.",
    detail: "Foster Care and Group Care.",
    href: "/services/children-youth",
    image: "/children-youth-care.png",
    alt: "Children engaged in a positive activity with a support worker",
  },
  {
    number: "02",
    title: "Adults",
    copy: "Personalised residential support that recognises individual abilities, promotes wellbeing and encourages meaningful everyday experiences.",
    detail: "Group Care.",
    href: "/services/adults",
    image: "/community-cultural-participation.png",
    alt: "Adults and community members sharing time together",
  },
  {
    number: "03",
    title: "Families",
    copy: "Support that recognises family relationships, caregiver responsibilities and the importance of a positive family environment.",
    detail: "Family Support and Family Reunification.",
    href: "/services/families",
    image: "/families-care.png",
    alt: "Family members spending meaningful time together with a support professional",
  },
  {
    number: "04",
    title: "Respite Care",
    copy: "Flexible, supportive care that provides positive experiences for individuals while giving families and caregivers valuable time to rest and recharge.",
    detail: "For children and youth, adults, families and caregivers.",
    href: "/respite-care",
    image: "/about-african-family.png",
    alt: "Family members sharing a meaningful activity in a welcoming setting",
  },
  {
    number: "05",
    title: "Transportation Services",
    copy: "Safe, comfortable and coordinated transportation that helps individuals access important destinations and maintain meaningful connections.",
    detail: "General Transportation and Supervised Transportation.",
    href: "/transportation-services",
    image: "/transportation-indigenous-family.png",
    alt: "Parent and child meeting a transportation support worker",
  },
];

const principles = [
  ["01", "Person-Centred Care", "Recognising individual needs, preferences, abilities and aspirations while respecting personal choices and dignity."],
  ["02", "Trauma-Informed Understanding", "Recognising how past experiences influence feelings, behaviour and relationships, with patience and attention to emotional safety."],
  ["03", "Strength-Based Development", "Recognising individual abilities and encouraging personal development through positive experiences and opportunities to build confidence."],
  ["04", "Relationship-Based Support", "Building trust through consistency, empathy, respectful communication and genuine human connection."],
];

export default function HomePage() {
  return (
    <SiteShell>
      <section className="core-home-hero">
        <div>
          <p className="eyebrow"><span />OASIS CARE SERVICES</p>
          <h1>Care That Understands.<br /><em>Support That Empowers.</em></h1>
          <p>Every individual deserves to feel valued, respected and supported. At Oasis Care Services, support begins with understanding each person&apos;s experiences, recognising their strengths and creating opportunities for meaningful growth.</p>
          <p>Through compassionate relationships and personalised care, Oasis supports individuals and families in building confidence, maintaining wellbeing and experiencing a greater sense of belonging.</p>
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

      <section className="core-service-intro section-wrap">
        <p className="eyebrow"><span />EVERY PERSON HAS A STORY</p>
        <h2>Every Person Has a Story.<br /><em>Every Person Deserves to Thrive.</em></h2>
        <p>Every person has unique experiences, abilities, interests and aspirations. These differences shape individual needs and influence the kind of support that makes a meaningful difference.</p>
        <p>At Oasis Care Services, understanding the individual is central to the care approach. Through patience, consistency and positive relationships, the aim is to create environments where people feel heard, respected and encouraged.</p>
      </section>

      <section className="mission-section">
        <div><p className="eyebrow"><span />OUR PHILOSOPHY</p><h2>Care Beyond <em>Everyday Support.</em></h2></div>
        <p>Meaningful care involves more than meeting everyday needs. It is about creating opportunities for individuals to develop confidence, build relationships, experience emotional security and participate in everyday life.</p>
      </section>

      <section className="values-band">
        <p className="eyebrow"><span />OUR APPROACH</p>
        <h2>Support shaped by<br /><em>understanding.</em></h2>
        <div className="values-grid">{principles.map(([number, title, copy]) => <article key={number}><b>{number}</b><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>

      <section className="core-home-services section-wrap">
        <div className="core-home-services-heading">
          <p className="eyebrow"><span />OUR SERVICES</p>
          <h2>Support for Every Stage of Life.</h2>
          <p>Every individual and family has different circumstances. Oasis Care Services provides support options designed to promote wellbeing, stability, personal development and meaningful relationships.</p>
        </div>
        {serviceCards.map((service) => (
          <article className="core-home-service-card" key={service.href}>
            <div className="core-home-service-image"><img src={service.image} alt={service.alt} /></div>
            <div><span>{service.number}</span><h3>{service.title}</h3><p>{service.copy}</p><small>{service.detail}</small><Link className="text-link" href={service.href}>Explore {service.title} <span>→</span></Link></div>
          </article>
        ))}
      </section>

      <section className="mission-vision section-wrap">
        <article><span>OUR MISSION</span><h3>To provide compassionate, personalised care that promotes dignity, emotional wellbeing, personal growth and independence.</h3></article>
        <article><span>OUR VISION</span><h3>A community where every individual feels valued, supported and empowered to develop their strengths and live a meaningful life.</h3></article>
      </section>

      <section className="why-oasis section-wrap">
        <div><p className="eyebrow"><span />WHY CHOOSE OASIS</p><h2>Where Compassion Meets <em>Understanding.</em></h2><p className="why-oasis-intro">Our approach is built on the belief that every person deserves to be understood, respected and supported.</p></div>
        <div className="why-oasis-list">
          <p><strong>Compassionate and respectful.</strong> We build relationships rooted in dignity and genuine care.</p>
          <p><strong>Individualised.</strong> We recognise personal strengths, abilities, preferences and needs.</p>
          <p><strong>Emotionally aware.</strong> We pay attention to emotional wellbeing and the importance of safety.</p>
          <p><strong>Growth-focused.</strong> We encourage confidence, learning and meaningful personal development.</p>
          <p><strong>Relationship-centred.</strong> We support positive family, social and community connections.</p>
          <p><strong>Consistent.</strong> We value patience, clear communication and dependable support.</p>
        </div>
      </section>

      <section className="core-referral-strip">
        <div><p className="eyebrow"><span />A NEXT STEP STARTS HERE</p><h2>The Right Support Begins With Understanding.</h2></div>
        <p>Every individual and family has a different story. Start a conversation with Oasis Care Services to explore the support that best reflects your circumstances.</p>
        <Link className="button button-dark" href="/contact">Get in Touch <span>↗</span></Link>
      </section>
    </SiteShell>
  );
}
