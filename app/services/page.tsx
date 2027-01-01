import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/site-shell";

export const metadata: Metadata = {
  title: "Our Services | Oasis Care Services",
  description:
    "Compassionate, person-centred care and support for children, youth, adults, families, caregivers and individuals needing transportation.",
};

const serviceCards = [
  {
    number: "01",
    title: "Children & Youth",
    copy:
      "Supportive care that recognises the experiences, strengths and needs of children and young people.",
    detail: "Foster Care and Group Care.",
    href: "/services/children-youth",
    image: "/children-youth-care.png",
    alt: "Children engaged in a positive activity with a support worker",
  },
  {
    number: "02",
    title: "Adults",
    copy:
      "Supportive care environments that recognise individual strengths, choices, preferences and personal wellbeing.",
    detail: "Group Care.",
    href: "/services/adults",
    image: "/community-cultural-participation.png",
    alt: "Adults and community members sharing time together",
  },
  {
    number: "03",
    title: "Families",
    copy:
      "Support that recognises family relationships, individual circumstances and the importance of positive connections.",
    detail: "Family Support and Family Reunification.",
    href: "/services/families",
    image: "/families-care.png",
    alt: "Family members spending meaningful time together with a support professional",
  },
  {
    number: "04",
    title: "Respite Care",
    copy:
      "Temporary support that provides positive experiences for individuals while giving families and caregivers time to rest.",
    detail: "For children and youth, adults, families and caregivers.",
    href: "/respite-care",
    image: "/about-african-family.png",
    alt: "Family members sharing a meaningful activity in a welcoming setting",
  },
  {
    number: "05",
    title: "Transportation Services",
    copy:
      "Safe, considerate and coordinated transportation support for approved destinations, activities and transitions.",
    detail: "General Transportation and Supervised Transportation.",
    href: "/transportation-services",
    image: "/transportation-indigenous-family.png",
    alt: "Parent and child meeting a transportation support worker",
  },
];

