import Link from "next/link";
import { HomeCarousel, HomeCarouselSlide } from "./components/home-carousel";
import { SiteShell } from "./components/site-shell";
import { getPageContent } from "./lib/page-content";

const cards = [
  {
    no: "01",
    tag: "HOME & COMMUNITY",
    title: "A little help. A lot more living.",
    copy: "Personal care, nursing, medication help, companionship, and transportation, planned around everyday life.",
    href: "/services",
    art: "art-home",
  },
  {
    no: "02",
    tag: "CHILDREN & FAMILIES",
    title: "Room for kids to be kids.",
    copy: "Individualized respite for children ages 3–17, with trained workers, playful activities, and community outings.",
    href: "/programs",
    art: "art-kids",
  },
  {
    no: "03",
    tag: "DISABILITY SUPPORT",
    title: "More choice in every day.",
    copy: "Group living, youth transition homes, and steady disability support that honour each person’s goals and pace.",
    href: "/services",
    art: "art-choice",
  },
];

const supportPathways = [
  {
    label: "FOR INDIVIDUALS",
    title: "Daily life and independence",
    copy: "Practical help, health support, transportation, and companionship shaped around the routines that matter to you.",
    href: "/services",
  },
  {
    label: "FOR FAMILIES",
    title: "More breathing room",
    copy: "Respite, children’s support, and coordinated care that helps families feel steadier through changing seasons.",
    href: "/programs",
  },
  {
    label: "FOR REFERRERS",
    title: "A thoughtful next step",
    copy: "A clear conversation about needs, goals, funding, and the supports that may be appropriate.",
    href: "/contact",
  },
];

const trustPoints = [
  {
    title: "Person-centred planning",
    copy: "Support begins with listening to the person, their family, and the people already involved.",
  },
  {
    title: "Qualified, supported teams",
    copy: "We value training, accountability, respectful communication, and ongoing learning.",
  },
  {
    title: "Clear next steps",
    copy: "We explain options, availability, and funding conversations in plain language.",
  },
  {
    title: "Care that can adapt",
    copy: "Plans can change as goals, routines, and circumstances change.",
  },
];

