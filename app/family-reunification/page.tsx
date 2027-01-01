import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Family Reunification" };

export default function FamilyReunificationPage() {
  return <CoreServicePage service={{
    eyebrow: "FAMILY REUNIFICATION",
    title: "Supporting the Journey Towards Family Reconnection.",
    intro: "Family reunification focuses on supporting the process of rebuilding and strengthening relationships between children and their families when reunification is an appropriate and approved care objective.",
    image: "/about-african-family.png",
    imageAlt: "Family members sharing connection across generations in a welcoming home",
    overview: "The approach recognises that family reconnection requires patience, preparation, communication and consideration of the child’s wellbeing. Support focuses on encouraging positive relationships and helping families work towards a safe and supportive family environment.",
    audience: "children and families working within an approved plan toward safe and supported family reconnection.",
    includes: [
      "Respect for the child’s wellbeing and approved care plan.",
      "Preparation for positive family interactions.",
      "Clear communication with authorised caregivers and professionals.",
      "Consistency, reassurance and patience.",
      "Recognition of family relationships and experiences.",
      "Collaborative planning around appropriate next steps.",
    ],
    sections: [
      {
        eyebrow: "OUR APPROACH",
        title: "Reconnection with patience and care.",
        copy: "Family reunification is considered within the applicable authorisations and safeguarding requirements. We support clear communication, preparation and respectful relationships while recognising that each family’s circumstances are different.",
      },
    ],
    referralTitle: "Learn more about family reunification support.",
    referralCopy: "Contact us to discuss an approved care objective and the kind of support or coordination being explored.",
  }} />;
}
