import type { Metadata } from "next";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { getPageContent } from "../lib/page-content";

export const metadata: Metadata = { title: "About us" };

const whatWeDo = [
  ["Children & Youth", "Supportive care that recognises the experiences, needs and development of children and young people."],
  ["Adults", "Personalised residential support that recognises individual abilities, promotes wellbeing and encourages meaningful everyday experiences."],
  ["Families", "Support that recognises family relationships, caregiver responsibilities and the importance of a positive family environment."],
  ["Respite Care", "Flexible, supportive care that provides positive experiences while giving families and caregivers time to rest and recharge."],
  ["Transportation Services", "Safe, comfortable and coordinated transportation that helps individuals access important destinations and maintain meaningful connections."],
];

export default async function AboutPage() {
  const content = await getPageContent("about");
  const details = content.content || {};
  const story = Array.isArray(details.story)
    ? details.story.filter((item): item is string => typeof item === "string")
    : [
      "Oasis Care Services offers five service categories: Children & Youth, Adults, Families, Respite Care and Transportation Services.",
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
            "Approaching every individual with kindness, patience and genuine concern.",
          ],
          ["02", "Respect", "Recognising the dignity, individuality, choices and experiences of every person."],
          [
            "03",
            "Belonging",
            "Creating environments where individuals feel accepted, included and connected.",
          ],
          [
            "04",
            "Growth",
            "Encouraging confidence, personal development and opportunities to build on individual strengths.",
          ],
        ];
  return (
    <SiteShell>
      <PageHero
        eyebrow={content.eyebrow || "ABOUT OASIS CARE SERVICES"}
        title={<>Care With Purpose.<br /><em>Support With Understanding.</em></>}
        intro={
          "At Oasis Care Services, meaningful care starts with understanding people, respecting their experiences and recognising their individual strengths. Our approach is built around compassionate relationships, personalised support and environments where individuals feel valued, included and encouraged to grow."
        }
      />
      <section className="about-what-we-do section-wrap">
        <div className="about-section-heading">
          <p className="eyebrow"><span />WHO WE ARE</p>
          <h2>Understanding People.<br /><em>Supporting Possibilities.</em></h2>
          <p>Oasis Care Services is committed to providing compassionate and personalised support for children, adults and families. Meaningful care involves more than addressing everyday needs: it involves creating positive experiences, building trusting relationships and supporting individuals to develop confidence in their abilities.</p>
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
              : "Understanding the person behind the need."}
          </h2>
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="story-callout">
            <strong>
              Every individual deserves to be understood as a person, not
              defined by their challenges or support requirements.
            </strong>{" "}
            Our philosophy recognises emotional wellbeing, positive relationships,
            personal choice and opportunities for development.
          </p>
        </div>
      </section>
      <section className="about-purpose section-wrap">
        <article>
          <p className="eyebrow"><span />OUR MISSION</p>
          <h2>Care that promotes <em>dignity and growth.</em></h2>
          <p>To provide compassionate, personalised care that promotes dignity, emotional wellbeing, personal growth and independence.</p>
        </article>
        <article>
          <p className="eyebrow"><span />OUR VISION</p>
          <h2>A community where every individual can <em>feel valued.</em></h2>
          <p>A community where every individual feels valued, supported and empowered to develop their strengths and live a meaningful life.</p>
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
          : "Our philosophy, in practice."}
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
