import type { Metadata } from "next";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { getPageContent } from "../lib/page-content";

export const metadata: Metadata = { title: "About us" };

export default async function AboutPage() {
  const content = await getPageContent("about");
  const details = content.content || {};
  const story = Array.isArray(details.story)
    ? details.story.filter((item): item is string => typeof item === "string")
    : [
        "Oasis Care Services began in Edmonton to meet the needs of people living with disability, complex behaviours, changing health, or the everyday challenges that call for a helping hand.",
        "Today, our team brings experience across FSCD, PDD and Alberta Health Services. We take time to know each person and family, then shape supports around their preferences, culture, strengths, and goals.",
        "We believe care should feel like a partnership. It should make people feel safe, valued, and more at home in their own lives.",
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
        title={
          content.title || (
            <>
              People first.
              <br />
              <em>Every single day.</em>
            </>
          )
        }
        intro={
          content.intro ||
          "We’re a locally owned Edmonton care provider built on a simple belief: everyone deserves support that feels respectful, personal, and full of possibility."
        }
      />
      <section className="content-grid">
        <div
          className="story-photo"
          style={{
            backgroundImage: `url("${typeof details.storyImageUrl === "string" && details.storyImageUrl ? details.storyImageUrl : "https://images.unsplash.com/photo-1576765608866-5b51046452be?auto=format&fit=crop&w=900&q=85"}")`,
          }}
          role="img"
          aria-label={
            typeof details.storyImageAlt === "string" && details.storyImageAlt
              ? details.storyImageAlt
              : "Caregiver and client sharing a warm conversation"
          }
        />
        <div>
          <div className="content-label">
            {typeof details.storyLabel === "string"
              ? details.storyLabel
              : "OUR STORY"}
          </div>
          <h2>
            {typeof details.storyTitle === "string"
              ? details.storyTitle
              : "Good support makes more life possible."}
          </h2>
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="story-callout">
            <strong>
              Our team brings experience across FSCD, PDD, and Alberta Health
              Services.
            </strong>{" "}
            Staff complete role-specific training, including Indigenous cultural
            awareness, and we are a pre-qualified FSCD/PDD vendor.
          </p>
        </div>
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
