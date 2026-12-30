import type { Metadata } from "next";
import { ServiceAudiencePage } from "../../components/service-audience-page";

export const metadata: Metadata = { title: "Services for Children and Youth" };

export default function ChildrenYouthServicesPage() {
  return <ServiceAudiencePage page={{
    eyebrow: "SERVICES FOR CHILDREN & YOUTH",
    title: "Growing with confidence, connection, and care.",
    intro: "Respite and transportation services that nurture safety, participation, belonging, and the strengths of each child and young person.",
    audience: "Children and youth who benefit from nurturing respite, community participation, or transportation support.",
    heroImage: "/children-youth-care.png",
    heroImageAlt: "Two children engaged in a calm outdoor activity with a support worker",
    services: [
      ["01", "Respite Care", "In-home, community, and planned overnight respite shaped around routines, interests, strengths, and family priorities."],
      ["02", "Transportation Services", "Support coordinating travel to school, appointments, programs, recreation, and community activities."],
    ],
  }} />;
}
