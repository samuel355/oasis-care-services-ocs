import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Transportation Services" };

export default function TransportationServicesPage() {
  return <CoreServicePage service={{
    eyebrow: "TRANSPORTATION SERVICES",
    title: "Getting there should feel possible.",
    intro: "Coordinated transportation helps people reach care, education, work, appointments, programs, and the community places that matter to them.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Road leading through a bright natural landscape",
    overview: "We help families and referring professionals think through transportation barriers and coordinate practical, respectful travel support around the person’s needs and destination.",
    audience: "people who need support coordinating safe, reliable transportation to essential and community destinations.",
    includes: [
      "Transportation to appointments and care-related destinations.",
      "Travel to education, work, recreation, and community programs.",
      "Coordination with families, guardians, and referring professionals.",
      "Planning around accessibility, timing, and comfort.",
      "Support for recurring transportation needs.",
      "Clear communication about the next step.",
    ],
  }} />;
}
