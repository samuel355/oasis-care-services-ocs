import type { Metadata } from "next";
import { ServiceAudiencePage } from "../../components/service-audience-page";

export const metadata: Metadata = { title: "Services for Children and Youth" };

export default function ChildrenYouthServicesPage() {
  return <ServiceAudiencePage page={{
    eyebrow: "SERVICES FOR CHILDREN & YOUTH",
    title: "Helping Children and Young People Feel Safe, Supported and Understood.",
    intro: "Children and young people deserve environments where they feel secure, valued and encouraged to develop. Oasis Care Services provides supportive care that recognises individual experiences, encourages positive relationships and creates opportunities for confidence, emotional wellbeing and personal growth.",
    audience: "Every young person deserves the opportunity to thrive.",
    introCopy: "Childhood and adolescence are important stages of development. Positive relationships, stable environments and consistent encouragement play an important role in shaping confidence and wellbeing. Our approach recognises that every child and young person has different experiences, interests, abilities and circumstances.",
    heroImage: "/children-youth-care.png",
    heroImageAlt: "Two children engaged in a calm outdoor activity with a support worker",
    approach: [
      "Emotional safety and reassurance.",
      "Positive and trusting relationships.",
      "Consistency and supportive routines.",
      "Recognition of individual abilities.",
      "Encouragement of personal development.",
      "Respect for family and personal connections.",
    ],
    closingTitle: "Every child deserves care that makes a difference.",
    closingCopy: "Through understanding, encouragement and consistent support, children and young people can experience greater confidence, positive relationships and a stronger sense of belonging.",
    services: [
      {
        number: "01",
        title: "Foster Care",
        heading: "Providing Care, Stability and a Sense of Belonging.",
        copy: "Foster care provides children and young people with a supportive family environment when living with their birth families is not possible or appropriate. The focus is on stability, nurturing relationships and an environment where children feel safe, valued and encouraged to develop.",
        href: "/foster-care",
      },
      {
        number: "02",
        title: "Group Care",
        heading: "A Supportive Environment Where Young People Can Grow.",
        copy: "Group care provides a structured and supportive residential environment for children and young people who require care outside their family home. Through consistent support, positive relationships and everyday experiences, young people are encouraged to develop confidence, social skills and belonging.",
        href: "/group-care",
      },
    ],
  }} />;
}
