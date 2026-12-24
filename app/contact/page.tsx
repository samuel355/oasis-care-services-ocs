import type { Metadata } from "next";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { EnquiryForm } from "../components/enquiry-form";
import { getPageContent } from "../lib/page-content";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const content = await getPageContent("contact");
  const details = content.content || {};
  return (
    <SiteShell>
      <PageHero
        eyebrow={content.eyebrow || "We’re listening"}
        title={
          content.title || (
            <>
              Let’s find your
              <br />
              <em>next right step.</em>
            </>
          )
        }
        intro={
          content.intro ||
          "Tell us what kind of support you’re looking for. A real person from our Edmonton team will help you explore what could work."
        }
      />
      <section className="contact-grid">
        <div className="contact-card">
          <p className="eyebrow">
            <span />
            {typeof details.contactLabel === "string"
              ? details.contactLabel
              : "REACH OUT DIRECTLY"}
          </p>
          <h2>
            {typeof details.contactTitle === "string"
              ? details.contactTitle
              : "We’re here to help."}
          </h2>
          <div className="contact-block">
            <small>Oasis Care Services</small>
            <a
              href={`tel:${typeof details.phone === "string" ? details.phone.replace(/\s/g, "") : "+17802891187"}`}
            >
              {typeof details.phone === "string"
                ? details.phone
                : "+1 780 289 1187"}
            </a>
            <a
              href={`mailto:${typeof details.email === "string" ? details.email : "info@oasiscareservices.ca"}`}
            >
              {typeof details.email === "string"
                ? details.email
                : "info@oasiscareservices.ca"}
            </a>
          </div>
          <div className="contact-availability">
            <strong>24/7</strong>
            <p>
              {typeof details.availability === "string"
                ? details.availability
                : "Submit an enquiry anytime. Our team will follow up as soon as possible."}
            </p>
          </div>
        </div>
        <div className="contact-form-panel">
          <p className="eyebrow">
            <span />
            SEND AN ENQUIRY
          </p>
          <h2>How can we help?</h2>
          <p className="form-intro">
            Tell us what kind of support you’re looking for and our team will
            follow up.
          </p>
          <EnquiryForm />
        </div>
      </section>
    </SiteShell>
  );
}
