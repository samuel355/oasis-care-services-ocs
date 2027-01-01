import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Supervised Transportation and Child Transfers" };

export default function SupervisedTransportationPage() {
  return <CoreServicePage service={{
    eyebrow: "SUPERVISED TRANSPORTATION",
    title: "Safe Transitions. Careful Coordination.",
    intro: "Supervised transportation involves carefully coordinated journeys where additional attention and oversight are required, particularly when supporting children and young people.",
    image: "/transportation-indigenous-family.png",
    imageAlt: "Support worker accompanying a parent and child during transportation",
    overview: "The approach places safety, dignity and emotional wellbeing at the centre of every journey and transition. Clear communication, appropriate preparation and professional responsibility guide the transportation experience.",
    audience: "children and young people whose transportation or transitions require additional coordination and oversight.",
    includes: [
      "Transportation between approved locations and caregivers.",
      "Neutral, respectful handoffs and transition support.",
      "Following applicable authorisations, agreements and safeguarding requirements.",
      "Clear scheduling and communication.",
      "Attention to individual needs and emotional wellbeing.",
      "Appropriate documentation where required.",
    ],
    referralTitle: "Enquire about supervised transportation.",
    referralCopy: "All arrangements must be confirmed in advance and follow applicable authorisations, agreements and safeguarding requirements.",
  }} />;
}
