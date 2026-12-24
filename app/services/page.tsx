import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { getPageContent } from "../lib/page-content";

export const metadata: Metadata = { title: "Care and support" };

const services = [
  [
    "01",
    "Assistance with daily living",
    "Help with personal care, bathing, dressing, grooming, mobility, meals, housekeeping, and the routines that make home feel like home.",
  ],
  [
    "02",
    "Nursing & medication support",
    "Registered nurses and licensed practical nurses can assist with medication, wound and foot care, glucose checks, insulin, vital signs, and oxygen monitoring.",
  ],
  [
    "03",
    "Specialized health support",
    "Personalized support for people living with dementia, Parkinson’s, arthritis, diabetes, cancer, heart disease, ALS, MS, or recovery and palliative care needs.",
  ],
  [
    "04",
    "Companionship & transportation",
    "Friendly company and safe rides to appointments, errands, family events, and activities that help people stay connected.",
  ],
  [
    "05",
    "Social work & community connections",
    "Practical help with PDD, CPP, AISH, Alberta Works, and Income Support applications, plus referrals to community resources through social prescribing.",
  ],
  [
    "06",
    "Group living & 24/7 respite",
    "Structured, welcoming homes for people who need daily living assistance, including disability, mental health, trauma, and complex support needs.",
  ],
  [
    "07",
    "Post-majority transition homes",
    "Supported residential living for young adults 18 and older, with guidance, life-skills development, cultural connection, and individualized transition planning.",
  ],
  [
    "08",
    "Travel care aide",
    "A care aide can accompany someone on local or out-of-province trips, helping make travel safer and more comfortable.",
  ],
  [
    "09",
    "Coordinated transportation",
    "When transportation is a barrier, we can help coordinate safe travel to care, appointments, community programs, and other essential destinations.",
  ],
  [
    "10",
    "Community and cultural participation",
    "Support to take part in cultural, social, recreational, and community activities that strengthen connection, confidence, and belonging.",
  ],
];

const additionalServices = [
  [
    "Appointment support",
    "Help coordinating and attending medical, community, and family appointments.",
  ],
  [
    "Respite and overnight care",
    "Short-term and overnight options that give caregivers time to rest while their loved one remains supported.",
  ],
  [
    "Palliative support",
    "Comfort-focused care delivered alongside the client’s family and health professionals.",
  ],
  [
    "Pet and home support",
    "Practical help with small household routines and pet care when health or mobility makes them difficult.",
  ],
];

