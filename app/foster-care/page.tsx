import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Foster Care" };

export default function FosterCarePage() {
  return <CoreServicePage service={{
    eyebrow: "FOSTER CARE",
    title: "Providing Care, Stability and a Sense of Belonging.",
    intro: "Foster care provides children and young people with a supportive family environment when living with their birth families is not possible or appropriate.",
    image: "/children-youth-care.png",
    imageAlt: "Children sharing a positive outdoor activity with a supportive care worker",
    overview: "The focus is on providing stability, nurturing relationships and an environment where children feel safe, valued and encouraged to develop. Care recognises each child’s background, individual experiences and need for consistent support.",
    audience: "children and young people who require a supportive family environment through an approved foster care arrangement.",
    includes: [
      "A stable and nurturing home environment.",
      "Consistent relationships and supportive routines.",
      "Respect for each child’s background and experiences.",
      "Encouragement of confidence and development.",
      "Support for appropriate family and community connections.",
      "Clear communication with authorised professionals and caregivers.",
    ],
    sections: [
      {
        eyebrow: "OUR APPROACH",
        title: "Care that makes room for safety and belonging.",
        copy: "Foster care is approached with patience, consistency and respect. Support is shaped around the child’s needs and the approved care plan, without making promises about outcomes or arrangements before they are confirmed.",
      },
    ],
    referralTitle: "Learn more about foster care.",
    referralCopy: "Contact us to ask a question or begin a conversation about approved foster care support.",
  }} />;
}
