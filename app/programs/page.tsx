import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { getPageContent } from "../lib/page-content";

export const metadata: Metadata = { title: "Programs" };

const programs = [
  {
    number: "01",
    name: "Personal care",
    summary:
      "A little more help with the everyday, delivered with care and respect.",
    details:
      "Personal care workers can support your child with hygiene, medication routines, bathing, toileting, dressing, meal preparation, and feeding, shaped around their individual needs.",
    image:
      "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1000&q=85",
    alt: "A caregiver sharing a caring moment with a child",
    tone: "peach",
    tag: "IN-HOME SUPPORT",
  },
  {
    number: "02",
    name: "Extraordinary child care",
    summary: "Care that makes room for the rhythms of family and work.",
    details:
      "Flexible child care can support working parents in the home, with scheduling options for early mornings, afternoons, and later evenings.",
    image:
      "https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=1000&q=85",
    alt: "A child enjoying a playful activity with a caregiver",
    tone: "mint",
    tag: "FLEXIBLE CARE",
  },
  {
    number: "03",
    name: "Hourly respite",
    summary:
      "A chance for kids to enjoy something new and caregivers to catch their breath.",
    details:
      "A qualified respite worker can spend time with your child at home or head out together for an enjoyable activity, giving caregivers time for errands, appointments, or a well-earned pause.",
    image:
      "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1000&q=85",
    alt: "Children taking part in an engaging activity together",
    tone: "lilac",
    tag: "PLAY & CONNECTION",
  },
  {
    number: "04",
    name: "Community support",
    summary: "Helping your child take part in the activities they love.",
    details:
      "A support worker can accompany your child to registered lessons and recreation, including swimming, soccer, taekwondo, and day camps, helping them stay safe and involved.",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=85",
    alt: "A child exploring an activity with attentive support",
    tone: "gold",
    tag: "OUT IN THE COMMUNITY",
  },
];

const questions = [
  [
    "Who can access these programs?",
    "Our team coordinates respite and family support for children ages 3–17, based on each family’s needs and available funding.",
  ],
  [
    "Can support happen at home or in the community?",
    "Yes. Depending on the program and your family’s needs, support can be arranged at home or during community activities.",
  ],
  [
    "Can you bill FSCD directly?",
    "We can discuss direct billing to FSCD and help you understand the options available for your family.",
  ],
];

const groupPrograms = [
  [
    "Group living",
    "Structured residential support for people who benefit from shared living, consistent routines, and help with daily life.",
  ],
  [
    "24/7 respite beds",
    "Short-term overnight support that gives caregivers a reliable break while maintaining comfort, safety, and continuity.",
  ],
  [
    "Post-majority transition homes",
    "Supported residential living for young adults 18 and older who are building life skills, confidence, and greater independence.",
  ],
  [
    "Family reunification",
    "Practical, coordinated support that helps families strengthen relationships and work toward a safe return home.",
  ],
  [
    "Community outreach",
    "Professional workers who connect clients with resources, advocacy, crisis support, and community-based services.",
  ],
  [
    "Supportive roommate",
    "Shared living with practical or emotional support such as meal preparation, reminders, light housekeeping, and outings.",
  ],
];

