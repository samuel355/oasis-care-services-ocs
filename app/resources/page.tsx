import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { getPageContent } from "../lib/page-content";

export const metadata: Metadata = { title: "Resources" };

export default async function ResourcesPage() {
  const content = await getPageContent("resources");
  const details = content.content || {};
  const textLinks = Array.isArray(details.linksText)
    ? details.linksText
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.split("|").map((value) => value.trim()))
        .filter((item) => item.length === 4)
    : [];
  const links = Array.isArray(details.links)
    ? details.links.map((item) => {
        const value =
          item && typeof item === "object"
            ? (item as Record<string, unknown>)
            : {};
        return [
          String(value.href || ""),
          String(value.label || ""),
          String(value.title || ""),
          String(value.copy || ""),
        ];
      })
    : textLinks.length
      ? textLinks
      : [
          [
            "/services/children-youth",
            "CHILDREN & YOUTH",
            "Support for children and young people",
            "Explore Foster Care and Group Care support for children and young people.",
          ],
          [
            "/respite-care",
            "RESPITE CARE",
            "Planned support for children and caregivers",
            "Learn about temporary respite support shaped around children and youth.",
          ],
          [
            "/transportation-services",
            "TRANSPORTATION",
            "Journeys across Alberta",
            "Explore transportation for family visits, connections, activities and after-hours arrangements.",
          ],
        ];
  const audiences = Array.isArray(details.audiences)
    ? details.audiences.map((item) => {
        const value =
          item && typeof item === "object"
            ? (item as Record<string, unknown>)
            : {};
        return [
          String(value.href || "/contact"),
          String(value.label || ""),
          String(value.title || ""),
          String(value.copy || ""),
        ];
      })
    : [
        [
          "/contact",
          "FOR FAMILIES",
          "Planning care for someone you love",
          "A practical place to start when you are comparing options, arranging respite, or supporting a changing need.",
        ],
        [
          "/contact",
          "FOR PROFESSIONALS",
          "Make a referral conversation",
          "Share the context you have and we will help clarify possible next steps, information, and availability.",
        ],
        [
          "/services",
          "BEFORE YOU REACH OUT",
          "Explore the support areas",
          "Review our services and transportation support before starting an enquiry.",
        ],
      ];
  return (
    <SiteShell>
      <PageHero
        eyebrow={content.eyebrow || "A place to begin"}
        title={
          content.title || (
            <>
              Finding support can start
              <br />
              <em>with one clear step.</em>
            </>
          )
        }
        intro={
          content.intro ||
          "Choosing care can bring up a lot of questions. We’ll help make the conversation clear and the next step manageable."
        }
      />
      <section className="resource-page-grid">
        <article className="resource-feature-card">
          <p className="eyebrow">
            <span />
            {typeof details.featureLabel === "string"
              ? details.featureLabel
              : "START WITH A CONVERSATION"}
          </p>
          <h2>
            {typeof details.featureTitle === "string"
              ? details.featureTitle
              : "Not sure where to begin?"}
          </h2>
          <p>
            {typeof details.featureBody === "string"
              ? details.featureBody
              : "That’s completely okay. Tell us a little about what’s happening and we’ll help point you toward the support that could fit."}
          </p>
          <Link className="button button-dark" href="/contact">
            Contact our team <span>↗</span>
          </Link>
        </article>
        <div className="resource-links">
          {links.map(([href, label, title, copy]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              <span>{label}</span>
              <strong>{title}</strong>
              <small>{copy}</small>
              <b>↗</b>
            </a>
          ))}
        </div>
      </section>
      <section className="resource-audiences section-wrap">
        <div>
          <p className="eyebrow">
            <span />A RESOURCE HUB FOR REAL LIFE
          </p>
          <h2>
            Support for real life.
            <br />
            <em>Guidance with care.</em>
          </h2>
        </div>
        <div className="resource-audience-grid">
          {audiences.map(([href, label, title, copy]) => (
            <Link href={href} key={title}>
              <span>{label}</span>
              <strong>{title}</strong>
              <p>{copy}</p>
              <b>Explore ↗</b>
            </Link>
          ))}
        </div>
      </section>
      <section className="resource-note">
        <span>✳</span>
        <p>
          <strong>Every family’s situation is unique.</strong>
          <br />
          We can help you understand which questions to ask and what information
          may be useful to have on hand.
        </p>
      </section>
    </SiteShell>
  );
}
