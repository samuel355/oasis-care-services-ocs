import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Transportation Services" };

export default function TransportationServicesPage() {
  return <CoreServicePage service={{
    eyebrow: "TRANSPORTATION SERVICES",
    title: "Every Journey Matters.",
    intro: "Transportation support helps children and families stay connected to important visits, relationships, activities and community life across Alberta.",
    image: "/transportation-indigenous-family.png",
    imageAlt: "Indigenous parent and child meeting a transportation support worker",
    overview: "Oasis Care Services provides safe, considerate and coordinated transportation across Alberta. After-hours transportation is available subject to scheduling and availability.",
    audience: "children, youth and families who need dependable transportation support.",
    includesTitle: "Transportation includes:",
    includes: [
      "Family Visits",
      "Sibling Reunification and Connections",
      "Community and Cultural Engagements",
      "Recreational Outings with Families",
      "After-Hours Transportation",
    ],
    sections: [
      {
        eyebrow: "TRANSPORTATION INCLUDES",
        title: "Supporting important journeys and connections.",
        copy: "Transportation arrangements are coordinated around approved destinations, individual needs, authorised instructions and the timing of each journey.",
        bullets: [
          "Family Visits",
          "Sibling Reunification and Connections",
          "Community and Cultural Engagements",
          "Recreational Outings with Families",
          "After-Hours Transportation",
        ],
      },
      {
        eyebrow: "OUR APPROACH",
        title: "Safe, respectful and carefully coordinated.",
        copy: "Every journey is approached with attention to comfort, dignity, communication and the arrangements established for the child or family. After-hours arrangements depend on scheduling and availability.",
      },
    ],
    referralTitle: "Helping you stay connected to what matters.",
    referralCopy: "Contact us to discuss transportation needs, destinations and the kind of coordination that may be appropriate.",
  }} />;
}