export default async function ServicesPage() {
  const content = await getPageContent("services");
  const details = content.content || {};
  const textServices = Array.isArray(details.servicesText)
    ? details.servicesText
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.split("|").map((value) => value.trim()))
        .filter((item) => item.length === 3)
    : [];
  const configuredServices = Array.isArray(details.services)
    ? details.services.map((item, index) => {
        const value =
          item && typeof item === "object"
            ? (item as Record<string, unknown>)
            : {};
        return [
          String(
            value.number ||
              services[index]?.[0] ||
              String(index + 1).padStart(2, "0"),
          ),
          String(value.title || ""),
          String(value.copy || ""),
        ] as [string, string, string];
      })
    : textServices.length
      ? textServices
      : services;
  const serviceIntro =
    typeof details.intro === "string"
      ? details.intro
      : "Our Edmonton team supports people and families through different seasons of life. Tell us what would help and we’ll explore the right next step together.";
  const fundingTitle =
    typeof details.fundingTitle === "string"
      ? details.fundingTitle
      : "Let’s make the options clearer.";
  const fundingBody =
    typeof details.fundingBody === "string"
      ? details.fundingBody
      : "Depending on eligibility, support may be arranged through client-directed home care, self-managed care, WCB, Veterans Affairs, Alberta Blue Cross, other insurance, or private funding.";
  const configuredAdditionalServices = Array.isArray(details.additionalServices)
    ? details.additionalServices
        .map((item) => {
          const value =
            item && typeof item === "object"
              ? (item as Record<string, unknown>)
              : {};
          return [String(value.title || ""), String(value.copy || "")] as [
            string,
            string,
          ];
        })
        .filter((item) => item[0] && item[1])
    : additionalServices;
  const defaultFundingOptions = [
    [
      "Public and program funding",
      "Depending on eligibility, care may be arranged through client-directed home care, self-managed care, WCB, Veterans Affairs, Alberta Blue Cross, or other approved programs.",
    ],
    [
      "Private or family funded",
      "Families can arrange services directly using common payment methods. We can talk through a practical plan, including options for people living on a fixed income.",
    ],
    [
      "Insurance and partners",
      "We work with applicable disability and long-term-care insurance plans, retirement communities, group homes, subcontractors, and injury-law partners.",
    ],
  ];
  const configuredFundingOptions = Array.isArray(details.fundingOptions)
    ? details.fundingOptions
        .map((item) => {
          const value =
            item && typeof item === "object"
              ? (item as Record<string, unknown>)
              : {};
          return [String(value.title || ""), String(value.copy || "")] as [
            string,
            string,
          ];
        })
        .filter((item) => item[0] && item[1])
    : defaultFundingOptions;
  return (
    <SiteShell>
      <PageHero
        eyebrow={content.eyebrow || "Care & support"}
        title={
          content.title || (
            <>
              Made for your life.
              <br />
              <em>Not the other way round.</em>
            </>
          )
        }
        intro={
          content.intro ||
          "From a few hours of practical help to steady daily support, we tailor care around the person, their home, and what matters most."
        }
      />
      <section className="service-list-wrap">
        <div className="service-list-intro">
          <p className="eyebrow">
            <span />
            {typeof details.introLabel === "string"
              ? details.introLabel
              : "PERSONAL, PRACTICAL, FLEXIBLE"}
          </p>
          <h2>
            {typeof details.introTitle === "string" ? (
              details.introTitle
            ) : (
              <>
                Support that fits
                <br />
                your <em>everyday.</em>
              </>
            )}
          </h2>
          <p>{serviceIntro}</p>
          <Link className="button button-dark" href="/contact">
            Talk with our team <span>↗</span>
          </Link>
        </div>
        <div className="service-list">
          {configuredServices.map(([num, title, copy]) => (
            <article key={num}>
              <span className="service-number">{num}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
              <Link href="/contact" aria-label={`Ask about ${title}`}>
                ↗
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="service-community-feature section-wrap">
        <div className="service-community-copy">
          <p className="eyebrow">
            <span />
            COMMUNITY &amp; CULTURE
          </p>
          <h2>
            Belonging is part of <em>wellbeing.</em>
          </h2>
          <p>
            We support people to participate in the cultural, social, and
            community activities that matter to them, with plans shaped around
            identity, relationships, interests, and choice.
          </p>
          <Link className="text-link" href="/contact">
            Talk about a support plan <span>→</span>
          </Link>
        </div>
        <div className="service-community-image">
          <Image
            src="/community-cultural-participation.png"
            alt="Indigenous people sharing time together outdoors in a community setting"
            fill
            sizes="(max-width: 720px) 100vw, 52vw"
          />
        </div>
      </section>
      <section className="additional-services section-wrap">
        <div className="additional-services-heading">
          <p className="eyebrow">
            <span />
            MORE WAYS WE CAN HELP
          </p>
          <h2>
            Small details can make
            <br />
            <em>a big difference.</em>
          </h2>
        </div>
        <div className="additional-services-grid">
          {configuredAdditionalServices.map(([title, copy]) => (
            <article key={title}>
              <span>✳</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="funding-strip">
        <div>
          <p className="eyebrow">
            <span />
            SUPPORT WITH THE DETAILS
          </p>
          <h2>{fundingTitle}</h2>
        </div>
        <p>{fundingBody}</p>
        <Link className="text-link" href="/contact">
          Ask about funding <span>→</span>
        </Link>
      </section>
      <section className="funding-details section-wrap">
        <div>
          <p className="eyebrow">
            <span />
            WAYS TO ARRANGE CARE
          </p>
          <h2>
            Funding should feel
            <br />
            <em>understandable.</em>
          </h2>
        </div>
        <div className="funding-columns">
          {configuredFundingOptions.map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