export default async function ProgramsPage() {
  const content = await getPageContent("programs");
  const details = content.content || {};
  const textPrograms = Array.isArray(details.programsText)
    ? details.programsText
        .filter((item): item is string => typeof item === "string")
        .map((item, index) => {
          const [name, summary, fullDetails] = item
            .split("|")
            .map((value) => value.trim());
          return {
            ...(programs[index] || programs[0]),
            name,
            summary,
            details: fullDetails,
          };
        })
        .filter((item) => item.name && item.summary && item.details)
    : [];
  const textQuestions = Array.isArray(details.questionsText)
    ? details.questionsText
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.split("|").map((value) => value.trim()))
        .filter((item) => item.length === 2)
    : [];
  const configuredPrograms = Array.isArray(details.programs)
    ? (details.programs.map((item, index) => ({
        ...(programs[index] || programs[0]),
        ...(item && typeof item === "object" ? item : {}),
      })) as typeof programs)
    : textPrograms.length
      ? textPrograms
      : programs;
  const configuredQuestions = Array.isArray(details.questions)
    ? details.questions.map((item) => {
        const value =
          item && typeof item === "object"
            ? (item as Record<string, unknown>)
            : {};
        return [String(value.question || ""), String(value.answer || "")] as [
          string,
          string,
        ];
      })
    : textQuestions.length
      ? textQuestions
      : questions;
  const configuredGroupPrograms = Array.isArray(details.groupPrograms)
    ? details.groupPrograms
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
    : groupPrograms;
  const postMajorityTitle =
    typeof details.postMajorityTitle === "string"
      ? details.postMajorityTitle
      : "Post-majority group home";
  const postMajorityBody =
    typeof details.postMajorityBody === "string"
      ? details.postMajorityBody
      : "A supported residential living environment for young adults 18 and older who need continued guidance, supervision, life-skills development, and supportive services as they transition into independent adulthood.";
  const postMajorityPurpose =
    typeof details.postMajorityPurpose === "string"
      ? details.postMajorityPurpose
      : "The purpose is to provide a safe, stable, and structured home environment where young adults can develop independence, build confidence, strengthen life skills, and work toward long-term personal and social stability.";
  const postMajorityServices = Array.isArray(details.postMajorityServices)
    ? details.postMajorityServices.filter(
        (item): item is string => typeof item === "string",
      )
    : [
        "Safe and stable accommodation.",
        "Daily living skills, including cooking, cleaning, budgeting, and personal care.",
        "Education, employment, and career development support.",
        "Emotional and social support using trauma-informed approaches.",
        "Cultural connections and community engagement.",
        "Support accessing health, mental health, and community resources.",
        "Individualized transition planning and goal setting.",
        "Positive relationship building and independent-living preparation.",
      ];
  const defaultCareSteps = [
    [
      "01",
      "Start with safety and choice",
      "We listen to each young adult’s goals, preferences, culture, relationships, and experiences, building trust at their pace.",
    ],
    [
      "02",
      "Plan a stable transition",
      "Together, we create an individualized transition plan with clear goals, routines, relationships, and the supports needed for a steady start.",
    ],
    [
      "03",
      "Build everyday independence",
      "Young adults are supported to practice cooking, cleaning, budgeting, personal care, and other life skills in ways that respect their strengths and choices.",
    ],
    [
      "04",
      "Connect and move forward",
      "Support can include education, employment, emotional and social wellbeing, cultural connections, community engagement, and access to health and community resources.",
    ],
  ];
  const configuredCareSteps = Array.isArray(details.careSteps)
    ? details.careSteps
        .map((item) => {
          const value =
            item && typeof item === "object"
              ? (item as Record<string, unknown>)
              : {};
          return [
            String(value.number || ""),
            String(value.title || ""),
            String(value.copy || ""),
          ] as [string, string, string];
        })
        .filter((item) => item[0] && item[1] && item[2])
    : defaultCareSteps;
  return (
    <SiteShell>
      <PageHero
        eyebrow={content.eyebrow || "Children & families"}
        title={
          content.title || (
            <>
              Support for their growth.
              <br />
              <em>Space for your family.</em>
            </>
          )
        }
        intro={
          content.intro ||
          "Flexible, family-centred respite for children ages 3–17, with caring support that gives children room to grow and caregivers space to rest, work, or recharge."
        }
        note={
          typeof details.heroNote === "string"
            ? details.heroNote
            : "Serving Edmonton and surrounding communities · Direct billing to FSCD"
        }
      />

      <section className="programs-welcome">
        <div>
          <p className="eyebrow">
            <span />
            FOUR WAYS TO FIND YOUR RHYTHM
          </p>
          <h2>
            Support can look
            <br />
            <em>different every day.</em>
          </h2>
        </div>
        <p>
          Oasis Care Services connects families with qualified workers who
          create safe, age-appropriate experiences around each child’s needs and
          interests, while giving caregivers dependable room to recharge.
        </p>
      </section>

      <section
        className="program-showcase"
        aria-label="Children's support programs"
      >
        {configuredPrograms.map((program) => (
          <article
            className={`program-feature ${program.tone}`}
            key={program.number}
          >
            <div className="program-feature-image">
              <img src={program.image} alt={program.alt} />
              <span className="program-image-index">{program.number} / 04</span>
              <span className="program-image-tag">{program.tag}</span>
            </div>
            <div className="program-feature-copy">
              <span className="program-number">{program.number}</span>
              <h3>{program.name}</h3>
              <p className="program-summary">{program.summary}</p>
              <p>{program.details}</p>
              <Link href="/contact" className="text-link">
                Ask about {program.name.toLowerCase()} <span>→</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="group-programs section-wrap">
        <div className="group-programs-heading">
          <p className="eyebrow">
            <span />
            GROUP AND COMMUNITY PROGRAMS
          </p>
          <h2>
            Support beyond
            <br />
            <em>the front door.</em>
          </h2>
          <p>
            Our wider programs support adults, youth, and families who need a
            stable place to live, reconnect, or take their next step.
          </p>
        </div>
        <div className="group-program-grid">
          {configuredGroupPrograms.map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="post-majority-section section-wrap">
        <div className="post-majority-heading">
          <p className="eyebrow">
            <span />
            A GUIDED PATH TO ADULTHOOD
          </p>
          <h2>{postMajorityTitle}</h2>
          <p>{postMajorityBody}</p>
          <p>{postMajorityPurpose}</p>
        </div>
        <div className="post-majority-services">
          <h3>Services may include:</h3>
          <ul>
            {postMajorityServices.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="care-process-band">
        <div>
          <p className="eyebrow">
            <span />
            POST-MAJORITY TRANSITION
          </p>
          <h2>
            A supported beginning
            <br />
            <em>for adulthood.</em>
          </h2>
        </div>
        <ol>
          {configuredCareSteps.map(([number, title, copy]) => (
            <li key={number}>
              <b>{number}</b>
              <span>
                <strong>{title}</strong>
                {copy}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="program-support-band">
        <div className="program-support-mark">✳</div>
        <div>
          <p className="eyebrow">
            <span />
            CONFIDENT, THOUGHTFUL CARE
          </p>
          <h2>People you can feel good about.</h2>
          <p>
            Our respite team members complete First Aid & CPR Level C, Child
            Intervention and Vulnerable Sector checks, and Non-violent Crisis
            Intervention training.
          </p>
        </div>
        <Link className="button button-dark" href="/contact">
          Talk with our team <span>↗</span>
        </Link>
      </section>

      <section className="program-faq">
        <div className="program-faq-heading">
          <p className="eyebrow">
            <span />
            GOOD TO KNOW
          </p>
          <h2>
            A few helpful
            <br />
            <em>answers.</em>
          </h2>
          <p>
            Have another question? Our team is happy to talk it through with
            you.
          </p>
          <Link className="text-link" href="/contact">
            Talk with our team <span>→</span>
          </Link>
        </div>
        <div className="program-faq-list">
          {configuredQuestions.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>
                <span>{question}</span>
                <b aria-hidden="true">+</b>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="program-end-cta">
        <p className="eyebrow">
          <span />
          LET’S FIND A GOOD FIT
        </p>
        <h2>
          Start with a conversation.
          <br />
          <em>We’ll take it from there.</em>
        </h2>
        <Link className="button button-light" href="/contact">
          Ask about children&apos;s support <span>↗</span>
        </Link>
      </section>
    </SiteShell>
  );
}
