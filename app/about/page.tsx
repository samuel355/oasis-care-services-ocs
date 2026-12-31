import type { Metadata } from "next";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { getPageContent } from "../lib/page-content";

export const metadata: Metadata = { title: "About us" };

const whatWeDo = [
  ["Group Care", "We create safe, stable residential environments where people can build routines, relationships, confidence, and independence."],
  ["Respite Care", "We give children, youth, and families room to rest, reconnect, participate, and move through everyday life with greater steadiness."],
  ["Transportation Services", "We help people reach appointments, education, work, programs, and community places that support wellbeing and belonging."],
  ["Supervised Transportation", "We support authorized child transportation and transitions with clear planning, respectful handoffs, and trauma-informed communication."],
];

export default async function AboutPage() {
  const content = await getPageContent("about");
  const details = content.content || {};
  const story = Array.isArray(details.story)
    ? details.story.filter((item): item is string => typeof item === "string")
    : [
      "Oasis Care Services offers four clear pathways: group care, respite care, transportation services, and supervised transportation.",
      "We work with people, families, guardians, and referring professionals to create support around safety, choice, culture, relationships, and participation.",
      "We believe a focused service model makes it easier to understand what we offer, make a referral, and take the next step with confidence.",
      ];
  const textValues = Array.isArray(details.valuesText)
    ? details.valuesText
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.split("|").map((value) => value.trim()))
        .filter((item) => item.length === 3)
    : [];
  const values = Array.isArray(details.values)
    ? details.values.map((item, index) => {
        const value =
          item && typeof item === "object"
            ? (item as Record<string, unknown>)
            : {};
        return [
          String(value.number || String(index + 1).padStart(2, "0")),
          String(value.title || ""),
          String(value.copy || ""),
        ];
      })
    : textValues.length
      ? textValues
      : [
          [
            "01",
            "Compassion",
            "Meet each person with empathy, patience, and care.",
          ],
          ["02", "Respect", "Honour personal, cultural, and family values."],
          [
            "03",
            "Integrity",
            "Be honest, clear, and accountable in every interaction.",
          ],
          [
            "04",
            "Excellence",
            "Keep learning so our support keeps getting better.",
          ],
        ];
  return (
    <SiteShell>
      <PageHero
        eyebrow={content.eyebrow || "A little about us"}
        title={<>Together, we create a<br /><em>brighter tomorrow.</em></>}
        intro={
          "Oasis Care Services is a community-minded organization offering four focused services that nurture dignity, independence, and belonging."
        }
      />
      <section className="about-what-we-do section-wrap">
        <div className="about-section-heading">
          <p className="eyebrow"><span />WHAT WE DO</p>
          <h2>Focused services for <em>meaningful lives.</em></h2>
          <p>Oasis Care Services works alongside individuals, families, guardians, and referring professionals. Our support is practical, relationship-based, and shaped around the person.</p>
        </div>
        <div className="about-service-grid">
          {whatWeDo.map(([title, copy], index) => (
            <article key={title}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="content-grid">
        <div className="story-photo-gallery" aria-label="The communities Oasis Care Services works alongside">
          <img src="/community-cultural-participation.png" alt="Indigenous people sharing time together in a welcoming community setting" />
          <img src="/about-african-family.png" alt="African Canadian family sharing connection across generations" />
        </div>
        <div>
          <div className="content-label">
            {typeof details.storyLabel === "string"
              ? details.storyLabel
              : "OUR STORY"}
          </div>
          <h2>
            {typeof details.storyTitle === "string"
              ? details.storyTitle
              : "A community built around connection."}
          </h2>
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="story-callout">
            <strong>
              Our work is grounded in safety, trauma-informed practice, cultural
              awareness, and clear communication.
            </strong>{" "}
            We collaborate with families and referring professionals to keep
            plans understandable and responsive.
          </p>
        </div>
      </section>
      <section className="about-purpose section-wrap">
        <article>
          <p className="eyebrow"><span />OUR MISSION</p>
          <h2>Walking alongside people with <em>care and purpose.</em></h2>
          <p>We provide compassionate, personalized support that helps people feel safe, strengthen independence, build meaningful relationships, and participate in the communities they call home.</p>
        </article>
        <article>
          <p className="eyebrow"><span />OUR VISION</p>
          <h2>A future where everyone can <em>belong and thrive.</em></h2>
          <p>We envision communities where people are valued for who they are, supported through change, and encouraged to discover what is possible.</p>
        </article>
      </section>
      <section className="values-band">
        <p className="eyebrow">
          <span />
          WHAT WE CARRY INTO EVERY HOME
        </p>
        <h2>
          {typeof details.valuesTitle === "string"
            ? details.valuesTitle
            : "Our values, in practice."}
        </h2>
        <div className="values-grid">
          {values.map(([number, title, copy]) => (
            <article key={number}>
              <b>{number}</b>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
