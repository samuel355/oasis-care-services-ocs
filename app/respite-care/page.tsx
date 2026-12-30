import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Respite Care" };

export default function RespiteCarePage() {
  return <CoreServicePage service={{
    eyebrow: "RESPITE CARE",
    title: "Room to rest. Time to reconnect.",
    intro: "Flexible respite support gives children, youth, and families dependable breathing room while keeping relationships, routines, and dignity at the centre.",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Young person engaged in a supported outdoor activity",
    compactImage: true,
    overview: "Respite can happen at home, in the community, or through planned overnight support. We work with families to understand what would make the week feel more manageable and meaningful.",
    audience: "children, youth, families, and caregivers who need planned or flexible respite support.",
    includes: [
      "In-home respite shaped around familiar routines.",
      "Community activities, recreation, and cultural participation.",
      "Overnight and short-term respite options.",
      "Support with transitions, outings, and appointments.",
      "Age-appropriate activities built around interests and strengths.",
      "A clear plan that can adapt as family needs change.",
    ],
  }} />;
}