export default async function HomePage() {
  const content = await getPageContent("home");
  const details = content.content || {};
  const locations = Array.isArray(details.locations)
    ? details.locations.filter(
        (item): item is Record<string, unknown> =>
          Boolean(item) && typeof item === "object" && !Array.isArray(item),
      )
    : [];
  const configuredLocations = locations.length
    ? locations.map((item) => String(item.name || "")).filter(Boolean)
    : [
        "Beaumont",
        "Edmonton",
        "Fort Saskatchewan",
        "Leduc",
        "Sherwood Park",
        "St. Albert",
      ];
  const textCards = Array.isArray(details.cardsText)
    ? details.cardsText
        .filter((item): item is string => typeof item === "string")
        .map((item, index) => {
          const [tag, title, copy, href] = item
            .split("|")
            .map((value) => value.trim());
          return {
            ...(cards[index] || cards[0]),
            tag,
            title,
            copy,
            href: href || cards[index]?.href || "/contact",
          };
        })
        .filter((card) => card.tag && card.title && card.copy)
    : [];
  const configuredCards = Array.isArray(details.cards)
    ? (details.cards.map((item, index) => ({
        ...(cards[index] || cards[0]),
        ...(item && typeof item === "object" ? item : {}),
      })) as typeof cards)
    : textCards.length
      ? textCards
      : cards;
  const configuredPathways = Array.isArray(details.supportPathways)
    ? (details.supportPathways.map((item, index) => ({
        ...(supportPathways[index] || supportPathways[0]),
        ...(item && typeof item === "object" ? item : {}),
      })) as typeof supportPathways)
    : supportPathways;
  const configuredTrustPoints = Array.isArray(details.trustPoints)
    ? (details.trustPoints.map((item, index) => ({
        ...(trustPoints[index] || trustPoints[0]),
        ...(item && typeof item === "object" ? item : {}),
      })) as typeof trustPoints)
    : trustPoints;
  const carouselSlides: HomeCarouselSlide[] = Array.isArray(details.heroSlides)
    ? details.heroSlides
        .map((item, index) => {
          const slide =
            item && typeof item === "object"
              ? (item as Record<string, unknown>)
              : {};
          return {
            image: String(slide.image || ""),
            alt: String(slide.alt || "Oasis Care Services"),
            label: String(slide.label || `PEOPLE FIRST ${index + 1}`),
            caption: String(slide.caption || "Good days, in your own way."),
          };
        })
        .filter((slide) => slide.image)
    : [];
  const defaultCarouselSlides: HomeCarouselSlide[] = carouselSlides.length
    ? carouselSlides
    : [
        {
          image:
            "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=1100&q=85",
          alt: "Warm welcoming care space",
          label: "PEOPLE FIRST",
          caption: "Good days, in your own way.",
        },
        {
          image:
            "https://images.unsplash.com/photo-1576765608866-5b51046452be?auto=format&fit=crop&w=1100&q=85",
          alt: "Caregiver and client sharing a conversation",
          label: "CARE WITH DIGNITY",
          caption: "Support that feels personal.",
        },
        {
          image:
            "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1100&q=85",
          alt: "Care worker smiling warmly",
          label: "HERE FOR THE EVERYDAY",
          caption: "More room for life.",
        },
      ];
  return (
    <SiteShell>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span />
            {content.eyebrow || "GOOD CARE, GOOD PEOPLE"}
          </p>
          <h1>
            {content.title || (
              <>
                More room for a life that feels <em>like yours.</em>
              </>
            )}
          </h1>
          <p className="hero-lede">
            {content.intro ||
              "From personalized home care and supported living to children’s respite, we help people and families find more ease, connection, and choice in everyday life."}
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/contact">
              Find your next step <span>↗</span>
            </Link>
            <Link className="text-link" href="/services">
              Explore our care <span>→</span>
            </Link>
          </div>
          <div className="hero-trust">
            <div className="trust-symbol">✳</div>
            <p>
              <strong>Edmonton grown. People first.</strong>
              <br />
              Thoughtful support across Alberta.
            </p>
          </div>
        </div>
        <HomeCarousel slides={defaultCarouselSlides} />
        <div className="vertical-label">Oasis Care Services</div>
      </section>

      <section className="marquee">
        <span>CARE WITH DIGNITY</span>
        <i>✳</i>
        <span>ROOM TO GROW</span>
        <i>✳</i>
        <span>YOUR LIFE, YOUR WAY</span>
        <i>✳</i>
        <span>HERE FOR THE EVERYDAY</span>
      </section>

      <section className="coverage-section section-wrap">
        <div className="coverage-heading">
          <p className="eyebrow">
            <span />
            {typeof details.coverageLabel === "string"
              ? details.coverageLabel
              : "WHERE WE SERVE"}
          </p>
          <h2>
            {typeof details.coverageTitle === "string" ? (
              details.coverageTitle
            ) : (
              <>
                Support close to <em>home.</em>
              </>
            )}
          </h2>
          <p>
            {typeof details.coverageBody === "string"
              ? details.coverageBody
              : "Our team works with people and families throughout the Edmonton metropolitan region, bringing practical support closer to the places they know."}
          </p>
        </div>
        <div className="coverage-content">
          <div className="coverage-map" aria-hidden="true">
            <span>YEG</span>
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="coverage-details">
            <strong>
              {typeof details.coverageRegion === "string"
                ? details.coverageRegion
                : "Edmonton Metropolitan Region"}
            </strong>
            <div className="coverage-cities">
              {configuredLocations.map((city) => (
                <span key={city}>{city}</span>
              ))}
            </div>
            <p>
              Ask us about availability in your community and the type of
              support that would be the best fit.
            </p>
            <Link className="text-link" href="/contact">
              Check availability <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="intro-section section-wrap">
        <div className="intro-content">
          <div className="section-marker">
            <span>01</span>
            <span>THE OASIS APPROACH</span>
          </div>
          <h2>
            {typeof details.introTitle === "string" ? (
              details.introTitle
            ) : (
              <>
                Care isn&apos;t a checklist.
                <br />
                <em>It&apos;s a relationship.</em>
              </>
            )}
          </h2>
          <p>
            {typeof details.introBody === "string"
              ? details.introBody
              : "Oasis Care Services is a locally owned Edmonton provider of home care, group living and disability supports. We listen first, learn what matters, and build a plan that fits real life."}
          </p>
          <Link className="text-link" href="/about">
            Get to know us <span>→</span>
          </Link>
        </div>
        <div className="intro-aside">
          <div
            className="intro-photo"
            style={{
              backgroundImage: `url("${typeof details.introImageUrl === "string" && details.introImageUrl ? details.introImageUrl : "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85"}")`,
            }}
            role="img"
            aria-label={
              typeof details.introImageAlt === "string" && details.introImageAlt
                ? details.introImageAlt
                : "Care worker spending time with a client"
            }
          />
          <div className="intro-values">
            <span className="aside-star">✳</span>
            <div className="values-line">
              <span>Compassion</span>
              <i /> <span>Respect</span>
              <i /> <span>Integrity</span>
              <i /> <span>Excellence</span>
            </div>
            <small>What guides us</small>
          </div>
        </div>
      </section>

      <section className="offer-section">
        <div className="section-wrap offer-head">
          <div>
            <p className="eyebrow">
              <span />
              {typeof details.offerLabel === "string"
                ? details.offerLabel
                : "WAYS WE CAN HELP"}
            </p>
            <h2>
              {typeof details.offerTitle === "string" ? (
                details.offerTitle
              ) : (
                <>
                  Support for the
                  <br />
                  <em>whole picture.</em>
                </>
              )}
            </h2>
          </div>
          <p>
            {typeof details.offerBody === "string"
              ? details.offerBody
              : "Every family’s story is different. Our services meet you where you are and can shift as life changes."}
          </p>
        </div>
        <div className="offer-grid">
          {configuredCards.map((card) => (
            <article className={`offer-card ${card.art}`} key={card.no}>
              <div className="offer-card-top">
                <span>{card.no}</span>
                <span>↗</span>
              </div>
              <div className="offer-card-art" aria-hidden="true">
                <b />
                <i />
                <span />
              </div>
              <p className="card-tag">{card.tag}</p>
              <h3>{card.title}</h3>
              <p>{card.copy}</p>
              <Link href={card.href}>
                See how we help <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="pathways-section section-wrap">
        <div className="pathways-heading">
          <p className="eyebrow">
            <span />A CLEARER WAY IN
          </p>
          <h2>
            Start with the support
            <br />
            <em>that fits your role.</em>
          </h2>
          <p>
            Whether you are looking for yourself, supporting someone you love,
            or making a referral, we can help make the next conversation easier.
          </p>
        </div>
        <div className="pathways-grid">
          {configuredPathways.map((pathway) => (
            <Link
              className="pathway-card"
              href={String(pathway.href || "/contact")}
              key={String(pathway.title)}
            >
              <span>{String(pathway.label)}</span>
              <h3>{String(pathway.title)}</h3>
              <p>{String(pathway.copy)}</p>
              <b>Explore the next step ↗</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="trust-section">
        <div className="section-wrap">
          <div className="trust-heading">
            <p className="eyebrow">
              <span />
              WHAT YOU CAN EXPECT
            </p>
            <h2>
              Good support should feel <em>clear.</em>
            </h2>
            <p>
              {typeof details.impactNote === "string"
                ? details.impactNote
                : "We focus on thoughtful relationships, clear communication, and practical support that respects each person’s choices."}
            </p>
          </div>
          <div className="trust-grid">
            {configuredTrustPoints.map((point, index) => (
              <article key={String(point.title)}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <h3>{String(point.title)}</h3>
                <p>{String(point.copy)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="kids-feature">
        <div className="kids-photo">
          <span className="photo-label">LITTLE MOMENTS, BIG MEANING</span>
          <div className="kids-stamp">
            CHILDREN
            <br />
            <span>WITH</span>
            <br />
            POSSIBILITY
          </div>
        </div>
        <div className="kids-copy">
          <p className="eyebrow">
            <span />
            CHILDREN &amp; FAMILIES
          </p>
          <h2>
            {typeof details.kidsTitle === "string" ? (
              details.kidsTitle
            ) : (
              <>
                More breathing room for <em>everyone.</em>
              </>
            )}
          </h2>
          <p>
            {typeof details.kidsBody === "string"
              ? details.kidsBody
              : "Oasis Care Services provides children’s respite and family support for ages 3–17, connecting each family with a qualified worker who plans enjoyable, age-appropriate activities around the child’s interests and needs."}
          </p>
          <ul>
            {(Array.isArray(details.kidsBullets)
              ? details.kidsBullets
              : [
                  "In-home personal care & hourly respite",
                  "Flexible child care for working families",
                  "Support at lessons, camps & outings",
                ]
            )
              .filter((item): item is string => typeof item === "string")
              .map((item) => (
                <li key={item}>{item}</li>
              ))}
          </ul>
          <p className="billing-pill">
            <span>✓</span> Approved FSCD provider · direct billing available
          </p>
          <Link className="button button-coral" href="/programs">
            Explore children&apos;s support <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="steps-section section-wrap">
        <div>
          <p className="eyebrow">
            <span />
            HOME CARE, STEP BY STEP
          </p>
          <h2>
            Getting started,
            <br />
            <em>made simple.</em>
          </h2>
          <p>
            We’ll get to know your needs, agree on a plan and schedule, then
            help care begin with confidence.
          </p>
          <Link className="button button-dark" href="/contact">
            Book a conversation <span>↗</span>
          </Link>
        </div>
        <ol className="steps-list">
          <li>
            <b>01</b>
            <div>
              <strong>Let’s talk it through</strong>
              <p>
                Start with a phone or in-person conversation so we can
                understand the care and support you’re looking for.
              </p>
            </div>
            <span>↗</span>
          </li>
          <li>
            <b>02</b>
            <div>
              <strong>Agree on a schedule</strong>
              <p>
                We’ll confirm the support hours and timing together, then
                provide an estimate based on the plan.
              </p>
            </div>
            <span>↗</span>
          </li>
          <li>
            <b>03</b>
            <div>
              <strong>Get ready to begin</strong>
              <p>
                We’ll share the information you need, answer questions, and help
                you feel prepared for the first visit.
              </p>
            </div>
            <span>↗</span>
          </li>
          <li>
            <b>04</b>
            <div>
              <strong>Care starts at home</strong>
              <p>
                Your support worker begins on the agreed schedule. If your needs
                change, we’ll work with you on what comes next.
              </p>
            </div>
            <span>↗</span>
          </li>
        </ol>
      </section>

      <section className="closing-cta">
        <div className="closing-sun" aria-hidden="true">
          ✳
        </div>
        <p className="eyebrow">
          <span />
          WE’RE HERE WHEN YOU’RE READY
        </p>
        <h2>
          Let’s find a way
          <br />
          forward <em>together.</em>
        </h2>
        <Link className="button button-light" href="/contact">
          Start a conversation <span>↗</span>
        </Link>
      </section>
    </SiteShell>
  );
}
