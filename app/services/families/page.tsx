import type { Metadata } from "next";
import { ServiceAudiencePage } from "../../components/service-audience-page";

export const metadata: Metadata = { title: "Services for Families" };

export default function FamilyServicesPage() {
  return <ServiceAudiencePage page={{
    eyebrow: "SERVICES FOR FAMILIES",
    title: "Stronger families, supported together.",
    intro: "Respite and transportation services that create steadiness, connection, and room for families to care, work, rest, and grow together.",
    audience: "Families and caregivers looking for reliable respite, transportation coordination, or a thoughtful referral conversation.",
    heroImage: "/families-care.png",
    heroImageAlt: "Family spending time together with a supportive care professional",
    services: [
      ["01", "Respite Care", "Flexible support that gives caregivers time to rest, work, attend appointments, or reconnect while their loved one remains supported."],
      ["02", "Transportation Services", "Practical coordination for family appointments, school, programs, recreation, and community destinations."],
    ],
  }} />;
}
