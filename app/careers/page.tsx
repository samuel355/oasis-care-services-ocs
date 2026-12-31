import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { getPageContent } from "../lib/page-content";

export const metadata: Metadata = { title: "Careers" };

const roles = [
  [
    "01",
    "Health Care Aide",
    "Part-time evening and weekend work supporting personal care, comfort, and daily routines for people who are aging, recovering, or living with disability.",
    "A recognized Health Care Aide certificate is required.",
  ],
  [
    "02",
    "Child and Youth Care Worker",
    "Support children and youth in group-care settings through safe routines, relationship-building, activities, and day-to-day encouragement.",
    "A post-secondary Human Services diploma is required.",
  ],
  [
    "03",
    "Indigenous Support Worker",
    "Help Indigenous clients and families connect with culturally responsive supports, practical resources, and community services.",
    "A post-secondary Human Services diploma is required.",
  ],
];

export default async function CareersPage() {
  const content = await getPageContent("careers");
  const details = content.content || {};
  const configuredRoles = Array.isArray(details.roles)
    ? details.roles
        .map((item) => {
          const value =
            item && typeof item === "object"
              ? (item as Record<string, unknown>)
              : {};
          return [
            String(value.number || ""),
            String(value.title || ""),
            String(value.summary || ""),
            String(value.requirement || ""),
          ] as [string, string, string, string];
        })
        .filter((item) => item[0] && item[1] && item[2])
    : roles;
  return (
    <SiteShell>
      <PageHero
        eyebrow={content.eyebrow || "Join our team"}
        title={
          content.title || (
            <>
              Bring your care
              <br />
              <em>to meaningful work.</em>
            </>
          )
        }
        intro={
          content.intro ||
          "We are building a thoughtful team of people who believe support should be practical, respectful, and grounded in real relationships."
        }
      />
      <section className="careers-intro section-wrap">
        <div>
          <p className="eyebrow">
            <span />
            WORK WITH OASIS
          </p>
          <h2>
            {typeof details.introTitle === "string" ? (
              details.introTitle
            ) : (
              <>
                Good care starts with
                <br />
                <em>good people.</em>
              </>
            )}
          </h2>
        </div>
        <p>
          {typeof details.introBody === "string"
            ? details.introBody
            : "Our team supports group care, respite care, transportation services, and supervised transportation. We value patience, accountability, cultural awareness, trauma-informed practice, and a willingness to keep learning."}
        </p>
      </section>
      <section className="career-roles" aria-label="Open positions">
        {configuredRoles.map(([number, title, summary, requirement]) => (
          <article key={number}>
            <span>{number}</span>
            <div>
              <p className="eyebrow">CURRENT OPENING</p>
              <h3>{title}</h3>
              <p>{summary}</p>
              <small>{requirement}</small>
            </div>
            <a
              href={`mailto:info@oasiscareservices.ca?subject=Application - ${title}`}
            >
              Apply <b>↗</b>
            </a>
          </article>
        ))}
      </section>
      <section className="careers-note">
        <div>
          <p className="eyebrow">
            <span />A THOUGHTFUL WORKPLACE
          </p>
          <h2>
            Bring your skills.
            <br />
            <em>Grow with us.</em>
          </h2>
        </div>
        <p>
          Applications are welcome from people who bring lived experience,
          cultural knowledge, and a strong commitment to safe, person-centred
          support.
        </p>
        <Link className="button button-dark" href="/contact">
          Ask about opportunities <span>↗</span>
        </Link>
      </section>
    </SiteShell>
  );
}
