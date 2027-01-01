import type { Metadata } from "next";
import { CoreServicePage } from "../components/core-service-page";

export const metadata: Metadata = { title: "Respite Care" };

export default function RespiteCarePage() {
  return <CoreServicePage service={{
    eyebrow: "RESPITE CARE",
    title: "Meaningful Care. Time to Rest and Recharge.",
    intro: "Respite care provides individuals with positive and supportive experiences while giving family members and caregivers valuable time to rest, recharge and attend to personal responsibilities.",
    image: "/about-african-family.png",
    imageAlt: "Family members sharing a meaningful activity with supportive care",
    overview: "At Oasis Care Services, respite support recognises the needs of both individuals receiving care and those who provide everyday support. Care is shaped around personal routines, preferences and individual needs, with arrangements confirmed in advance.",
    audience: "children and youth, adults, families and caregivers who may benefit from planned respite support.",
    includes: [
      "In-home respite shaped around familiar routines.",
      "Community-based activities and experiences.",
      "Planned short-term or overnight respite, where available.",
      "Individualised support and attention.",
      "Positive relationships and meaningful activities.",
      "Respect for personal preferences and family circumstances.",
    ],
    sections: [
      {
        eyebrow: "CHILDREN & YOUTH",
        title: "Respite Support for Children & Youth.",
        copy: "Respite for children and young people recognises developmental needs, interests and routines. Positive activities and consistent support can help create comfort, engagement and confidence.",
      },
      {
        eyebrow: "ADULTS",
        title: "Respite Support for Adults.",
        copy: "Adult respite provides individualised support that encourages comfort, participation, meaningful activities and positive relationships while respecting personal choices.",
      },
      {
        eyebrow: "FAMILIES & CAREGIVERS",
        title: "Respite Support for Families and Caregivers.",
        copy: "Temporary support can allow family members and caregivers to rest, attend appointments, manage responsibilities and focus on personal wellbeing. Specific arrangements and availability are confirmed with the organisation.",
      },
      {
        eyebrow: "OUR APPROACH",
        title: "A positive experience for everyone.",
        copy: "Respite care should be meaningful for the individual receiving support and reassuring for the family. Our approach values comfort, personal choice, engagement and positive relationships while recognising caregiver wellbeing.",
      },
    ],
    referralTitle: "Support for your loved ones. Reassurance for your family.",
    referralCopy: "Every family deserves support and every individual deserves a positive care experience. Contact us to discuss what may fit your circumstances.",
  }} />;
}
