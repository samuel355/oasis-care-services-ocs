import type { Metadata } from "next";
import { ServiceAudiencePage } from "../../components/service-audience-page";

export const metadata: Metadata = { title: "Services for Adults" };

export default function AdultServicesPage() {
  return <ServiceAudiencePage page={{
    eyebrow: "SERVICES FOR ADULTS",
    title: "Supporting Wellbeing, Confidence and Meaningful Living.",
    intro: "Every adult deserves to feel valued, respected and supported. Our approach recognises individual abilities, personal preferences and life experiences while encouraging meaningful everyday experiences.",
    audience: "Recognising abilities. Supporting individual needs.",
    introCopy: "Adults have different experiences, interests, abilities and support requirements. Meaningful care recognises these differences and respects the choices and preferences of each individual. Support focuses on personal wellbeing, positive relationships, dignity and opportunities to participate in everyday life.",
    services: [
      {
        number: "01",
        title: "Group Care",
        heading: "A Welcoming Home With Support and Belonging.",
        copy: "Group care provides a shared residential environment where adults receive personalised assistance while experiencing the benefits of positive relationships and a supportive home. Individuals are encouraged to participate in everyday activities, develop confidence and maintain meaningful connections.",
        href: "/group-care",
      },
    ],
    approach: [
      "Respecting individual choices and dignity.",
      "Encouraging confidence and personal development.",
      "Supporting emotional and social wellbeing.",
      "Recognising individual strengths and interests.",
      "Promoting meaningful relationships.",
      "Creating comfortable and welcoming environments.",
    ],
    closingTitle: "Every individual deserves to feel valued.",
    closingCopy: "Through compassionate care and an understanding approach, individuals are encouraged to experience meaningful relationships, positive everyday activities and greater confidence.",
  }} />;
}