const approach = [
  {
    number: "01",
    title: "Person-Centred Care",
    copy:
      "Every individual has unique needs, experiences, preferences and aspirations. Support should reflect the person rather than follow a one-size-fits-all approach.",
  },
  {
    number: "02",
    title: "Trauma-Informed Understanding",
    copy:
      "Past experiences can influence how individuals respond to their environments and relationships. Oasis values patience, sensitivity, emotional safety and an understanding approach.",
  },
  {
    number: "03",
    title: "Strength-Based Development",
    copy:
      "Every individual has strengths and abilities worth recognising. Support should encourage confidence, personal growth and opportunities to build on those strengths.",
  },
  {
    number: "04",
    title: "Relationship-Based Support",
    copy:
      "Trust develops through consistency, respect and meaningful relationships. Oasis values positive connections as an important part of a supportive care environment.",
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
  copy?: string;
  bullets: string[];
}) {
  return (
    <article>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h3>{title}</h3>
      {copy && <p>{copy}</p>}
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
            At Oasis Care Services, every individual deserves to feel safe,
            respected, valued and supported. Our services are designed around
            the unique needs, experiences and circumstances of the individuals
            and families we support.
          </p>
        </div>
      </section>

      <section className="core-service-intro section-wrap">
        <p className="eyebrow"><span />OUR SERVICES</p>
        <h2>Support shaped by understanding.</h2>
        <p>
          Through compassionate care, meaningful relationships and
          personalised support, Oasis works to create environments where
          individuals can develop their strengths, build confidence and
          experience a sense of belonging.
        </p>
        <p>
          Our approach places dignity, emotional wellbeing, personal growth
          and individual needs at the centre of care.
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
            grow, learn and develop. Oasis Care Services provides care and
            support that recognises the individual experiences, strengths and
            needs of children and young people.
          </p>
          <p>
            Our approach focuses on creating stability, building positive
            relationships and providing consistent support that encourages
            confidence, emotional wellbeing and healthy development.
          </p>
        </div>
        <div className="core-service-sections">
          <DetailCard
            eyebrow="FOSTER CARE"
            title="A Safe Place to Grow. A Supportive Environment to Belong."
            copy="Children need more than a place to stay. They need an environment where they feel accepted, protected, understood and encouraged to develop. Foster Care provides children with a supportive family-based care environment when they are unable to remain in their usual home circumstances."
            bullets={[
              "Providing a safe, stable and nurturing care environment.",
              "Recognising each child's individual background, experiences and needs.",
              "Encouraging positive relationships and a sense of belonging.",
              "Supporting emotional wellbeing, confidence and personal development.",
              "Maintaining appropriate communication and collaboration with authorised caregivers and relevant professionals.",
              "Respecting each child's identity, dignity and individual circumstances.",
            ]}
          />
          <DetailCard
            eyebrow="GROUP CARE - CHILDREN & YOUTH"
            title="Building Stability, Confidence and Positive Connections."
            copy="Group Care provides children and young people with a structured, supportive living environment where their individual needs are recognised and their development is encouraged. Oasis focuses on creating a welcoming atmosphere where children and youth can develop confidence, strengthen social relationships and participate positively in everyday life."
            bullets={[
              "Providing a safe and supportive living environment.",
              "Establishing consistent routines and appropriate boundaries.",
              "Encouraging positive communication and healthy relationships.",
              "Supporting emotional wellbeing and personal development.",
              "Promoting age-appropriate responsibilities and independence.",
              "Encouraging participation in education, recreation and meaningful everyday activities where appropriate.",
              "Recognising individual strengths, interests and developmental needs.",
            ]}
          />
        </div>
      </section>

      <section className="services-detail services-detail-alt">
        <div className="section-wrap">
          <div className="services-section-heading">
            <p className="eyebrow"><span />ADULTS</p>
            <h2>Promoting Dignity, Belonging and Personal Growth</h2>
            <p>
              Every adult deserves to live in an environment where their
              individuality, choices and personal needs are respected. Oasis
              Care Services provides supportive care environments that
              recognise individual strengths, encourage meaningful
              relationships and promote personal wellbeing.
            </p>
            <p>
              Our approach is based on respect, consistency and the
              understanding that each individual has their own experiences,
              abilities, preferences and aspirations.
            </p>
          </div>
          <div className="core-service-sections">
            <DetailCard
              eyebrow="GROUP CARE - ADULTS"
              title="A Supportive Place to Live, Connect and Thrive."
              copy="Adult Group Care provides a shared living environment where individuals receive support while maintaining their dignity, individuality and sense of personal identity. The aim is to create a welcoming environment where individuals feel included, respected and supported in ways that reflect their circumstances."
              bullets={[
                "Providing a respectful and supportive shared living environment.",
                "Recognising individual preferences, strengths and personal goals.",
                "Encouraging meaningful relationships and positive social interaction.",
                "Supporting participation in everyday activities and routines.",
                "Promoting confidence, personal choice and appropriate independence.",
                "Respecting individual privacy, dignity and personal boundaries.",
                "Encouraging a sense of community, inclusion and belonging.",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="services-detail section-wrap">
        <div className="services-section-heading">
          <p className="eyebrow"><span />FAMILIES</p>
          <h2>Strengthening Relationships and Supporting Families</h2>
          <p>
            Families experience different circumstances and challenges. During
            periods of change or uncertainty, appropriate support can help
            families strengthen relationships, address their needs and work
            towards positive outcomes.
          </p>
          <p>
            Oasis Care Services recognises the importance of family connections
            and approaches family support with sensitivity, respect and an
            understanding of each family's circumstances.
          </p>
        </div>
        <div className="core-service-sections">
          <DetailCard
            eyebrow="FAMILY SUPPORT"
            title="Helping Families Build Stronger Foundations."
            copy="Family Support focuses on assisting families as they navigate everyday challenges, changing circumstances and situations that affect family wellbeing. Oasis seeks to create a respectful and supportive environment where families feel heard, understood and encouraged."
            bullets={[
              "Recognising the individual circumstances and needs of each family.",
              "Encouraging positive communication and healthy family relationships.",
              "Promoting family wellbeing and supportive home environments.",
              "Identifying family strengths and encouraging constructive solutions.",
              "Supporting positive parenting and caregiving practices where appropriate.",
              "Encouraging collaboration with relevant professionals and support networks.",
              "Respecting family values, identities and individual circumstances.",
            ]}
          />
          <DetailCard
            eyebrow="FAMILY REUNIFICATION"
            title="Supporting Family Connections and Positive Transitions."
            copy="Family Reunification focuses on supporting the process of rebuilding or restoring family connections when children have been separated from their families. This process requires sensitivity, patience, cooperation and careful consideration of the needs and wellbeing of everyone involved, particularly the child."
            bullets={[
              "Recognising the importance of safe and meaningful family connections.",
              "Supporting positive communication and relationship development.",
              "Encouraging cooperation between families and authorised professionals.",
              "Supporting appropriate family transitions and reunification arrangements.",
              "Recognising the emotional experiences and needs of children and family members.",
              "Respecting established care plans, professional guidance and applicable requirements.",
              "Maintaining a focus on the child's safety, wellbeing and best interests.",
            ]}
          />
        </div>
      </section>

      <section className="services-detail services-detail-alt">
        <div className="section-wrap">
          <div className="services-section-heading">
            <p className="eyebrow"><span />RESPITE CARE</p>
            <h2>Meaningful Support for Individuals. Reassurance for Families and Caregivers.</h2>
            <p>
              Providing care and support requires commitment, patience and
              consistency. Families and caregivers also need opportunities to
              rest, attend to personal responsibilities and maintain their own
              wellbeing.
            </p>
            <p>
              Respite Care provides temporary support to individuals who
              receive ongoing care, while offering families and caregivers an
              opportunity to take a planned break from their caregiving
              responsibilities.
            </p>
          </div>
          <div className="core-service-sections">
            <DetailCard
              eyebrow="RESPITE SUPPORT FOR CHILDREN & YOUTH"
              title="Positive, comfortable and familiar temporary care."
              bullets={[
                "Providing a safe and welcoming temporary care environment.",
                "Maintaining familiar routines and appropriate daily activities.",
                "Encouraging positive interaction and engagement.",
                "Recognising the child's emotional needs and individual preferences.",
                "Supporting continuity of care through appropriate communication with caregivers.",
                "Ensuring the child's dignity, comfort and wellbeing remain central.",
              ]}
            />
            <DetailCard
              eyebrow="RESPITE SUPPORT FOR ADULTS"
              title="Respectful temporary support shaped around the individual."
              bullets={[
                "Providing respectful and individual-centred temporary care.",
                "Recognising established routines, preferences and support needs.",
                "Encouraging comfort, participation and meaningful activities.",
                "Maintaining appropriate communication with authorised caregivers.",
                "Supporting continuity and consistency throughout the respite period.",
                "Promoting dignity, personal choice and emotional wellbeing.",
              ]}
            />
            <DetailCard
              eyebrow="RESPITE SUPPORT FOR FAMILIES & CAREGIVERS"
              title="Reassurance for the people who provide everyday care."
              bullets={[
                "Recognising the responsibilities and experiences of caregivers.",
                "Providing temporary support arrangements based on assessed needs and availability.",
                "Maintaining communication with families and authorised caregivers.",
                "Supporting continuity of established routines.",
                "Encouraging a balanced approach to individual care and caregiver wellbeing.",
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
            Access to transportation plays an important role in helping
            individuals attend appointments, participate in planned activities
            and maintain important connections.
          </p>
          <p>
            Oasis Care Services provides transportation support with an
            emphasis on safety, reliability, respectful communication and
            individual wellbeing.
          </p>
        </div>
        <div className="core-service-sections">
          <DetailCard
            eyebrow="GENERAL TRANSPORTATION"
            title="Supporting Everyday Journeys with Care and Consideration."
            copy="General Transportation supports individuals who require assistance travelling to approved destinations and planned activities. Each journey is approached with attention to the individual's circumstances and the arrangements established for their support."
            bullets={[
              "Coordinating transportation according to agreed arrangements.",
              "Supporting travel to approved appointments and destinations.",
              "Considering individual mobility and support requirements.",
              "Encouraging respectful communication throughout the journey.",
              "Promoting comfort, dignity and wellbeing.",
              "Coordinating appropriately with authorised individuals where required.",
            ]}
          />
          <DetailCard
            eyebrow="SUPERVISED TRANSPORTATION"
            title="Providing Structured and Supported Journeys."
            copy="Supervised Transportation provides transportation support where additional coordination, oversight or supervision is required during a journey or transition. Oasis approaches each journey with careful attention to authorised instructions, appropriate communication and the responsibilities associated with the arrangement."
            bullets={[
              "Following approved transportation and supervision arrangements.",
              "Coordinating with authorised caregivers and relevant professionals.",
              "Supporting appropriate transitions between locations.",
              "Maintaining respectful and clear communication.",
              "Paying attention to individual wellbeing throughout the journey.",
              "Following relevant handoff procedures and documentation requirements.",
              "Respecting established boundaries, instructions and applicable requirements.",
            ]}
          />
        </div>
      </section>

      <section className="values-band services-approach">
        <div className="section-wrap">
          <p className="eyebrow"><span />OUR APPROACH TO CARE</p>
          <h2>Support Built Around People,<br /><em>Not Just Their Needs.</em></h2>
          <div className="values-grid">
            {approach.map((item) => (
              <article key={item.number}>
                <b>{item.number}</b>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="core-referral-strip">
        <div>
          <p className="eyebrow"><span />A CONVERSATION CAN HELP</p>
          <h2>Let&apos;s Talk About the Support You Need.</h2>
        </div>
        <p>
          Finding the right care and support begins with understanding
          individual circumstances. Whether you are a family member, caregiver,
          professional or someone seeking support, Oasis Care Services welcomes
          the opportunity to discuss your enquiry and help identify the
          appropriate next steps.
        </p>
        <Link className="button button-dark" href="/contact">
          Get in Touch <span>↗</span>
        </Link>
      </section>
    </SiteShell>
  );
}
