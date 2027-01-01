import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Transportation Services" };

export default function TransportationServicesPage() {
  return <CoreServicePage service={{
    eyebrow: "TRANSPORTATION SERVICES",
    title: "Every Journey Matters.",
    intro: "Reliable transportation helps individuals remain connected to appointments, activities, family and the wider community.",
    image: "/transportation-indigenous-family.png",
    imageAlt: "Indigenous parent and child meeting a transportation support worker",
    overview: "Transportation plays an important role in everyday participation and independence. Oasis Care Services provides support focused on safety, comfort, dignity and dependable coordination.",
    audience: "individuals and families who need safe, comfortable and coordinated transportation support.",
    includes: [
      "Safe and considerate transportation.",
      "Clear coordination and communication.",
      "Planning around individual needs and preferences.",
      "Support for meaningful participation.",
      "Transportation to important destinations.",
      "Professional and responsible assistance.",
    ],
    sections: [
      {
        eyebrow: "GENERAL TRANSPORTATION",
        title: "Safe, comfortable and dependable journeys.",
        copy: "General transportation supports individuals in accessing important destinations and participating in everyday activities. Arrangements consider individual circumstances and focus on dependable planning, comfortable journeys and respectful assistance.",
        bullets: ["Appointments and care-related destinations.", "Education, work, recreation and community activities.", "Coordination around timing, comfort and individual needs."],
      },
      {
        eyebrow: "SUPERVISED TRANSPORTATION",
        title: "Safe transitions. Careful coordination. Respectful support.",
        copy: "Supervised transportation involves carefully coordinated journeys where additional attention and oversight are required, particularly when supporting children and young people. Safety, dignity and emotional wellbeing remain central to each journey and transition.",
        bullets: ["Transportation between approved locations.", "Coordination with authorised caregivers and relevant professionals.", "Respectful and structured transitions.", "Clear communication and scheduling.", "Attention to individual needs and emotional wellbeing.", "Appropriate documentation where required."],
      },
      {
        eyebrow: "OUR APPROACH",
        title: "Connecting people to what matters.",
        copy: "Every journey represents an opportunity to participate, connect and experience everyday life. Arrangements follow applicable authorisations, agreements and safeguarding requirements, with clear communication before support begins.",
      },
    ],
    referralTitle: "Helping you stay connected to what matters.",
    referralCopy: "Contact us to discuss transportation needs, destinations and the kind of coordination that may be appropriate.",
  }} />;
}
