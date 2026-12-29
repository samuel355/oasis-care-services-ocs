import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Supervised Transportation and Child Transfers" };

export default function SupervisedTransportationPage() {
  return <CoreServicePage service={{
    eyebrow: "SUPERVISED TRANSPORTATION",
    title: "Safe transitions, held with care.",
    intro: "Trauma-informed transportation and supervised child transfers for situations that require thoughtful planning, clear boundaries, and consistent communication.",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Young person engaged in a supported outdoor activity",
    overview: "This service may support transportation between approved caregivers, visit locations, programs, or other authorized destinations. Each arrangement must be confirmed in advance and carried out according to the applicable parenting, protection, child-welfare, or agency direction.",
    audience: "children and youth whose transportation or transitions require supervision, authorization, or coordination among families and professionals.",
    includes: [
      "Transportation between approved locations and caregivers.",
      "Neutral, respectful handoffs and transition support.",
      "Following the applicable court order, agreement, or agency direction.",
      "Trauma-informed communication that prioritizes emotional safety.",
      "Clear scheduling and communication with authorized adults and professionals.",
      "Objective documentation of transportation and handoff details.",
    ],
  }} />;
}
