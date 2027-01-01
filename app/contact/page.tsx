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
              Let&apos;s start a
              <br />
              <em>conversation.</em>
            </>
          )
        }
        intro={
          content.intro ||
          "Understanding your circumstances is the first step towards identifying meaningful support. Whether you are enquiring for yourself, a family member or someone you work with, Oasis Care Services welcomes the opportunity to listen and explore available support options."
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
              : "How Can We Support You?"}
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
            <strong>ONLINE</strong>
            <p>
              {typeof details.availability === "string"
                ? details.availability
                : "Online enquiries can be submitted at any time. Our team will follow up as soon as possible; this does not necessarily mean 24-hour staffed support."}
            </p>
          </div>
        </div>
        <div className="contact-form-panel">
          <p className="eyebrow">
            <span />
            SEND AN ENQUIRY
          </p>
          <h2>How Can We Support You?</h2>
          <p className="form-intro">
            Share a little information about your enquiry. Our team will review
            your message and get back to you.
          </p>
          <EnquiryForm />
        </div>
      </section>
    </SiteShell>
  );
}
