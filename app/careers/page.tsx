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
              Be Part of Care
              <br />
              <em>That Makes a Difference.</em>
            </>
          )
        }
        intro={
          content.intro ||
          "Meaningful care begins with people who value compassion, patience and genuine human connection. At Oasis Care Services, we appreciate individuals who are committed to supporting others with understanding, professionalism and respect."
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
                More Than a Job.
                <br />
                <em>An Opportunity to Make a Difference.</em>
              </>
            )}
          </h2>
        </div>
        <p>
          {typeof details.introBody === "string"
            ? details.introBody
            : "The quality of care is shaped by the people who provide it. Working in a supportive care environment requires empathy, responsibility, communication and an appreciation of individual differences. We value people who understand the importance of positive relationships and creating meaningful experiences for others."}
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
